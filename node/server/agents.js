'use strict';
// PC별 감시(백그라운드 에이전트) 상태(2026-11-19)
//  - 모든 PC: 서버가 1분마다 이 PC 에이전트 상태(workbench/.agent.json)와 기록(workbench/.agent.log)의 최근 끊김 · 오류를 모아
//    .history/agents/{PC}.json 하나에 덮어쓴다(깃으로 공유). 내용이 바뀌었거나 10분이 지났을 때만 써서 이력 동기화를 늘리지 않는다
//  - 보기: 개발 PC만. workbench/dev.flag가 있는 PC에서만 GET /api/agents · 「감시 상태」 메뉴가 열린다(dev.flag는 배포 · 깃에 들어가지 않음)
const fs = require('fs');
const path = require('path');
const core = require('./core');
const { C } = core;

const DIR = () => path.join(C.histDir, 'agents');
const FILE = () => path.join(DIR(), `${C.pcSlug}.json`);
const isDev = () => core.exists(path.join(C.root, 'workbench', 'dev.flag'));
// 기록은 최근 7일치(2026-11-19). 개수 상한(CAP)은 파일이 지나치게 커지지 않게 막는 안전장치일 뿐이다
const HEARTBEAT = 10 * 60 * 1000, DAYS = 7, CAP = 300, TAIL = 2 * 1024 * 1024;

// 기록 한 줄이 「끊김 · 오류 · 시작 · 중지」면 {kind, text}. 평소 일(처리 시작 · 정상 세션 종료 · 한도 확인)은 빼고 처리 차례는 turns로 따로 본다
function classify(t) {
  if (/^시작 \(Node pid/.test(t)) return { kind: 'start', text: '감시 시작' };
  if (/^중지(?: \((업데이트|사람)\))?$/.test(t)) { const w = /\((업데이트|사람)\)/.exec(t); return { kind: 'stop', text: '감시 중지' + (w ? ' (' + w[1] + ')' : '') }; }   // 이유는 2026-11-30부터
  if (/^세션 종료 \(/.test(t)) {
    if (/처리 끝|분 쉼|질문 답을|다른 요청이 와서|로그인 · Figma 연결 창|사용 한도\)|^세션 종료 \(중지\)/.test(t)) return null;   // 사용 한도는 「사용 한도 — …」 줄로 따로 남음
    return { kind: /사람이 멈춤/.test(t) ? 'stop' : 'error', text: t };
  }
  if (/^처리 끝 \(ok false/.test(t)) return { kind: 'error', text: '오류 응답으로 끝남 ' + t.replace(/^처리 끝 /, '') };
  if (/^준비 확인: /.test(t) && !/연결됨|그대로 진행/.test(t)) return { kind: 'error', text: t };
  if (/^(사용 한도|반복 처리 실패|세션 시작 실패|잡지 못한 오류|에이전트 오류|Claude Code CLI 없음|원래 답변 저장 실패)/.test(t)) return { kind: /^사용 한도/.test(t) ? 'limit' : 'error', text: t };
  return null;
}
function readLog() {
  const f = path.join(C.root, 'workbench', '.agent.log'); let s = '';
  try { const st = fs.statSync(f), n = Math.min(st.size, TAIL), fd = fs.openSync(f, 'r'), b = Buffer.alloc(n); fs.readSync(fd, b, 0, n, st.size - n); fs.closeSync(fd); s = b.toString('utf8'); } catch (e) { return { events: [], turns: [] }; }
  const events = [], turns = []; let open = null;
  for (const line of s.split(/\r?\n/)) {
    const m = /^\[([^\]]+)\] (.*)$/.exec(line); if (!m) continue;
    const at = m[1], t = m[2].trim();
    if (/^처리 시작/.test(t)) { open = { at, what: t.replace(/^처리 시작(\(같은 세션에 답 보냄\))?: /, '').slice(0, 120), resume: /같은 세션/.test(t) }; continue; }
    const e = /^처리 끝 \(ok (true|false)(?:, (\d+)초)?/.exec(t);
    if (e && open) { turns.push(Object.assign(open, { end: at, ok: e[1] === 'true', sec: e[2] ? parseInt(e[2], 10) : null })); open = null; }
    const c = classify(t); if (c) events.push({ at, kind: c.kind, text: c.text.slice(0, 200) });
  }
  if (open) turns.push(Object.assign(open, { end: '', ok: null, sec: null }));   // 처리 중이거나 끝 줄 없이 끊김
  // 최근 7일치만(시각을 못 읽는 줄은 뺌). 새것이 위로
  const since = Date.now() - DAYS * 86400000, inRange = (x) => (Date.parse(x.at) || 0) >= since;
  const ev = events.filter(inRange).slice(-CAP).sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));
  return { events: ev, turns: turns.filter(inRange).slice(-CAP).reverse() };
}
function claudeKind(p) {
  p = String(p || ''); if (!p) return '';
  return /Claude-Data|claude-code[\\/]/i.test(p) && /AppData|Application Support/i.test(p) && !/npm|\.local[\\/]bin|nodejs/i.test(p) ? '앱 내장' : '따로 설치';
}

let lastBody = '', lastAt = 0;
// 1분마다(background.js): 이 PC 상태를 모아 바뀌었거나 10분 지났으면 쓴다
function report(agentInfo) {
  if (C.readonly || !core.exists(C.histDir)) return;
  const a = agentInfo(), raw = core.readJson(path.join(C.root, 'workbench', '.agent.json')) || {}, s = core.readSetup(), lg = readLog();
  const body = {
    pc: C.pcName, slug: C.pcSlug, user: core.meName(), os: C.isMac ? 'mac' : 'windows',
    version: String(core.readText(path.join(C.root, 'VERSION')) || '').trim(),
    alive: !!a.alive, status: a.alive ? a.status : (a.status === 'stopped' ? 'stopped' : (a.status ? 'dead' : 'none')),
    msg: String(a.msg || '').slice(0, 200), statusAt: String(raw.at || ''),
    claude: claudeKind(a.claude), claudeWay: String(s.claudeWay || ''), autoWatch: s.autoWatch !== false,
    events: lg.events, turns: lg.turns,
  };
  const key = JSON.stringify(body);
  if (key === lastBody && Date.now() - lastAt < HEARTBEAT) return;
  lastBody = key; lastAt = Date.now();
  try { fs.mkdirSync(DIR(), { recursive: true }); core.writeJson(FILE(), Object.assign({ reportAt: core.now() }, body)); } catch (e) {}
}
// 개발 PC 보기: 모든 PC 파일(reportAt이 오래되면 그 PC 서버가 꺼져 있음)
function list() {
  const out = [];
  let fs0 = []; try { fs0 = fs.readdirSync(DIR()).filter((f) => /\.json$/i.test(f)); } catch (e) {}
  for (const f of fs0) { const o = core.readJson(path.join(DIR(), f)); if (o && o.pc) out.push(Object.assign(o, { me: o.slug === C.pcSlug })); }
  return out;
}

// ── 개발 요청(2026-11-30) ──
//  개발 PC(dev.flag)가 아닌 PC의 Claude는 프로그램 · 규칙 파일을 고치지 않고(CLAUDE.md 「프로그램 · 규칙 파일」), 고칠 내용을 여기에 남긴다.
//  .history/dev-requests/{시각}-{PC}.json 한 건에 파일 하나(여러 PC가 같은 파일을 고치지 않게). 보기 · 처리 표시는 개발 PC 「감시 상태」에서만
const RDIR = () => path.join(C.histDir, 'dev-requests');
const RSTATUS = ['열림', '반영함', '안 함'];
const cut = (v, n) => String(v == null ? '' : v).replace(/\r\n/g, '\n').trim().slice(0, n);
function reqAdd(b) {
  const title = cut(b.title, 120); if (!title) throw new Error('title(한 줄 요약)이 필요합니다.');
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  const id = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}-${C.pcSlug}`;
  const o = { id, at: core.now(), pc: C.pcName, user: core.meName(), os: C.isMac ? 'mac' : 'windows',
    version: String(core.readText(path.join(C.root, 'VERSION')) || '').trim(), team: cut(b.team, 40), from: cut(b.from, 40),
    title, problem: cut(b.problem, 4000), fix: cut(b.fix, 6000), files: core.arr(b.files).map((x) => cut(x, 200)).filter(Boolean).slice(0, 30),
    status: '열림', reply: '', doneAt: '', doneBy: '' };
  fs.mkdirSync(RDIR(), { recursive: true }); core.writeJson(path.join(RDIR(), id + '.json'), o); core.syncWant();
  return o;
}
function reqList() {
  let fs0 = []; try { fs0 = fs.readdirSync(RDIR()).filter((f) => /\.json$/i.test(f)); } catch (e) {}
  return fs0.map((f) => core.readJson(path.join(RDIR(), f))).filter((o) => o && o.id).sort((x, y) => String(y.at).localeCompare(String(x.at)));
}
function reqSet(b) {
  const id = String(b.id || ''); if (!/^[\w-]+$/.test(id)) throw new Error('id가 맞지 않습니다.');
  const f = path.join(RDIR(), id + '.json'), o = core.readJson(f); if (!o) throw new Error('없는 요청입니다: ' + id);
  if (b.status != null) { if (!RSTATUS.includes(b.status)) throw new Error('status는 ' + RSTATUS.join(' · ')); o.status = b.status;
    o.doneAt = b.status === '열림' ? '' : core.now(); o.doneBy = b.status === '열림' ? '' : (core.meName() || C.pcName); }
  if (b.reply != null) o.reply = cut(b.reply, 2000);
  core.writeJson(f, o); core.syncWant(); return o;
}
module.exports = { isDev, report, list, reqAdd, reqList, reqSet };
