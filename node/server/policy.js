'use strict';
// 정책 변경 추적(2026-12-07)
//  1) GET /api/policy?id=POL-…[&g=문서]: 정책 하나의 판(깃 기록 + 수정본 메모)마다 머리말 · 규칙 · 절 · 변경 이력 표를 나눠 돌려준다
//     → UX_Guide [변경 내역]이 두 판을 규칙 단위로 비교한다. 같이: 이 정책을 다룬 논의 대상(DS) · 반영 대기(열림 · 끝남) · 화면 · 작업 기록 · 회의록([모아 보기])
//  2) GET /api/policy/stale: 화면(CID)마다 「연결된 정책(cids)이 화면 정의서보다 나중에 뜻이 바뀜」 - 반영 대기에 그 정책 · 그 정책의 DS 항목이 열려 있으면 빼고,
//     [확인함]으로 넘긴 것도 뺀다 → 화면 정의서 · Workbench 표시. POST /api/policy/stale {cid, pol}: [확인함](그 정책 판까지는 이 화면에 영향 없음, config/stale-ok.json 깃 공유)
//  3) 직접 수정 자동 수정본: 채팅 · 작업(논의 대상 답 반영 · plan 작업 등)이 UX 문서 원본을 바로 고치면 수정본 API를 거치지 않아 깃 기록만 남았다.
//     1분마다 원본과 마지막 수정본(없으면 처음 내용 · 깃의 처음 판)을 비교해, 다르고 · 마지막 커밋이 이 PC 것이며 · 2분 넘게 그대로면
//     수정본(rev/{시각}_{PC}, auto:true)을 남긴다. 시각은 그 커밋 시각, 메모는 새로 붙은 「변경 이력」 줄(없으면 바뀐 절 이름)
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const core = require('./core');
const { C } = core;

const POL_ID = /^POL-[A-Z]{3}-\d{3}$/, DS_RE = /\bDS-\d{4}\b/g;
const norm = (t) => String(t == null ? '' : t).replace(/^﻿/, '').replace(/\r\n/g, '\n').replace(/\s+$/, '');
const uniq = (a) => [...new Set(a)];
const relH = (abs) => path.relative(C.histDir, abs).split(path.sep).join('/');
const dirNames = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name); } catch (e) { return []; } };
const fileNames = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }).filter((x) => x.isFile()).map((x) => x.name); } catch (e) { return []; } };
const nn = (x) => (x == null ? '' : String(x));
const p2 = (x) => String(x).padStart(2, '0');
function isoAt(ms) {
  const d = new Date(ms), off = -d.getTimezoneOffset(), s = off >= 0 ? '+' : '-', a = Math.abs(off);
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}${s}${p2(Math.floor(a / 60))}:${p2(a % 60)}`;
}
const stampAt = (ms) => { const d = new Date(ms); return `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`; };

// git(작업 이력 저장소 .history): 출력을 한꺼번에 UTF-8로 읽는다(조각마다 읽으면 한글이 갈라질 수 있다). 실패하면 null
let ENV = null;
function git(args, o) {
  o = o || {};
  return new Promise((res) => {
    try {
      const bin = require('./sync').gitBin(); if (!bin) return res(null);   // 이름만으로 띄우지 않는다(sync.js gitBin)
      execFile(bin, args, { cwd: C.histDir, env: ENV || (ENV = require('./sync').gitEnv()), windowsHide: true, maxBuffer: 256 * 1024 * 1024, encoding: 'buffer', timeout: o.timeout || 60000 },
        (e, out) => res(e ? null : out.toString('utf8')));
    } catch (e) { res(null); }
  });
}
const hasRepo = () => core.exists(path.join(C.histDir, '.git'));

// ── 읽기 ──
function fmParse(t) {
  t = norm(t); const m = /^---\n([\s\S]*?)\n---\n?/.exec(t), fm = {};
  if (m) for (const l of m[1].split('\n')) { const x = /^([A-Za-z_][\w-]*):\s?(.*)$/.exec(l); if (x) fm[x[1]] = x[2].trim(); }
  return { fm, body: m ? t.slice(m[0].length) : t };
}
const listOf = (v) => { v = nn(v).trim(); if (/^\[.*\]$/.test(v)) v = v.slice(1, -1); return v ? v.split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean) : []; };
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((x) => x.trim().replace(/\\\|/g, '|'));
/* 정책 파일 → {fm, title, rules:[{no, text}], secs:[{name, text}](규칙 · 변경 이력 밖), log:[{ver, date, text, why}](변경 이력 표)} */
function parsePol(text) {
  const { fm, body } = fmParse(text), secs = [], rules = [], log = [];
  let cur = null, title = '';
  for (const l of body.split('\n')) {
    const h1 = /^#\s+(.+?)\s*$/.exec(l); if (h1 && !title) { title = h1[1]; continue; }
    const h = /^##\s+(.+?)\s*$/.exec(l);
    if (h) { cur = { name: h[1], lines: [] }; secs.push(cur); continue; }
    if (cur) cur.lines.push(l);
  }
  const out = { fm, title, rules, secs: [], log };
  for (const s of secs) {
    if (/^규칙/.test(s.name)) {
      for (const l of s.lines) { const n = /^(\d+)[.)]\s+(.*)$/.exec(l); if (n) rules.push({ no: +n[1], text: n[2].trim() }); else if (rules.length && l.trim()) rules[rules.length - 1].text += '\n' + l.trim(); }
      if (!rules.length) for (const l of s.lines) { const b = /^[-*]\s+(.*)$/.exec(l); if (b) rules.push({ no: rules.length + 1, text: b[1].trim() }); else if (rules.length && l.trim()) rules[rules.length - 1].text += '\n' + l.trim(); }
    } else if (/^변경\s*이력/.test(s.name)) {
      const rows = s.lines.filter((l) => /^\s*\|/.test(l)), hd = rows.length ? cells(rows[0]).map((x) => x.replace(/\s/g, '')) : [];
      const ix = (re, d) => { const i = hd.findIndex((x) => re.test(x)); return i >= 0 ? i : d; };
      const iv = ix(/^버전/, 0), id = ix(/^날짜/, 1), it = ix(/^내용/, 2), iw = ix(/^근거/, 3);
      for (const r of rows.slice(1)) { if (/^\s*\|[\s:|-]+\|?\s*$/.test(r)) continue; const c = cells(r); if (c.join('').trim()) log.push({ ver: c[iv] || '', date: c[id] || '', text: c[it] || '', why: c[iw] || '' }); }
    } else out.secs.push({ name: s.name, text: s.lines.join('\n').trim() });
  }
  return out;
}

/* 파일 하나의 깃 판들(오래된 것부터): 전체 문맥 diff(-U100000) 한 번으로 판마다 새 내용을 다시 만든다. 그 파일의 마지막 커밋이 같으면 기억한 것 */
const verCache = new Map();
async function gitVersions(rel) {
  const head = await git(['log', '-1', '--format=%H', '--', rel]); if (!head || !head.trim()) return [];
  const c = verCache.get(rel); if (c && c.head === head.trim()) return c.list;
  const out = await git(['log', '--no-merges', '-p', '-U100000', '--no-color', '--no-ext-diff', '--no-renames', '--format=%x01%H%x09%ct%x09%an%x09%s', '--', rel]);
  if (out == null) return [];
  const list = [];
  for (const chunk of out.split('\x01').slice(1)) {
    const nl = chunk.indexOf('\n'), [H, ct, an, subj] = chunk.slice(0, nl < 0 ? chunk.length : nl).split('\t'), body = nl < 0 ? '' : chunk.slice(nl + 1);
    const hi = body.search(/^@@ /m);
    let text;
    if (/^deleted file mode/m.test(hi < 0 ? body : body.slice(0, hi))) text = '';
    else if (hi >= 0) text = body.slice(body.indexOf('\n', hi) + 1).split('\n').filter((l) => l[0] === ' ' || l[0] === '+').map((l) => l.slice(1)).join('\n');
    else continue;
    const pc = (/^history:\s+(.+?)\s+\d{4}-\d\d-\d\d/.exec(subj || '') || [])[1] || '';
    list.push({ hash: H, t: (+ct) * 1000, by: an || '', pc, text });
  }
  list.reverse();
  verCache.set(rel, { head: head.trim(), list });
  return list;
}
/* 문서 폴더의 수정본 기록(rev/*.json) - 만든 뒤 바뀌지 않으니 기억한다(orig 표시만 바뀌는데 여기서는 안 본다) */
const revJsonCache = new Map();
function revJson(p) { if (revJsonCache.has(p)) return revJsonCache.get(p); const j = core.readJson(p); if (j) revJsonCache.set(p, j); return j; }
const snapPath = (rd, rn, file) => (file ? path.join(rd, rn, ...String(file).replace(/\.\.\//g, '_up/').split('/')) : path.join(rd, rn + '.md'));
/* 그 파일의 수정본들(이름 = 시각 순): [{rev, at, by, note, req, jobId, pc, auto}]. file 없음 = 한 파일 문서 */
function fileRevs(rd, file) {
  const out = [], names = fileNames(rd), RW = require('./revwho'), LB = RW.localBy();
  const bases = uniq(names.filter((n) => !/\.check-/.test(n) && !n.startsWith('_') && /\.(json|md)$/i.test(n)).map((n) => n.replace(/\.(json|md)$/i, ''))).sort();
  for (const rn of bases) {
    const j = revJson(path.join(rd, rn + '.json')) || {};
    if (file ? nn(j.file) !== file : (j.file && nn(j.file))) continue;
    if (!core.exists(snapPath(rd, rn, file))) continue;
    out.push({ rev: rn, at: nn(j.at), by: RW.who(j, LB) || nn(j.by), note: nn(j.note), req: nn(j.req), jobId: nn(j.jobId), pc: nn(j.pc), auto: !!j.auto });
  }
  return out;
}

module.exports = function (on, h) {
  /* 수정본이 어디서 생겼나(2026-12-10): Workbench 처리(요청 · 작업 · 화면설계 작업 기록)인지 채팅인지.
     채팅(「이 정책 바꿔줘」 등)으로 고친 것만 UX 문서에 「바뀜」 · 연관 항목 찾기로 알리고, Workbench 처리에서 고친 것은 작업대기로만 넘긴다(ux-docs.md).
     ① 그 시각에 이 PC의 요청 · 작업이 「진행 중」이었으면(runs 구간, 앞 1분 · 뒤 5분 여유) 그 ID
     ② 그 시각 앞뒤 20분 안에 이 PC가 같은 팀 작업 기록(work-logs)을 고쳤으면(채팅으로 하는 화면설계 작업) '작업 기록'
     ③ 아니면 채팅 → {chat:true} */
  h.revOrigin = async function (dd, atMs) {
    const now = Date.now(), M = 60000;
    for (const fp of [C.reqFile, C.jobFile]) {
      for (const it of core.arr((core.readJson(fp) || {}).items)) {
        if (!it) continue;
        const sp = core.arr(it.runs).filter(Boolean).map((r) => [Date.parse(r.from), Date.parse(r.to)]);
        if (it.status === '진행 중' && it.startedAt) sp.push([Date.parse(it.startedAt), now]);
        if (sp.some(([a, b]) => a && b && atMs >= a - M && atMs <= b + 5 * M)) return { work: nn(it.id) };
      }
    }
    const wl = path.join(path.dirname(dd), 'work-logs');
    if (core.exists(wl)) {
      const rel = relH(wl), w = 20 * M;
      const out = await git(['log', '--format=%s', '--since=' + isoAt(atMs - w), '--until=' + isoAt(atMs + w), '--', rel]);
      if (out && out.split('\n').some((s) => s.startsWith(`history: ${C.pcName} `))) return { work: '작업 기록' };
      if (now - atMs < w) { const st = await git(['status', '--porcelain', '--', rel]); if (st && st.trim()) return { work: '작업 기록' }; }
    }
    return { chat: true };
  };
  /* 정책서 문서: g(지금 보는 문서)가 정책서면 그것, 아니면 이 PC가 그 팀에서 적용한 정책서, 없으면 CURECA의 policy, 없으면 kind가 policy인 첫 문서 */
  function policyDoc(T, g) {
    const ok = (id) => id && !/[\\/]|\.\./.test(id) && core.exists(path.join(T.guideRoot, id, 'meta.json'));
    if (ok(g)) return g;
    const raw = core.readJson(T.guideApply) || {};
    for (const k of Object.keys(raw)) { const s = raw[k] && raw[k].docs && raw[k].docs.policy; if (s && ok(nn(s.id))) return nn(s.id); }
    if (ok('policy')) return 'policy';
    for (const n of dirNames(T.guideRoot)) { const m = core.readJson(path.join(T.guideRoot, n, 'meta.json')); if (m && m.kind === 'policy') return n; }
    return '';
  }
  /* 정책서의 파일들 → [{file, abs, id, fm}] (파일 이름 또는 머리말 id가 POL-…인 것) */
  function polFiles(T, doc) {
    const dd = path.join(T.guideRoot, doc), m = core.readJson(path.join(dd, 'meta.json')); if (!m) return { m: null, list: [] };
    const files = m.format === 'files' ? core.arr(m.files).map(String) : [];
    const list = [];
    for (const f of files) {
      if (!/\.md$/i.test(f)) continue;
      const abs = h.origPath(dd, m, f), t = core.readText(abs); if (t == null) continue;
      const { fm } = fmParse(t), id = POL_ID.test(nn(fm.id)) ? nn(fm.id) : path.basename(f, '.md');
      if (POL_ID.test(id)) list.push({ file: f, abs, id, fm });
    }
    return { m, dd, list };
  }
  /* 논의 대상 → [{id, title, status, date, decider, work, cids, policies, linked}] (이 정책이 머리말 policies에 있으면 linked, 본문에만 있으면 아님) */
  function readDs(T) {
    const d = path.join(T.guideRoot, 'discussions'), out = [];
    for (const n of fileNames(d)) {
      if (!/^DS-\d{4}\.md$/.test(n)) continue;
      const t = core.readText(path.join(d, n)) || '', { fm } = fmParse(t);
      out.push({ id: nn(fm.id) || n.slice(0, -3), title: nn(fm.title), status: nn(fm.status).replace(/\s+#.*$/, ''), date: nn(fm.date), decider: nn(fm.decider), work: nn(fm.work), cids: listOf(fm.cids), policies: listOf(fm.policies), text: t });
    }
    return out;
  }
  function pendRows(T) {
    const P = h.pendingPaths(T), out = [];
    for (const [f, closed] of [[P.open, false], [P.closed, true]]) { const t = core.readText(f); if (t != null) for (const r of h.readPendingTable(t)) out.push(Object.assign({ closed }, r)); }
    return out;
  }
  const rowHits = (r, id, dsIds) => r.why.indexOf(id) >= 0 || r.to.indexOf(id) >= 0 || (r.why.match(DS_RE) || []).some((d) => dsIds.includes(d));
  const doneAt = (st) => { const m = /(\d{4})-(\d\d)-(\d\d)/.exec(st || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3], 23, 59, 59).getTime() : 0; };
  /* 화면 정의서의 화면 MD: CID → [{rel, abs, stage, title}] (파일 이름 = CID) */
  function screenFiles(T, sdoc) {
    const by = {};
    if (sdoc) for (const f of h.specFiles(T, sdoc)) {
      const cid = path.basename(f.rel, '.md'), stage = /^(asis|tobe)\//.exec(f.rel); (by[cid] = by[cid] || []).push({ rel: f.rel, abs: f.abs, stage: stage ? stage[1] : '' });
    }
    return by;
  }

  /* ── 화면 뒤처짐(4): 정책 파일마다 「뜻이 바뀐」 마지막 커밋 시각(규칙 · 정의 · 예외 · 다른 절 · 머리말 cids/alerts/data/status/title/menus/replaced_by - 변경 이력 표 · summary · date · version · sources만 바뀐 것은 빼고),
     화면 MD마다 마지막 커밋 시각. 깃 마지막 커밋이 같으면 다시 계산하지 않는다 ── */
  const MEAN_FM = /^(cids|alerts|data|status|title|menus|replaced_by|domain|provisional)$/;
  const meanCache = new Map(), touchCache = new Map();
  async function meanTimes(rel) {   // {파일 경로(.history 기준): 시각 ms}
    const head = await git(['log', '-1', '--format=%H', '--', rel]); if (!head || !head.trim()) return {};
    const c = meanCache.get(rel); if (c && c.head === head.trim()) return c.map;
    const out = await git(['-c', 'core.quotepath=false', 'log', '--no-merges', '-p', '-U100000', '--no-color', '--no-ext-diff', '--no-renames', '--since=365.days', '--format=%x01%ct', '--', rel], { timeout: 120000 });
    const map = {};
    if (out != null) for (const chunk of out.split('\x01').slice(1)) {
      const t = (+chunk.slice(0, chunk.indexOf('\n'))) * 1000;
      for (const part of chunk.split(/^diff --git /m).slice(1)) {
        const fm = /^\+\+\+ b\/(.+)$/m.exec(part) || /^--- a\/(.+)$/m.exec(part); if (!fm) continue;
        const f = fm[1].trim().replace(/^"|"$/g, ''); if (map[f] >= t) continue;
        const hi = part.search(/^@@ /m); if (hi < 0) continue;
        let dash = 0, key = '', head2 = '', mean = false;
        for (const l of part.slice(part.indexOf('\n', hi) + 1).split('\n')) {
          const k = l[0], s = l.slice(1); if (k !== ' ' && k !== '+' && k !== '-') continue;
          if (dash < 2 && /^---\s*$/.test(s)) { if (k !== '-') dash++; continue; }
          if (dash === 1) { const x = /^([A-Za-z_][\w-]*):/.exec(s); if (x) key = x[1]; if (k !== ' ' && MEAN_FM.test(key)) { mean = true; break; } continue; }
          const hh = /^##\s+(.+)$/.exec(s); if (hh) { head2 = hh[1]; if (k !== ' ' && !/^변경\s*이력/.test(head2)) { mean = true; break; } continue; }
          if (k !== ' ' && !/^변경\s*이력/.test(head2) && s.trim()) { mean = true; break; }
        }
        if (mean) map[f] = t;
      }
    }
    meanCache.set(rel, { head: head.trim(), map });
    return map;
  }
  async function touchTimes(rel) {   // {파일 경로: 마지막 커밋 시각 ms}
    const head = await git(['log', '-1', '--format=%H', '--', rel]); if (!head || !head.trim()) return {};
    const c = touchCache.get(rel); if (c && c.head === head.trim()) return c.map;
    const out = await git(['-c', 'core.quotepath=false', 'log', '--no-merges', '--name-only', '--since=365.days', '--format=%x01%ct', '--', rel]);
    const map = {};
    if (out != null) for (const chunk of out.split('\x01').slice(1)) {
      const ls = chunk.split('\n'), t = (+ls[0]) * 1000;
      for (const f of ls.slice(1)) { const x = f.trim(); if (x && !(map[x] >= t)) map[x] = t; }
    }
    touchCache.set(rel, { head: head.trim(), map });
    return map;
  }
  /* 정책 「변경 이력」 표의 줄 → [{day: 'YYYY-MM-DD', cids: [변경 내용이 가리키는 화면 ID …]}] (2026-12-14) */
  const CID_TOK = /\b[TL]I-[A-Z]{3}(?:-[0-9A-Z]+)*\b/g;
  function histRows(text) {
    const out = []; let on = false;
    for (const l of String(text || '').split(/\r?\n/)) {
      const hh = /^##\s+(.+)$/.exec(l); if (hh) { on = /^변경\s*이력/.test(hh[1].trim()); continue; }
      if (!on || !/^\s*\|/.test(l)) continue;
      const d = /(\d{4}-\d\d-\d\d)/.exec(l); if (!d) continue;
      // 「변경 내용」 칸(3번째)만 본다 - 근거 칸의 화면, 「LI-…대로」(따라 고친 기준 화면)는 바뀐 화면이 아니다
      const c = (l.split('|')[3] || '').replace(/\b[TL]I-[A-Z]{3}(?:-[0-9A-Z]+)*\s*대로/g, '');
      out.push({ day: d[1], cids: uniq(c.match(CID_TOK) || []) });
    }
    return out;
  }
  const dayOf = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const cidHit = (tok, cid) => tok === cid || cid.startsWith(tok + '-');
  /* 화면 정의서를 고친 날 이후 변경 이력 줄이 모두 다른 화면만 가리키면 이 화면은 고칠 것 없음 - 화면을 적지 않은 줄(규칙 변경)이 하나라도 있거나 줄을 못 찾으면 알림 */
  function onlyOthers(rows, scrAt, cid) {
    const day = scrAt ? dayOf(scrAt) : '', after = rows.filter((r) => r.day >= day);
    return after.length > 0 && after.every((r) => r.cids.length && !r.cids.some((t) => cidHit(t, cid)));
  }
  const okFile = (T) => path.join(T.hist, 'config', 'stale-ok.json');
  /* {byCid: {CID: [{pol, file, title, polAt, scrAt}]}, pol: {POL: polAt}, doc, spec} */
  async function staleMap(T) {
    const doc = policyDoc(T, ''), sdoc = h.specDoc(T), res = { byCid: {}, pol: {}, doc, spec: sdoc };
    if (!doc || !sdoc || !hasRepo()) return res;
    const P = polFiles(T, doc); if (!P.m) return res;
    const mean = await meanTimes(relH(P.dd)), touch = await touchTimes(relH(path.join(T.guideRoot, sdoc)));
    const scr = screenFiles(T, sdoc), rows = pendRows(T), ds = readDs(T), ok = core.readJson(okFile(T)) || {};
    for (const p of P.list) {
      const polAt = mean[relH(p.abs)] || 0; res.pol[p.id] = polAt; if (!polAt) continue;
      const dsIds = ds.filter((d) => d.policies.includes(p.id)).map((d) => d.id), hr = histRows(core.readText(p.abs));
      for (const cid of listOf(p.fm.cids)) {
        const fl = scr[cid]; if (!fl) continue;   // 화면 정의서에 없는 화면
        let scrAt = 0; for (const f of fl) scrAt = Math.max(scrAt, touch[relH(f.abs)] || 0);
        let open = false;
        for (const r of rows) { if (r.cid !== cid || !rowHits(r, p.id, dsIds)) continue; if (!r.closed) open = true; else scrAt = Math.max(scrAt, doneAt(r.st)); }
        if (open || polAt <= scrAt + 30 * 60000) continue;   // 30분 안: 같은 작업이 화면 · 정책을 차례로 고친 것
        if (onlyOthers(hr, scrAt, cid)) continue;   // 바뀐 내용이 다른 화면 것뿐
        const o = ok[cid + '|' + p.id]; if (o && (Date.parse(o.polAt) || 0) >= polAt) continue;
        (res.byCid[cid] = res.byCid[cid] || []).push({ pol: p.id, file: p.file, title: nn(p.fm.title), polAt: isoAt(polAt), scrAt: scrAt ? isoAt(scrAt) : '' });
      }
    }
    /* 화면 이름 · Figma 위치(Workbench가 프레임과 맞출 때 - /api/backlog와 같은 기준: 머리말 figma: 링크의 파일 키 + 노드 ID) */
    res.screens = {};
    for (const cid of Object.keys(res.byCid)) {
      const fl = scr[cid] || [], f = fl.find((x) => x.stage === 'tobe') || fl[0]; if (!f) continue;
      const hd = h.screenHead(core.readText(f.abs)), fig = nn(hd.fm.figma), nd = /node-id=(\d+)[-:](\d+)/.exec(fig);
      res.screens[cid] = { title: hd.title, fileKey: h.keyOf(fig), nodeId: nd ? `${nd[1]}:${nd[2]}` : '' };
    }
    return res;
  }
  on('GET', '/api/policy/stale', ({ T }) => staleMap(T));
  on('POST', '/api/policy/stale', async ({ req, body, T }) => {
    const b = await body();
    if (!core.canWrite(req, ['guide', 'plan'])) throw new Error(core.roMsg('guide'));
    const cid = nn(b.cid).trim(), pol = nn(b.pol).trim();
    if (!cid || !POL_ID.test(pol)) throw new Error('화면(CID) · 정책 ID가 없습니다.');
    const sm = await staleMap(T), polAt = sm.pol[pol];
    if (!polAt) throw new Error('정책을 찾지 못했습니다: ' + pol);
    const f = okFile(T), ok = core.readJson(f) || {};
    ok[cid + '|' + pol] = { polAt: isoAt(polAt), by: core.meName() || C.pcName, pc: C.pcName, at: core.now() };
    fs.mkdirSync(path.dirname(f), { recursive: true }); core.writeJson(f, ok); core.syncWant();
    return { ok: true };
  });

  /* ── 정책 하나(1 · 3) ── */
  on('GET', '/api/policy', async ({ q, T }) => {
    const id = nn(q.get('id')).trim(); if (!POL_ID.test(id)) throw new Error('정책 ID(POL-…)가 아닙니다: ' + id);
    const doc = policyDoc(T, nn(q.get('g'))); if (!doc) throw new Error('정책서 문서가 없습니다.');
    const P = polFiles(T, doc), p = P.list.find((x) => x.id === id);
    if (!p) throw new Error(`정책서(${doc})에서 ${id}를 찾지 못했습니다.`);
    const rd = path.join(P.dd, 'rev');
    // 판: 깃 기록(내용이 바뀐 커밋마다) + 수정본 메모(같은 내용의 판에 붙임) + 지금 파일
    const gv = hasRepo() ? await gitVersions(relH(p.abs)) : [];
    const vers = gv.map((g) => ({ key: g.hash.slice(0, 10), t: g.t, by: g.by, pc: g.pc, src: 'git', text: g.text }));
    for (const r of fileRevs(rd, p.file)) {
      const rt = Date.parse(r.at) || 0, rn = norm(core.readText(snapPath(rd, r.rev, p.file)));
      let best = null; for (const v of vers) if (!v.rev && norm(v.text) === rn && v.t >= rt - 180000 && (!best || v.t < best.t)) best = v;
      const meta = { rev: r.rev, note: r.note, req: r.req, jobId: r.jobId, auto: r.auto };
      if (best) Object.assign(best, meta, { by: r.by || best.by, pc: r.pc || best.pc });
      else vers.push(Object.assign({ key: r.rev, t: rt, by: r.by, pc: r.pc, src: 'rev', text: core.readText(snapPath(rd, r.rev, p.file)) }, meta));
    }
    if (!vers.length) { const ft = core.readText(h.firstPath(P.dd, P.m, p.file)); if (ft != null) vers.push({ key: '_처음', t: Date.parse(P.m.createdAt) || 0, by: '', pc: '', src: 'first', text: ft }); }
    vers.sort((a, b) => a.t - b.t);
    const cur = core.readText(p.abs);
    if (cur != null) { let mt = 0; try { mt = fs.statSync(p.abs).mtimeMs; } catch (e) {} vers.push({ key: 'now', t: Math.max(mt, vers.length ? vers[vers.length - 1].t + 1 : 0), by: '', pc: '', src: 'now', text: cur }); }
    const list = [];
    for (const v of vers) {
      const pv = list[list.length - 1];
      if (pv && norm(pv.text) === norm(v.text)) { if (v.note && !pv.note) Object.assign(pv, { note: v.note, req: v.req, jobId: v.jobId, rev: v.rev, auto: v.auto }); continue; }
      list.push(v);
    }
    const versions = list.map((v) => Object.assign({ key: v.key, at: v.t ? isoAt(v.t) : '', by: nn(v.by), pc: nn(v.pc), src: v.src, rev: nn(v.rev), note: nn(v.note), req: nn(v.req), jobId: nn(v.jobId), auto: !!v.auto }, parsePol(v.text)));
    // 모아 보기
    const now = versions.length ? versions[versions.length - 1] : parsePol(cur || '');
    const allDs = readDs(T), ds = allDs.filter((d) => d.policies.includes(id) || d.text.indexOf(id) >= 0).map((d) => ({ id: d.id, title: d.title, status: d.status, date: d.date, decider: d.decider, work: d.work, cids: d.cids, linked: d.policies.includes(id) }));
    ds.sort((a, b) => (a.id < b.id ? 1 : -1));
    const dsIds = ds.map((d) => d.id);
    const pending = pendRows(T).filter((r) => rowHits(r, id, dsIds));
    const sdoc = h.specDoc(T), scr = screenFiles(T, sdoc), sm = await staleMap(T);
    const cids = uniq(listOf(now.fm && now.fm.cids).concat(pending.map((r) => r.cid).filter(Boolean)));
    const screens = cids.map((cid) => {
      const fl = scr[cid] || [], f = fl.find((x) => x.stage === 'tobe') || fl[0];
      const hd = f ? h.screenHead(core.readText(f.abs)) : null, st = (sm.byCid[cid] || []).find((x) => x.pol === id);
      return { cid, title: hd ? hd.title : (pending.find((r) => r.cid === cid) || {}).screen || '', file: f ? f.rel : '', stage: f ? f.stage : '', inPolicy: listOf(now.fm && now.fm.cids).includes(cid),
        wait: pending.filter((r) => r.cid === cid && !r.closed && /^대기/.test(r.st)).length, doing: pending.filter((r) => r.cid === cid && !r.closed && !/^대기/.test(r.st)).length,
        done: pending.filter((r) => r.cid === cid && r.closed).length, stale: st || null };
    });
    const wd = path.join(T.guideRoot, 'work-logs'), works = new Set(ds.map((d) => d.work).filter(Boolean)), worklogs = [];
    for (const n of fileNames(wd)) {
      if (!/\.md$/i.test(n) || /^readme\.md$/i.test(n)) continue;
      const nm = n.slice(0, -3), t = core.readText(path.join(wd, n)) || '';
      const why = works.has(nm) ? 'ds' : t.indexOf(id) >= 0 ? 'mention' : dsIds.some((d) => t.indexOf(d) >= 0) ? 'ds-mention' : '';
      if (!why) continue;
      const w = h.readWorkLog(path.join(wd, n)); worklogs.push({ name: w.name, title: w.title, status: w.status, menu: w.menu, started: w.started, requester: w.requester, stageName: w.stageName, why });
    }
    const minutes = [];
    for (const n of fileNames(T.minDir)) {
      if (!/\.md$/i.test(n)) continue;
      const t = core.readText(path.join(T.minDir, n)) || ''; const hit = t.indexOf(id) >= 0 ? [id] : dsIds.filter((d) => t.indexOf(d) >= 0);
      if (!hit.length) continue;
      const { fm } = fmParse(t); minutes.push({ id: nn(fm.id) || n.slice(0, -3), title: nn(fm.title), date: nn(fm.date), hits: hit });
    }
    minutes.sort((a, b) => (a.date < b.date ? 1 : -1));
    return { id, doc, spec: sdoc, file: p.file, title: nn(p.fm.title), versions, ds, pending, screens, worklogs, minutes };
  });

  /* ── 직접 수정 자동 수정본(2) ── */
  function lastRevOf(rd, file) {
    const rs = fileRevs(rd, file); if (!rs.length) return null;
    const r = rs[rs.length - 1]; return Object.assign(r, { text: core.readText(snapPath(rd, r.rev, file)) });
  }
  function revNameAt(rd, ms) { const b = stampAt(ms) + '_' + C.pcSlug; let r = b, k = 1; while (core.exists(path.join(rd, r + '.json')) || core.exists(path.join(rd, r)) || core.exists(path.join(rd, r + '.md'))) r = b + '-' + (++k); return r; }
  /* 메모: 새로 붙은 「변경 이력」 표 줄의 내용(앞 4개), 없으면 바뀐 절 이름 */
  function autoNote(prev, cur, file) {
    const logRows = (t) => { const L = norm(t).split('\n'), i = L.findIndex((l) => /^#{2,3}\s+변경\s*이력/.test(l)); if (i < 0) return []; const out = []; for (let k = i + 1; k < L.length && !/^#{1,3}\s/.test(L[k]); k++) if (/^\s*\|/.test(L[k]) && !/^\s*\|[\s:|-]+\|?\s*$/.test(L[k])) out.push(L[k].trim()); return out.slice(1); };
    const was = new Set(logRows(prev)), add = logRows(cur).filter((r) => !was.has(r)).map((r) => { const c = cells(r); return (c.length >= 3 ? c[2] : c[c.length - 1]) || ''; }).filter(Boolean);
    if (add.length) return '직접 수정(자동 기록): ' + add.slice(0, 4).join(' / ').slice(0, 400);
    const secs = (t) => { const o = {}; let k = '(머리)'; for (const l of norm(t).split('\n')) { const x = /^#{1,3}\s+(.+?)\s*$/.exec(l); if (x) { k = x[1]; continue; } o[k] = (o[k] || '') + l + '\n'; } return o; };
    const a = secs(prev), b = secs(cur), ch = uniq(Object.keys(a).concat(Object.keys(b))).filter((k) => (a[k] || '') !== (b[k] || ''));
    if (/\.(csv|json|tsv)$/i.test(file || '')) return '직접 수정(자동 기록, 채팅 · 작업에서 원본을 바로 고침): 표 내용';
    return '직접 수정(자동 기록, 채팅 · 작업에서 원본을 바로 고침)' + (ch.length ? ': ' + ch.slice(0, 5).join(' · ') + (ch.length > 5 ? ` 외 ${ch.length - 5}곳` : '') : '');
  }
  const seen = new Map();   // 원본 경로 → 확인한 때의 mtime(그 뒤 바뀌지 않았으면 다시 보지 않는다)
  /* 깃 정보는 한 번에(파일마다 부르면 수백 번이라 몇 분 걸렸다): 커밋 전 파일 · 파일마다 마지막 커밋(시각 · 제목) · 처음 넣은 커밋 */
  async function gitCtx() {
    const ps = ['guides', 'teams'].filter((r) => core.exists(path.join(C.histDir, r)));
    if (!ps.length) return null;
    const st = await git(['-c', 'core.quotepath=false', 'status', '--porcelain', '--untracked-files=all', '--', ...ps], { timeout: 120000 }); if (st == null) return null;
    const dirty = new Set(st.split('\n').filter((l) => l.trim()).map((l) => l.slice(3).trim().split(' -> ').pop().replace(/^"|"$/g, '')));
    const lg = await git(['-c', 'core.quotepath=false', 'log', '--no-merges', '--name-only', '--format=%x01%ct%x09%s', '--', ...ps], { timeout: 120000 }); if (lg == null) return null;
    const last = new Map();
    for (const ch of lg.split('\x01').slice(1)) { const ls = ch.split('\n'), [ct, subj] = ls[0].split('\t'); for (const f of ls.slice(1)) { const x = f.trim(); if (x && !last.has(x)) last.set(x, { t: (+ct) * 1000, subj: subj || '' }); } }
    const ad = await git(['-c', 'core.quotepath=false', 'log', '--no-merges', '--diff-filter=A', '--name-only', '--format=%x01%H', '--', ...ps], { timeout: 120000 });
    const added = new Map();
    if (ad != null) for (const ch of ad.split('\x01').slice(1)) { const ls = ch.split('\n'); for (const f of ls.slice(1)) { const x = f.trim(); if (x) added.set(x, ls[0].trim()); } }   // 뒤(오래된 것)가 남는다
    return { dirty, last, added };
  }
  async function autoRevFile(T, dd, m, file, ctx) {
    /* 깃으로 받은 meta.json(files · filesDir)의 경로가 UX 문서 폴더 · rev/ 밖이면(「..\\」 포함) 읽지도 쓰지도 않는다(2026-12-18 보안 점검 3번 F1) */
    if (!h.docPathsOk(T, dd, m, file || '', [{ root: path.join(dd, 'rev'), p: snapPath(path.join(dd, 'rev'), 'x', file) }])) return false;
    const abs = h.origPath(dd, m, file || ''); let st; try { st = fs.statSync(abs); } catch (e) { return false; }
    if (seen.get(abs) === st.mtimeMs) return false;
    const rd = path.join(dd, 'rev'), last = lastRevOf(rd, file), cur = core.readText(abs); if (cur == null) return false;
    const base = last ? last.text : core.readText(h.firstPath(dd, m, file || ''));
    if (base != null && norm(base) === norm(cur)) { seen.set(abs, st.mtimeMs); return false; }
    if (Date.now() - st.mtimeMs < 120000) return false;   // 고치는 중일 수 있다(작업이 여러 번 나눠 고침) - 2분 그대로면 남긴다
    let at = st.mtimeMs, first = null;
    if (ctx.git === undefined) ctx.git = hasRepo() ? await gitCtx() : null;
    const G = ctx.git;
    if (G) {
      const rel = relH(abs);
      if (G.dirty.has(rel)) return false;   // 아직 커밋 전(동기화가 곧 올린다)
      const lc = G.last.get(rel);
      if (!lc || !lc.subj.startsWith(`history: ${C.pcName} `)) { seen.set(abs, st.mtimeMs); return false; }   // 깃에 없거나 다른 PC가 고친 것(그 PC가 남긴다)
      at = lc.t; if (Date.now() - at < 120000) return false;
      if (base == null) {   // 수정본 · 처음 내용이 없는 파일: 깃의 처음 판을 처음 내용으로
        const h0 = G.added.get(rel); if (h0) first = await git(['show', `${h0}:${rel}`]);
        if (first == null || norm(first) === norm(cur)) { seen.set(abs, st.mtimeMs); return false; }
      }
    } else if (hasRepo()) return false;   // 깃을 읽지 못함 - 다음에
    else if (base == null) { seen.set(abs, st.mtimeMs); return false; }
    at = Math.max(at, last ? (Date.parse(last.at) || 0) + 1000 : 0);
    const rn = revNameAt(rd, at), snap = snapPath(rd, rn, file);
    if (first != null) { const fp = h.firstPath(dd, m, file || ''); if (!core.exists(fp)) { fs.mkdirSync(path.dirname(fp), { recursive: true }); core.writeText(fp, first); } }
    fs.mkdirSync(path.dirname(snap), { recursive: true }); core.writeText(snap, cur);
    core.writeJson(path.join(rd, rn + '.json'), { rev: rn, by: core.meName() || C.pcName, at: isoAt(at), note: autoNote(base != null ? base : first, cur, file), base: last ? last.rev : '', pc: C.pcName, req: '', jobId: '', file: file || '', orig: true, auto: true, ...(await h.revOrigin(dd, Math.min(st.mtimeMs, at))) });
    seen.set(abs, st.mtimeMs);
    return true;
  }
  let busy = false;
  async function autoRevOnce(log) {
    if (busy) return; busy = true; let made = 0; const ctx = {};
    try {
      for (const tid of uniq(['cureca'].concat(core.teamIds()))) {
        const T = core.teamCtx(tid); if (!core.exists(T.guideRoot)) continue;
        let G; try { G = h.readGuides(T); } catch (e) { continue; }   // 파일 목록은 화면 UX 문서와 같게(폴더 목록 · asis/tobe 새 파일 포함)
        for (const m of G.items) {
          const name = m.id; if (/^[_.]/.test(name)) continue;
          const dd = path.join(T.guideRoot, name);
          const files = m.format === 'files' ? core.arr(m.fileList).map((f) => String(f.path)).filter((f) => !/^[_.]/.test(path.basename(f))) : [null];
          for (const f of files) { try { if (await autoRevFile(T, dd, m, f, ctx)) made++; } catch (e) { log(`자동 수정본 오류(${name}/${f || ''}): ${e.message}`); } }
        }
      }
    } finally { busy = false; }
    if (made) { core.syncWant(); log(`직접 고친 UX 문서 ${made}건을 수정본으로 남겼습니다(자동).`); }
  }
  h.autoRevStart = (log) => {
    if (C.readonly || C.demo) return;
    const run = () => autoRevOnce(log || (() => {})).catch((e) => log && log('자동 수정본 오류: ' + e.message));
    setTimeout(run, 30000); setInterval(run, 60000);
  };
  h.autoRevOnce = autoRevOnce; h.staleMap = staleMap; h.policyDoc = policyDoc;
};
