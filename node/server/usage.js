'use strict';
// 토큰 사용량 기록(2026-11-16, workbench/usage.ps1 · usage.pl을 Node로): Claude Code 대화 기록(~/.claude/projects/{작업 폴더}/*.jsonl)에서
//  한 작업 구간의 사용량을 더해 .history/usage/{PC}_{요청 ID 또는 시각}.json으로 남긴다(작업 이력처럼 깃 history 브랜치로 공유).
//  - 요청 완료 때 서버가 부른다: record({ reqId }) — 구간은 요청의 runs(「진행 중」 구간들, 보류 · 대기로 갔다 다시 한 것 포함), 없으면 startedAt ~ 지금
//  - 요청 없이 한 작업(채팅 · 작업 대기열)은 Claude가 POST /api/usage {from, by, title, team, …}로 부른다
//  - 종류별 토큰(입력 · 캐시 쓰기 · 캐시 읽기 · 출력)과 금액(workbench/pricing.json 단가, 모델별). 같은 폴더의 여러 세션 · 서브에이전트 사용량이 모두 더해진다
//  - 결과 글은 예전 스크립트와 같다: USAGE … / NOUSAGE … / NOREQ … / NOSTART …
const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');
const core = require('./core');

const C = core.C;
const nn = (v) => (v == null ? '' : String(v));
// PC 이름: 서버 나머지(작업 이력 · 수정본)와 같은 이름(C.pcName · C.pcSlug) — 그래야 사용량 기록 이름이 작업 이력 {pcSlug}_{요청 ID}와 맞는다.
//  2026-11-16 전 맥 기록은 끝의 .local을 뺀 이름이었다(usage.pl과 같음, GET /api/usage가 두 이름 모두로 찾는다)
const pcName = () => String(C.pcName || os.hostname());
const pcSlug = () => C.pcSlug || pcName().toLowerCase().replace(/[^a-z0-9-]/g, '-');
function iso(ms) {
  const d = new Date(ms), p = (n) => String(n).padStart(2, '0'), off = -d.getTimezoneOffset(), s = off >= 0 ? '+' : '-', a = Math.abs(off);
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${s}${p(Math.floor(a / 60))}:${p(a % 60)}`;
}
const stamp = (ms) => iso(ms).slice(0, 19).replace(/[-:]/g, '').replace('T', '-');
// 대화 기록 폴더: 작업 폴더 경로의 영문 · 숫자 밖 글자를 -로
function logDir() {
  const cfg = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
  return path.join(cfg, 'projects', C.root.replace(/[\\/]+$/, '').replace(/[^A-Za-z0-9]/g, '-'));
}
function jsonlFiles(dir, since) {
  const out = [];
  const walk = (d) => { let es = []; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    for (const e of es) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.jsonl')) { try { if (fs.statSync(p).mtimeMs >= since) out.push(p); } catch (x) {} } } };
  walk(dir); return out;
}
function rates() {
  const pr = core.readJson(path.join(C.root, 'workbench', 'pricing.json'));
  const def = { input: 4, output: 20, cacheRead: 0.2, cacheWrite5m: 5, cacheWrite1h: 8 };
  return (model) => (pr && pr.models && (pr.models[model] || pr.models[pr.default])) || def;
}

/* 케이스(2026-12-07): 요청 창에 케이스 칸이 없어(v0.26) 요청에 case가 비어 있다. Claude가 note 첫 줄에 「케이스 3 · 3 ~ 4단계 · …」로 적으니 거기서 읽는다.
   멈춤 · 보류로 note가 바뀌었으면 앞 note(prevNote)에서. 사용량 기록 · 예상 비용 · 사용량 통계 요청 유형이 쓴다 */
function caseFromNote(s) { const m = /케이스\s*([123])(?![0-9])/.exec(String(s || '').split('\n').slice(0, 2).join('\n')); return m ? m[1] : ''; }
function caseOf(r) { if (!r) return ''; const c = nn(r.case); return ['1', '2', '3'].includes(c) ? c : caseFromNote(r.note) || caseFromNote(r.prevNote); }

/* 대화 기록 한 파일을 한 줄씩 읽어 필요한 것만 남긴다(record가 쓴다). 사용량 줄은 { id, ts, message: { id, model, usage } }만 쥔다(본문은 버림) */
async function scanFile(f, tagRe) {
  const out = { f, hasTag: false, watch: false, ids: new Set(), uses: [] };
  let firstUser = true;
  try {
    const rl = readline.createInterface({ input: fs.createReadStream(f, { encoding: 'utf8' }), crlfDelay: Infinity });
    for await (const l of rl) {
      if (tagRe && !out.hasTag && tagRe.test(l)) out.hasTag = true;
      if (firstUser && l.includes('"type":"user"')) { firstUser = false; out.watch = l.includes('[Workbench 요청 감시'); }
      if (l.includes('PENDING ') || l.includes('RESUME ') || l.includes('JOBS ')) for (const m of l.matchAll(/\b(?:PENDING|RESUME|JOBS) ([RJ]\d{3,}(?:,[RJ]\d{3,})*)/g)) for (const id of m[1].split(',')) out.ids.add(id);
      if (!l.includes('"usage"')) continue;
      const m = l.match(/"timestamp":"([^"]+)"/); if (!m) continue;
      const ts = Date.parse(m[1]); if (isNaN(ts)) continue;
      let x; try { x = JSON.parse(l); } catch (e) { continue; }
      if (!x.message || !x.message.usage || !x.message.id) continue;
      out.uses.push({ id: String(x.message.id), ts, message: { id: x.message.id, model: x.message.model, usage: x.message.usage } });
    }
  } catch (e) { return null; }
  return out;
}

async function record(o) {
  o = o || {};
  const meta = { kind: 'work', reqId: '', reqType: '', team: nn(o.team), by: nn(o.by), fileKey: nn(o.fileKey), fileName: nn(o.fileName), page: nn(o.page), frame: nn(o.frame), nodeId: nn(o.nodeId), text: nn(o.title) };
  let from = nn(o.from), r = null;
  // 작업(J) 자동 기록(2026-11-26): 서버가 그 작업의 「진행 중」 구간들(wins)을 준다
  const owins = Array.isArray(o.wins) ? o.wins.map((w) => [Date.parse(w && w.from), Date.parse(w && w.to)]).filter((w) => !isNaN(w[0]) && !isNaN(w[1])) : [];
  if (!from && owins.length) from = iso(Math.min.apply(null, owins.map((w) => w[0])));
  if (o.reqId) {
    const j = core.readJson(C.reqFile); r = core.arr(j && j.items).find((x) => x && x.id === o.reqId);
    if (!r) return 'NOREQ ' + o.reqId;
    if (!from) from = nn(r.startedAt);
    meta.kind = 'request'; meta.reqId = o.reqId; meta.reqType = nn(r.type);
    for (const k of ['team', 'fileKey', 'fileName', 'page', 'frame', 'nodeId', 'text']) if (!meta[k]) meta[k] = nn(r[k]);
    if (!meta.by) meta.by = nn(r.author);
  }
  if (!from) return 'NOSTART (요청이 「진행 중」이 된 시각이 없습니다. from으로 시작 시각을 주세요)';
  const t1 = o.to ? Date.parse(o.to) : Date.now(); let t0 = Date.parse(from);
  if (isNaN(t0) || isNaN(t1)) return 'NOSTART (시각을 읽지 못했습니다: ' + from + ')';
  // 처리 구간들: 요청이면 runs를 모두 더한다(from을 따로 주지 않았을 때)
  const wins = [];
  if (r && !o.from) for (const w of core.arr(r.runs)) { const a = Date.parse(w && w.from), b = w && w.to ? Date.parse(w.to) : t1; if (!isNaN(a) && !isNaN(b)) wins.push([a, b]); }
  if (!wins.length && owins.length) wins.push(...owins);
  if (!wins.length) wins.push([t0, t1]);
  t0 = Math.min.apply(null, wins.map((w) => w[0]));
  const inWin = (ts) => wins.some((w) => ts >= w[0] && ts <= w[1]);

  /* 같은 시간에 여러 작업이 돌면(백그라운드 감시 + 대화 창, 서브에이전트) 구간만으로는 남의 사용량까지 더해진다(2026-11-16 점검).
     그래서 요청 · 작업 ID(R0xx · J0xx)가 있으면 그 ID가 적힌 대화 기록(세션 파일)만 센다. 그런 파일이 하나도 없으면 예전처럼 구간 안 전부 */
  const tag = o.reqId ? String(o.reqId) : ((/\(([RJ]\d{3,})\)\s*$/.exec(nn(o.title)) || [])[1] || '');
  /* 파일을 통째로 읽지 않고 한 줄씩 훑는다(2026-12-08 점검): 큰 세션(수백 MB)이 여럿이면 한꺼번에 쥔 글이 수 GB가 되어 서버가 메모리 부족으로 꺼질 수 있었다.
     파일마다 남기는 것: ID가 적혔는지(hasTag), 첫 사람 메시지가 감시 세션인지(watch), 다룬 요청 · 작업 ID(ids), 사용량 줄의 요약(uses) */
  const tagRe = tag ? new RegExp('\\b' + tag + '\\b') : null, files = [];
  for (const f of jsonlFiles(logDir(), t0 - 1000)) { const sc = await scanFile(f, tagRe); if (sc) files.push(sc); }
  const tagged = tag ? files.filter((x) => x.hasTag) : [];
  // strict(서버 자동 기록): 그 ID가 적힌 대화 기록이 없으면 남기지 않는다(구간 안 남의 사용량을 더하지 않게)
  if (o.strict && tag && !tagged.length) return 'NOUSAGE (' + tag + '가 적힌 대화 기록 없음)';
  // 서브에이전트 기록(…/{세션}/subagents/*.jsonl)은 부모 세션 파일이 그 ID를 담고 있으면 함께 센다
  const keep = tagged.length ? new Set(tagged.map((x) => x.f.replace(/\.jsonl$/, ''))) : null;
  /* 감시가 띄운 세션(첫 사람 메시지가 「[Workbench 요청 감시」)이 이 요청 · 작업 하나만 다뤘으면 구간과 상관없이 세션 전체를 센다(2026-11-27):
     「진행 중」으로 바꾸기 전 규칙을 읽은 몫, 보류한 뒤 정리한 몫이 빠져 R001이 실제의 약 55%만 잡혔다.
     여러 요청을 함께 다룬 세션 · 대화 창(다른 일이 섞임)은 예전처럼 처리 구간 안만 센다 */
  const whole = new Set();
  if (tag) for (const { f, watch, ids } of tagged) {
    if (!watch) continue;
    if (ids.size === 1 && ids.has(tag)) whole.add(f);
  }
  const msgs = new Map();
  for (const { f, uses } of files) {
    const all = whole.has(f) || [...whole].some((w) => f.startsWith(w.replace(/\.jsonl$/, '') + path.sep));   // 그 세션의 서브에이전트도
    if (keep && !keep.has(f.replace(/\.jsonl$/, '')) && ![...keep].some((k) => f.startsWith(k + path.sep))) continue;
    for (const x of uses) { if (all || inWin(x.ts)) msgs.set(x.id, x.message); }   // 같은 응답이 여러 줄이면 마지막 값
  }
  const rate = rates(), s = { calls: 0, input: 0, cacheWrite: 0, cacheRead: 0, output: 0, usd: 0 }, models = {};
  for (const m of msgs.values()) {
    const u = m.usage, rt = rate(nn(m.model)), n = (v) => Number(v) || 0;
    const cw = n(u.cache_creation_input_tokens), w1 = n(u.cache_creation && u.cache_creation.ephemeral_1h_input_tokens), w5 = cw - w1;
    s.calls++; s.input += n(u.input_tokens); s.cacheWrite += cw; s.cacheRead += n(u.cache_read_input_tokens); s.output += n(u.output_tokens);
    s.usd += (n(u.input_tokens) * rt.input + w5 * rt.cacheWrite5m + w1 * rt.cacheWrite1h + n(u.cache_read_input_tokens) * rt.cacheRead + n(u.output_tokens) * rt.output) / 1e6;
    const mn = nn(m.model); models[mn] = (models[mn] || 0) + 1;
  }
  if (!s.calls) return 'NOUSAGE ' + new Date(t0).toISOString() + ' ~ ' + new Date(t1).toISOString();
  // 작업(J)은 요청처럼 {PC}_{작업 ID} — 서버 자동 기록과 Claude가 직접 부른 기록이 같은 파일이 되어 두 번 세지 않는다
  const name = pcSlug() + '_' + (o.reqId ? o.reqId : /^J\d+$/.test(tag) ? tag : stamp(t1));
  const e = {
    id: name, kind: meta.kind, reqId: meta.reqId, reqType: meta.reqType, team: meta.team || 'cureca', at: iso(t1), from: iso(t0),
    by: meta.by, doneBy: 'Claude', pc: pcName(), fileKey: meta.fileKey, fileName: meta.fileName, page: meta.page, frame: meta.frame, nodeId: meta.nodeId, text: meta.text,
    models, calls: s.calls, input: s.input, cacheWrite: s.cacheWrite, cacheRead: s.cacheRead, output: s.output,
    total: s.input + s.cacheWrite + s.cacheRead + s.output, usd: Math.round(s.usd * 10000) / 10000
  };
  /* 실제 처리 시간 · 감시가 센 일(2026-12-03): from ~ at은 「보류」로 기다린 시간까지 들어 있어 작업 시간을 비교할 수 없었다.
     workMin = 「진행 중」 구간(runs) 합(분), stats = 새 세션 · 큰 대화로 닫음 · 한도 · 오류 횟수(감시가 agentEvent로 요청에 쌓음),
     screens = 고친 프레임 수, case = 요청의 케이스(예상 비용 /api/usage/estimate가 쓴다) */
  // 남길 때 상태(2026-12-04): 사용량은 「진행 중」을 벗어날 때마다(보류 · 완료 · 대기) 다시 남는다 → 사용량 통계 「기록 일시」 아래에 보인다
  const stNow = r ? nn(r.status) : nn(o.status); if (stNow) e.status = stNow;
  e.workMin = Math.round(wins.reduce((a, w) => a + Math.max(0, w[1] - w[0]), 0) / 6000) / 10;
  if (r) {
    if (r.stats) e.stats = r.stats;
    const fr = core.arr(r.frames).length; if (fr) e.screens = fr;
    const cs = caseOf(r); if (cs) e.case = cs;
  }
  core.writeJson(path.join(C.histUsage, name + '.json'), e);
  core.syncWant();
  return `USAGE ${name} calls=${e.calls} input=${e.input} cacheWrite=${e.cacheWrite} cacheRead=${e.cacheRead} output=${e.output} usd=${e.usd}`;
}

module.exports = { record, caseOf, logDir, jsonlFiles, rates, pcName, pcSlug, iso, stamp };
