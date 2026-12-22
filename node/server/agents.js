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
    if (/^처리 시작/.test(t)) { open = { at, what: t.replace(/^처리 시작(\(같은 세션에 (답 보냄|이어서 계속)\))?: /, '').slice(0, 120), resume: /같은 세션/.test(t) }; continue; }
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
function report(agentInfo, wayOf) {
  if (C.readonly || !core.exists(C.histDir)) return;
  const a = agentInfo(), raw = core.readJson(path.join(C.root, 'workbench', '.agent.json')) || {}, s = core.readSetup(), lg = readLog();
  // 앱(Code 탭) 대화로 감시하는 PC(2026-12-04): 그 대화의 watch_requests가 20초마다 .watcher.json을 쓴다. 백그라운드 감시가 없어도 90초 안이면 「앱으로 감시 중」(오류 · 알림 아님)
  //  자동 시작을 끈 PC(autoWatch false)도 사람이 끈 것이라 「꺼둠」(오류 · 알림 아님)
  const hb = core.readJson(path.join(C.root, 'workbench', '.watcher.json')), hbAt = hb && Date.parse(hb.at), wSec = hbAt ? Math.round((Date.now() - hbAt) / 1000) : null;
  const appWatch = !a.alive && wSec != null && wSec < 90;
  const way = (() => { try { return wayOf ? wayOf() : String(s.claudeWay || ''); } catch (e) { return String(s.claudeWay || ''); } })();
  const body = {
    pc: C.pcName, slug: C.pcSlug, user: core.meName(), os: C.isMac ? 'mac' : 'windows',
    version: String(core.readText(path.join(C.root, 'VERSION')) || '').trim(),
    // 서버가 막 켜졌을 때(5분 안, 자동 시작 켬)는 감시가 아직 안 떴을 뿐이라 「dead」(오류)가 아니라 「starting」(2026-12-04)
    alive: !!a.alive, status: a.alive ? a.status : appWatch ? 'app' : way === 'app' ? 'appwait' : s.autoWatch === false ? 'off' : (a.status === 'stopped' ? 'stopped' : process.uptime() < 300 ? 'starting' : (a.status ? 'dead' : 'none')),
    msg: String(a.msg || '').slice(0, 200), statusAt: String(raw.at || ''),
    claude: claudeKind(a.claude), claudeWay: way, autoWatch: s.autoWatch !== false,
    events: lg.events, turns: lg.turns,
  };
  const key = JSON.stringify(body);   // watcherAt(20초마다 바뀜)은 비교에서 빼 이력 동기화를 늘리지 않는다
  if (key === lastBody && Date.now() - lastAt < HEARTBEAT) return;
  lastBody = key; lastAt = Date.now();
  try { fs.mkdirSync(DIR(), { recursive: true }); core.writeJson(FILE(), Object.assign({ reportAt: core.now() }, body, { watcherAt: hb ? String(hb.at || '') : '' })); } catch (e) {}
}
// 서버가 꺼질 때(2026-12-16): 「꺼짐」을 남기고 바로 공유한다. 예전에는 아무것도 남기지 않아 PC를 끈 것과 고장 난 것이 「확인 필요」로 똑같이 보였다
//  탭을 모두 닫아 끔(background.js) · 종료 신호(main.js, 맥 종료 · 로그아웃 등). 윈도우를 그냥 끄면 신호가 오지 않아 남지 않는다 - 화면이 마지막 상태로 가린다(Agents.html)
function reportClosed(why) {
  if (C.readonly || !core.exists(C.histDir)) return false;
  try {
    // 아는 칸만 옮긴다(2026-12-22 보안 점검 5번 F39: 이 파일이 링크로 바뀌어 있으면 다른 파일의 내용까지 공유됐다)
    const old = (core.plainIn(FILE()) && core.readJson(FILE())) || {}, o = {};
    for (const k of ['pc', 'slug', 'user', 'os', 'version', 'claude', 'claudeWay', 'autoWatch', 'events', 'turns', 'watcherAt']) if (old[k] !== undefined) o[k] = old[k];
    core.writeJson(FILE(), Object.assign(o, { reportAt: core.now(), pc: o.pc || C.pcName, slug: o.slug || C.pcSlug, user: o.user || core.meName(),
      alive: false, status: 'closed', msg: String(why || '서버 꺼짐').slice(0, 200), statusAt: core.now() }));
    core.syncWant(); return true;
  } catch (e) { return false; }
}
// 개발 PC 보기: 모든 PC 파일(reportAt이 오래되면 그 PC 서버가 꺼져 있음)
function list() {
  const out = [];
  let fs0 = []; try { fs0 = fs.readdirSync(DIR()).filter((f) => /\.json$/i.test(f)); } catch (e) {}
  const mine = String(core.readText(path.join(C.root, 'VERSION')) || '').trim();
  for (const f of fs0) { const o = core.readJson(path.join(DIR(), f)); if (o && o.pc) { Object.assign(o, { me: o.slug === C.pcSlug, behind: minorGap(o.version, mine) }); o.notified = verNotice(o, mine); out.push(o); } }
  return out;
}

// 목록에서 빼기(2026-12-03, 개발 PC): 안 쓰는 PC 파일을 .history/agents/old/로 옮긴다(list는 그 폴더를 읽지 않는다). 그 PC가 다시 보고하면 목록에 돌아온다
function hide(slug) {
  slug = String(slug || ''); if (!/^[\w-]+$/.test(slug)) throw new Error('slug가 맞지 않습니다.');
  if (slug === C.pcSlug) throw new Error('이 PC는 뺄 수 없습니다.');
  const f = path.join(DIR(), slug + '.json'); if (!core.exists(f)) throw new Error('없는 PC입니다: ' + slug);
  const od = path.join(DIR(), 'old'); fs.mkdirSync(od, { recursive: true }); fs.renameSync(f, path.join(od, slug + '.json')); core.syncWant();
  return true;
}
/* 알림 만들기(2026-12-03, 개발 PC에서 1분마다 background.js): 공유 알림(notices.js)
   - 버전이 이 PC보다 패치 5개 이상 뒤진 PC → 그 작업자에게 「Workbench 업데이트 필요」(버전마다 한 번)
   - 서버는 켜져 있는데(15분 안에 보고) 감시가 로그인 필요 · 꺼짐(dead)으로 1시간 넘게 머문 PC → 관리자에게(같은 상태가 이어지는 동안 한 번) */
const vnum = (v) => String(v || '').split('.').map((n) => parseInt(n, 10) || 0);
const vcmp = (a, b) => { const x = vnum(a), y = vnum(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; };
/* 버전 차이(2026-12-03, 사용자 결정): 가운데 자리 차이로 센다(0.32.x → 0.33.0 = 1, 0.29.x = 4). 앞자리가 다르면 그 차이 × 100.
   같은 가운데 자리 안 끝자리 차이는 0(「업데이트 있음」만, 화면은 vcmp로 표시). 업데이트 알림 · 빨간 강조는 2 이상 */
function minorGap(a, b) {
  if (!a || !b || vcmp(a, b) >= 0) return 0;
  const x = vnum(a), y = vnum(b);
  return x[0] !== y[0] ? (y[0] - x[0]) * 100 : (y[1] || 0) - (x[1] || 0);
}
const NOTICE_GAP = 2;
// 업데이트 알림을 보내는 PC(2026-12-04): 작업자 이름이 있고 14일 안에 보고했고 가운데 자리가 2 이상 뒤짐. 화면(Agents.html 「업데이트 알림 보냄」)도 이 값(list의 notified)을 쓴다
function verNotice(x, mine, now) {
  const age = (now || Date.now()) - (Date.parse(x.reportAt) || 0);
  return !!(mine && x.version && x.user && !x.me && age < 14 * 86400000 && minorGap(x.version, mine) >= NOTICE_GAP);
}
const badSince = {};
function noticeTick() {
  if (!isDev() || C.readonly) return;
  const nt = require('./notices'), mine = String(core.readText(path.join(C.root, 'VERSION')) || '').trim(), now = Date.now();
  for (const x of list()) {
    if (x.me) continue;
    const age = now - (Date.parse(x.reportAt) || 0);
    if (verNotice(x, mine, now)) {
      nt.add({ key: `ver:${x.slug}:${x.version}`, to: x.user, kind: 'update', title: 'Workbench 업데이트가 필요합니다',
        body: `${x.pc}의 Workbench가 v${x.version}입니다(최신 v${mine}). 위쪽 메뉴의 [업데이트]를 누르거나 Figma AI Run을 다시 실행하세요.` });
    }
    // 멈춘 때부터 잰다: 감시는 로그인 확인을 5분마다 다시 해 statusAt이 계속 바뀌므로, 이 서버가 처음 본 시각을 기억한다(서버를 다시 켜면 다시 잼)
    //  자동 시작을 끈 PC는 사람이 끈 것이라 알리지 않는다(2026-12-04, 예전 버전 PC는 status가 dead로 와도 autoWatch로 거름)
    const bad = age < 15 * 60000 && x.autoWatch !== false && (x.status === 'login' || x.status === 'dead');
    if (!bad) { delete badSince[x.slug]; continue; }
    // key(2026-12-04): 예전에는 이 서버가 처음 본 시각(core.now())을 넣어 개발 PC 서버를 다시 켤 때마다 같은 알림이 또 생겼다 → 공유 값(PC · 상태 · 그 PC 상태 시각의 날짜)으로
    if (!badSince[x.slug] || badSince[x.slug].st !== x.status) badSince[x.slug] = { st: x.status, at: now, key: `agent:${x.slug}:${x.status}:${String(x.statusAt || x.reportAt || '').slice(0, 10)}` };
    const since = now - badSince[x.slug].at;
    if (since > 3600000) {
      // 링크 없음(2026-12-04): 「감시 상태」(Agents.html)는 개발 PC에서만 열려 다른 PC 관리자가 누르면 열리지 않았다
      nt.add({ key: badSince[x.slug].key, to: 'admin', kind: 'agent',
        title: `${x.user || x.pc} PC 감시가 멈춰 있습니다`, body: `${x.pc} · ${x.status === 'login' ? 'Claude 로그인 필요' : '감시 꺼짐'} · ${Math.round(since / 3600000)}시간째. 그 PC로 온 요청은 「대기」로 남습니다. 자세한 것은 개발 PC의 「감시 상태」에서 볼 수 있습니다.` });
    }
  }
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
  const o = { id, at: core.now(), pc: C.pcName, pcSlug: C.pcSlug, user: core.meName(), os: C.isMac ? 'mac' : 'windows',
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
  core.writeJson(f, o); core.syncWant();
  // 결과 알림(2026-12-04): 예전에는 [반영함] · [안 함]이 개발 PC 화면에만 남아 요청한 PC는 결과를 몰랐다 → 요청한 사람(이름)에게, 이름이 없으면 그 PC에만(notices pc)
  if (o.status !== '열림') {
    try {
      const slug = String(o.pcSlug || o.id.split('-').slice(2).join('-'));
      const nl = '\n';
      require('./notices').add({ key: `devreq:${o.id}:${o.status}:${o.doneAt}`, to: o.user || '*', pc: o.user ? '' : slug, kind: 'devreq',
        title: `개발 요청 ${o.status === '반영함' ? '반영됨' : '안 하기로 함'}: ${o.title}`.slice(0, 160),
        body: `${o.pc}에서 ${String(o.at).slice(0, 16).replace('T', ' ')}에 남긴 개발 요청을 ${o.doneBy}님이 「${o.status}」으로 표시했습니다.` +
          (o.reply ? nl + (o.status === '안 함' ? '이유: ' : '내용: ') + o.reply : '') + (o.status === '반영함' ? nl + '다음 업데이트를 받으면 반영됩니다.' : '') });
    } catch (e) {}
  }
  return o;
}
module.exports = { isDev, report, reportClosed, list, hide, noticeTick, reqAdd, reqList, reqSet };
