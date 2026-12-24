// 옮긴 API 목록: 경로 · 방법마다 처리 함수. 아직 없는 것은 main.js가 501로 답한다
//  처리 함수는 { req, res, q, T(요청의 팀 위치), body(), browser, send, sendJson }를 받아 JSON으로 보낼 값을 돌려준다(직접 보냈으면 undefined)
//  readSafe: --readonly에서도 받는 POST(데이터를 바꾸지 않는 것)
'use strict';
const fs = require('fs');
const path = require('path');
const core = require('./core');
const { C } = core;

const routes = [];
function on(method, p, fn, opts) { routes.push(Object.assign({ method, path: p, fn }, opts || {})); }
function find(p, method) { return routes.find((r) => r.method === method && (r.path === p || (r.path instanceof RegExp && r.path.test(p)))); }

// ── 프로젝트(Figma 파일) ──
const testKey = (k) => /^[A-Za-z0-9]{10,64}$/.test(String(k || ''));
const projDir = (k) => path.join(C.projRoot, k);
const readProj = (k) => core.readJson(path.join(projDir(k), 'project.json'));
// 링크 맨 앞이 Figma 주소여야 한다(2026-11-17 — 예전에는 중간에 figma.com/design/만 있어도 통과해 javascript: 링크도 저장됐다)
const keyOf = (url) => { const m = /^\s*(?:https?:\/\/)?(?:www\.)?figma\.com\/(?:design|file|proto)\/([A-Za-z0-9]+)/i.exec(String(url || '')); return m ? m[1] : ''; };
const workKey = () => keyOf(core.readSetup().figmaUrl);

// GET /api/requests: 수정 요청 목록 파일 그대로(없으면 빈 목록)
on('GET', '/api/requests', ({ res, send }) => {
  const t = core.readText(C.reqFile);
  send(res, 200, 'application/json; charset=utf-8', t != null ? t : '{"version":1,"items":[]}');
});

// GET /api/jobs/wait?key=&kinds=fill,text&sec=25: 그 파일에 그 종류의 「대기」 작업이 생길 때까지 응답을 미뤘다가 {ready:true}, 없으면 sec초 뒤 {ready:false}(2026-11-25).
//  Figma 창이 뒤에 있으면 플러그인의 3초 타이머가 1분에 한 번쯤으로 늦춰져 작업을 1 ~ 2분 늦게 받았다(R002 J207 1분 45초).
//  플러그인은 이 요청을 열어 두고, 답이 오면 바로 그 종류를 가져간다(열어 둔 요청의 답은 타이머처럼 늦춰지지 않게)
on('GET', '/api/jobs/wait', async ({ q, req }) => {
  const key = q.get('key') || '', kinds = String(q.get('kinds') || '').split(',').filter(Boolean), sec = Math.min(55, Math.max(1, parseInt(q.get('sec'), 10) || 25));
  if (!testKey(key) || !kinds.length) throw new Error('key · kinds가 필요합니다.');
  if (String(req.headers.origin) === 'null') { C.pluginSeen = Date.now(); C.pluginKeys = C.pluginKeys || {}; C.pluginKeys[key] = Date.now(); }
  const has = () => core.arr((core.readJson(C.jobFile) || {}).items).some((x) => x && x.fileKey === key && x.status === '대기' && !x.claude && kinds.includes(x.kind));
  const end = Date.now() + sec * 1000;
  let gone = false; req.on('close', () => { gone = true; });
  while (!gone && Date.now() < end) {
    if (has()) return { ready: true };
    if (String(req.headers.origin) === 'null') { C.pluginSeen = Date.now(); C.pluginKeys[key] = Date.now(); }   // 기다리는 동안도 「켜져 있음」
    await new Promise((r) => setTimeout(r, 400));
  }
  return { ready: false };
});

// GET /api/jobs?key=&kind=&status=: 작업 대기열(거르기). pluginSec = 플러그인이 마지막으로 닿은 지 몇 초(아직 옮기지 않아 null)
on('GET', '/api/jobs', ({ q, req }) => {
  // 플러그인이 캡처 작업을 물으면 자동 캡처 목록에서 대기열을 먼저 채운다(writes.js autoFill)
  if (q.get('kind') === 'capture' && String(req.headers.origin) === 'null' && helpers.autoFill) { try { helpers.autoFill(q.get('key')); } catch (e) {} }
  // 어느 파일에 플러그인이 켜져 있는지(파일마다 마지막으로 물은 시각) — 비교 때 ②가 열려 있으면 ②도 읽게(2026-11-17)
  if (String(req.headers.origin) === 'null' && testKey(q.get('key') || '')) { C.pluginKeys = C.pluginKeys || {}; C.pluginKeys[q.get('key')] = Date.now(); }
  const j = core.readJson(C.jobFile) || { version: 0, items: [] };
  let items = core.arr(j.items);
  for (const f of ['key', 'kind', 'status']) { const v = q.get(f); if (v) { const prop = f === 'key' ? 'fileKey' : f; items = items.filter((x) => x && x[prop] === v); } }
  // plugins: 파일 키 → 그 파일 플러그인이 마지막으로 물은 지 몇 초(10분 안의 것만). Workbench 「보내기」에서 ① · ② 플러그인이 켜져 있는지 알릴 때 쓴다
  const plugins = {}; for (const k of Object.keys(C.pluginKeys || {})) { const s = Math.floor((Date.now() - C.pluginKeys[k]) / 1000); if (s < 600) plugins[k] = s; }
  return { version: j.version, items, pluginSec: C.pluginSeen ? Math.floor((Date.now() - C.pluginSeen) / 1000) : null, plugins };
});

// GET /api/projects: 등록된 프로젝트 목록 + 시작 안내 작업 링크의 파일
const catBusy = new Set();   // 토큰으로 목록을 받는 중인 파일(같은 파일을 겹쳐 받지 않게)
const catFail = {};          // 받지 못한 파일 → 다시 해 볼 시각(ms)
on('GET', '/api/projects', ({ T }) => {
  // 지금 팀의 팀 프로젝트는 이 PC에 없으면 바로 등록한다(작업 페이지는 링크의 노드로 처음 정하고, 그 뒤는 담당자가 고른다)
  // 구분별 담당자(2026-12-23): 로그인 계정이 볼 수 없는 구분의 프로젝트는 탭 · 자동 등록 · 프로젝트 목록에서 뺀다
  const vis = core.visibleTeamProjects(T.team), teamItems = vis.map((x) => x.item), steps = vis.map((x) => x.step);
  const hidden = new Set(core.readTeamProjects(T.team).map((x) => x.key).filter((k) => !teamItems.some((y) => y.key === k)));
  for (const tp of teamItems) if (testKey(tp.key) && !readProj(tp.key) && helpers.ensureProj) { try { helpers.ensureProj(tp.key, tp.link); const pj = readProj(tp.key); if (pj && tp.name && !pj.name) { pj.name = tp.name; helpers.saveProj(pj); } } catch (e) {} }
  // 팀 링크 따라가기(2026-11-20): 계정 관리 › 팀 프로젝트의 링크(작업 페이지)가 이 PC에 아직 들어오지 않았으면(처음 · 팀 링크가 바뀜) 이 PC의 작업 페이지도 그 페이지로 바꾼다.
  //  들어온 링크는 project.json teamLink에 남겨, 그 뒤 담당자가 이 PC에서 고른 작업 페이지는 팀 링크가 다시 바뀔 때까지 그대로 둔다.
  //  예전에는 처음 등록할 때만 팀 링크를 써서, 팀 링크를 바꿔도 다른 PC는 예전 작업 페이지 · 목록으로 남았다.
  //  프레임 목록에 그 페이지가 없으면(목록이 예전 것) needCat에 넣어 아래에서 토큰으로 목록을 다시 받고, 받은 뒤 다음 읽기에서 바꾼다(토큰이 없으면 플러그인 · Claude 목록으로)
  const needCat = new Set();
  const nodeOf = (u) => { const m = /[?&]node-id=(\d+)[-:](\d+)/.exec(String(u || '')); return m ? m[1] + ':' + m[2] : ''; };
  if (!C.readonly && helpers.setEditablePage) for (const tp of teamItems) {
    try {
      const tn = nodeOf(tp.link), pj = testKey(tp.key) ? readProj(tp.key) : null;
      if (!tn || !pj || nodeOf(pj.teamLink) === tn) continue;
      if (!helpers.setEditablePage(tp.key, tp.link)) { needCat.add(tp.key); continue; }
      const p2 = readProj(tp.key); p2.link = tp.link; p2.teamLink = tp.link; helpers.saveProj(p2);
      const s = core.readSetup();
      if (keyOf(s.figmaUrl) === tp.key && nodeOf(s.figmaUrl) !== tn) { s.figmaUrl = tp.link; s.updatedAt = core.now(); core.writeJson(C.setupFile, s); }
    } catch (e) {}
  }
  // 프레임 목록이 아직 없거나 팀 링크의 페이지가 없는 팀 프로젝트: Figma 토큰이 있으면 뒤에서 바로 받는다(Workbench가 5초마다 목록을 다시 읽어 저절로 채워짐). 토큰이 없으면 플러그인 · Claude로
  if (!C.readonly && helpers.figmaHasToken && helpers.figmaHasToken() && helpers.figmaCatalog) {
    for (const tp of teamItems) {
      if (!testKey(tp.key) || (core.exists(path.join(projDir(tp.key), 'catalog.json')) && !needCat.has(tp.key)) || catBusy.has(tp.key) || (catFail[tp.key] || 0) > Date.now()) continue;
      // 실패하면(토큰으로 못 보는 파일 · 한도) 10분 동안 다시 받지 않는다(2026-11-17 — 예전에는 5초마다 Figma API를 다시 불렀다)
      //  팀 링크 페이지가 없어 다시 받은 것이면 받은 뒤에도 10분은 다시 받지 않는다(받은 목록에도 그 페이지가 없을 때 5초마다 받지 않게)
      const again = needCat.has(tp.key);
      catBusy.add(tp.key); helpers.figmaCatalog(tp.key).then(() => { if (again) catFail[tp.key] = Date.now() + 10 * 60 * 1000; else delete catFail[tp.key]; }, () => { catFail[tp.key] = Date.now() + 10 * 60 * 1000; }).then(() => catBusy.delete(tp.key));
    }
  }
  const list = [];
  let dirs = []; try { dirs = fs.readdirSync(C.projRoot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name); } catch (e) {}
  for (const d of dirs) {
    const p = readProj(d); if (!p || hidden.has(p.key)) continue;
    let shots = 0; try { shots = fs.readdirSync(path.join(C.projRoot, d, 'shots'), { withFileTypes: true }).filter((x) => x.isFile()).length; } catch (e) {}
    list.push({ key: p.key, name: p.name, link: p.link, editablePageId: p.editablePageId, editablePageName: p.editablePageName, uxGuideLink: p.uxGuideLink,
      hasCatalog: core.exists(path.join(C.projRoot, d, 'catalog.json')), shots, isDefault: p.key === workKey() });
  }
  return { defaultKey: workKey(), workKey: workKey(), projects: list,
    team: { id: T.team, items: teamItems.map((p, i) => ({ key: p.key, name: p.name || '', link: p.link || '', group: core.projGroup(p), step: steps[i] })) } };
});

// GET /api/catalog?key=: 프레임 목록 파일 그대로
on('GET', '/api/catalog', ({ q, res, send, sendJson }) => {
  const key = q.get('key'); if (!testKey(key)) throw new Error('잘못된 파일 키입니다.');
  const f = path.join(projDir(key), 'catalog.json');
  if (!core.exists(f)) return sendJson(res, 404, { error: '이 파일의 프레임 목록이 아직 없습니다.' });
  send(res, 200, 'application/json; charset=utf-8', fs.readFileSync(f));
});

// ── 작업 이력 · 사용량(Read-Hist · Read-Usage) — 한 건 한 파일, 지금 팀 것만(예전 기록 = CURECA) ──
function readDirJson(dir) { return core.listJson(dir).map((n) => core.readJson(path.join(dir, n))).filter((x) => x != null); }
// GET /api/changes?key=: 바뀌었는지만(파일 수정 시각 · 개수) — 화면이 3 ~ 5초마다 큰 목록(이력 140KB · 캡처 목록 180KB · 요청 50KB)을
//  통째로 받던 것을 이것 하나로 묻고, 바뀐 것만 다시 받는다(2026-11-18 audit). 파일을 읽지 않고 stat만 한다
const mt = (f) => { try { return Math.round(fs.statSync(f).mtimeMs); } catch (e) { return 0; } };
on('GET', '/api/changes', ({ q, T }) => {
  const key = q.get('key'), out = { req: mt(C.reqFile), jobs: mt(C.jobFile) };
  let n = 0, m = 0; for (const f of core.listJson(C.histEntries)) { n++; const t = mt(path.join(C.histEntries, f)); if (t > m) m = t; }
  out.hist = n + ':' + m;
  if (testKey(key)) { out.shots = mt(path.join(projDir(key), 'shots_meta.json')); out.cat = mt(path.join(projDir(key), 'catalog.json')); }
  // 플러그인이 마지막으로 닿은 지 몇 초 — 화면이 이 값 하나 때문에 작업 목록(약 40KB)을 30초마다 다시 받지 않게 여기에 싣는다
  out.plugin = C.pluginSeen ? Math.floor((Date.now() - C.pluginSeen) / 1000) : null;
  // 반영 대기(/api/backlog 약 270KB) · 작업 기준(/api/guides 약 66KB)도 1분마다 통째로 받지 않게: 지금 팀 문서 파일의 개수 · 최근 수정 시각
  if (T && T.guideRoot) {
    const sd = specDoc(T); let bn = 0, bm = 0;
    if (sd) for (const f of specFiles(T, sd)) { bn++; const t = mt(f.abs); if (t > bm) bm = t; }
    out.blg = sd + ':' + bn + ':' + bm + ':' + mt(pendingPaths(T).open);
    let gn = 0, gm = mt(T.guideApply);
    for (const d of dirNames(T.guideRoot)) { gn++; const dd = path.join(T.guideRoot, d); for (const f of [path.join(dd, 'meta.json'), path.join(dd, 'rev')]) { const t = mt(f); if (t > gm) gm = t; } }
    out.gd = gn + ':' + gm;
  }
  return out;
});
on('GET', '/api/history', ({ q, T }) => {
  const all = q.get('all') === '1';
  let items = readDirJson(C.histEntries).filter((e) => !core.preReset(e)); if (!all) items = items.filter((e) => core.itemTeam(e) === T.team);
  const st = core.readJson(C.syncStat);
  // 고유 ID(PC 코드 + 요청 번호, 2026-11-27): 기록에 없으면(예전 기록) 그 PC의 코드로. 코드를 아직 모르는 PC(예전 버전)는 비워 둔다
  core.pcCode(); const codes = core.pcCodes();
  for (const e of items) if (e.kind === 'request' && !e.uid && e.reqId) e.uid = core.reqUid(String(e.id || '').replace(/_R\d+$/, ''), e.reqId, codes);
  return { pc: C.pcName, pcSlug: C.pcSlug, pcCode: core.pcCode(), team: all ? '' : T.team, syncing: !!(st && st.busy) || !!(helpers.isLoginOpen && helpers.isLoginOpen()), sync: st, items, ...(all ? {} : specScreens(T)) };
});
/* 화면 정의서의 화면 ID → 화면명 · 메뉴(폴더)와 메뉴 순서(meta.menuOrder)(2026-12-17, 변경 이력 「메뉴」 고르기). tobe를 먼저, 1분 동안 다시 읽지 않는다 */
const SCR_CACHE = {};
function specScreens(T) {
  const id = specDoc(T); if (!id) return {};
  const k = T.team + '|' + id, c = SCR_CACHE[k]; if (c && Date.now() - c.at < 60000) return c.v;
  const map = {}, tobe = {}, menu = {};
  for (const f of specFiles(T, id)) {
    const cid = path.basename(f.rel, '.md'), tb = /^tobe\//.test(f.rel); if (map[cid] && tobe[cid] && !tb) continue;
    const h = screenHead(core.readText(f.abs)), id2 = String(h.fm.cid || cid); map[id2] = h.title; tobe[cid] = tb;
    const parts = f.rel.replace(/\\/g, '/').split('/'); if (parts.length >= 3) menu[id2] = parts[parts.length - 2];
  }
  const meta = core.readJson(path.join(T.guideRoot, id, 'meta.json')) || {};
  const v = { screens: map, screenMenu: menu, menuOrder: Array.isArray(meta.menuOrder) ? meta.menuOrder : [] };
  SCR_CACHE[k] = { at: Date.now(), v }; return v;
}
/* 케이스 채우기(2026-12-07): 기록에 case가 없으면(12-07 전 기록 · 다른 PC 예전 버전) 같은 이름의 작업 이력 note 첫 줄에서 읽는다(usage.js caseOf).
   요청 유형이 비었거나 「요청」뿐이면 케이스 이름으로(사용량 통계 요청 유형 · 유형순) */
const CASE_NAME = { 1: 'Case 1 · 부분 수정', 2: 'Case 2 · 신규 화면', 3: 'Case 3 · 다시 그리기' };
function usageEntry(u) { const id = String(u.id); return core.readJson(path.join(C.histEntries, id + '.json')) || core.readJson(path.join(C.histEntries, id.replace(/^([^_]+)_/, '$1-local_') + '.json')); }
function fillCase(items) {
  const { caseOf } = require('./usage');
  for (const u of items) {
    if (!u.reqId) continue;
    if (!u.case) { const c = caseOf(usageEntry(u)); if (c) u.case = c; }
    if (u.case && (!u.reqType || String(u.reqType).trim() === '요청')) u.reqType = CASE_NAME[u.case] || u.reqType;
  }
  return items;
}
on('GET', '/api/usage', ({ T }) => {
  const items = fillCase(readDirJson(C.histUsage).filter((u) => core.itemTeam(u) === T.team));
  // 요청 유형: 기록에 없으면(예전 기록) 같은 이름의 작업 이력에서
  //  예전 맥 기록은 이름에서 .local이 빠져 있어(mac-book_R001 ↔ 작업 이력 mac-book-local_R001) 그 이름으로도 찾는다
  // 고유 ID(2026-12-09): 사용량 기록에는 uid가 없어 「R015」만 보여 어느 PC 요청인지 몰랐다(변경 이력은 「HVT8-R015」).
  //  같은 이름의 작업 이력 uid를 쓰고, 없으면 그 이력(없으면 기록) 이름의 PC로 /api/history와 같게 만든다
  core.pcCode(); const codes = core.pcCodes();
  for (const u of items) {
    if (!u.reqId) continue;
    const need = !u.reqType || !u.uid; if (!need) continue;
    const id = String(u.id), lid = id.replace(/^([^_]+)_/, '$1-local_');
    let e = core.readJson(path.join(C.histEntries, id + '.json')), eid = id;
    if (!e) { e = core.readJson(path.join(C.histEntries, lid + '.json')); if (e) eid = lid; }
    if (!u.reqType) u.reqType = e && e.type ? String(e.type) : '';
    if (!u.uid) u.uid = (e && e.uid ? String(e.uid) : '') || core.reqUid(eid.replace(/_R\d+$/, ''), String(u.reqId), codes);
  }
  return { pc: C.pcName, pcSlug: C.pcSlug, pricing: core.readJson(path.join(C.root, 'workbench', 'pricing.json')), items };
});
/* 예상 비용(2026-12-03): GET /api/usage/estimate?screens=&case= → 화면당 비용 · 처리 시간 중간값 × 화면 수(이 팀 기록).
   기록에 screens(고친 프레임 수) · workMin이 있는 요청만 쓴다(12-03부터 쌓임). 같은 케이스가 5건 미만이면 케이스를 가리지 않고, 그래도 5건 미만이면 기본값
   (12-03 분석: 다시 그리기(케이스 3) 화면당 약 $6.5, 그 밖 약 $3, 화면당 약 15분 - 거친 값이라 「기록 부족」으로 알린다) */
on('GET', '/api/usage/estimate', ({ q, T }) => {
  const screens = Math.max(1, Math.min(200, parseInt(q.get('screens'), 10) || 1)), cs = String(q.get('case') || '');
  const med = (a) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const all = fillCase(readDirJson(C.histUsage).filter((u) => core.itemTeam(u) === T.team && u.reqId && +u.screens > 0 && +u.usd > 0));
  let base = cs ? all.filter((u) => String(u.case || '') === cs) : all, by = cs ? 'case' : 'all';
  if (base.length < 5) { base = all; by = 'all'; }
  let usdPer, minPer, src;
  if (base.length >= 5) { usdPer = med(base.map((u) => u.usd / u.screens)); minPer = med(base.filter((u) => u.workMin != null).map((u) => u.workMin / u.screens)) || 15; src = by === 'case' ? `케이스 ${cs} 기록 ${base.length}건` : `이 팀 기록 ${base.length}건`; }
  else { usdPer = cs === '3' ? 6.5 : 3; minPer = 15; src = '기록 부족 - 기본값(12-03 분석)'; }
  return { screens, case: cs, usdPerScreen: Math.round(usdPer * 100) / 100, usd: Math.round(usdPer * screens), minutes: Math.round(minPer * screens), basis: src, samples: base.length };
});

// ── 프로토타입(이 PC에만) + 갱신 필요(stale): 맞춘 뒤(syncedAt) Figma에서 고쳐진 프레임(editAt) · 완료 요청이 실제로 고친 프레임 ──
// PowerShell Sort-Object -Descending과 같은 순서: 큰 값이 먼저, 값이 같으면 원래(폴더) 순서 그대로(안정 정렬)
const sortDescPS = (list, f) => list.slice().sort((a, b) => { const x = f(a), y = f(b); return x < y ? 1 : x > y ? -1 : 0; });
const tms = (s) => { const t = Date.parse(String(s || '')); return isNaN(t) ? null : t; };
// 프로토타입 페이지: meta.page.id(페이지 단위로 만든 것), 없으면 프로토타입 화면이 들어 있는 catalog 페이지들
function protoPageIds(m, cat) {
  const pages = core.arr(cat && cat.pages);
  if (m.page && m.page.id && pages.some((p) => p && p.id === String(m.page.id))) return [String(m.page.id)];
  const mine = new Set(core.arr(m.frames).filter(Boolean).map((f) => String(f.nodeId)));
  return pages.filter((p) => p && core.arr(p.frames).some((f) => f && mine.has(String(f[0])))).map((p) => String(p.id));
}
// 프로토타입 화면이 모두 섹션 안에 있으면(목록 행 [7] = 섹션 id, 토큰 목록) 그 섹션들로 좁힌다 — 한 페이지에 다른 화면(매뉴얼 등)이 함께 있어도 괜히 「추가됨」이 뜨지 않게
function protoSecIds(m, cat) {
  const mine = new Set(core.arr(m.frames).filter(Boolean).map((f) => String(f.nodeId))), secs = new Set(); let all = true, n = 0;
  for (const p of core.arr(cat && cat.pages)) for (const f of core.arr(p && p.frames)) if (f && mine.has(String(f[0]))) { n++; if (f[7]) secs.add(String(f[7])); else all = false; }
  return n && all ? [...secs] : [];
}
// 그 페이지들(섹션을 주면 그 섹션 안만)의 지금 프레임 { id: 이름 } — 아직 모르는 페이지(frames: null)가 있으면 null
function protoPageNow(cat, pids, secs) {
  const out = {}, sec = secs && secs.length ? new Set(secs.map(String)) : null;
  for (const pid of pids) { const p = core.arr(cat && cat.pages).find((x) => x && String(x.id) === pid); if (!p || !Array.isArray(p.frames)) return null; for (const f of p.frames) if (f && (!sec || sec.has(String(f[7] || '')))) out[String(f[0])] = String(f[1] || ''); }
  return out;
}
// 프로토타입을 만들거나 맞출 때의 그 페이지 프레임 목록을 meta.pageFrames {at, pages, secs, ids}에 남긴다(작업 완료 때 · 처음 볼 때)
function protoSnapshot(dir) {
  const mf = path.join(C.protoRoot, dir, 'meta.json'), m = core.readJson(mf); if (!m || !m.fileKey) return null;
  const cat = core.readJson(path.join(projDir(String(m.fileKey)), 'catalog.json')); if (!cat) return null;
  const pids = protoPageIds(m, cat), secs = m.page && m.page.id ? [] : protoSecIds(m, cat);   // 페이지 단위로 만든 것은 페이지 전체
  const now = pids.length ? protoPageNow(cat, pids, secs) : null; if (!now) return null;
  m.pageFrames = { at: core.now(), pages: pids, secs, ids: Object.keys(now) };
  core.writeJson(mf, m); return m.pageFrames;
}
function protoPageDiff(dir, m, stale) {
  const cat = core.readJson(path.join(projDir(String(m.fileKey || '')), 'catalog.json')); if (!cat) return;
  let snap = m.pageFrames;
  if (!snap || !Array.isArray(snap.ids)) { snap = protoSnapshot(dir); if (snap) m.pageFrames = snap; return; }   // 처음 보는 예전 프로토타입: 지금 목록을 기준으로
  const now = protoPageNow(cat, core.arr(snap.pages).map(String), core.arr(snap.secs)); if (!now) return;
  const was = new Set(snap.ids.map(String)), mine = new Set(core.arr(m.frames).filter(Boolean).map((f) => String(f.nodeId)));
  const at = String(cat.savedAt || '');
  for (const id of Object.keys(now)) if (!was.has(id) && !mine.has(id)) stale.push({ nodeId: id, name: now[id], why: '화면 추가됨', at, add: true });
  // 없어짐: 프로토타입 화면이 카탈로그 어디에도 없을 때(다른 페이지로 옮긴 것은 그대로)
  const all = new Set(); for (const p of core.arr(cat.pages)) for (const f of core.arr(p && p.frames)) if (f) all.add(String(f[0]));
  for (const f of core.arr(m.frames)) if (f && !all.has(String(f.nodeId)) && !stale.some((s) => s.nodeId === String(f.nodeId))) stale.push({ nodeId: String(f.nodeId), name: String(f.name || ''), why: '화면 없어짐', at, gone: true });
}
/* 프로토타입 화면에 걸린 UX 문서 수정본(2026-12-10): 화면(CID) 화면 정의서 파일 + 그 화면 머리말 policies의 정책 파일.
   수정본 파일 이름(확장자 뺀 것)이 CID · 정책 ID라 문서 종류와 상관없이 이름으로 잇는다. 30초 동안은 다시 읽지 않는다 */
let protoDocMemo = null;
function protoDocIdx(T) {
  if (protoDocMemo && protoDocMemo.team === T.team && Date.now() - protoDocMemo.t < 30000) return protoDocMemo;
  const revs = {}, pols = {};
  for (const name of dirNames(T.guideRoot)) {
    if (/^[_.]/.test(name)) continue;
    const m = core.readJson(path.join(T.guideRoot, name, 'meta.json')); if (!m) continue;
    const rd = path.join(T.guideRoot, name, 'rev');
    for (const n of fileNames(rd)) {
      if (!/\.json$/i.test(n) || /\.check-/.test(n) || n.startsWith('_')) continue;
      const info = revInfo(path.join(rd, n)); if (!info || !info.file) continue;
      const key = path.basename(String(info.file)).replace(/\.(md|csv)$/i, '');
      (revs[key] = revs[key] || []).push({ doc: name, docTitle: String(m.title || name), rev: n.slice(0, -5), at: String(info.at || ''), by: String(info.by || ''), note: String(info.note || '').slice(0, 300), file: String(info.file) });
    }
  }
  const sd = specDoc(T);
  if (sd) for (const f of specFiles(T, sd)) {
    const t = core.readText(f.abs) || '', fm = /^---\n([\s\S]*?)\n---/.exec(t.replace(/^﻿/, '').replace(/\r\n/g, '\n'));
    const pl = fm && /^policies:\s*\[(.*)\]\s*$/m.exec(fm[1]);
    if (pl) pols[path.basename(f.rel, '.md')] = pl[1].split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
  }
  protoDocMemo = { team: T.team, t: Date.now(), revs, pols };
  return protoDocMemo;
}
// 프레임 이름의 첫 낱말이 CID(예: 「LI-TSS-CMP-01」, 「LI-TSS-CMP-01_Case」)
const frameCid = (nm) => String(nm || '').trim().split(/[\s_(]/)[0];
on('GET', '/api/prototypes', ({ T }) => {
  const list = []; let dirs = []; let DI = null;
  try { dirs = fs.readdirSync(C.protoRoot, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name); } catch (e) { return { items: [] }; }
  const hist = readDirJson(C.histEntries).filter((e) => !core.preReset(e) && e.kind === 'request' && e.status === '완료');
  const shotMeta = {};
  for (const d of dirs) {
    const m = core.readJson(path.join(C.protoRoot, d, 'meta.json')); if (!m) continue;
    const k = String(m.fileKey || '');
    if (k && !(k in shotMeta)) shotMeta[k] = core.readJson(path.join(projDir(k), 'shots_meta.json'));
    const since0 = tms(m.syncedAt) ?? -Infinity, stale = [];
    for (const fr of core.arr(m.frames)) {
      if (!fr) continue; let why = '', at = '';
      // 화면마다 맞춘 시각(2026-12-04): 「선택한 것만 반영」은 고른 화면만 frames[].syncedAt을 바꾼다(writes.js) → 고르지 않은 화면의 「갱신 필요」는 남는다
      const since = Math.max(since0, tms(fr.syncedAt) ?? -Infinity);
      const s = shotMeta[k] ? shotMeta[k][fr.nodeId] : null;
      if (s && s.editAt && (tms(s.editAt) ?? -Infinity) > since) { why = 'Figma에서 고쳐짐'; at = String(s.editAt); }
      const h = hist.find((e) => {
        if (String(e.fileKey || '') !== k) return false;
        const fs2 = core.arr(e.frames).filter((x) => x && x.nodeId).map((x) => String(x.nodeId));
        if (!(fs2.length ? fs2.includes(String(fr.nodeId)) : e.nodeId === fr.nodeId)) return false;
        return (tms(e.at) ?? -Infinity) > since;
      });
      if (h) { why = `${h.by == null ? '' : h.by} ${h.reqId == null ? '' : h.reqId} 수정 완료`; at = String(h.at); }
      if (why) stale.push({ nodeId: fr.nodeId, name: fr.name, why, at });
      // UX 문서 바뀜(2026-12-10): 맞춘 뒤(만든 뒤) 그 화면의 화면 정의서 · 연결 정책이 고쳐졌으면. 무시 · 반영은 key(doc:{nodeId})로 Figma 항목과 따로
      if (fr.role !== 'ref') {
        if (!DI) { try { DI = protoDocIdx(T); } catch (e) { DI = { revs: {}, pols: {} }; } }
        const cid = frameCid(fr.name), dsince = Math.max(since, tms(m.createdAt) ?? -Infinity);
        const ds = [cid].concat(DI.pols[cid] || []).flatMap((k) => DI.revs[k] || []).filter((r) => (tms(r.at) ?? -Infinity) > dsince).sort((a, b) => (a.at < b.at ? 1 : -1));
        if (cid && ds.length) stale.push({ nodeId: fr.nodeId, key: 'doc:' + fr.nodeId, name: fr.name, why: 'UX 문서 바뀜 ' + ds.length + '건', at: ds[0].at, doc: true, docs: ds.slice(0, 8) });
      }
    }
    // 화면 추가됨 · 없어짐(2026-11-13): 규칙이 바뀌면 Figma에 화면이 생기거나 없어진다. 프로토타입 페이지의 프레임 목록(catalog)을 맞춘 때의 목록(pageFrames)과 견준다
    try { protoPageDiff(d, m, stale); } catch (e) {}
    // 무시한 항목(화면에서 [선택한 것 무시]): 고쳐짐 · 수정 완료는 무시한 뒤 다시 바뀌면 다시 뜬다, 없어짐은 계속 무시. 추가됨은 기준 목록(pageFrames)에 넣어 처리
    const ig = m.ignore && typeof m.ignore === 'object' ? m.ignore : {};
    m.stale = stale.filter((s) => { const g = ig[s.key || s.nodeId]; if (!g) return true; if (s.gone) return !g.gone; return !g.at || (tms(s.at) ?? Infinity) > (tms(g.at) ?? -Infinity); });
    m.dir = 'prototypes/' + d; list.push(m);
  }
  // 팀에 공유한 프로토타입(2026-11-30): .history/prototypes/{PC}--{id}/ (share.json {srcId, pc, pcSlug, by, team, at}). 같은 팀 것만.
  //  내 PC가 공유한 것은 내 목록 항목에 shared를 붙이고(따로 보이지 않게), 다른 PC 것은 보기 전용 항목으로 더한다
  const sroot = path.join(C.histDir, 'prototypes'); let sdirs = [];
  try { sdirs = fs.readdirSync(sroot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name); } catch (e) {}
  for (const sd of sdirs) {
    const sh = core.readJson(path.join(sroot, sd, 'share.json')), m = core.readJson(path.join(sroot, sd, 'meta.json')); if (!sh || !m) continue;
    // 내가 공유한 것은 팀과 상관없이 내 항목에 표시(2026-12-04): 다른 팀을 보면 「미공유」로 보여 [팀에 공유]가 몰래 공유를 그 팀으로 옮겼다(프로토타입은 팀과 상관없음 - dev.md)
    const shTeam = String(sh.team || 'cureca'), tm = core.readTeams().find((t) => String(t.id) === shTeam);
    const info = { id: sd, by: String(sh.by || ''), pc: String(sh.pc || ''), at: String(sh.at || ''), team: shTeam, teamName: tm ? String(tm.name || shTeam) : shTeam, here: shTeam === T.team };
    if (sh.pcSlug !== C.pcSlug && shTeam !== T.team) continue;
    if (sh.pcSlug === C.pcSlug) { const mine = list.find((x) => x.id === sh.srcId); if (mine) { mine.shared = Object.assign(info, { mine: true, outdated: String(mine.updatedAt || '') > info.at }); continue; } }
    m.id = 'shared--' + sd; m.dir = '.history/prototypes/' + sd; m.stale = []; m.shared = Object.assign(info, { mine: false }); m.readonly = true;
    list.push(m);
  }
  return { items: sortDescPS(list, (x) => String(x.updatedAt || '')) };
});

// ── 회의록(Read-Minute · Read-Notes · Note-Key) — {팀}/minutes/{id}.md, 각자 작성 {id}.notes/{작성자}.md ──
function readMinute(f) {
  let t = core.readText(f); if (t == null) return null; t = t.replace(/\r\n/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(t); if (!m) return null;
  const o = {};
  for (const l of m[1].split('\n')) { const k = /^([A-Za-z]+):\s?(.*)$/.exec(l); if (k) o[k[1]] = k[2].trim(); }
  if (!o.id) o.id = path.basename(f, path.extname(f));
  o.body = t.slice(m[0].length).replace(/\s+$/, '');
  return o;
}
function readNotes(minDir, id) {
  const nd = path.join(minDir, id + '.notes'); let names = [];
  try { names = fs.readdirSync(nd).filter((n) => n.toLowerCase().endsWith('.md')); } catch (e) { return []; }
  return names.map((n) => { const x = readMinute(path.join(nd, n)); return x ? { author: String(x.author || ''), authorId: x.authorId ? String(x.authorId) : path.basename(n, '.md'), updatedAt: String(x.updatedAt || ''), body: String(x.body || '') } : null; })
    .filter(Boolean).sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
}
function noteKey() { const u = core.currentUser(); return u && u.id ? String(u.id).toLowerCase() : C.pcSlug; }
on('GET', '/api/minutes', ({ T }) => {
  let names = []; try { names = fs.readdirSync(T.minDir).filter((n) => n.toLowerCase().endsWith('.md')); } catch (e) {}
  const list = names.map((n) => { const m = readMinute(path.join(T.minDir, n)); if (m) m.notes = readNotes(T.minDir, String(m.id)); return m; }).filter(Boolean);
  // hub: 팀이 회의록을 보낼 BREX Hub 프로젝트({팀}/config/hub.json {base, project, by, at}, 2026-12-08)
  //  깃으로 온 값이라 읽을 때도 주소 모양을 본다(2026-12-22 보안 점검 5번 F26: javascript: 주소면 Workbench 화면에서 스크립트가 돌았다)
  let hb = core.readJson(path.join(T.hist, 'config', 'hub.json'));
  if (hb && !(/^https:\/\/(brex\.kr\/hub\/?|script\.google\.com\/(a\/macros\/[A-Za-z0-9.-]+\/s|macros\/s)\/[A-Za-z0-9_-]+\/exec)$/.test(String(hb.base || '')) && /^(PRJ|SPC)-[A-Za-z0-9_-]{4,40}$/.test(String(hb.project || '')))) hb = null;
  return { items: sortDescPS(list, (x) => String(x.date || '')), me: noteKey(), hub: hb && hb.base && hb.project ? { base: String(hb.base), project: String(hb.project), by: String(hb.by || ''), at: String(hb.at || '') } : null };
});

// ── 일정 연결(Sheet-Conf) — 비밀값(token · 웹 앱 주소)은 내보내지 않는다. Azure 토큰은 이 PC에 있는지만 ──
on('GET', '/api/sheet/push-body', ({ req, q, T }) => {
  if (!core.canWrite(req, ['plan'])) return { due: false, reason: 'perm' };
  return pushForBrowser(T, q.get('force') === '1');
});
on('GET', '/api/sheet', ({ req, T }) => {
  const cf = core.readJson(T.sheetConf) || {};
  const prov = cf.provider === 'azure' ? 'azure' : 'google';
  const pat = core.readJson(path.join(C.setupDir, 'azure_pat.json')) || {};
  const sh = prov === 'azure' ? core.readJson(path.join(path.dirname(T.sheetConf), 'azure_shared.json')) : null;   // 팀 공유 일정 사본(토큰 없는 PC가 볼 것)
  return { provider: prov, azure: cf.azure === undefined ? null : cf.azure, azurePat: !!String(pat[T.team] || ''), azureShared: sh && sh.data ? { at: sh.at, pc: sh.pc, by: sh.by } : null,
    configured: prov === 'azure' ? !!(cf.azure && cf.azure.org && cf.azure.project) : !!(cf.webapp && cf.token),
    sheetUrl: String(cf.sheetUrl || ''), wbsGid: String(cf.wbsGid || ''), minutes: String(cf.minutes || ''), cols: cf.cols === undefined ? null : cf.cols,
    by: String(cf.by || ''), at: String(cf.at || ''), canWrite: core.canWrite(req, ['plan']),
    // 시트로 보내기(2026-12-21): 비밀값은 내보내지 않고 넣었는지만. last = 이 PC가 마지막으로 보낸 결과
    push: cf.push ? { sheetUrl: String(cf.push.sheetUrl || ''), gid: String(cf.push.gid || ''), webapp: String(cf.push.webapp || ''), token: !!cf.push.token, last: (core.readJson(pushState()) || {})[T.team] || null } : null };
});

// ── UX 문서(Read-Guides · Applied-Docs · Fill-Applied · Apply-Keys) ──
//  문서 = {팀}/guides/{id}/meta.json. 수정본 rev/{시각}_{PC}.md(+ .json), 파일형(format 'files')은 rev/{rev}/{파일}. 가장 최근 수정본이 지금 내용
//  작업 기준(이 PC만) = workbench/guide_apply(.{팀}).json, 아직 없는 파일은 시작 안내 파일(없으면 가장 최근 적용)의 문서로 채운다(filled)
const dirNames = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name); } catch (e) { return []; } };
const fileNames = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }).filter((x) => x.isFile()).map((x) => x.name); } catch (e) { return []; } };
// PowerShell 기본 정렬(대소문자 무시)과 같게
const ciSort = (a) => a.slice().sort((x, y) => { const X = x.toLowerCase(), Y = y.toLowerCase(); return X < Y ? -1 : X > Y ? 1 : 0; });
function applyKeys(extra) {
  const ks = []; const wk = workKey(); if (testKey(wk)) ks.push(wk);
  for (const d of dirNames(C.projRoot)) if (testKey(d) && core.exists(path.join(C.projRoot, d, 'project.json')) && !ks.includes(d)) ks.push(d);
  if (testKey(extra) && !ks.includes(extra)) ks.push(extra);
  return ks;
}
function appliedDocs(e) {
  const d = {}; if (!e) return d;
  if (e.docs) { for (const k of Object.keys(e.docs)) { const v = e.docs[k]; if (v && v.id) d[k] = v; } }
  else if (e.guideId) d.guide = { id: String(e.guideId), by: String(e.by || ''), at: String(e.at || '') };
  return d;
}
// 작업 기준(이 PC만): 카테고리마다 하나를 [적용]하면 이 PC의 모든 Figma 파일에 같이 쓴다(아직 없는 파일은 채워 준다, filled:true).
//  UX가이드도 같다(2026-11-20 — 11-12부터 파일마다 고르던 것을 하나로). 예전에 파일마다 다르게 적용한 것은 읽을 때 가장 최근에 적용한 것으로 맞춘다
function fillApplied(applied) {
  const best = {};   // 카테고리마다 가장 최근에 적용한 것(같으면 작업 링크 파일 것)
  const wk = workKey(), keys = applyKeys('').filter((k) => applied[k]);   // 지금 등록된 파일만 본다(지운 프로젝트에 남은 옛 적용이 되살아나지 않게). 작업 링크 파일이 맨 앞
  for (const k of keys) { const d = appliedDocs(applied[k]); for (const t of Object.keys(d)) if (!best[t] || String(d[t].at || '') > String(best[t].at || '')) best[t] = d[t]; }
  if (!Object.keys(best).length) return applied;
  const src = applied[wk] && Object.keys(appliedDocs(applied[wk])).length ? applied[wk] : keys.map((k) => applied[k]).filter(Boolean).sort((x, y) => String(y.at || '').localeCompare(String(x.at || '')))[0] || {};
  for (const k of applyKeys('')) {
    const docs = appliedDocs(applied[k]); let n = 0;
    for (const t of Object.keys(best)) if (!docs[t] || docs[t].id !== best[t].id) { docs[t] = best[t]; n++; }
    if (!n && Object.prototype.hasOwnProperty.call(applied, k)) continue;
    const g = docs.guide;
    applied[k] = { fileKey: k, guideId: g ? String(g.id) : '', by: String(src.by || ''), pc: String(src.pc || ''), at: String(src.at || ''), docs, filled: true };
  }
  return applied;
}
/* 「지금 내용」 = 원본 파일(2026-11-13~): 한 파일 문서는 guide.md, 여러 파일 문서는 meta.files의 그 파일(filesDir 아래).
   수정본(rev/)은 고친 기록(이력)으로만 남는다. 고칠 때마다 서버가 원본도 새 내용으로 바꾸고 수정본 정보에 orig:true를 적는다.
   예전 버전 PC가 수정본만 쓴 경우(orig 없음)는 읽을 때 그 수정본을 원본으로 옮겨 맞춘다(한 번만, 깃으로 공유) */
/* 한 파일 문서의 본문 파일 이름: meta.main(알아보기 쉬운 이름, 예 「STAgora 작업규칙.md」), 없으면 예전 이름 guide.md */
const mainName = (m) => (m && typeof m.main === 'string' && /^[^\/\\]+\.md$/i.test(m.main) ? m.main : 'guide.md');
function origPath(dd, m, file) {
  if (m.format !== 'files') return path.join(dd, mainName(m));
  const fdir = Object.prototype.hasOwnProperty.call(m, 'filesDir') ? String(m.filesDir == null ? '' : m.filesDir) : 'files';
  return path.join(dd, ...(fdir ? fdir.split('/') : []), ...String(file).split('/'));
}
/* 처음 내용 보관: 원본을 처음 덮어쓰기 전에 그때 내용을 rev/_처음.md(여러 파일 문서는 rev/_처음/{파일})로 남긴다 —
   변경이력의 「바뀐 부분」 · 항목별 작성일이 처음 내용과 수정본을 비교하므로 */
const FIRST = '_처음';
function firstPath(dd, m, file) { return m.format !== 'files' ? path.join(dd, 'rev', FIRST + '.md') : path.join(dd, 'rev', FIRST, ...String(file).replace(/\.\.\//g, '_up/').split('/')); }
function keepFirst(dd, m, file) {
  const fp = firstPath(dd, m, file); if (core.exists(fp)) return;
  const cur = core.readText(origPath(dd, m, file)); if (cur == null) return;
  fs.mkdirSync(path.dirname(fp), { recursive: true }); core.writeText(fp, cur);
}
/* 깃으로 받은 문서 정보(meta.files · filesDir · 수정본 file)는 다른 PC가 쓴 것이다(2026-12-17 보안 점검 F1 · F3):
   경로에 「\」 · 드라이브 · 절대 경로가 있거나, 실제 위치(링크를 따라간 곳)가 UX 문서 폴더(guideRoot) 밖이면 원본으로 옮기지 않는다.
   문서 폴더 밖이지만 UX 문서 폴더 안인 파일(../flow/…)은 그대로 된다 */
const badRel = (s) => /\\|\0|^\/|^[A-Za-z]:/.test(String(s == null ? '' : s));
function realIn(root, p) {
  // 기준 폴더 자체가 링크로 바뀌어 있으면(팀 guides 폴더를 프로그램 폴더로 건 링크 등) 모든 파일이 「안」으로 보였다(2026-12-22 보안 점검 5번 F5 · F6)
  if (!path.relative(C.histDir, path.resolve(root)).startsWith('..') && !core.inHist(root)) return false;
  try { const a = fs.realpathSync(C.histDir), l = path.relative(C.histDir, path.resolve(root)); if (!l.startsWith('..') && !path.isAbsolute(l) && fs.realpathSync(root).toLowerCase() !== path.join(a, l).toLowerCase()) return false; } catch (e) { return false; }
  let r; try { r = fs.realpathSync(root); } catch (e) { return false; }
  let cur = path.resolve(p), tail = '';
  for (;;) {   // 아직 없는 파일이면 있는 조상까지 올라가 그 실제 위치로 본다
    try { const rp = path.join(fs.realpathSync(cur), tail); const rel = path.relative(r, rp); return !!rel && !rel.startsWith('..') && !path.isAbsolute(rel); }
    catch (e) { const up = path.dirname(cur); if (up === cur) return false; tail = path.join(path.basename(cur), tail); cur = up; }
  }
}
/* 고치기 · 직접 수정(writes.js direct · save) · 자동 수정본(policy.js autoRevFile)도 같은 확인을 거친다(2026-12-18 보안 점검 2번 · 3번 F1):
   원본 · 처음 내용 · 수정본 자리가 UX 문서 폴더(guideRoot) · 그 문서의 rev/ 밖이면 쓰지 않는다. rev/가 아직 없으면 문서 폴더로 보고 rev/ 아래인지 따진다 */
function docPathsOk(T, dd, m, file, extra) {
  if (m.format === 'files' && (badRel(file) || badRel(m.filesDir))) return false;
  const rd = path.join(dd, 'rev');
  const inRd = (p) => core.exists(rd) ? realIn(rd, p) : (realIn(dd, p) && (() => { const r = path.relative(path.resolve(rd), path.resolve(p)); return !!r && !r.startsWith('..') && !path.isAbsolute(r); })());
  if (!realIn(T.guideRoot, origPath(dd, m, file)) || !inRd(firstPath(dd, m, file))) return false;
  return core.arr(extra).every((x) => x && x.root && x.p && (path.resolve(x.root) === path.resolve(rd) ? inRd(x.p) : realIn(x.root, x.p)));
}
function writeOrig(abs, text) {
  const prev = core.readText(abs) || '', bom = /^﻿/.test(prev) ? '﻿' : '';
  const body = String(text).replace(/^﻿/, '');
  if (prev.replace(/^﻿/, '') === body) return false;
  fs.mkdirSync(path.dirname(abs), { recursive: true }); core.writeText(abs, bom + body); return true;
}
/* 폴더가 곧 목록인 문서(meta.folderList:true, 2026-11-13 — 예: STAgora 작업규칙): 폴더 바로 아래 md 파일을 모두 목록으로.
   meta.files는 순서만 정한다(없어진 파일은 빼고, 목록에 없는 새 파일은 이름순으로 뒤에). 「_」 · 「.」로 시작하는 파일과 rev/는 뺀다.
   CURECA 문서 · 가져온 규칙 저장소 문서(rules · policy · screens · glossary)에는 이 표시가 없어 meta.files 그대로다 */
const natSort = (a) => a.slice().sort((x, y) => x.localeCompare(y, 'ko', { numeric: true, sensitivity: 'base' }));
function folderFiles(dir, listed) {
  const here = fileNames(dir).filter((n) => /\.(md|csv)$/i.test(n) && !/^[_.]/.test(n));   // 기준데이터 표(CSV)도 목록에(2026-11-18 기본 템플릿)
  const keep = core.arr(listed).map(String).filter((p) => here.includes(p));
  return keep.concat(natSort(here.filter((n) => !keep.includes(n))));
}
/* CURECA 화면 정의서(view 'screens', 2026-11-26): asis/{메뉴}/ · tobe/{메뉴}/ 아래 md를 늘 목록에 넣는다.
   meta.files(옮겨 올 때 적은 asis 목록)에 없는 파일, 특히 작업 중 만든 tobe 화면 MD가 빠져 보이지 않던 것. meta.files 순서는 그대로, 새 파일은 이름순으로 뒤에 */
function stageFiles(dir, listed) {
  const found = [];
  for (const st of ['asis', 'tobe']) for (const mn of natSort(dirNames(path.join(dir, st)))) {
    if (/^[_.]/.test(mn)) continue;
    for (const n of natSort(fileNames(path.join(dir, st, mn)).filter((x) => /\.md$/i.test(x) && !/^[_.]/.test(x)))) found.push(`${st}/${mn}/${n}`);
  }
  const keep = core.arr(listed).map(String).filter((p) => found.includes(p) || core.exists(path.join(dir, ...p.split('/'))));
  return keep.concat(found.filter((p) => !keep.includes(p)));
}
const isStageDoc = (T, m) => T.team === 'cureca' && m && m.view === 'screens' && m.format === 'files';
/* 수정본 기록(rev/{수정본}.json) · 수정본 파일은 만든 뒤 바뀌지 않는다(바뀌는 것은 orig 표시뿐, false → true) — 한 번 읽은 것은 기억해
   UX 문서를 열 때마다 수백 개를 다시 읽지 않는다(2026-11-27: 화면 정의서 수정본 264개 · 작업규칙 96개로 /api/guides가 매번 약 0.3초) */
const revInfoCache = new Map(), revOkCache = new Set();
function revInfo(p) { if (revInfoCache.has(p)) return revInfoCache.get(p); const j = core.readJson(p); if (j) revInfoCache.set(p, j); return j; }
function revOk(p) { if (revOkCache.has(p)) return true; const ok = core.exists(p); if (ok) revOkCache.add(p); return ok; }
function readGuides(T) {
  const list = []; let promoted = 0;
  for (const name of dirNames(T.guideRoot)) {
    if (name === '_apply' || name.startsWith('.')) continue;
    const dd = path.join(T.guideRoot, name), m = core.readJson(path.join(dd, 'meta.json')); if (!m) continue;
    m.tocSig = core.tocSig(m);   // 목차 지문(목차 저장 때 그사이 바뀌었는지 본다 - writes.js toc). files를 바꾸기 전 meta.json 그대로
    m.id = name;   // 문서 ID = 폴더 이름(이름을 바꾼 문서도 폴더 기준)
    const isFiles = m.format === 'files', rd = path.join(dd, 'rev'), revs = [], RW = require('./revwho'), LB = RW.localBy();
    const files = fileNames(rd);
    const bases = ciSort([...new Set(files.filter((n) => !/\.check-/.test(n) && !n.startsWith('_') && /\.(md|json)$/i.test(n)).map((n) => n.replace(/\.(md|json)$/i, '')))]);   // _처음은 수정본이 아니다
    for (const rn of bases) {
      const info = revInfo(path.join(rd, rn + '.json'));
      if (!isFiles && !revOk(path.join(rd, rn + '.md'))) continue;
      // 파일형 수정본은 rev/{수정본}/{파일}. 문서 폴더 밖 파일(../flow/…)은 저장할 때 「../」를 「_up/」로 바꿔 둔다(writes.js save) — 같은 규칙으로 찾는다(2026-11-18, 작업규칙 수정이 변경이력에서 빠지던 것)
      if (isFiles && !(info && info.file && revOk(path.join(rd, rn, ...String(info.file).replace(/\.\.\//g, '_up/').split('/'))))) continue;
      const checks = files.filter((n) => n.startsWith(rn + '.check-') && n.toLowerCase().endsWith('.json')).map((n) => core.readJson(path.join(rd, n))).filter((x) => x != null).map((x) => Object.assign(x, { mine: x.pc === C.pcName }));   // mine: 이 PC 찾기(2026-12-07)
      const s = (k) => (info && info[k] != null ? String(info[k]) : '');
      revs.push({ rev: rn, at: s('at'), by: RW.who(info, LB) || s('by'), doer: s('by'), note: s('note'), base: s('base'), req: s('req'), jobId: s('jobId'), file: s('file'), pc: s('pc'), auto: !!(info && info.auto), direct: !!(info && info.direct), chat: !!(info && info.chat), checks });   // auto: 채팅 · 요청 처리 중 원본을 바로 고쳐 서버가 남긴 것, direct: 사람의 [직접 수정](2026-12-10 - 다른 PC 안내를 이 둘로 가른다)
    }
    const last = revs.length ? revs[revs.length - 1] : null;
    /* 마지막 수정본이 아직 원본에 없으면(orig 표시 없음) 원본으로 옮긴다 */
    const promote = (r, src, file) => {
      const ip = path.join(rd, r.rev + '.json'), was = revInfoCache.get(ip); if (was && was.orig) return;
      const info = core.readJson(ip) || {};
      if (info.orig) { revInfoCache.set(ip, info); return; }
      if (file != null && (badRel(file) || badRel(m.filesDir))) return;   // 이상한 경로는 옮기지 않는다(F1 · F3)
      if (!realIn(rd, src) || !realIn(T.guideRoot, origPath(dd, m, file)) || !realIn(rd, firstPath(dd, m, file))) return;
      const t = core.readText(src); if (t == null) return;
      keepFirst(dd, m, file);   // 처음 내용부터 남기고
      if (writeOrig(origPath(dd, m, file), t)) promoted++;
      info.orig = true; core.writeJson(ip, info); revInfoCache.set(ip, info);
    };
    const rel = (abs) => `${T.guideRel}/${name}/` + path.relative(dd, abs).split(path.sep).join('/');
    if (isFiles) {
      const fdir = Object.prototype.hasOwnProperty.call(m, 'filesDir') ? String(m.filesDir == null ? '' : m.filesDir) : 'files';
      if (m.folderList) m.files = folderFiles(path.join(dd, ...(fdir ? fdir.split('/') : [])), m.files);
      else if (isStageDoc(T, m)) m.files = stageFiles(path.join(dd, ...(fdir ? fdir.split('/') : [])), m.files);
      m.fileList = core.arr(m.files).map((p) => {
        let cr = '', lr = null;
        for (const r of revs) if (r.file === p) { cr = r.rev; lr = r; }
        if (lr) promote(lr, path.join(rd, lr.rev, ...String(p).replace(/\.\.\//g, '_up/').split('/')), p);
        const fp = firstPath(dd, m, p);
        return { path: String(p), mdPath: `${T.guideRel}/${name}/` + (fdir ? `${fdir}/${p}` : String(p)), rev: cr, firstPath: core.exists(fp) ? rel(fp) : '' };
      });
      m.mdPath = '';
    } else {
      if (last) promote(last, path.join(rd, last.rev + '.md'));
      m.mdPath = rel(origPath(dd, m));
      m.firstPath = core.exists(firstPath(dd, m)) ? rel(firstPath(dd, m)) : m.mdPath;   // 처음 내용(수정 전이면 본문 그대로)
    }
    m.rev = last ? last.rev : ''; m.revs = revs;
    if (last && last.at) m.updatedAt = last.at;
    list.push(m);
  }
  if (promoted) core.syncWant();   // 원본을 맞췄으면 깃으로 공유
  /* 이름을 바꾼 문서(meta.aliases = 예전 ID): 이 PC 작업 기준에 예전 ID가 남아 있으면 새 ID로 읽는다 */
  const alias = {}; list.forEach((m) => core.arr(m.aliases).forEach((a) => { alias[String(a)] = m.id; }));
  const raw = core.readJson(T.guideApply) || {};
  if (Object.keys(alias).length) for (const k of Object.keys(raw)) {
    const e = raw[k]; if (!e) continue;
    if (e.guideId && alias[e.guideId]) e.guideId = alias[e.guideId];
    for (const t of Object.keys(e.docs || {})) { const v = e.docs[t]; if (v && v.id && alias[v.id]) v.id = alias[v.id]; }
  }
  const applied = fillApplied(raw);   // 팀 프로젝트 단계별 UX가이드 이어 쓰기(fillTeamGuide, 11-16)는 UX가이드가 모든 파일에 하나가 되며 뺐다(2026-11-20)
  return { items: sortDescPS(list, (x) => String(x.updatedAt || '')), applied, specDoc: specDoc(T) };   // specDoc: 화면설계서 작업대기가 읽을 화면 정의서
}
on('GET', '/api/guides', ({ T }) => readGuides(T));

// GET /api/worklogs?team=: 화면설계 작업 기록(규칙 저장소 work-logs/*.md, reference-rules/work-log.md 틀) 목록
//  머리말(status · requester · menu · cids · test · started)과 지금 단계(「단계」 표에서 「끝낸 날」 칸이 빈 첫 줄), `이어서 작업할 곳:` 줄
//  단계 이름은 그 기록의 「단계」 표 첫 칸을 그대로 쓴다(CURECA_AI: 1 ~ 5단계, 「마침 점검」 칸에 틀 글이 미리 들어 있어 「끝낸 날」로 본다)
const STAGES = ['1. 시작 · 요건 정의', '2. 근거 · 분석', '3. 화면 설계', '4. 수정 · 확인', '5. 완료'];
function readWorkLog(f) {
  const t = String(core.readText(f) || '').replace(/^﻿/, ''), fm = {}, m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(t);
  if (m) for (const l of m[1].split(/\r?\n/)) { const k = /^([A-Za-z_]+):\s*(.*?)\s*(#.*)?$/.exec(l); if (!k || /^\s/.test(l)) continue; let v = k[2]; if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean); fm[k[1]] = v; }
  const title = (/^#\s*작업 기록:\s*(.+)$/m.exec(t) || [])[1] || '';
  let stage = -1, names = STAGES; const sec = /##\s*단계\s*\r?\n([\s\S]*?)(\r?\n##\s|$)/.exec(t);
  if (sec) {
    const rows = sec[1].split(/\r?\n/).filter((l) => /^\|\s*\d\./.test(l)).map((l) => l.split('|').map((x) => x.trim()));
    if (rows.length) names = rows.map((c) => c[1]);
    for (let i = 0; i < rows.length; i++) if (!rows[i][2]) { stage = i; break; }   // 「끝낸 날」이 빈 첫 단계 = 지금 단계
    if (stage < 0 && rows.length) stage = rows.length;
  }
  const next = (/^(?:이어서 작업할 곳|다음):\s*(.+)$/m.exec(t) || [])[1] || '';
  const sm = /^멈춤 \(([^)]*)\):\s*(.+?)(?:\. 반영 대기의 .*)?$/m.exec(t), stopNote = sm ? `${sm[2]} (${sm[1]})` : '';   // 이유 (멈춘 날 · 누구) — 작업 기록 멈추기(2026-11-20)
  const em = /^끝냄 \(멈춘 채, ([^)]*)\)/m.exec(t), endStopped = em ? em[1] : '';   // 멈춘 채 끝낸 기록(2026-11-30 [끝내기]) — 날짜 · 누구
  return { name: path.basename(f, '.md'), title: title.trim(), status: String(fm.status || ''), case: String(fm.case || ''), requester: String(fm.requester || ''), menu: String(fm.menu || ''),
    cids: Array.isArray(fm.cids) ? fm.cids : [], test: String(fm.test) === 'true', started: String(fm.started || ''), stage, stages: names, stageName: stage >= 0 && stage < names.length ? names[stage] : stage >= names.length ? '끝' : '', next: next.trim(), stopNote, endStopped };
}
on('GET', '/api/worklogs', ({ T }) => {
  const dir = path.join(T.guideRoot, 'work-logs');
  const items = fileNames(dir).filter((n) => /\.md$/i.test(n) && !/^readme\.md$/i.test(n)).map((n) => readWorkLog(path.join(dir, n)));
  return { dir: `${T.guideRel}/work-logs`, stages: STAGES, items: items.sort((a, b) => String(b.started).localeCompare(String(a.started)) || a.name.localeCompare(b.name)) };
});

// ── 반영 대기: 그 팀 규칙 저장소 pending/open.md(대기 · 작업 중, 2026-11-24부터 — 모든 화면을 한 표에, 줄마다 메뉴 · 화면 (CID)) (reference-rules/pending-changes.md)
//  끝난 항목은 pending/closed.md로 옮기므로 open.md만 읽는다. open.md가 없는 팀은 예전처럼 화면 정의서마다 「## 반영 대기 목록」 절을 읽는다
//  Workbench가 지금 고른 프레임에 반영할 항목이 있는지 알리는 데 쓴다. 화면 ↔ 프레임은 화면 MD 머리말 figma: 링크(파일 키 · 노드)와 CID로 맞춘다
function pendingPaths(T) { const d = path.join(T.guideRoot, 'pending'); return { dir: d, open: path.join(d, 'open.md'), closed: path.join(d, 'closed.md'), rel: 'pending/open.md' }; }
// 마크다운 표(첫 표) → [{n, menu, screen, cid, kind, now, to, why, st}]. 칸 안에 「|」를 그대로 쓴 줄(예: "Empty | Low")은 칸이 늘어난다:
//  앞 칸(ID · 타입)과 뒤 칸(근거 · 상태)은 양 끝에서 세고, 남는 것은 「변경 전」에 붙인다. 「\|」는 칸 안의 글자로 읽는다
function readPendingTable(text) {
  const lines = String(text || '').split(/\r?\n/).filter((l) => /^\s*\|/.test(l)); if (lines.length < 2) return [];
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((x) => x.trim().replace(/\\\|/g, '|'));
  const H = cells(lines[0]).map((h) => h.replace(/\s/g, ''));
  const col = (...a) => { for (const n of a) { const i = H.indexOf(n); if (i >= 0) return i; } return -1; };
  const ci = { n: col('ID', '#'), menu: col('메뉴'), screen: col('화면(CID)', '화면'), kind: col('타입', '구분'), now: col('변경전', '지금'), to: col('변경후', '바꿀것'), why: col('근거'), st: col('상태') };
  const fit = (c) => { const x = c.length - H.length; if (x <= 0 || ci.now < 0) return c; return c.slice(0, ci.now).concat([c.slice(ci.now, ci.now + x + 1).join(' | ')], c.slice(ci.now + x + 1)); };
  return lines.slice(1).filter((l) => !/^\s*\|[\s:|-]+\|?\s*$/.test(l)).map((l) => {
    const c = fit(cells(l)), g = (i) => (i >= 0 ? c[i] || '' : ''), sc = g(ci.screen), cm = /\(([^()]+)\)\s*$/.exec(sc);
    return { n: g(ci.n), menu: g(ci.menu), screen: cm ? sc.slice(0, cm.index).trim() : sc, cid: cm ? cm[1].trim() : '', kind: g(ci.kind), now: g(ci.now), to: g(ci.to), why: g(ci.why), st: g(ci.st) };
  }).filter((r) => r.n || r.to);
}
const OPEN_ST = /^(대기|작업 중|반영 중)/;
const rowOut = ({ n, kind, now, to, why, st }) => ({ n, kind, now, to, why, st });
// 화면 MD 머리말 → {fm, t, title}
function screenHead(t) {
  t = String(t || '').replace(/^﻿/, ''); const fm = {}, m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(t);
  if (m) for (const l of m[1].split(/\r?\n/)) { const k = /^([A-Za-z_]+):\s*(.*?)\s*(#.*)?$/.exec(l); if (k && !/^\s/.test(l)) fm[k[1]] = k[2]; }
  const h1 = /^#\s+(.+)$/m.exec(t.slice(m ? m[0].length : 0)); return { fm, t, title: String(fm.title || (h1 ? h1[1] : '')) };
}
function backlogItem(cid, title, author, rel, fig, rows) {
  const nd = /node-id=(\d+)[-:](\d+)/.exec(fig || '');
  return { cid, title, author, path: rel, figma: String(fig || ''), fileKey: keyOf(String(fig || '')), nodeId: nd ? `${nd[1]}:${nd[2]}` : '', rows };
}
// 예전 구조: 화면 MD 안의 「## 반영 대기 목록」 절
function readBacklog(f, rel) {
  const h = screenHead(core.readText(f)), sec = /^##\s*반영 대기 목록[^\n]*\n([\s\S]*?)(?=^##\s|(?![\s\S]))/m.exec(h.t); if (!sec) return null;
  const rows = readPendingTable(sec[1]).filter((r) => OPEN_ST.test(r.st)).map(rowOut); if (!rows.length) return null;
  return backlogItem(String(h.fm.cid || path.basename(f, '.md')), h.title, String(h.fm.author || ''), rel, h.fm.figma, rows);
}
// 새 구조: pending/open.md의 줄을 화면(CID)마다 묶고, 화면 정의서에서 그 CID의 화면 MD(머리말 figma · title · author)를 찾아 붙인다
//  같은 CID가 asis · tobe 둘 다 있으면 tobe(작업방에 그린 화면)를 쓴다. 화면 MD가 없으면 표의 화면 이름만
//  all(2026-12-04, 작업대기 「반영 완료 · 제외도 보기」): closed.md의 줄도 함께(그때만 읽는다 - 평소에는 open.md만)
function readOpenBacklog(T, id, all) {
  const P = pendingPaths(T); if (!core.exists(P.open)) return null;
  const by = new Map(), rows = readPendingTable(core.readText(P.open)).concat(all && core.exists(P.closed) ? readPendingTable(core.readText(P.closed)) : []);
  for (const r of rows) { if (!r.cid || (!all && !OPEN_ST.test(r.st))) continue; if (!by.has(r.cid)) by.set(r.cid, []); by.get(r.cid).push(r); }
  const scr = {};
  if (id && by.size) for (const f of specFiles(T, id)) {
    const tobe = /^tobe\//.test(f.rel), base = path.basename(f.rel, '.md');
    if (!by.has(base) || (scr[base] && scr[base].tobe && !tobe)) continue;   // 파일 이름 = CID(화면 정의서 규칙)
    const h = screenHead(core.readText(f.abs)); scr[base] = { tobe, rel: f.rel, h };
  }
  const items = [];
  for (const [cid, rs] of by) {
    const s = scr[cid], fm = s ? s.h.fm : {};
    const it = backlogItem(cid, s ? s.h.title : rs[0].screen, String(fm.author || ''), s ? s.rel : '', fm.figma, rs.map(rowOut));
    it.menu = rs[0].menu; it.src = P.rel; items.push(it);
  }
  return items;
}
// 반영 대기를 읽을 화면 정의서(2026-11-19): 이 PC가 그 팀에서 「내 작업 기준」으로 적용한 화면 정의서(카테고리마다 하나라 어느 파일 칸이든 같다).
//  적용한 것이 없으면 CURECA는 원래의 screens, 다른 팀은 없음(예전에는 팀과 상관없이 늘 screens — 다른 팀에 CURECA에서 복사해 온 사본이 있으면 CURECA 항목이 보였다)
function specDoc(T) {
  const raw = core.readJson(T.guideApply) || {};
  for (const k of Object.keys(raw)) { const s = raw[k] && raw[k].docs && raw[k].docs.spec; if (s && s.id && core.exists(path.join(T.guideRoot, String(s.id), 'meta.json'))) return String(s.id); }
  return T.team === 'cureca' && core.exists(path.join(T.guideRoot, 'screens', 'meta.json')) ? 'screens' : '';
}
// 그 문서의 md 파일(문서 폴더 바로 아래 + 한 단계 아래 폴더, README · _menu · rev · _ · . 로 시작하는 것은 빼고): [{abs, rel}]
function specFiles(T, id) {
  const root = path.join(T.guideRoot, id), out = [], ok = (n) => /\.md$/i.test(n) && !/^(readme|_menu)\.md$/i.test(n) && !/^[_.]/.test(n);
  for (const n of fileNames(root)) if (ok(n)) out.push({ abs: path.join(root, n), rel: n });
  for (const d of dirNames(root)) {
    if (/^(rev|_trash)$/i.test(d) || /^[_.]/.test(d)) continue;
    for (const n of fileNames(path.join(root, d))) if (ok(n)) out.push({ abs: path.join(root, d, n), rel: `${d}/${n}` });
    // CURECA_AI 2026-11-20 구조: screens/asis/{메뉴}/ · screens/tobe/{메뉴}/ 는 한 단계 더 들어간다
    if (/^(asis|tobe)$/i.test(d)) for (const s of dirNames(path.join(root, d))) { if (/^[_.]/.test(s)) continue; for (const n of fileNames(path.join(root, d, s))) if (ok(n)) out.push({ abs: path.join(root, d, s, n), rel: `${d}/${s}/${n}` }); }
  }
  return out;
}
// 다른 PC에서 요청한 반영 대기 항목(2026-12-04, writes.js 요청 add가 pending/.busy/에 남김): {doc|file|n → {req, uid, by, pc, at}}, 하루 지난 것은 뺀다
function backlogMarks(T) {
  const d = path.join(T.guideRoot, 'pending', '.busy'), out = {};
  for (const n of core.listJson(d)) { const o = core.readJson(path.join(d, n)); if (o && o.key && Date.now() - (Date.parse(o.at) || 0) < 86400000) out[o.key] = { req: o.req, uid: o.uid, by: o.by, pc: o.pc, at: o.at }; }
  return out;
}
on('GET', '/api/backlog', ({ q, T }) => {
  const id = specDoc(T), open = readOpenBacklog(T, id, q.get('all') === '1'), marks = backlogMarks(T);
  if (open) return { doc: id, dir: id ? `${T.guideRel}/${id}` : '', src: pendingPaths(T).rel, items: open, all: q.get('all') === '1', marks, pc: C.pcName };
  const items = [];
  if (id) for (const f of specFiles(T, id)) { const s = readBacklog(f.abs, f.rel); if (s) items.push(s); }
  return { doc: id, dir: id ? `${T.guideRel}/${id}` : '', items, marks, pc: C.pcName };
});

// ── 시작 안내(Get-SetupEnv · Agent-Info · Find-Claude · Find-ClaudeCode · Find-Git) ──
const { spawnSync } = require('child_process');
const W = process.platform === 'win32', LAD = process.env.LOCALAPPDATA || '';
function onPath(cmd) {
  const exts = W ? ['.exe', '.cmd', '.bat', ''] : [''];
  // 윈도우 앱 실행 별칭(예: WindowsApps\winget.exe)은 stat이 실패하므로 lstat으로 본다
  for (const d of String(process.env.PATH || '').split(path.delimiter)) for (const e of exts) { if (!d) continue; const f = path.join(d, cmd + e); try { if (!fs.lstatSync(f).isDirectory()) return f; } catch (x) {} }
  return null;
}
let claudeApp; // Claude 데스크톱 앱(한 번 찾으면 기억)
let claudeAppMiss = 0;   // 못 찾았을 때도 10분 동안 기억(2026-11-18 — 앱 없는 PC에서 15초마다 PowerShell을 돌려 서버가 1 ~ 3초씩 멈추던 것)
function findClaude() {
  if (claudeApp) return claudeApp;
  if (Date.now() - claudeAppMiss < 600000) return null;
  const r0 = findClaude0(); if (!r0) claudeAppMiss = Date.now(); return r0;
}
function findClaude0() {
  if (C.isMac) { if (core.exists('/Applications/Claude.app')) claudeApp = '/Applications/Claude.app'; return claudeApp || null; }
  try { const r = spawnSync('powershell', ['-NoProfile', '-Command', "(Get-AppxPackage -Name 'Claude' | Select-Object -First 1).PackageFamilyName"], { encoding: 'utf8', timeout: 15000, windowsHide: true });
    const fam = String(r.stdout || '').trim(); if (fam) { claudeApp = `shell:AppsFolder\\${fam}!Claude`; return claudeApp; } } catch (e) {}
  const exe = path.join(LAD, 'AnthropicClaude', 'claude.exe'); if (core.exists(exe)) claudeApp = exe;
  return claudeApp || null;
}
// 맥: 앱(Figma AI Run.app)으로 띄운 서버는 PATH가 짧아(/usr/bin 정도) 홈브루 · npm · 데스크톱 앱의 claude를 못 본다
//  → 예전 서버(find_claude_code)처럼 흔한 설치 위치 · 로그인 셸의 PATH · Claude 데스크톱 앱이 넣어 둔 것을 차례로 찾는다
//  찾은 폴더는 이 서버의 PATH에 붙인다(띄우는 에이전트 · 터미널 창이 물려받는다. npm으로 깐 claude는 같은 폴더의 node로 돈다)
function addPath(d) { const ds = String(process.env.PATH || '').split(':'); if (d && !ds.includes(d)) process.env.PATH = (process.env.PATH ? process.env.PATH + ':' : '') + d; }
let shellAt = 0, shellClaude = '';
function loadShellPath() {
  if (Date.now() - shellAt < 60000) return; shellAt = Date.now();   // 못 찾았으면 1분 뒤 다시 묻는다(그사이 설치했을 수 있다)
  const sh = process.env.SHELL && core.exists(process.env.SHELL) ? process.env.SHELL : '/bin/zsh';
  let out = '';
  try { out = String(spawnSync(sh, ['-lic', 'echo __PATH__=$PATH; command -v claude'], { encoding: 'utf8', timeout: 6000, stdio: ['ignore', 'pipe', 'ignore'] }).stdout || ''); } catch (e) {}
  for (const l of out.split('\n')) {
    const m = /__PATH__=(\S*)/.exec(l); if (m) { m[1].split(':').forEach(addPath); continue; }
    const c = /(\/[^'"\s]*\/claude)\b/.exec(l); if (c && isExe(c[1])) shellClaude = c[1];   // 경로 또는 별칭(alias claude='…/claude')
  }
}
function isExe(f) { try { const st = fs.statSync(f); return st.isFile() && (st.mode & 0o111) !== 0; } catch (e) { return false; } }
// 'a/*/b' 같은 경로 패턴(* = 폴더 하나)에 맞는 파일
function globDirs(pat) {
  let cur = ['']; for (const part of pat.split('/').filter((x, i) => x !== '' || i === 0)) {
    const next = []; for (const base of cur) {
      if (part === '') { next.push('/'); continue; }
      if (!part.includes('*')) { next.push(path.join(base, part)); continue; }
      const re = new RegExp('^' + part.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
      let es = []; try { es = fs.readdirSync(base); } catch (e) {} for (const n of es) if (re.test(n)) next.push(path.join(base, n));
    } cur = next;
  } return cur;
}
function findClaudeCodeMac() {
  const home = process.env.HOME || '';
  const dirs = ['/usr/local/bin', '/opt/homebrew/bin', `${home}/.local/bin`, `${home}/.claude/local`, `${home}/.claude/bin`, `${home}/.npm-global/bin`,
    `${home}/.volta/bin`, `${home}/.bun/bin`, `${home}/Library/pnpm`, `${home}/.yarn/bin`];
  const look = () => { for (const d of String(process.env.PATH || '').split(':').concat(dirs)) { if (d && isExe(path.join(d, 'claude'))) { addPath(d); return path.join(d, 'claude'); } } return ''; };
  let hit = look(); if (hit) return hit;
  loadShellPath(); if (shellClaude) return shellClaude;
  hit = look(); if (hit) return hit;
  const newest = (l) => l.filter(isExe).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0] || '';
  // nvm · asdf · fnm로 깐 node의 전역 npm(가장 최근 것)
  hit = newest([].concat(...[`${home}/.nvm/versions/node/*/bin/claude`, `${home}/.asdf/installs/nodejs/*/bin/claude`, `${home}/.local/share/fnm/node-versions/*/installation/bin/claude`].map(globDirs)));
  if (hit) { addPath(path.dirname(hit)); return hit; }
  // Claude 데스크톱 앱이 넣어 둔 것: 예전 claude-code/{버전}/{해시}/claude, 새 버전(2.1.3xx~) …/{해시}/claude.app/Contents/MacOS/claude
  const as = `${home}/Library/Application Support`;
  return newest([].concat(...[`${as}/Claude*/claude-code/*/claude`, `${as}/Claude*/claude-code/*/*/claude`, `${as}/Claude*/*/claude-code/*/*/claude`,
    `${as}/Claude*/claude-code/*/claude.app/Contents/MacOS/claude`, `${as}/Claude*/claude-code/*/*/claude.app/Contents/MacOS/claude`,
    `${as}/Claude*/*/claude-code/*/*/claude.app/Contents/MacOS/claude`].map(globDirs))) || null;
}
function findClaudeCode() {
  const set = String(core.readSetup().claudePath || ''); try { if (set && fs.statSync(set).isFile()) { if (C.isMac) addPath(path.dirname(set)); return set; } } catch (e) {}
  if (C.isMac) return findClaudeCodeMac();
  const g = onPath('claude'); if (g) return g;
  // 따로 설치한 Claude Code CLI(공식 설치 스크립트 ~\.local\bin, npm 전역, winget)를 앱 안의 것보다 먼저 쓴다(2026-11-17).
  //  서버를 띄운 PATH에 이 폴더들이 없어 앱 안의 것(Claude-Data\claude_{계정}\…)으로 넘어가면, Claude 앱에서 로그아웃할 때 백그라운드 감시도 같이 끊겼다
  if (W) {
    const home = process.env.USERPROFILE || '', ad = process.env.APPDATA || '';
    for (const f of [path.join(home, '.local', 'bin', 'claude.exe'), path.join(ad, 'npm', 'claude.cmd'), path.join(LAD, 'Microsoft', 'WinGet', 'Links', 'claude.exe'), path.join(LAD, 'Programs', 'claude', 'claude.exe')]) {
      try { if (fs.statSync(f).isFile()) return f; } catch (e) {}
    }
  }
  if (W) {   // Claude 데스크톱 앱에 들어 있는 것(가장 최근) — 따로 설치한 것이 없을 때만
    let best = null, bt = 0; const walk = (d, depth) => { if (depth > 8) return; let es = []; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
      for (const x of es) { const f = path.join(d, x.name); if (x.isDirectory()) walk(f, depth + 1); else if (x.name.toLowerCase() === 'claude.exe' && /\\claude-code\\/i.test(f)) { const t = fs.statSync(f).mtimeMs; if (t > bt) { bt = t; best = f; } } } };
    walk(path.join(LAD, 'Claude-Data'), 0); return best;
  }
  return null;
}
function findGit() {
  if (C.isMac) { try { if (spawnSync('/usr/bin/xcode-select', ['-p'], { encoding: 'utf8' }).stdout.trim()) return true; } catch (e) {} return !!onPath('brew'); }
  if (onPath('git')) return true;
  return [path.join(process.env.ProgramFiles || '', 'Git', 'cmd'), path.join(LAD, 'Programs', 'Git', 'cmd')].some((d) => core.exists(path.join(d, 'git.exe')));
}
const ago = (t) => { const x = tms(t); return x == null ? null : Math.round((Date.now() - x) / 1000); };
function agentInfo() {
  const o = core.readJson(path.join(C.root, 'workbench', '.agent.json')), stopping = core.exists(path.join(C.root, 'workbench', '.agent_stop'));
  if (!o) return { alive: false, stopping, sec: null, status: '', msg: '', host: '' };
  const sec = ago(o.at); let alive = sec != null && sec < 150 && String(o.status) !== 'stopped';
  if (alive && o.pid) { try { process.kill(parseInt(o.pid, 10), 0); } catch (e) { if (e.code === 'ESRCH') alive = false; } }   // 맥도 pid를 본다(2026-11-18 — 죽은 뒤 150초 동안 「처리 중」으로 보이던 것)
  return { alive, stopping: stopping && alive, sec, status: String(o.status || ''), msg: String(o.msg || ''), host: String(o.host || ''), ver: String(o.ver || ''), claude: String(o.claude || ''),
    act: String(o.act || ''), tool: String(o.tool || ''), ids: Array.isArray(o.ids) ? o.ids.map(String) : [] };
}
// GET /api/agent/live (2026-11-20): Workbench 답변의 「살아 있음」 표시 — 이 PC 감시가 지금 처리 중인 ID · 마지막으로 움직인 시각 · 쓰는 도구
on('GET', '/api/agent/live', () => {
  const a = agentInfo(), w = a.alive && a.status === 'working';
  return { now: core.now(), alive: a.alive, working: w, ids: w ? a.ids : [], act: w ? a.act : '', tool: w ? a.tool : '' };
});
// 사용량이 높아 새 처리를 미룸(2026-12-01, node/agent.js HOLD_5H · HOLD_WEEK): Workbench가 알럿(한 사용량 창에 한 번)과 초기화 안내를 띄운다
//  GET → {hold: workbench/.usage_hold.json | null}(감시가 꺼져 있으면 null), POST {action:'go' | 'wait', id} → 감시에 [지금 시작](.usage_go) · [기다림](.usage_wait)
on('GET', '/api/agent/hold', () => {
  const a = agentInfo(), h = core.readJson(path.join(C.root, 'workbench', '.usage_hold.json'));
  return { now: core.now(), hold: a.alive && h && h.id ? h : null };
});
on('POST', '/api/agent/hold', async ({ req, res, body, sendJson }) => {
  if (!core.anyWrite(req)) return sendJson(res, 403, { error: '읽기 권한만 있는 계정은 고를 수 없습니다.' });   // 2026-12-08 점검
  const b = (await body()) || {}, h = core.readJson(path.join(C.root, 'workbench', '.usage_hold.json'));
  if (b.action !== 'go' && b.action !== 'wait') return sendJson(res, 400, { error: 'action은 go · wait' });
  if (!h || h.phase !== 'hold' || (b.id && b.id !== h.id)) return sendJson(res, 409, { error: '고를 처리가 없습니다(이미 골랐거나 시간이 지나 「보류」로 뺐습니다).' });
  core.writeText(path.join(C.root, 'workbench', b.action === 'go' ? '.usage_go' : '.usage_wait'), new Date().toISOString()); return { ok: true };
});
let envCache = null, envAt = 0;
/* Claude 연결 방법(2026-12-22): 시작 안내 5단계에서 고른 것(setup.json claudeWay). 아직 안 골랐으면 - 따로 설치한 CLI가 있으면 cli, 없고 Claude 앱이 있으면 app.
   예전에는 시작 안내는 「Claude 앱」으로 보이면서 서버는 안 고른 것을 cli로 보고 앱 안의 CLI로 백그라운드 감시를 띄워(앱과 로그인이 따로) 「CLI 로그인 안 됨」으로 멈췄다 */
const appCli = (p) => /Claude-Data|claude-code[\\/]/i.test(String(p || '')) && /AppData|Application Support/i.test(String(p || '')) && !/npm|\.local[\\/]bin|nodejs/i.test(String(p || ''));
function claudeWayOf() {
  const w = String(core.readSetup().claudeWay || ''); if (w === 'app' || w === 'cli') return w;
  const cc = findClaudeCode(); if (cc && !appCli(cc)) return 'cli';
  return findClaude() ? 'app' : 'cli';
}
function setupEnv() {
  // 환경 정보는 15초 저장해 두고 쓰되, 요청 감시 상태(agent)는 늘 새로 본다(2026-11-16: 서버가 켜진 직후 「감시 꺼짐」이 15초 남아 [감시 시작]을 누르면 「이미 실행 중」이 나왔다)
  if (envCache && Date.now() - envAt < 15000) return Object.assign({}, envCache, { agent: agentInfo(), claudeWayEff: claudeWayOf() });
  const hs = core.readJson(C.syncStat), hb = core.readJson(path.join(C.root, 'workbench', '.watcher.json')), cc = findClaudeCode();
  envCache = { root: C.root, manifest: path.join(C.root, 'figma_plugin', 'manifest.json'), os: C.isMac ? 'mac' : 'windows', computer: C.pcName,
    figmaInstalled: core.exists(C.isMac ? '/Applications/Figma.app' : path.join(LAD, 'Figma', 'Figma.exe')), claudeInstalled: !!findClaude(), claudeCli: !!cc, claudeWayEff: claudeWayOf(),
    claudePath: String(cc || ''), claudeLook: String(process.env.PATH || ''), claudeSet: String(core.readSetup().claudePath || ''),
    pluginSeenSec: C.pluginSeen ? Math.round((Date.now() - C.pluginSeen) / 1000) : null, watcherSec: hb ? ago(hb.at) : null, watcherHost: hb ? String(hb.host || '') : '', agent: agentInfo(), gitInstalled: findGit(),
    winget: C.isMac ? false : !!onPath('winget'), historySync: hs, historySyncing: !!(hs && hs.busy) || !!(helpers.isLoginOpen && helpers.isLoginOpen()),
    // Figma 토큰(시작 안내 4단계 「Figma 연결」을 토큰으로 했는지): 있고 Figma가 거부하지 않았으면 true
    figmaToken: (() => { const t = core.readJson(path.join(C.setupDir, 'figma_token.json')) || {}; return !!(t.token && !t.deadAt); })() };
  if (C.demo) envCache.demo = true;   // DEMO-ONLY
  envAt = Date.now(); return envCache;
}
on('GET', '/api/setup', () => ({ state: core.readSetup(), env: setupEnv() }));

// ── 계정 목록(최고관리자, Public-Account · Team-Members) — 비밀번호 해시는 내보내지 않는다 ──
function publicAccount(a) {
  return { id: a.id, name: a.name, admin: !!a.admin, teams: core.userTeams(a), menus: a.admin ? core.userMenus(a) : core.arr(a.menus).filter((k) => core.MENU_KEYS.includes(k)),
    writes: core.userWrites(a), approves: core.userApproves(a), manages: core.userManages(a), active: a.active !== false, createdAt: a.createdAt === undefined ? null : a.createdAt,
    updatedAt: a.updatedAt === undefined ? null : a.updatedAt, pwAt: a.pwAt === undefined ? null : a.pwAt };
}
on('GET', '/api/accounts', ({ req }) => {
  // 최고관리자가 아니면(「팀 프로젝트 링크 관리」 권한으로 들어온 사람) 계정 · 팀 설정은 내보내지 않고 자기 팀 목록만
  if (!core.isAdmin(req)) {
    const mine = core.myTeams();
    return { limited: true, items: [], approvals: [], manages: [], menus: [], teamMenus: [],
      teams: core.fillTeamColors(core.readTeams()).filter((t) => mine.includes(String(t.id))).map((t) => ({ id: String(t.id), name: String(t.name || ''), color: parseInt(t.color, 10), members: 0 })) };
  }
  const accts = core.readAccounts();
  const sorted = accts.slice().sort((x, y) => (x.admin ? 0 : 1) - (y.admin ? 0 : 1) || (String(x.id).toLowerCase() < String(y.id).toLowerCase() ? -1 : String(x.id).toLowerCase() > String(y.id).toLowerCase() ? 1 : 0));
  const teams = core.fillTeamColors(core.readTeams()).map((t) => ({ id: String(t.id), name: String(t.name || ''), legacy: !!t.legacy,
    members: accts.filter((a) => !a.admin && core.userTeams(a).includes(String(t.id))).length, createdAt: String(t.createdAt || ''), color: parseInt(t.color, 10), managers: core.arr(t.managers) }));
  return { items: sorted.map(publicAccount), teams, teamMenus: core.TEAM_MENUS.slice(),
    menus: core.MENUS.filter((m) => core.MENU_KEYS.includes(m.key)).map((m) => ({ key: m.key, label: m.label, write: String(m.write || ''), team: core.TEAM_MENUS.includes(m.key) })),
    approvals: core.APPROVALS, manages: core.MANAGES };
});

// ── 팀 프로젝트(2026-11-16): GET /api/teamprojects?team= — 그 팀의 프로젝트(Figma 링크) 목록 · 순서. 모두 읽을 수 있고, 고치기는 writes.js(관리 권한) ──
on('GET', '/api/teamprojects', ({ req, T }) => {
  const L = core.readTeamProjects(T.team), st = core.projSteps(L);
  const items = L.map((p, i) => ({ ...p, group: core.projGroup(p), step: st[i], registered: !!readProj(p.key) }));
  const mineOk = !core.isBrowser(req) || !core.authRequired() || core.myTeams().includes(T.team), canEdit = core.canManage(req, 'teamProjects') && mineOk;
  // 구분별 담당자(2026-12-23): 고치는 사람에게만 담당자 · 고를 수 있는 팀 계정을 준다
  const gs = core.readTeamGroups(T.team), groups = {}; for (const g of Object.keys(gs)) groups[g] = core.groupViewers(gs, g);
  const members = !canEdit ? [] : core.readAccounts().filter((a) => !a.admin && a.active !== false && core.userTeams(a).includes(T.team)).map((a) => ({ id: String(a.id).toLowerCase(), name: String(a.name || a.id) })).sort((x, y) => x.name.localeCompare(y.name, 'ko'));
  return { team: T.team, items, canEdit, groups: canEdit ? groups : {}, members };
});

/* ── 프로젝트 요약(2026-12-16, Projects.html): GET /api/projsum?week=YYYY-MM-DD(그 주 아무 날) - 최고관리자는 모든 팀 프로젝트
   팀마다(관리자로 지정된 팀, 최고관리자는 모든 팀) 그 팀 프로젝트 전체를 합친 이번 주 진행(날마다 들어온 요청 · 끝낸 요청, 채팅 작업 수는 따로) · 지난주와 비교 · 대기 · 보류 · 진척도(일정 완료율) · 최근 작업 3건.
   요청 · 작업은 공유 변경 이력(.history/entries, 모든 PC), 진척도는 팀 일정의 마지막 사본(시트 · Azure)을 일정/작업 · 홈과 같은 해석(pages/wbsched.js)으로 센다.
   일정 내용은 내보내지 않고 숫자만 준다 */
let WBS = null;
function wbsLib() {
  if (WBS) return WBS;
  const ctx = { window: {} }; require('vm').runInNewContext(core.readText(path.join(C.root, 'pages', 'wbsched.js')), ctx);
  return (WBS = ctx.window.WBSCHED);
}
function teamSchedule(tid) {
  const T = core.teamCtx(tid), cf = core.readJson(T.sheetConf) || {};
  let data = null, at = '';
  if (cf.provider === 'azure') {
    const ck = path.join(T.sheetCache, 'azure.json');
    if (core.exists(ck)) { data = core.readJson(ck); at = localIso(fs.statSync(ck).mtime); }
    else { const sh = core.readJson(azShared(T)); if (sh && sh.data) { data = sh.data; at = sh.at ? localIso(new Date(sh.at)) : ''; } }
  } else if (cf.wbsGid) {
    const ck = path.join(T.sheetCache, String(cf.wbsGid).replace(/[^A-Za-z0-9가-힣_-]/g, '_') + '_.json');
    if (core.exists(ck)) { data = core.readJson(ck); at = localIso(fs.statSync(ck).mtime); }
  }
  if (!data) return null;
  try { const r = wbsLib().items(data, cf.provider === 'azure' ? null : (cf.cols || null), false); return r ? { items: r.items, at } : null; } catch (e) { return null; }
}
on('GET', '/api/projsum', ({ req, q }) => projSum(req, q.get('week'), q.get('from'), q.get('to')));
/* 기간(2026-12-18): from · to(YYYY-MM-DD, 둘 다 포함)를 주면 그 기간, 없으면 week가 든 주(일 ~ 토). 비교는 바로 앞 같은 길이 기간.
   막대는 14개까지: 14일 이하는 하루씩, 길면 며칠씩 묶는다(bins: 칸마다 시작 날짜 · 날 수) */
function projSum(req, weekArg, fromArg, toArg) {
  // 팀 단위(2026-12-16): 팀마다 카드 한 장 - 그 팀 프로젝트 전체의 요청 · 작업을 합치고, 진척도는 그 팀 일정 전체
  const u = core.currentUser(), admin = core.isAdmin(req);
  const accts = core.readAccounts(), nameOf = (id) => { const a = accts.find((x) => String(x.id).toLowerCase() === String(id).toLowerCase()); return a ? String(a.name || a.id) : String(id); };
  const teams = core.fillTeamColors(core.readTeams());
  const tids = admin || (!u && !core.authRequired()) ? teams.map((t) => String(t.id)) : u ? core.managedTeams(u) : [];
  const ymd = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) && !isNaN(Date.parse(v + 'T00:00:00')) ? new Date(v + 'T00:00:00') : null;
  const DAY = 864e5; let d0, nd, custom = false;
  const f0 = ymd(fromArg), t0 = ymd(toArg);
  if (f0 && t0 && t0 >= f0) { d0 = f0; nd = Math.min(366, Math.round((t0 - f0) / DAY) + 1); custom = true; }
  else { const base = ymd(weekArg) || new Date(); d0 = new Date(base.getFullYear(), base.getMonth(), base.getDate() - base.getDay()); nd = 7; }   // 주: 일요일 시작(홈 일정 달력과 같게)
  const at0 = (i) => new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i).getTime();   // 서머타임이 없어도 날짜로 센다
  const w0 = d0.getTime(), w1 = at0(nd), p0 = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() - nd).getTime(), now = Date.now();
  const per = Math.max(1, Math.ceil(nd / 14)), nb = Math.ceil(nd / per);
  const bins = Array.from({ length: nb }, (_, i) => ({ start: localIso(new Date(at0(i * per))).slice(0, 10), days: Math.min(per, nd - i * per) }));
  const binOf = (t) => Math.min(nb - 1, Math.floor(Math.floor((t - w0) / DAY) / per));
  const ts = (v) => { const t = Date.parse(v || ''); return isNaN(t) ? 0 : t; };
  const entries = readDirJson(C.histEntries).filter((e) => e && !core.preReset(e));
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const OUT = /범위\s*제외|제외|drop|cancel|취소/i;   // 업무 범위 제외 · 취소 줄은 진척도에서 뺀다
  const out = tids.map((team) => {
    const t = teams.find((x) => String(x.id) === team) || {};
    const projs = core.readTeamProjects(team), steps = core.projSteps(projs), pname = {}; projs.forEach((x) => { pname[x.key] = String(x.name || x.key); });
    /* Figma 파일이 없는 요청(UX 문서 · 기준데이터 반영 등)도 그 팀 일로 센다(2026-12-18): 예전에는 빠져 관리 화면 보류 2건 · 변경 이력 · Claude 찾기 3건으로 달랐다 */
    const es = entries.filter((e) => (!e.fileKey || pname[e.fileKey] != null) && core.itemTeam(e) === team);
    const inD = new Array(nb).fill(0), doneD = new Array(nb).fill(0); let req = 0, done = 0, prevDone = 0, work = 0, wait = 0, hold = 0, last = 0;
    for (const e of es) {
      const at = ts(e.at), cr = e.kind === 'request' ? ts(e.createdAt) || at : 0, fin = e.kind === 'request' && e.status === '완료' ? at : 0;
      if (e.kind === 'work' && at >= w0 && at < w1) work++;   // 채팅으로 바로 고친 것은 요청과 따로 센다
      if (cr >= w0 && cr < w1) { inD[binOf(cr)]++; req++; }
      if (fin >= w0 && fin < w1) { doneD[binOf(fin)]++; done++; }
      if (fin >= p0 && fin < w0) prevDone++;
      if (e.kind === 'request' && !e.stopped) { if (e.status === '보류') hold++; else if (e.status === '대기' || e.status === '진행 중') wait++; }
      if (at > last) last = at;
    }
    const recent = es.slice().sort((a, b) => ts(b.at) - ts(a.at)).slice(0, 4).map((e) => ({
      at: e.at, uid: e.kind === 'request' ? String(e.uid || e.reqId || '') : '', kind: e.kind, project: pname[e.fileKey] || '',
      text: String(e.text || e.frame || e.page || '').replace(/\s+/g, ' ').slice(0, 120), where: String(e.frame || e.page || ''),
      status: e.kind === 'work' ? '작업' : String(e.status || ''), by: String(e.by || '') }));
    let progress = null; const sc = teamSchedule(team);
    if (sc) {
      const rows = sc.items.filter((r) => !OUT.test(String(r.status || '')));
      const n = rows.length, dn = rows.filter((r) => r.cat === 'done').length;
      const late = rows.filter((r) => r.cat !== 'done' && r.end && new Date(r.end).getTime() < today.getTime()).length;
      progress = { total: n, done: dn, pct: n ? Math.round(dn / n * 100) : 0, late, out: sc.items.length - n, at: sc.at };
    }
    return { team, teamName: String(t.name || team), color: parseInt(t.color, 10), managers: core.arr(t.managers).map(nameOf),
      projects: projs.map((x, i) => ({ key: x.key, name: String(x.name || x.key), link: String(x.link || ''), group: core.projGroup(x), step: steps[i] })),
      week: { in: inD, done: doneD, req, doneN: done, prevDone, work }, wait, hold, lastAt: last ? localIso(new Date(last)) : '', recent, progress };
  });
  return { week: localIso(new Date(w0)).slice(0, 10), from: localIso(new Date(w0)).slice(0, 10), to: localIso(new Date(w1 - DAY)).slice(0, 10), days: nd, custom, bins, today: localIso(new Date(now)).slice(0, 10), admin, items: out };
}

// ── 문서 · 회의록 파일 여러 개를 한 번에 읽기(화면 로딩용, 바꾸지 않음) — .history/guides · minutes 아래만 ──
//  팀(2026-11-13 점검): `.history/guides/…` · `minutes/…`는 지금 팀 위치로 읽는다(예전에는 늘 CURECA를 읽어 다른 팀 화면에 CURECA 문서가 보였다).
//  `.history/teams/{팀}/…`로 직접 주면 그 팀이 내 팀일 때만(화면)
on('POST', '/api/files', async ({ body, T, browser }) => {
  const b = await body(); const files = {};
  const mine = browser && core.authRequired() ? core.myTeams().map(String) : null;
  for (const p of core.arr(b.paths).slice(0, 2000)) {
    let rp; try { rp = decodeURIComponent(String(p)); } catch (e) { rp = String(p); }
    rp = rp.replace(/\\/g, '/').replace(/\/{2,}/g, '/').replace(/^\/+/, '');
    let tc = T, m = /^\.history\/teams\/([^/]+)\/(guides|minutes)\/(.+)$/i.exec(rp);
    if (m) { if (!core.teamIds().includes(m[1]) || (mine && !mine.includes(m[1]))) continue; tc = core.teamCtx(m[1]); rp = `.history/${m[2].toLowerCase()}/${m[3]}`; }
    if (!/^\.history\/(guides|minutes)\//i.test(rp)) continue;
    const gRoot = path.resolve(tc.guideRoot) + path.sep, mRoot = path.resolve(tc.minDir) + path.sep;
    const fp = path.resolve(tc.hist, rp.replace(/^\.history\//i, ''));
    if (!(fp.startsWith(gRoot) || fp.startsWith(mRoot))) continue;
    if (/[\\/]config[\\/]/.test(fp) || /[\\/]accounts[\\/]/.test(fp)) continue;
    const t = core.readText(fp); if (t == null) continue;
    try { if (!fs.statSync(fp).isFile()) continue; } catch (e) { continue; }
    files[String(p)] = t;
  }
  return { files };
}, { readSafe: true });

// ── 작업 데이터(.history) 크기, 5분 기억 (2026-11-18) ──
//  .history 전체(깃 폴더 .git 빼고) 합계와 항목별 크기. 0.9GB부터 미리 알림, 1GB부터 경고(화면은 appnav.js — 모든 작업자에게 하루 한 번 팝업).
//  항목: 캡처 · 첨부 · UX 문서(팀 문서 포함) · 사용량 통계 · 작업 이력 · 회의록 · 그 밖(계정 · 설정 · 충돌 기록 · 옮기기 기록 등)
let storeVal = null, storeAt = 0;
const STORE_KIND = { shots: '캡처', attach: '첨부', guides: 'UX 문서', usage: '사용량 통계', entries: '작업 이력', minutes: '회의록' };
function dirBytes(d) {
  let sum = 0, cnt = 0; let es = [];
  try { es = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return { sum, cnt }; }
  for (const x of es) {
    if (x.name === '.git') continue;
    const p = path.join(d, x.name);
    if (x.isDirectory()) { const r = dirBytes(p); sum += r.sum; cnt += r.cnt; }
    else { try { sum += fs.statSync(p).size; cnt++; } catch (e) {} }
  }
  return { sum, cnt };
}
// ── PC별 감시 상태(2026-11-19): 개발 PC(workbench/dev.flag)에서만. 다른 PC는 404 ──
on('GET', '/api/agents', ({ res, sendJson }) => {
  const ag = require('./agents');
  if (!ag.isDev()) return sendJson(res, 404, { error: '이 PC에서는 볼 수 없습니다.' });
  try { ag.report(agentInfo, claudeWayOf); } catch (e) {}   // 이 PC 것은 지금 값으로
  return { now: core.now(), me: C.pcSlug, items: ag.list() };
});
on('POST', '/api/agents', async ({ res, body, sendJson }) => {
  const ag = require('./agents'), b = (await body()) || {};
  if (!ag.isDev()) return sendJson(res, 403, { error: '개발 PC에서만 합니다.' });
  try { if (b.action === 'hide') return { ok: ag.hide(b.slug) }; return sendJson(res, 400, { error: 'action은 hide' }); } catch (e) { return sendJson(res, 400, { error: e.message }); }
});
// 개발 요청(2026-11-30): 남기기(add)는 모든 PC, 보기 · 처리 표시(set)는 개발 PC만
on('GET', '/api/devreq', ({ res, sendJson }) => {
  const ag = require('./agents');
  if (!ag.isDev()) return sendJson(res, 404, { error: '이 PC에서는 볼 수 없습니다.' });
  const items = ag.reqList(); return { items, open: items.filter((x) => x.status === '열림').length };
});
on('POST', '/api/devreq', async ({ res, body, sendJson }) => {
  const ag = require('./agents'), b = (await body()) || {};
  try {
    if (b.action === 'set') { if (!ag.isDev()) return sendJson(res, 403, { error: '처리 표시는 개발 PC에서만 합니다.' }); return { ok: true, item: ag.reqSet(b) }; }
    if (C.readonly) return sendJson(res, 403, { error: '읽기 전용 PC입니다.' });
    return { ok: true, item: ag.reqAdd(b) };
  } catch (e) { return sendJson(res, 400, { error: e.message }); }
});
// 주간 변경 요약(2026-12-03, weekly.js): ?week=그 주 아무 날(YYYY-MM-DD, 없으면 이번 주)
on('GET', '/api/weekly', ({ q, T }) => require('./weekly').data(T, String(q.get('week') || '')));
/* 답할 것(2026-12-03): 내가 낸 요청 가운데 「보류」 + 질문(ask)으로 내 답을 기다리는 것. 이 PC 요청 + 다른 PC 요청(.history/entries, 30일 안)
   다른 PC 요청에 보낸 답(.history/answers)이 아직 그 PC에 반영되지 않았으면 sent:true */
// 답을 기다리는 요청(2026-12-04): 「보류」 + 질문. 질문이 남은 「완료」(서버가 막기 전 데이터)도 넣는다
const waitsAnswer = (x) => !!(x && x.ask && (String(x.status) === '보류' || String(x.status) === '완료'));
function myName() { const u = core.meInfo().user; return u ? String(u.name || '') : String(core.meName() || ''); }
on('GET', '/api/asks', () => {
  const me = myName(), teams = core.myTeams().map((t) => String(t).toLowerCase()), out = [];
  const okTeam = (x) => !teams.length || teams.includes(String(core.itemTeam(x)).toLowerCase());
  const loc = core.arr((core.readJson(C.reqFile) || {}).items).filter(Boolean);
  for (const x of loc) if (waitsAnswer(x) && !x.stopped && (!me || String(x.author || '') === me) && okTeam(x))
    out.push({ local: true, entry: C.pcSlug + '_' + x.id, uid: String(x.uid || x.id), reqId: String(x.id), pc: C.pcName, frame: String(x.frame || ''), page: String(x.page || ''), q: String((x.ask && x.ask.q) || ''), at: String(x.updatedAt || '') });
  let pend = []; try { pend = fs.readdirSync(path.join(C.histDir, 'answers')).filter((n) => n.endsWith('.json')); } catch (e) {}
  const since = Date.now() - 30 * 86400000;
  let names = []; try { names = fs.readdirSync(C.histEntries).filter((n) => n.endsWith('.json') && !n.startsWith(C.pcSlug + '_')); } catch (e) {}
  for (const n of names) {
    const e = core.readJson(path.join(C.histEntries, n));
    if (!e || e.kind !== 'request' || !waitsAnswer(e) || core.preReset(e) || (Date.parse(e.at) || 0) < since) continue;
    if ((me && String(e.by || '') !== me) || !okTeam(e)) continue;
    const slug = String(e.id || n.replace(/\.json$/, '')).split('_')[0];
    out.push({ local: false, entry: String(e.id || n.replace(/\.json$/, '')), uid: String(e.uid || e.reqId), reqId: String(e.reqId || ''), slug, pc: String(e.pc || slug), frame: String(e.frame || ''), page: String(e.page || ''),
      q: String((e.ask && e.ask.q) || ''), at: String(e.at || ''), sent: pend.some((p) => p.startsWith(slug + '_' + e.reqId + '_')) });
  }
  out.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  return { items: out };
});
// 다른 PC 요청에 답하기(2026-12-03): 그 PC가 1분마다(writes.js handoffTick) 가져가 「답하기」와 같게 반영한다
on('POST', '/api/answers', async ({ res, body, sendJson }) => {
  // close:true = 종료 처리(그 PC가 보류 · 대기 요청을 「완료」로 닫음, 글은 「종료 처리 - 이유」)
  const b = (await body()) || {}, id = String(b.entry || ''), close = !!b.close, why = String(b.reason || '').trim().slice(0, 500);
  const txt = close ? '종료 처리' + (why ? ' - ' + why : '') : String(b.text || '').trim();
  if (!/^[a-z0-9-]+_R\d+$/.test(id)) return sendJson(res, 400, { error: 'entry가 맞지 않습니다.' });
  if (!txt) return sendJson(res, 400, { error: '답을 고르거나 입력해 주세요.' });
  const slug = id.split('_')[0]; if (slug === C.pcSlug) return sendJson(res, 400, { error: '이 PC 요청은 Workbench에서 답합니다.' });
  const e = core.readJson(path.join(C.histEntries, id + '.json'));
  if (!e || (close ? !['보류', '대기'].includes(String(e.status)) : !waitsAnswer(e))) return sendJson(res, 400, { error: close ? '보류 · 대기인 요청만 종료 처리할 수 있습니다.' : '질문을 기다리는 요청이 아닙니다(이미 답했거나 바뀌었을 수 있습니다).' });
  // 두 번 보내기 막기(2026-12-04): 그 PC가 아직 가져가지 않은 답이 있으면 거절(새로 고침 뒤 다시 보내 두 답이 반영되던 것)
  try { if (fs.readdirSync(path.join(C.histDir, 'answers')).some((n) => n.startsWith(slug + '_' + e.reqId + '_') && n.endsWith('.json'))) return sendJson(res, 409, { error: '이 요청에 보낸 답이 아직 그 PC에 반영되지 않았습니다(그 PC가 켜지면 1분 안에 반영). 다시 보내지 않아도 됩니다.' }); } catch (er) {}
  const d = new Date(), p = (n) => String(n).padStart(2, '0'), ts = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  const a = { to: slug, reqId: String(e.reqId), entry: id, text: txt.slice(0, 8000), resolve: close || !!b.resolve, close, by: String((core.hasAccounts() && myName()) || b.by || myName() || C.pcName), pc: C.pcName, at: core.now() };
  const dir = path.join(C.histDir, 'answers'); fs.mkdirSync(dir, { recursive: true });
  core.writeJson(path.join(dir, `${slug}_${e.reqId}_${ts}.json`), a); core.syncWant();
  return { ok: true, sent: a };
});
// 알림(2026-12-03, notices.js): 이 PC 로그인 사용자에게 온 것 · 읽음 표시
on('GET', '/api/notices', () => require('./notices').mine());
// 메시지 이미지(2026-12-21): 받은 사람 · 보낸 사람만
on('GET', '/api/notices/img', ({ q, res, send, sendJson }) => {
  const p = require('./notices').imgFile(q.get('f')); if (!p) return sendJson(res, 404, { error: '이미지를 찾지 못했습니다.' });
  const ext = path.extname(p).slice(1); send(res, 200, ext === 'jpg' ? 'image/jpeg' : 'image/' + ext, fs.readFileSync(p));
});
on('POST', '/api/notices', async ({ res, body, sendJson }) => {
  const b = (await body()) || {};
  if (b.action === 'read') return { ok: true, read: require('./notices').markRead(b.ids) };
  // 메시지 보내기(2026-12-03): {action:'send', to(이름 | '*' = 지금 팀 전체), body}
  if (b.action === 'send') {
    if (C.readonly) return sendJson(res, 403, { error: '읽기 전용 PC입니다.' });
    try { return { ok: true, item: require('./notices').send(b) }; } catch (e) { return sendJson(res, 400, { error: e.message }); }
  }
  return sendJson(res, 400, { error: 'action은 read · send' });
}, { readSafe: true });
// 메뉴 이용 기록(2026-12-21, uilog.js): 화면(appnav.js)이 모아 보낸 페이지 이동 · 버튼 클릭을 .history/uilog/에 덧붙인다. 기록만(보는 화면 없음)
on('POST', '/api/uilog', async ({ body }) => {
  let b = {}; try { b = (await body()) || {}; } catch (e) { return { ok: false }; }
  return { ok: true, n: require('./uilog').add(b.items) };
});

// 일정 메모(2026-12-16, memos.js): 홈 2주 달력의 내 메모. GET ?from=&to=(YYYY-MM-DD) · POST {action:add(date,text) | edit(id,text) | del(id)}
on('GET', '/api/memos', ({ q }) => ({ items: require('./memos').list(q.from, q.to) }));
on('POST', '/api/memos', async ({ res, body, sendJson }) => {
  const b = (await body()) || {}, M = require('./memos');
  if (C.readonly || !core.exists(C.histDir)) return sendJson(res, 403, { error: '이 PC에서는 메모를 저장할 수 없습니다(읽기 전용이거나 공유 폴더가 없음).' });
  try {
    if (b.action === 'add') return { ok: true, item: M.add(b) };
    if (b.action === 'edit') return { ok: true, item: M.edit(b) };
    if (b.action === 'del') return { ok: M.del(b.id) };
  } catch (e) { return sendJson(res, 400, { error: e.message }); }
  return sendJson(res, 400, { error: 'action은 add · edit · del' });
});
on('GET', '/api/notices/people', () => ({ items: require('./notices').people(), team: core.currentTeam() }));
on('GET', '/api/notices/sent', () => ({ items: require('./notices').sent() }));   // 내 정보 「보낸 메시지」
// 메시지 묶음(2026-12-21): 받은 · 보낸 묶음 목록, 한 묶음 보기
on('GET', '/api/notices/threads', () => ({ items: require('./notices').threads() }));
on('GET', '/api/notices/thread', ({ q, res, sendJson }) => { const t = require('./notices').thread(q.get('id')); return t || sendJson(res, 404, { error: '메시지를 찾지 못했습니다(지난 30일 것만 남습니다).' }); });
/* 메시지 「관련」 고르기(2026-12-21): 지금 팀의 요청 · 화면 · 문서 · 일정 가운데 q가 든 것(각 최대 12개). link는 이 사이트 페이지 */
on('GET', '/api/notices/refs', ({ q, T, req }) => {
  const SEE = { req: ['history', 'workbench'], screen: ['workbench'], doc: ['guide'], sched: ['plan'] }, see = {}; for (const t in SEE) see[t] = core.canSee(req, SEE[t]);   // 볼 수 있는 메뉴의 것만(보안 점검 8번 F15)
  const k = String(q.get('q') || '').trim().toLowerCase(), hit = (t) => !k || String(t).toLowerCase().includes(k), out = [], MAX = 12;
  const push = (t, label, link) => { if (see[t] && out.filter((x) => x.t === t).length < MAX && label && hit(label)) out.push({ t, label: String(label).slice(0, 80), link }); };
  // 요청: 이 PC 요청 목록(새것이 위)
  const reqs = core.arr((core.readJson(C.reqFile) || {}).items).filter((r) => !r.team || String(r.team).toLowerCase() === String(T.team).toLowerCase());
  for (const r of reqs.slice().sort((a, b) => String(b.id).localeCompare(String(a.id), 'en', { numeric: true }))) push('req', r.id + ' ' + (r.frame || String(r.text || '').split('\n')[0]).trim(), 'Change_History.html?entry=' + encodeURIComponent(r.uid || r.id));
  // 화면: 팀 프로젝트의 작업 페이지 프레임
  for (const { item: tp } of core.visibleTeamProjects(T.team)) {
    if (!testKey(tp.key)) continue;
    const cat = core.readJson(path.join(projDir(tp.key), 'catalog.json')); if (!cat) continue;
    const ep = (readProj(tp.key) || {}).editablePageId || cat.editablePageId;   // 작업 페이지(지금 고른 것)
    for (const pg of core.arr(cat.pages)) if (pg.id === ep || (!ep && pg.editable)) for (const fr of core.arr(pg.frames)) push('screen', String(fr[1] || ''), 'Figma_Workbench.html?p=' + encodeURIComponent(tp.key));
  }
  // 문서: 팀 규칙 저장소의 문서(지운 것 · 옛 폴더 빼고)
  for (const name of dirNames(T.guideRoot)) {
    if (/^(_|old-)/.test(name)) continue;
    const m = core.readJson(path.join(T.guideRoot, name, 'meta.json')); if (m && m.title) push('doc', m.title, 'UX_Guide.html?g=' + encodeURIComponent(name));
  }
  // 일정: 마지막으로 받은 일정(작업명 칸이 있는 표)
  const sc = core.readJson(T.sheetConf) || {};
  let data = null;
  if (sc.provider === 'azure') data = core.readJson(path.join(T.sheetCache, 'azure.json')) || ((core.readJson(azShared(T)) || {}).data);
  else { try { const fsn = fs.readdirSync(T.sheetCache).filter((n) => /\.json$/i.test(n) && !/회의록/.test(n)).map((n) => ({ n, t: fs.statSync(path.join(T.sheetCache, n)).mtimeMs })).sort((a, b) => b.t - a.t); if (fsn[0]) data = core.readJson(path.join(T.sheetCache, fsn[0].n)); } catch (e) {} }
  const V = data && Array.isArray(data.values) ? data.values : [];
  const hi = V.slice(0, 4).findIndex((row) => core.arr(row).some((c) => /작업명|업무명/.test(String(c))));
  if (hi >= 0) {
    const H = V[hi].map(String), ci = H.findIndex((c) => /작업명|업무명/.test(c)), mi = H.findIndex((c) => /^메뉴/.test(c)), seen = new Set();
    for (const row of V.slice(hi + 1)) {
      const nm = String(row[ci] || '').trim(); if (!nm || seen.has(nm)) continue; seen.add(nm);
      const mn = mi >= 0 ? String(row[mi] || '').trim() : '';
      push('sched', (mn ? '[' + mn + '] ' : '') + nm, 'Work.html?tab=schedule&q=' + encodeURIComponent(nm));
    }
  }
  return { items: out };
});
on('GET', '/api/storage', () => {
  if (!storeVal || Date.now() - storeAt >= 300000) {
    const kinds = {}; let total = 0, files = 0;
    const add = (k, r) => { kinds[k] = (kinds[k] || 0) + r.sum; total += r.sum; files += r.cnt; };
    let es = []; try { es = fs.readdirSync(C.histDir, { withFileTypes: true }); } catch (e) {}
    for (const x of es) {
      if (x.name === '.git') continue;
      const p = path.join(C.histDir, x.name);
      if (!x.isDirectory()) { try { add('그 밖', { sum: fs.statSync(p).size, cnt: 1 }); } catch (e) {} continue; }
      if (x.name === 'teams') {   // 다른 팀: teams/{id}/guides · minutes · config …
        let ts = []; try { ts = fs.readdirSync(p, { withFileTypes: true }); } catch (e) {}
        for (const t of ts) { if (!t.isDirectory()) continue; let ss = []; try { ss = fs.readdirSync(path.join(p, t.name), { withFileTypes: true }); } catch (e) {}
          for (const s of ss) { const sp = path.join(p, t.name, s.name); add(STORE_KIND[s.name] || '그 밖', s.isDirectory() ? dirBytes(sp) : (() => { try { return { sum: fs.statSync(sp).size, cnt: 1 }; } catch (e) { return { sum: 0, cnt: 0 }; } })()); } }
        continue;
      }
      add(STORE_KIND[x.name] || '그 밖', dirBytes(p));
    }
    const shots = (kinds['캡처'] || 0) + (kinds['첨부'] || 0);
    storeVal = { totalBytes: total, files, kinds, warnBytes: 966367641, limitBytes: 1073741824, shotsBytes: shots, at: new Date().toISOString() };
    storeAt = Date.now();
  }
  return storeVal;
});

// ── 일정/작업 파일 목록(임시 정책 · 논의 · 고객 논의 · 결정 · 화면 수정) ──
const pad2 = (n) => String(n).padStart(2, '0');
const localIso = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
on('GET', '/api/plan/files', ({ q, T }) => {
  const dir = String(q.get('dir') || '');
  // discussions = 논의 대상(새 흐름, 2026-11-12). 나머지는 예전 구조(임시 정책 · 논의 · 고객 논의 · 결정 · 화면 수정)를 쓰는 PC를 위해 남긴다
  if (!['discussions', 'provisional', 'pending', 'customer-agenda', 'decisions', 'screen-fixes'].includes(dir)) throw new Error('알 수 없는 폴더: ' + dir);
  const base = path.join(T.guideRoot, dir), out = [];
  // PowerShell Get-ChildItem -Recurse와 같은 순서: 그 폴더의 파일 → 하위 폴더(이름순)
  const walk = (d, rel) => {
    let es = []; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    const names = ciSort(es.map((x) => x.name));
    for (const n of names) { const x = es.find((e) => e.name === n); if (x.isFile() && n.toLowerCase().endsWith('.md')) { const r = rel ? `${rel}/${n}` : n; out.push({ path: `${dir}/${r}`, url: `${T.guideRel}/${dir}/${r}`, closed: r.startsWith('closed/'), at: localIso(fs.statSync(path.join(d, n)).mtime) }); } }
    for (const n of names) { const x = es.find((e) => e.name === n); if (x.isDirectory()) walk(path.join(d, n), rel ? `${rel}/${n}` : n); }
  };
  walk(base, '');
  // 논의 대상 처리 표시(2026-12-04, writes.js planMark): 다른 PC에서 답 · 정리안이 걸린 DS {DS → {job, sub, by, pc, status, at}}, 하루 지난 것은 뺀다
  if (dir === 'discussions') {
    const bd = path.join(base, '.busy'), busy = {};
    for (const n of core.listJson(bd)) { const o = core.readJson(path.join(bd, n)); if (o && o.job && Date.now() - (Date.parse(o.at) || 0) < 86400000) busy[n.replace(/\.json$/i, '')] = o; }
    return { files: out, busy, pc: C.pcName };
  }
  return { files: out };
});

// ── UX 문서 깃 기록(직접 수정 보기): gitlog · gitfile ──
function gitUtf8(a) {
  try { const r = spawnSync(require('./sync').gitBin() || 'git', a, { encoding: 'buffer', timeout: 15000, windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
    return r.status === 0 ? r.stdout.toString('utf8') : ''; } catch (e) { return ''; }
}
on('GET', '/api/guides/gitlog', ({ q, T }) => {
  let since = String(q.get('since') || ''); if (!/^[0-9T:+.\-]{10,40}$/.test(since)) since = '';
  // 기준 시각을 안 주면 그 팀의 _log.json(since 이전 기록은 지운 것)을 쓴다 — 예전에는 화면이 늘 CURECA 것을 읽었다
  if (!q.get('since')) { const lj = core.readJson(path.join(T.guideRoot, '_log.json')); const s = String((lj && lj.since) || ''); if (/^[0-9T:+.\-]{10,40}$/.test(s)) since = s; }
  const gp = T.rel + 'guides';
  const a = ['-C', C.histDir, '-c', 'core.quotepath=false', 'log', '--name-status', '--date=iso-strict', '--pretty=format:@@%H|%ad|%an|%s', '-n', '300'];
  if (since) a.push('--since=' + since); a.push('--', gp);
  const items = []; let cur = null;
  const gl = gp.length + 1;
  for (let ln of gitUtf8(a).split('\n')) {
    ln = ln.replace(/\r$/, '');
    if (ln.startsWith('@@')) { const p = ln.slice(2).split('|'); cur = { hash: p[0], at: p[1], by: p[2], msg: p.length > 3 ? p.slice(3).join('|') : '', files: [], revs: [] }; items.push(cur); continue; }
    if (!cur || !ln.trim()) continue;
    const c2 = ln.split('\t'), st = c2[0].slice(0, 1), fp = c2[c2.length - 1], from = c2.length > 2 ? c2[1] : '';
    if (!fp.startsWith(gp + '/') || fp === gp + '/_log.json') continue;
    // 수정본 기록(rev/{rev}.json): 그 저장이 같이 바꾼 원본 파일은 아래에서 뺀다
    const rv = /^([^/]+)\/rev\/([^/]+)\.json$/.exec(fp.slice(gl)); if (rv && !/\.check-/.test(rv[2]) && st !== 'D') { cur.revs.push({ doc: rv[1], rev: rv[2] }); continue; }
    if (/\/rev\/|\.check-[^/]*\.json$|\/meta\.json$/.test(fp)) continue;
    cur.files.push({ st, path: fp.slice(gl), from: from ? from.slice(Math.min(gl, from.length)) : '' });
  }
  /* 수정 요청 · 직접 수정(수정본 경로)은 수정본(rev/)과 원본을 함께 바꿔 같은 커밋에 들어간다. 그 원본까지 「파일 직접 수정」으로 보이면
     변경이력에 같은 수정이 두 번(수정 · 파일 직접 수정) 잡히므로, 그 커밋에서 수정본이 가리키는 원본 파일과 처음 내용 보관(_처음/)은 뺀다(2026-11-16) */
  for (const it of items) {
    for (const r of it.revs) {
      const dd = path.join(T.guideRoot, r.doc), j = core.readJson(path.join(dd, 'rev', r.rev + '.json')), m = core.readJson(path.join(dd, 'meta.json'));
      if (!j || !m) continue;   // 지운 문서 · 기록이면 그대로 둔다
      const orig = path.relative(T.guideRoot, origPath(dd, m, String(j.file || ''))).replace(/\\/g, '/');
      it.files = it.files.filter((x) => x.path !== orig);
    }
    delete it.revs;
  }
  /* 자동 기록(policy.js, 원본이 커밋된 뒤 따로 남김)이 있는 원본 변경도 뺀다(2026-12-14 점검 - 「직접 수정」과 「수정(자동 기록)」 두 번 보였다).
     같은 원본 파일 · 커밋 시각 15분 안의 auto 수정본이면 같은 수정 */
  const autoOf = {};
  const autos = (doc) => { if (autoOf[doc]) return autoOf[doc]; const out = autoOf[doc] = []; const dd = path.join(T.guideRoot, doc), m = core.readJson(path.join(dd, 'meta.json')); if (!m) return out;
    let fl = []; try { fl = fs.readdirSync(path.join(dd, 'rev')).filter((f) => /\.json$/.test(f) && !/\.check-/.test(f)); } catch (e) {}
    for (const f of fl) { const j = core.readJson(path.join(dd, 'rev', f)); if (j && j.auto) out.push({ orig: path.relative(T.guideRoot, origPath(dd, m, String(j.file || ''))).replace(/\\/g, '/'), at: Date.parse(j.at) || 0 }); }
    return out; };
  for (const it of items) { const t = Date.parse(it.at) || 0; it.files = it.files.filter((x) => !autos(x.path.split('/')[0]).some((r) => r.orig === x.path && Math.abs(r.at - t) < 15 * 60000)); }
  return { items: items.filter((x) => x.files.length), root: ".history/" + gp, since };   // root: 화면에 전체 경로로 보이게(2026-11-16)
});
on('GET', '/api/guides/gitfile', ({ q, T, res, send }) => {
  const h = String(q.get('hash') || ''), fp = String(q.get('path') || '');
  if (!/^[0-9a-f]{7,40}$/.test(h) || !fp || /\.\./.test(fp) || /^(accounts|config)\//.test(fp)) throw new Error('잘못된 요청입니다.');
  const ref = q.get('prev') ? h + '^' : h;
  send(res, 200, 'text/plain; charset=utf-8', gitUtf8(['-C', C.histDir, 'show', `${ref}:${T.rel}guides/${fp}`]));
});

// ── 일정 시트 읽기(구글 Apps Script 웹 앱을 거침, Sheet-Check) — 받은 값은 사본(.sheet_cache)에 두고, 닿지 못하면 사본을 준다 ──
function sheetCheck(txt) {
  txt = String(txt).trim();
  if (!txt.startsWith('{')) {
    const plain = txt.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ');
    const m = />\s*([^<>]*(?:Error|Exception|행\))[^<>]*)</.exec(plain);
    if (m) throw new Error('시트 스크립트 오류: ' + m[1].trim().replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'") + ' — tools/google-sheet-bridge.gs 최신본으로 바꾸고 새 버전으로 다시 배포해 주세요.');
    throw new Error('웹 앱 응답이 JSON이 아닙니다. 배포의 액세스 권한이 「모든 사용자」인지, 웹 앱 주소가 /exec로 끝나는지 확인해 주세요.');
  }
  if (txt.startsWith('{"error"')) { let e = ''; try { e = String(JSON.parse(txt).error); } catch (x) {} throw new Error(e); }
  return txt;
}
// ── Azure DevOps Boards에서 작업 항목 가져오기(2026-11-17) ──
//  팀 설정(sheet.json azure {org, project, scope, startField, endField, doneStates}) + 이 PC 토큰(azure_pat.json[팀])으로 읽기만 한다.
//  범위: 비우면 프로젝트 전체 · 저장 쿼리 링크(…/_queries/query/{id}) · 영역(Area) 또는 반복(Iteration) 경로(그 아래 전부)
//  결과는 구글 시트와 같은 표 모양(values)으로 돌려줘 일정 · 주간 진행 현황이 그대로 쓴다
const AZ_MAX = 1000;
function azureConf(T) {
  const cf = core.readJson(T.sheetConf) || {}, az = cf.azure || {};
  if (cf.provider !== 'azure' || !az.org || !az.project) throw new Error('Azure DevOps가 연결되지 않았습니다. [일정 연결]에서 조직 · 프로젝트를 넣어 주세요.');
  // sheet.json은 깃으로 다른 PC에서도 온다 - 저장할 때(writes.js)와 같은 형식이 아니면 토큰을 보내지 않는다(2026-12-17 보안 점검 F2)
  const org = String(az.org).replace(/\/+$/, '');
  if (!/^https:\/\/(dev\.azure\.com\/[^/\s?#@]+|[A-Za-z0-9-]+\.visualstudio\.com)$/.test(org)) throw new Error('조직 주소가 https://dev.azure.com/{조직} 또는 https://{조직}.visualstudio.com 형식이 아니어서 토큰을 보내지 않았습니다. [일정 연결]에서 조직을 확인해 주세요.');
  az.org = org;
  const pat = String((core.readJson(path.join(C.setupDir, 'azure_pat.json')) || {})[T.team] || '');
  if (!pat) throw new Error('이 PC에 Azure DevOps 토큰이 없습니다. [일정 연결]에서 각자 개인 액세스 토큰(PAT)을 넣어 주세요.');
  return { az, pat };
}
async function azureCall({ az, pat }, method, url, body) {
  let r;
  try {
    r = await fetch(url, { method, redirect: 'manual', signal: AbortSignal.timeout(60000),
      headers: { Authorization: 'Basic ' + Buffer.from(':' + pat).toString('base64'), Accept: 'application/json', 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  } catch (e) { throw new Error('Azure DevOps에 닿지 못했습니다: ' + e.message); }
  const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
  // 토큰이 틀리면 로그인 화면으로 넘기거나(302 · 203 HTML) 401을 준다
  if (r.status === 401 || r.status === 203 || (r.status >= 300 && r.status < 400) || (!j && r.ok)) throw new Error('토큰이 거부되었습니다. 토큰이 만료되었거나, 조직이 다르거나, 범위(Work Items · Read)가 빠졌는지 확인해 주세요.');
  if (!r.ok) {
    const m = j && (j.message || (j.value && j.value.Message)) ? String(j.message || j.value.Message) : txt.slice(0, 200);
    if (r.status === 404) throw new Error('조직 · 프로젝트 · 쿼리를 찾지 못했습니다(' + m + ')');
    throw new Error('Azure DevOps 오류 ' + r.status + ': ' + m);
  }
  return j;
}
const azDate = (v) => { if (!v) return ''; const d = new Date(v); if (isNaN(d)) return String(v); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
// ── 주간보고로 일정표(WBS) 만들기(2026-11-19, STAgora) ──
//  팀 설정 azure.report(예: 「[주간보고 UX/UI]」)가 있으면: 제목에 그 글이 들고 「/ All」로 끝나는 WorkPlanner 중 가장 최근 스프린트(태그 · 제목의 PL-월.주차, 같으면 나중에 만든 것)를 골라
//  그 보고서(Custom.WPN_Report HTML)의 「주요 일정」 표에서 User Story와 묶음(Local · 운영팀 …)을 읽고, User Story의 하위 [UX] · [UI] 작업을 DevOps에서 바로 읽어
//  CURECA 일정표(구글 시트)와 같은 모양의 표로 만든다 — 열: Part · ID · 메뉴(User Story) · 작업명 · 시작일 · 완료일 · UX/UI 담당자 · UX/UI 상태 + 평일 간트(UX 초록 · UI 파랑)
const WBS_DAYS = '일월화수목금토';
function azState(s) { s = String(s || ''); if (/^(resolved|closed|done|completed)$/i.test(s)) return '완료'; if (/^(in progress|active|doing|committed|developed)$/i.test(s)) return '진행 중'; if (/^(new|to do|todo|proposed|approved)$/i.test(s)) return '대기'; return s; }
// 담당자 이름: 괄호 안 영어(「최부윤 (Booyoon Sydney Choi) 차장」 → 「최부윤 차장」, 「김목화 (BREX)」 → 「김목화」, 2026-11-25)와 끝 괄호를 뺀다
function azWho(w) { const n = w && typeof w === 'object' ? String(w.displayName || w.uniqueName || '') : String(w || ''); return n.replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, '').replace(/\s*\([^)]*\)\s*$/, '').replace(/\s{2,}/g, ' ').trim(); }
// Part 이름: 묶음 제목 「[주간보고 UX/UI] PL-11.4 / 검사실」 · 「… PL-11.4 검사실」 → 「검사실」(2026-11-24: 「/」가 없으면 「UX/UI」의 「/」에서 잘려 「UI] PL-11.4 검사실」로 나오던 것)
function wbsPart(g) {
  const t = String(g || '').replace(/^\s*\[[^\]]*\]\s*/, '').replace(/^PL-\d+\.\d+\s*/i, '').replace(/^[\/\-:·\s]+/, '').trim();
  return t || String(g || '').trim();
}
// Part 색(Part 칸만, 파스텔): 표에 있는 Part를 이름 차례로 늘어놓아 하나씩(겹치지 않게)
const WBS_PART_C = ['#fde2e4', '#e2ece9', '#dfe7fd', '#fff1c1', '#e8dff5', '#d7f2f7', '#fce1c8', '#e4f4d4', '#f6dfeb', '#e0e4ea'];
// 담당자 · 상태 한 칸(2026-11-25): 작업명 줄은 [UX] · [UI] 작업을 합쳐 보인다. 상태는 DevOps 원래 이름(In Progress · Resolved · New · To Do …)
//  여럿이면: 모두 같으면 그것, 진행 중인 것이 있으면 그것, 모두 끝났으면 끝난 것, 끝남과 시작 전이 섞이면 In Progress
function azKind(s) { s = String(s || ''); if (/^(resolved|closed|done|completed)$/i.test(s)) return 'done'; if (/^(in progress|active|doing|committed|developed)$/i.test(s)) return 'prog'; if (/^(new|to do|todo|proposed|approved)$/i.test(s)) return 'todo'; return 'etc'; }
function azMergeState(list) {
  const xs = list.filter(Boolean); if (!xs.length) return ''; if (xs.every((x) => x === xs[0])) return xs[0];
  const k = xs.map(azKind), pi = k.indexOf('prog'); if (pi >= 0) return xs[pi];
  if (k.every((x) => x === 'done')) return xs[0];
  if (k.includes('done') && k.includes('todo')) return 'In Progress';
  return xs[0];
}
const AZ_STATE_C = {};
async function azureWbs(T, cx) {
  const az = cx.az, base = az.org + '/' + encodeURIComponent(az.project) + '/_apis/wit/', v = 'api-version=7.0', key = String(az.report).trim();
  const esc = (s) => s.replace(/'/g, "''");
  // ① 최신 스프린트 「… / All」 보고서
  const q = await azureCall(cx, 'POST', base + 'wiql?' + v + '&$top=200', { query: `SELECT [System.Id] FROM WorkItems WHERE [System.TeamProject] = @project AND [System.Title] CONTAINS '${esc(key)}' AND [System.Title] CONTAINS 'All' ORDER BY [System.CreatedDate] DESC` });
  const cand = core.arr(q && q.workItems).map((x) => x.id).slice(0, 200);
  if (!cand.length) throw new Error(`「${key} … / All」 주간보고를 찾지 못했습니다.`);
  const cb = await azureCall(cx, 'POST', base + 'workitemsbatch?' + v, { ids: cand, fields: ['System.Id', 'System.Title', 'System.Tags', 'System.CreatedDate'] });
  const sprOf = (f) => /PL-(\d+)\.(\d+)/i.exec(String(f['System.Tags'] || '') + ' ' + String(f['System.Title'] || ''));
  // 차례: 만든 해 · PL-월.주차(해가 바뀌어 1.1이 12.4보다 뒤에 오게), 같으면 나중에 만든 것
  const spr = (f) => { const m = sprOf(f); return m ? (new Date(f['System.CreatedDate']).getFullYear() || 0) * 10000 + +m[1] * 100 + +m[2] : 0; };
  const reps0 = core.arr(cb && cb.value).filter((w) => /\/\s*All\s*$/i.test(String(w.fields['System.Title'] || '')))
    .sort((a, b) => (spr(b.fields) - spr(a.fields)) || (Date.parse(b.fields['System.CreatedDate']) - Date.parse(a.fields['System.CreatedDate'])));
  if (!reps0.length) throw new Error(`「${key} … / All」 주간보고를 찾지 못했습니다.`);
  // 주차(버전)마다 보고서 하나(같은 주차가 여럿이면 나중에 만든 것) — 버전별로 누적(2026-11-24). 최신 26주까지
  const reps = [], seenV = {};
  for (const w of reps0) { const m = sprOf(w.fields), ver = m ? +m[1] + '.' + +m[2] : ''; if (!ver || seenV[ver]) continue; seenV[ver] = 1; reps.push({ id: w.id, ver }); if (reps.length >= 26) break; }
  if (!reps.length) reps.push({ id: reps0[0].id, ver: '' });
  // ② 보고서마다 「주요 일정」 표: 묶음 제목(div title="[주간보고…]") 아래 User Story 줄(└ 없는 줄). 같은 묶음 제목이 다시 나오면 「상세 일정」이라 멈춘다
  //  같은 User Story(ID)가 여러 버전에 있으면 최신 버전에만 둔다(앞 버전 줄은 보이지 않음). 줄 차례 = 최신 버전부터
  const stories = [], seenS = {}; let rep = null, sprint = '';
  for (const rp of reps) {
    let w; try { w = await azureCall(cx, 'GET', base + 'workitems/' + rp.id + '?' + v); } catch (e) { if (!rep) throw e; continue; }   // 최신이 아닌 보고서는 못 읽어도 건너뜀
    if (!rep) { rep = w; const rf0 = w.fields || {}; sprint = (/PL-\d+\.\d+/i.exec(String(rf0['System.Tags'] || '') + ' ' + rf0['System.Title']) || [''])[0]; }
    const html = String((w.fields || {})['Custom.WPN_Report'] || ''), s0 = html.indexOf('주요 일정');
    if (s0 < 0) { if (rep === w) throw new Error('주간보고에 「주요 일정」이 없습니다(WorkPlanner 보고서를 다시 만들어 주세요).'); continue; }
    const part = html.slice(s0), seenG = {}, mine = {};
    const re = /<tr\b([\s\S]*?)<\/tr>/g; let m, g = '';
    while ((m = re.exec(part))) {
      const row = m[1], gt = /<div title="(\[[^"]*주간보고[^"]*)"/.exec(row);   // 묶음 제목은 표 머리 줄 안에 있다
      if (gt) { const t = gt[1].replace(/&amp;/g, '&'); if (seenG[t]) break; seenG[t] = 1; g = t; continue; }
      const id = /_workitems\/edit\/(\d+)/.exec(row); if (!id || !g || row.includes('└')) continue;
      if (mine[id[1]]) break;   // 같은 User Story가 다시 나오면 「상세 일정」
      mine[id[1]] = 1;
      if (seenS[id[1]]) continue; seenS[id[1]] = 1;   // 더 최신 버전에 이미 있음
      stories.push({ id: +id[1], group: g, ver: rp.ver });
    }
  }
  if (!rep) throw new Error(`「${key} … / All」 주간보고를 읽지 못했습니다.`);
  const rf = rep.fields || {};
  if (!stories.length) throw new Error('주간보고 「주요 일정」에서 User Story를 찾지 못했습니다.');
  // ③ User Story + 하위 작업(Hierarchy-Forward) 읽기
  const sf = az.startField || 'Microsoft.VSTS.Scheduling.StartDate', ef = az.endField || 'Microsoft.VSTS.Scheduling.TargetDate';
  const sById = {};
  for (let i = 0; i < stories.length; i += 200) {   // 버전을 누적하면 200개를 넘을 수 있다(한 번에 200개까지)
    const st = await azureCall(cx, 'GET', base + 'workitems?ids=' + stories.slice(i, i + 200).map((x) => x.id).join(',') + '&$expand=relations&errorPolicy=omit&' + v);
    core.arr(st && st.value).forEach((w) => { if (w) sById[w.id] = w; });
  }
  // 하위 작업(Child)과 함께 Related로 이은 작업도 읽는다(2026-12-21 - [UX] Task를 Related로만 이은 경우가 있음). Related는 아래 ④에서 Task이고 [UX] · [UI] 제목이며 다른 User Story의 하위 작업이 아닐 때만 쓴다
  const relOf = (w, rel) => core.arr(w && w.relations).filter((r) => r.rel === rel).map((r) => +String(r.url).split('/').pop()).filter(Boolean);
  const kidIds = []; stories.forEach((s) => { const w = sById[s.id]; s.kids = relOf(w, 'System.LinkTypes.Hierarchy-Forward'); s.rels = relOf(w, 'System.LinkTypes.Related').filter((id) => !s.kids.includes(id)); kidIds.push(...s.kids, ...s.rels); });
  const childOf = new Set(); stories.forEach((s) => s.kids.forEach((id) => childOf.add(id)));
  stories.forEach((s) => { s.kids = s.kids.concat(s.rels.filter((id) => !childOf.has(id) && !sById[id])); });
  const kById = {}, OE = 'Microsoft.VSTS.Scheduling.OriginalEstimate', CW = 'Microsoft.VSTS.Scheduling.CompletedWork';
  let kf = ['System.Id', 'System.Title', 'System.State', 'System.AssignedTo', 'System.WorkItemType', sf, ef, OE, CW];
  const readKids = async (ids) => { for (let i = 0; i < ids.length; i += 200) {
    let r;
    try { r = await azureCall(cx, 'POST', base + 'workitemsbatch?' + v, { ids: ids.slice(i, i + 200), fields: kf, errorPolicy: 'omit' }); }
    catch (e) { if (!/TF51535|field|필드/i.test(e.message) || kf.length === 7) throw e; kf = kf.slice(0, 7); r = await azureCall(cx, 'POST', base + 'workitemsbatch?' + v, { ids: ids.slice(i, i + 200), fields: kf, errorPolicy: 'omit' }); }   // 시간 필드가 없는 프로세스면 시간 없이
    core.arr(r && r.value).forEach((w) => { if (w) kById[w.id] = w; });
  } };
  await readKids(kidIds);
  // [UX] 작업에 Related로 이은 [UI] 작업(또는 그 반대)도 그 User Story에 넣는다(2026-12-21 - [UI] Task가 User Story가 아니라 [UX] Task에만 이어진 경우가 있음). 한 단계만
  const uxui = (k) => k && /^task$/i.test(String(k.fields['System.WorkItemType'] || '')) && /^\s*\[(UX|UI)[^\]]*\]/i.test(String(k.fields['System.Title'] || ''));
  const ownKids = {}; stories.forEach((s) => s.kids.forEach((id) => { if (uxui(kById[id])) ownKids[id] = s; }));
  const hop = Object.keys(ownKids).map(Number), more = [];
  for (let i = 0; i < hop.length; i += 200) {
    const r = await azureCall(cx, 'GET', base + 'workitems?ids=' + hop.slice(i, i + 200).join(',') + '&$expand=relations&errorPolicy=omit&' + v);
    core.arr(r && r.value).forEach((w) => { if (!w) return; const s = ownKids[w.id];
      relOf(w, 'System.LinkTypes.Related').forEach((id) => { if (s.kids.includes(id) || childOf.has(id) || sById[id] || ownKids[id]) return; s.kids.push(id); s.rels.push(id); more.push(id); }); });
  }
  await readKids([...new Set(more)].filter((id) => !kById[id]));
  // Related로 넣은 작업에 상위(Parent)가 있으면 그 User Story의 작업이라 뺀다(일정에 없는 다른 User Story 작업이 끌려오지 않게)
  const relIds = [...new Set([].concat(...stories.map((s) => s.rels)))].filter((id) => uxui(kById[id])), owned = new Set();
  for (let i = 0; i < relIds.length; i += 200) {
    const r = await azureCall(cx, 'GET', base + 'workitems?ids=' + relIds.slice(i, i + 200).join(',') + '&$expand=relations&errorPolicy=omit&' + v);
    core.arr(r && r.value).forEach((w) => { if (w && relOf(w, 'System.LinkTypes.Hierarchy-Reverse').length) owned.add(w.id); });
  }
  stories.forEach((s) => { s.kids = s.kids.filter((id) => !(s.rels.includes(id) && owned.has(id))); });
  // ④ 줄 만들기: User Story마다 [UX] · [UI] 작업을 같은 이름끼리 한 줄로(UX 담당 · 상태 / UI 담당 · 상태)
  const d0 = (x) => { if (!x) return null; const d = new Date(x); return isNaN(d) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const lines = [];
  stories.forEach((s) => {
    const w = sById[s.id]; if (!w) return; const f = w.fields || {}, pairs = [], byKey = {};
    s.kids.map((id) => kById[id]).filter((k) => k && (!s.rels.includes(k.id) || /^task$/i.test(String(k.fields['System.WorkItemType'] || '')))).forEach((k) => {
      const t = String(k.fields['System.Title'] || ''), mm = /^\s*\[(UX|UI)[^\]]*\]\s*/i.exec(t); if (!mm) return;   // [UX] · [UI] 작업만(개발 · 요청 작업은 뺀다)
      const kind = mm[1].toUpperCase(), name = t.slice(mm[0].length).trim(), kk = name.toLowerCase();
      let p = byKey[kk]; if (!p || p[kind]) { p = { name }; pairs.push(p); byKey[kk] = p; }
      const num = (x) => (x == null || x === '' ? null : +x);
      p[kind] = { id: k.id, title: t, who: azWho(k.fields['System.AssignedTo']), st: azState(k.fields['System.State']), raw: String(k.fields['System.State'] || ''), s: d0(k.fields[sf]), e: d0(k.fields[ef]), oe: num(k.fields[OE]), cw: num(k.fields[CW]) };
    });
    // Part 「All」(2026-12-17): 채널 업무를 All 보고서에 다 넣으므로 User Story 제목의 두 번째 [대괄호]로 채널을 나눈다(「[기획][운영팀]…」 → 운영팀). 없으면 All 그대로
    let pt = wbsPart(s.group); if (/^all$/i.test(pt)) { const c2 = /^\s*\[[^\]]*\]\s*\[([^\]]+)\]/.exec(String(f['System.Title'] || '')); if (c2 && c2[1].trim()) pt = c2[1].trim(); }
    const sl = { part: pt, ver: s.ver, id: s.id, menu: String(f['System.Title'] || ''), s: d0(f[sf]), e: d0(f[ef]), st: azState(f['System.State']), raw: String(f['System.State'] || ''), who: azWho(f['System.AssignedTo']) };
    if (!pairs.length) lines.push(Object.assign({ name: '', UX: null, UI: null, solo: true }, sl));
    pairs.sort((a, b) => ((a.UX || a.UI).s || 0) - ((b.UX || b.UI).s || 0)).forEach((p) => lines.push(Object.assign({}, sl, p)));
  });
  // 같은 버전 안에서 Part끼리 모은다(그 버전에서 처음 나온 순서, 원래 순서는 유지) - 제목으로 나눈 채널이 섞여 나오지 않게
  { const vo = {}, po = {}; reps.forEach((x, i) => { vo[x.ver] = i; }); lines.forEach((l) => { const k = l.ver + '|' + l.part; if (!(k in po)) po[k] = Object.keys(po).length; });
    const ix = new Map(lines.map((l, i) => [l, i])); lines.sort((a, b) => (vo[a.ver] - vo[b.ver]) || (po[a.ver + '|' + a.part] - po[b.ver + '|' + b.part]) || (ix.get(a) - ix.get(b))); }
  // ⑤ 간트 범위: 가장 이른 시작 주 월요일 ~ 가장 늦은 끝(오늘 포함), 평일만, 최대 26주
  const all = []; lines.forEach((l) => [l.UX, l.UI].forEach((x) => { if (x) { if (x.s) all.push(x.s); if (x.e) all.push(x.e); } }));
  const today = d0(new Date()); all.push(today);
  let lo = new Date(Math.min(...all)), hi = new Date(Math.max(...all)); lo.setDate(lo.getDate() - ((lo.getDay() + 6) % 7));
  if ((hi - lo) / 864e5 > 182) hi = new Date(lo.getTime() + 182 * 864e5);
  const days = []; for (let d = new Date(lo); d <= hi; d.setDate(d.getDate() + 1)) if (d.getDay() % 6) days.push(new Date(d));
  const parts = [...new Set(lines.map((l) => l.part))].sort(), PCOL = {}; parts.forEach((p, i) => { PCOL[p] = WBS_PART_C[i % WBS_PART_C.length]; });
  const L = ['Part', 'ID', '메뉴(User Story)', '작업명', '버전', '시작일', '완료일', '시간(예상 → 실적)', '담당자', '상태'], G0 = L.length;
  const hrs = (xs) => { const o = xs.filter((x) => x && x.oe != null), c = xs.filter((x) => x && x.cw != null); if (!o.length && !c.length) return ''; const f = (n) => String(Math.round(n * 10) / 10); return (o.length ? f(o.reduce((a, x) => a + x.oe, 0)) : '-') + ' → ' + (c.length ? f(c.reduce((a, x) => a + x.cw, 0)) : '-'); };
  const ymd = (d) => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : '';
  const H0 = L.slice(), H1 = L.map(() => ''), H2 = L.map(() => '');
  // 달 칸: 첫 달과 해가 바뀐 달(1월)에는 해도 적는다(2026-12-17, 「2027년 1월」 - 화면은 그 앞에 굵은 선)
  days.forEach((d, k) => { const nm = k === 0 || d.getMonth() !== days[k - 1].getMonth(), ny = k === 0 || d.getFullYear() !== days[k - 1].getFullYear(); H0.push(nm ? (ny ? d.getFullYear() + '년 ' : '') + (d.getMonth() + 1) + '월' : ''); H1.push((d.getMonth() + 1) + '/' + d.getDate()); H2.push(WBS_DAYS[d.getDay()]); });
  const values = [H0, H1, H2], bg = [[], [], []], dv = [], fw = [[], [], []], fc = [[], [], []], mg = [], kids = [];
  L.forEach((_, j) => { fw[0][j] = true; });
  const UXC = '#d9ead3', UIC = '#cfe2f3', BOTH = '#b7dcc8', SUBC = '#5f6368';
  const XW = L.indexOf('담당자'), XS = L.indexOf('상태'), IDC = L.indexOf('ID'), TKC = L.indexOf('작업명'), ln = [];   // ln: DevOps 링크 [줄, 칸, 주소] — ID · 작업명 줄의 작업명 = User Story, 세부 줄의 작업명 = 그 작업(2026-11-25)
  const itemUrl = (id) => az.org + '/' + encodeURIComponent(az.project) + '/_workitems/edit/' + id;
  const bar = (ranges) => { const b = []; days.forEach((d, k) => { const hit = ranges.map((x) => !!(x.t && x.t.s && x.t.e && d >= x.t.s && d <= x.t.e)); if (hit[0] || hit[1]) b[G0 + k] = hit[0] && hit[1] ? BOTH : hit[0] ? ranges[0].c : ranges[1].c; }); return b; };
  lines.forEach((l) => {
    const r = values.length, ux = l.UX, ui = l.UI;
    const ss = [ux && ux.s, ui && ui.s].filter(Boolean), ee = [ux && ux.e, ui && ui.e].filter(Boolean);
    const sd = ss.length ? new Date(Math.min(...ss)) : l.solo ? l.s : null, ed = ee.length ? new Date(Math.max(...ee)) : l.solo ? l.e : null;
    const who = l.who || [...new Set([ux && ux.who, ui && ui.who].filter(Boolean))].join(' · '), st = l.raw || azMergeState([ux && ux.raw, ui && ui.raw]);
    // ↑ 작업명 줄: 담당자 = User Story의 Assigned To(비어 있으면 그 작업들의 담당), 상태 = User Story의 State(2026-11-25). 세부 줄은 각 작업의 것
    const row = [l.part, String(l.id), l.menu, l.name, l.ver, ymd(sd), ymd(ed), hrs([ux, ui]), who, st];
    days.forEach(() => row.push(''));
    const rb = bar([{ t: ux, c: UXC }, { t: ui, c: UIC }]); rb[0] = PCOL[l.part];
    values.push(row); bg.push(rb); fc.push([]); dv.push([r, XS]); ln.push([r, IDC, itemUrl(l.id)]); if (l.name) ln.push([r, TKC, itemUrl(l.id)]);   // 작업명 줄 → User Story(하위 작업이 아님), 세부 줄 → 그 작업
    // 세부 일정(접힘): 이 작업명의 [UX] 작업 · [UI] 작업 한 줄씩 — 주간보고 「세부 일정」의 └ 줄과 같다(ID · 담당 · 상태 · 예상 → 실적 · 기간)
    const ch = [];
    [['UX', ux, UXC], ['UI', ui, UIC]].forEach(([, t, col]) => {
      if (!t) return; const cr = values.length, crow = [l.part, String(l.id), l.menu, '└ #' + t.id + ' ' + t.title, l.ver, ymd(t.s), ymd(t.e), hrs([t]), t.who, t.raw];
      days.forEach(() => crow.push(''));
      const f = []; for (let j = 3; j < G0; j++) f[j] = SUBC;
      const cb2 = bar([{ t, c: col }, { t: null, c: col }]); cb2[0] = PCOL[l.part];
      values.push(crow); bg.push(cb2); fc.push(f); dv.push([cr, XS]); ln.push([cr, IDC, itemUrl(l.id)], [cr, TKC, itemUrl(t.id)]); ch.push(cr);
    });
    if (ch.length) kids.push({ row: r, key: l.id + '|' + l.name, rows: ch });
  });
  // 같은 Part · 같은 User Story는 위아래 병합(엑셀 일정표처럼)
  const merge = (c, same) => { let a = 3; for (let r = 4; r <= values.length; r++) { if (r < values.length && same(r) && values[r][c]) continue; if (r - a > 1 && values[a][c]) mg.push([a, c, r - a, 1]); a = r; } };
  const VC = L.indexOf('버전');
  merge(0, (r) => values[r][0] === values[r - 1][0] && values[r][VC] === values[r - 1][VC]);   // Part는 같은 버전 안에서만
  [1, 2].forEach((c) => merge(c, (r) => values[r][1] === values[r - 1][1]));
  const url = az.org + '/' + encodeURIComponent(az.project) + '/_workitems/edit/' + rep.id;
  // 상태 색(2026-11-25): DevOps 작업 유형마다 정한 상태 색(Task · User Story 등, 이름이 같으면 먼저 읽은 것). 한 시간 기억
  const types = new Set(); Object.values(sById).forEach((w) => { const t = w && w.fields && w.fields['System.WorkItemType']; if (t) types.add(String(t)); }); Object.values(kById).forEach((w) => { const t = w && w.fields && w.fields['System.WorkItemType']; if (t) types.add(String(t)); });
  const stateColors = {};
  for (const t of types) {
    const ck = az.org + '|' + az.project + '|' + t; let list = AZ_STATE_C[ck] && Date.now() - AZ_STATE_C[ck].t < 3600000 ? AZ_STATE_C[ck].v : null;
    if (!list) { try { const sj = await azureCall(cx, 'GET', base + 'workitemtypes/' + encodeURIComponent(t) + '/states?' + v); list = core.arr(sj && sj.value).map((x) => ({ name: String(x.name || ''), color: String(x.color || '') })); AZ_STATE_C[ck] = { t: Date.now(), v: list }; } catch (e) { list = []; } }
    for (const x of list) if (x.name && /^[0-9a-f]{6}$/i.test(x.color) && !stateColors[x.name]) stateColors[x.name] = '#' + x.color.toLowerCase();
  }
  // 거르기(2026-11-24): 버전(최신부터) · Part 목록과 그 열 — 일정 탭의 버전 · Part 선택
  const vers = reps.map((x) => x.ver).filter((x) => x && lines.some((l) => l.ver === x));
  return { name: String(rf['System.Title'] || '') + (sprint ? ' (' + sprint + ')' : '') + (vers.length > 1 ? ' 외 ' + (vers.length - 1) + '주' : ''), values, bg, dv, fw, fc, mg, ln, fzc: G0, kids,   /* 고정 열: 상태까지(2026-12-21 STAgora 요청 - 날짜부터 가로 스크롤, 예전 담당자까지) */ at: Date.now(), readonly: true, azure: true, wbs: true,   // kids: 접는 세부 줄 [{row: 작업명 줄, key, rows: [세부 줄]}]
    pick: { stateColors, ver: { col: VC, list: vers }, part: { col: 0, list: parts, colors: PCOL },
      // 간트 날짜(2026-11-24): 버전을 고르면 그 버전 줄의 시작일 ~ 완료일 밖 날짜 열을 숨긴다 — 날짜 열 시작 · 날짜들 · 시작일/완료일 열
      gantt: { col: G0, days: days.map(ymd), s: L.indexOf('시작일'), e: L.indexOf('완료일') } },
    count: lines.length, total: stories.length, src: { id: rep.id, url, sprint }, warn: kf.length === 7 ? '작업 시간(예상 · 실적) 필드가 없어 시간 없이 가져왔습니다.' : '' };
}
async function azureItems(T) {
  const cx = azureConf(T), { az } = cx, base = az.org + '/' + encodeURIComponent(az.project) + '/_apis/wit/', v = 'api-version=7.0';
  if (String(az.report || '').trim()) return azureWbs(T, cx);
  const scope = String(az.scope || '').trim(), qm = /_queries\/query(?:-edit)?\/([0-9a-f-]{36})/i.exec(scope) || /^([0-9a-f-]{36})$/i.exec(scope);
  let res;
  if (qm) res = await azureCall(cx, 'GET', base + 'wiql/' + qm[1] + '?' + v + '&$top=' + AZ_MAX);
  else {
    const esc = (s) => s.replace(/'/g, "''");
    const where = scope ? ` AND ([System.AreaPath] UNDER '${esc(scope)}' OR [System.IterationPath] UNDER '${esc(scope)}')` : '';
    res = await azureCall(cx, 'POST', base + 'wiql?' + v + '&$top=' + AZ_MAX, { query: `SELECT [System.Id] FROM WorkItems WHERE [System.TeamProject] = @project AND [System.State] <> 'Removed'${where} ORDER BY [System.ChangedDate] DESC` });
  }
  // 평면 쿼리는 workItems, 트리 · 링크 쿼리는 workItemRelations(target)
  let ids = core.arr(res && res.workItems).map((x) => x.id);
  if (!ids.length) ids = core.arr(res && res.workItemRelations).map((x) => x && x.target && x.target.id).filter(Boolean);
  ids = [...new Set(ids)].slice(0, AZ_MAX);
  const sf = az.startField || 'Microsoft.VSTS.Scheduling.StartDate', ef = az.endField || 'Microsoft.VSTS.Scheduling.TargetDate';
  const base2 = ['System.Id', 'System.WorkItemType', 'System.Title', 'System.State', 'System.AssignedTo', 'System.AreaPath', 'System.IterationPath'];
  let fields = base2.concat([sf, ef]), missing = '';
  const got = [];
  for (let i = 0; i < ids.length; i += 200) {
    const part = ids.slice(i, i + 200);
    let r;
    try { r = await azureCall(cx, 'POST', base + 'workitemsbatch?' + v, { ids: part, fields }); }
    catch (e) {
      // 시작일 · 목표일 필드 이름이 이 프로세스에 없으면 그 필드 없이 다시(알림에 남김)
      if (!/TF51535|field|필드/i.test(e.message) || fields.length === base2.length) throw e;
      missing = e.message; fields = base2.slice(); r = await azureCall(cx, 'POST', base + 'workitemsbatch?' + v, { ids: part, fields });
    }
    got.push(...core.arr(r && r.value));
  }
  const byId = {}; got.forEach((w) => { byId[w.id] = w; });
  const doneSet = String(az.doneStates || 'Done, Closed, Resolved').split(/[,，]/).map((s) => s.trim().toLowerCase()).filter(Boolean);
  const NEW = /^(new|to do|todo|proposed|approved|design)$/i;
  const values = [['ID', '유형', '업무명', '업무 상태', '담당자', '시작일', '완료일', '구분', '반복']];
  for (const id of ids) {
    const w = byId[id]; if (!w) continue; const f = w.fields || {};
    const st = String(f['System.State'] || ''), lo = st.toLowerCase();
    // 상태 → 일정 탭 분류(완료 · 진행 중 · 그 밖): 「완료로 볼 상태」면 완료, 새로 만든 상태면 그대로, 그 밖은 진행 중
    const stv = doneSet.includes(lo) ? (/완료|done|closed?/i.test(st) ? st : '완료 (' + st + ')') : NEW.test(st) ? st : (/진행|in\s*progress|active|doing|committed/i.test(st) ? '진행 중 (' + st + ')' : '진행 중 (' + st + ')');
    const who = f['System.AssignedTo']; const own = who && typeof who === 'object' ? String(who.displayName || who.uniqueName || '') : String(who || '');
    const area = String(f['System.AreaPath'] || ''), iter = String(f['System.IterationPath'] || '');
    values.push([String(w.id), String(f['System.WorkItemType'] || ''), String(f['System.Title'] || ''), stv, own, azDate(f[sf]), azDate(f[ef]), area.split('\\').slice(1).join(' › ') || area, iter.split('\\').slice(1).join(' › ') || iter]);
  }
  return { name: 'Azure DevOps · ' + az.project, values, at: Date.now(), readonly: true, azure: true, count: values.length - 1, total: ids.length,
    warn: missing ? '시작일 · 목표일 필드를 찾지 못해 날짜 없이 가져왔습니다. [일정 연결]에서 필드 이름을 확인해 주세요.' : '' };
}
// ── Azure DevOps Wiki에 시트 묶음 엑셀 올리기(2026-11-19, 지금은 STAgora 언어셋 — meta.books.{묶음}.wiki에 페이지 주소가 있을 때만) ──
//  이 PC 토큰(Wiki · Read & write)으로: ① 첨부(.attachments) 올리기 ② 페이지 읽기(ETag) ③ 맨 위 「업데이트 기록」 자리에 [파일](경로) + 변경 줄을 넣어 고치기
//  조직 · 프로젝트는 팀 [일정 연결] 설정의 것만 쓴다(페이지 주소가 다른 조직이면 거절 — 토큰을 엉뚱한 곳에 쓰지 않게)
async function azureReq({ pat }, method, url, opt) {
  opt = opt || {}; let r;
  const headers = Object.assign({ Authorization: 'Basic ' + Buffer.from(':' + pat).toString('base64'), Accept: 'application/json' }, opt.json !== undefined ? { 'Content-Type': 'application/json' } : {}, opt.headers || {});
  try { r = await fetch(url, { method, redirect: 'manual', signal: AbortSignal.timeout(120000), headers, body: opt.json !== undefined ? JSON.stringify(opt.json) : opt.raw }); }
  catch (e) { throw new Error('Azure DevOps에 닿지 못했습니다: ' + e.message); }
  const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (r.status === 401 || r.status === 203 || (r.status >= 300 && r.status < 400) || (!j && r.ok && txt)) throw new Error('토큰이 거부되었습니다. 토큰이 만료되었거나 범위(Wiki · Read & write)가 빠졌는지 확인해 주세요.');
  if (!r.ok) {
    const m = j && (j.message || (j.value && j.value.Message)) ? String(j.message || j.value.Message) : txt.slice(0, 200);
    if (r.status === 403) throw new Error('Wiki 권한이 없습니다(' + m + '). 토큰 범위에 Wiki · Read & write가 있는지, 이 Wiki를 고칠 권한이 있는지 확인해 주세요.');
    if (r.status === 404) throw new Error('Wiki 페이지를 찾지 못했습니다(' + m + ')');
    if (r.status === 412) throw new Error('그사이 Wiki 페이지가 바뀌었습니다. 다시 눌러 주세요.');
    throw new Error('Azure DevOps 오류 ' + r.status + ': ' + m);
  }
  return { j, etag: r.headers.get('etag') || '' };
}
function wikiTarget(T, pageUrl) {
  const cx = azureConf(T), org = String(cx.az.org).replace(/\/+$/, '');
  const m = /^(https:\/\/[^/]+\/[^/]+)\/([^/]+)\/_wiki\/wikis\/([^/?#]+)\/(\d+)/.exec(String(pageUrl || ''));
  if (!m) throw new Error('Wiki 페이지 주소가 아닙니다: ' + pageUrl);
  if (m[1].toLowerCase() !== org.toLowerCase()) throw new Error('Wiki 페이지의 조직이 [일정 연결]의 조직과 다릅니다.');
  const base = org + '/' + m[2] + '/_apis/wiki/wikis/' + m[3];
  return { cx, base, page: base + '/pages/' + m[4] + '?api-version=7.1', pageId: m[4] };
}
// 묶음의 Wiki 주소: 이 팀 UX 문서 meta.books[book].wiki
function bookWiki(T, gid, book) {
  if (!/^[\w.()\-가-힣]+$/.test(String(gid || '')) || !/^[\w.\-]+$/.test(String(book || ''))) throw new Error('문서 · 묶음 이름이 잘못되었습니다.');
  const m = core.readJson(path.join(T.guideRoot, gid, 'meta.json')) || {}, b = (m.books || {})[book];
  if (!b || !b.wiki) throw new Error('이 시트 묶음에는 올릴 Wiki 페이지가 정해져 있지 않습니다.');
  return String(b.wiki);
}
// 작업 항목 찾기 · 읽기(읽기만): 제목에 글이 든 항목 목록, 또는 항목 하나의 모든 필드(설명 HTML 포함)
on('GET', '/api/azure/find', async ({ q, T }) => {
  const cx = azureConf(T), base = cx.az.org + '/' + encodeURIComponent(cx.az.project) + '/_apis/wit/', v = 'api-version=7.0';
  const t = String(q.get('title') || '').trim(); if (!t) throw new Error('찾을 제목을 넣어 주세요.');
  const res = await azureCall(cx, 'POST', base + 'wiql?' + v + '&$top=50', { query: `SELECT [System.Id] FROM WorkItems WHERE [System.TeamProject] = @project AND [System.Title] CONTAINS '${t.replace(/'/g, "''")}' ORDER BY [System.ChangedDate] DESC` });
  const ids = core.arr(res && res.workItems).map((x) => x.id).slice(0, 50); if (!ids.length) return { items: [] };
  const r = await azureCall(cx, 'POST', base + 'workitemsbatch?' + v, { ids, fields: ['System.Id', 'System.WorkItemType', 'System.Title', 'System.State', 'System.ChangedDate', 'System.AreaPath'] });
  return { items: core.arr(r && r.value).map((w) => ({ id: w.id, type: w.fields['System.WorkItemType'], title: w.fields['System.Title'], state: w.fields['System.State'], changed: w.fields['System.ChangedDate'], area: w.fields['System.AreaPath'] })) };
});
on('GET', '/api/azure/item', async ({ q, T }) => {
  const cx = azureConf(T), id = parseInt(q.get('id'), 10); if (!(id > 0)) throw new Error('작업 항목 번호가 잘못되었습니다.');
  const r = await azureCall(cx, 'GET', cx.az.org + '/' + encodeURIComponent(cx.az.project) + '/_apis/wit/workitems/' + id + '?$expand=relations&api-version=7.0');
  return { id: r.id, rev: r.rev, fields: r.fields || {}, relations: core.arr(r.relations).map((x) => ({ rel: x.rel, url: x.url, name: x.attributes && x.attributes.name })) };
});
on('GET', '/api/azure/wiki', async ({ q, T }) => {
  const t = wikiTarget(T, bookWiki(T, q.get('id'), q.get('book')));
  const { j } = await azureReq(t.cx, 'GET', t.page + '&includeContent=true');
  return { path: j && j.path, content: String((j && j.content) || ''), url: j && j.remoteUrl };
});
on('POST', '/api/azure/wiki', async ({ req, body, T }) => {
  if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
  const b = (await body()) || {}, name = String(b.fileName || '').trim(), data = String(b.data || ''), lines = core.arr(b.lines).map((x) => String(x).trim()).filter(Boolean);
  if (!/^[^\\/:*?"<>|]+\.xlsx$/i.test(name)) throw new Error('파일 이름이 잘못되었습니다.');
  if (!data || data.length > 60 * 1024 * 1024 || !/^[A-Za-z0-9+/=]+$/.test(data)) throw new Error('엑셀 파일 내용이 잘못되었습니다.');
  const t = wikiTarget(T, bookWiki(T, b.id, b.book));
  // 같은 이름 파일이 이미 페이지에 있으면 올리지 않는다(두 번 누름 · 같은 날 같은 버전)
  const pg0 = await azureReq(t.cx, 'GET', t.page + '&includeContent=true');
  if (String((pg0.j && pg0.j.content) || '').includes('[' + name + ']')) throw new Error('Wiki에 같은 이름의 파일(' + name + ')이 이미 있습니다.');
  // ① 첨부: 내용은 base64 글 그대로 보낸다(Azure Wiki 첨부 API 규칙)
  const up = await azureReq(t.cx, 'PUT', t.base + '/attachments?name=' + encodeURIComponent(name) + '&api-version=7.1', { raw: data, headers: { 'Content-Type': 'application/octet-stream' } });
  const ap = String((up.j && up.j.path) || '/.attachments/' + name);
  // ② 페이지 다시 읽기(ETag) → ③ 「[변경사항]」 제목 바로 아래(없으면 맨 위)에 새 기록: [파일](경로) + 「*   [구분] 내용」 줄들, 기록 사이는 빈 줄
  const pg = await azureReq(t.cx, 'GET', t.page + '&includeContent=true');
  const block = '[' + name + '](' + ap.replace(/ /g, '%20') + ')\n' + lines.map((l) => '*   ' + l + '\n').join('');
  const old = String((pg.j && pg.j.content) || ''), hm = /^(\s*\[변경사항\][^\n]*\n)\s*/.exec(old);
  const content = hm ? hm[1] + '\n' + block + '\n' + old.slice(hm[0].length) : block + (old ? '\n' + old : '');
  await azureReq(t.cx, 'PATCH', t.page, { json: { content }, headers: { 'If-Match': pg.etag } });
  return { ok: true, attachment: ap, url: (pg.j && pg.j.remoteUrl) || '' };
});
// ── Azure 일정 팀 공유 사본(2026-11-19) ──
//  토큰이 있는 PC가 일정을 받을 때마다(화면 · 30분마다 백그라운드) 팀 config 폴더의 azure_shared.json에 사본을 남긴다(깃으로 모든 PC에 공유, 웹으로 내보내지 않음).
//  토큰이 없는 PC는 그 사본을 보기 전용으로 본다 — 토큰은 공유하지 않는다. 내용이 바뀌었거나 1시간이 지났을 때만 써서 이력 동기화를 늘리지 않는다
const azShared = (T) => path.join(path.dirname(T.sheetConf), 'azure_shared.json');
const hasAzPat = (T) => !!String((core.readJson(path.join(C.setupDir, 'azure_pat.json')) || {})[T.team] || '');
/* ── 일정을 구글 시트로 보내기(2026-12-21, STAgora 「AI Run의 일정을 시트로 보내」) ──
   DevOps로 연결된 팀이 팀 설정 push {sheetUrl, gid, webapp, token}을 넣으면, 화면 일정표(작업명 줄 + 접는 Task 줄)를 그 시트 탭에 통째로 쓴다
   (그 시트에 tools/google-sheet-bridge.gs를 깔아 둔 웹 앱의 put). [시트로 보내기] 또는 이 PC가 DevOps 일정을 새로 받을 때(10분에 한 번까지, 바뀌었거나 1시간 지났을 때) */
const pushState = () => path.join(C.setupDir, 'sheet_push.json');
// 팀 공유 「시트에 들어간 일정」 기록(2026-12-21): 어느 PC가 보냈든 {sig, at, by, pc} - 토큰 없는 PC가 같은 일정을 또 보내지 않게
const pushedShared = (T) => path.join(path.dirname(T.sheetConf), 'sheet_pushed.json');
function pushPayload(d) {
  /* 머리말 4줄(2026-12-21): 해(2026년) · 달(9월) · 날짜 · 요일. 화면 데이터는 3줄(달 칸에 「2026년 9월」)이라 해 줄을 맨 위에 넣고 아래를 한 줄씩 내린다 */
  const V0 = core.arr(d.values), G0 = Number(d.fzc) || 0, L = V0[0] || [], C = L.length, H = 4, sh = (r) => r + 1;
  const yr = [], mo = [];
  L.forEach((h, j) => { const m = j >= G0 ? /^(\d{4})년\s*(.*)$/.exec(String(h || '')) : null; yr[j] = j < G0 ? h : (m ? m[1] + '년' : ''); mo[j] = j < G0 ? '' : (m ? m[2] : String(h || '')); });
  for (let j = G0, last = ''; j < C; j++) { if (yr[j] && yr[j] === last) yr[j] = ''; else if (yr[j]) last = yr[j]; }   // 해는 바뀌는 첫 칸에만
  const V = [yr, mo].concat(V0.slice(1)), R = V.length;
  const XS = L.indexOf('상태'), IDC = L.indexOf('ID'), SC = Object.assign({}, (d.pick && d.pick.stateColors) || {});
  Object.keys(SC).forEach((k) => { if (/^resolved$/i.test(k)) SC[k] = '#626262'; });
  const rowOf = (old, i) => (i === 0 ? [] : (core.arr(old)[i - 1] || []).slice());   // 새 줄 i ← 예전 줄 i-1 (0은 새 해 줄)
  const sub = new Set(); const groups = core.arr(d.kids).map((k) => { const rs = core.arr(k.rows).map(sh).sort((a, b) => a - b); rs.forEach((r) => sub.add(r)); return rs.length ? [rs[0], rs.length] : null; }).filter(Boolean);
  const link = {}; core.arr(d.ln).forEach((x) => { if (x[1] === IDC && /^https:\/\//.test(String(x[2]))) link[sh(x[0])] = String(x[2]); });
  const esc = (v) => { const s = v == null ? '' : String(v); return /^[=+\-@]/.test(s) ? "'" + s : s; };
  const values = V.map((r, i) => core.arr(r).map((v, j) => (j === IDC && link[i] && /^\d+$/.test(String(v)) ? '=HYPERLINK("' + link[i].replace(/"/g, '') + '","' + v + '")' : esc(v))));
  const bg = V.map((r, i) => { const b = i < H ? [] : rowOf(d.bg, i); if (sub.has(i)) for (let j = 1; j < C; j++) if (!b[j]) b[j] = '#e7e7e7'; return b; });   // Task 줄은 화면처럼 날짜 칸까지 회색(일정 막대 색은 그대로)
  const fc = V.map((r, i) => { const c = i < H ? [] : rowOf(d.fc, i); if (i >= H && XS >= 0 && SC[r[XS]]) c[XS] = SC[r[XS]]; return c; });
  const fw = V.map((r, i) => (i < H ? [] : rowOf(d.fw, i).map((x) => (x ? 1 : 0))));
  const W = { 'Part': 84, 'ID': 64, '메뉴(User Story)': 280, '작업명': 340, '버전': 64, '시작일': 96, '완료일': 96, '시간(예상 → 실적)': 112, '담당자': 88, '상태': 124 }, widths = {};
  L.forEach((h, j) => { widths[j] = j < G0 ? (W[h] || 90) : 40; });   // 화면 칸 너비(Work.html SCW · 날짜 40)
  /* 화면 일정표 모양: 머리말 #f6f6f7 · 글자 #3a3c41 굵게 · 칸 이름은 4줄을 합쳐 가운데, 해 · 달은 그만큼 합쳐 왼쪽, 날짜 · 요일 가운데.
     내용은 메뉴 · 작업명만 왼쪽, 나머지 가운데(2026-12-21 요청). 칸 선(고정 #e3e4e8 · 날짜 #e6e6e7), Part 묶음 끝 줄 아래 #a3a6ab,
     글자 #1c1d1f, 상태는 그 색 굵게, 내용은 줄바꿈, 머리말 줄 높이 26px, 시트 눈금선 숨김 */
  const mg = core.arr(d.mg).filter((m) => m[0] >= 3).map((m) => [sh(m[0]), m[1], m[2], m[3]]);
  /* 버전 고르기(2026-12-21): 칸 이름은 화면처럼 맨 아래 머리 줄에(위 3줄은 한 덩어리로 합친 빈 칸). 「버전」 칸 이름이 드롭다운이라
     고르면 시트 스크립트(onEdit)가 바로 맞춘다(시트 기본 필터는 바꿔도 스크립트가 알 수 없어 쓰지 않음).
     필터로 버전을 거르면 시트 스크립트가 1분 안에 그 버전 일정(시작일 ~ 완료일)이 없는 달 열을 숨긴다(필터를 바꿔도 스크립트가 바로 실행되지 않음) */
  const VC = L.indexOf('버전'), PG = (d.pick && d.pick.gantt) || null, PV = (d.pick && d.pick.ver) || null;
  for (let j = 0; j < G0; j++) { values[H - 1][j] = values[0][j]; values[0][j] = ''; }
  mg.push([0, 0, H - 1, G0]);
  if (VC >= 0) for (let i = H; i < R; i++) { const v = String(values[i][VC] || ''); if (/^[\d.]+$/.test(v)) values[i][VC] = "'" + v; }   // 버전은 글자로(12.10이 숫자 12.1이 되지 않게)
  [0, 1].forEach((i) => { for (let j = G0; j < C;) { let k = j + 1; while (k < C && !String(V[i][k] || '')) k++; if (k - j > 1 && V[i][j]) mg.push([i, j, 1, k - j]); j = k; } });
  for (let i = 0; i < H; i++) for (let j = 0; j < C; j++) { bg[i][j] = '#f6f6f7'; fc[i][j] = i < 2 && j >= G0 ? '#1c1d1f' : '#3a3c41'; fw[i][j] = 1; }
  for (let i = H; i < R; i++) for (let j = 0; j < C; j++) if (!fc[i][j]) fc[i][j] = '#1c1d1f';
  if (XS >= 0) for (let i = H; i < R; i++) if (SC[V[i][XS]]) fw[i][XS] = 1;
  const LEFT = new Set(['메뉴(User Story)', '작업명']), fmt = [];   // 내용은 메뉴 · 작업명만 왼쪽, 나머지 가운데(2026-12-21 요청)
  fmt.push({ r: 0, c: 0, nr: R, nc: C, ha: 'center', va: 'middle', border: { color: '#e6e6e7' } });
  fmt.push({ r: 0, c: 0, nr: R, nc: G0, border: { color: '#e3e4e8' } });
  fmt.push({ r: 0, c: 0, nr: H, nc: C, border: { color: '#e3e4e8' } });
  fmt.push({ r: 0, c: G0, nr: 2, nc: C - G0, ha: 'left' });
  L.forEach((h, j) => { if (LEFT.has(h)) fmt.push({ r: H, c: j, nr: R - H, nc: 1, ha: 'left' }); });
  fmt.push({ r: H, c: 0, nr: R - H, nc: G0, wrap: true });   // 줄바꿈: 칸 너비를 넘는 글은 줄을 바꾸고 줄 높이는 시트가 맞춤(내용 줄 높이는 고정하지 않음)
  core.arr(d.mg).forEach((m) => { if (m[1] === 0 && m[0] >= 3) fmt.push({ r: sh(m[0]) + m[2] - 1, c: 0, nr: 1, nc: C, border: { bottom: true, color: '#a3a6ab', style: 'SOLID_MEDIUM' } }); });
  // 버전 사이 선(2026-12-21, 화면 「버전 전체」의 진한 겹선처럼): 새 버전 첫 줄 위에 - 아래쪽 Task 줄이 접혀도 보이게 위 선으로(Part 선보다 뒤라 덮음)
  { const vc = L.indexOf('버전'); if (vc >= 0) for (let i = H + 1; i < R; i++) { const a0 = String(V[i - 1][vc] || ''), b0 = String(V[i][vc] || ''); if (a0 && b0 && a0 !== b0) fmt.push({ r: i, c: 0, nr: 1, nc: C, border: { top: true, color: '#1c1d1f', style: 'DOUBLE' } }); } }
  fmt.push({ r: H - 1, c: 0, nr: 1, nc: C, border: { bottom: true, color: '#c9cbd1' } });
  // 달 사이 굵은 검정 선(2026-12-21): 달이 바뀌는 날짜 열 왼쪽(첫 달 앞 고정 칸 경계는 빼고), 머리말 달 줄부터 끝까지
  if (PG && PG.days) PG.days.forEach((dd, k) => { if (k > 0 && String(dd).slice(0, 7) !== String(PG.days[k - 1]).slice(0, 7)) fmt.push({ r: 1, c: PG.col + k, nr: R - 1, nc: 1, border: { left: true, color: '#000000', style: 'SOLID_MEDIUM' } }); });
  // 작업명 펼치기(2026-12-21): Task 줄이 있는 작업명은 앞에 ▸(펼치면 ▾) - 시트에서 그 칸을 누르면 스크립트(onSelectionChange)가 펼치고 접는다
  const TC = L.indexOf('작업명'), kids = [];
  core.arr(d.kids).forEach((k) => { const rs = core.arr(k.rows).map(sh).sort((a, b) => a - b); if (!rs.length || TC < 0) return; const pr = sh(k.row); kids.push([pr, rs[0], rs.length]); values[pr][TC] = '▸ ' + String(values[pr][TC] || '').replace(/^[▸▾]\s*/, ''); });
  // 달 열 묶음: 달마다 [첫 열, 열 수, 'yyyy-MM'] - 시트에서 [−] / [+]로 접고 펼침, 버전을 고르면 그 버전 일정이 없는 달은 접힘
  const months = []; if (PG && PG.days) PG.days.forEach((dd, k) => { const ym = String(dd).slice(0, 7), lm = months[months.length - 1]; if (lm && lm[2] === ym) lm[1]++; else months.push([PG.col + k, 1, ym]); });
  const ctl = VC >= 0 && PG && PG.days ? { r: H - 1, c: VC, all: '버전', list: core.arr(PV && PV.list), s: PG.s, e: PG.e, from: H, t: TC, kids, months } : null;
  // 묶음은 달의 둘째 날부터(시트는 맞붙은 열 묶음을 하나로 합친다). 접으면 첫날 열 하나만 남는다(화면의 접은 달 선처럼)
  return { ctl, colGroups: months.filter((m) => m[1] > 1).map((m) => [m[0] + 1, m[1] - 1]), values, bg, fc, fw, mg, groups, fzr: H, fzc: G0, widths, fmt, rowH: [[0, H, 26]], autoRows: [[H, R - H]], grid: false };
}
async function azurePush(T, d, force, opt) {
  const cf = core.readJson(T.sheetConf) || {}, p = cf.push || {};
  if (!p.webapp || !p.token || !p.gid) { if (force) throw new Error('시트로 보내기가 아직 설정되지 않았습니다. [연결 바꾸기]에서 보낼 시트 · 웹 앱 주소 · 비밀값을 넣어 주세요.'); return null; }
  if (!core.okWebapp(p.webapp)) { if (force) throw new Error('보낼 시트의 웹 앱 주소가 구글 Apps Script 주소가 아닙니다. [연결 바꾸기]에서 다시 넣어 주세요.'); return null; }
  if (!d || !d.values) { const ck = path.join(T.sheetCache, 'azure.json'); d = core.readJson(ck) || ((core.readJson(azShared(T)) || {}).data); }
  if (!d || !d.values) throw new Error('보낼 일정이 아직 없습니다. 일정 탭을 한 번 열어 DevOps 일정을 받아 주세요.');
  const st = core.readJson(pushState()) || {}, me = st[T.team] || {}, body = pushPayload(d), sig = require('crypto').createHash('sha1').update(JSON.stringify(body)).digest('hex');
  if (!force && me.wall && Date.now() - me.wall < 86400000) return null;   // 회사 계정만 여는 웹 앱: 서버는 못 보냄 - 일정 탭을 연 브라우저가 보낸다(pushForBrowser)
  const ps = core.readJson(pushedShared(T)) || {};
  if (!force && opt && opt.onlyNew && ps.sig === sig) return null;   // 토큰 없는 PC: 이미 시트에 들어간 일정이면 안 보냄
  if (!force && (Date.now() - (me.tryAt || 0) < 600000 || ((me.sig === sig && Date.now() - (me.at || 0) < 3600000) || (ps.sig === sig && Date.now() - (ps.at || 0) < 3600000)))) return null;
  me.tryAt = Date.now(); st[T.team] = me; core.writeJson(pushState(), st);
  let r; try { r = await fetch(String(p.webapp), { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(Object.assign({ token: String(p.token), action: 'put', gid: String(p.gid) }, body)), redirect: 'follow', signal: AbortSignal.timeout(90000) }); }
  catch (e) { me.error = '구글 시트에 닿지 못했습니다: ' + e.message; core.writeJson(pushState(), st); throw new Error(me.error); }
  const t = await r.text(); let o = null; try { o = JSON.parse(t); } catch (e) {}
  // 구글 로그인 화면(401 · HTML): 웹 앱 액세스가 회사 계정만이면 서버는 로그인 없이 부르므로 막힌다
  if (!o && (r.status === 401 || r.status === 403 || /^\s*</.test(t))) { me.wall = Date.now(); me.error = '시트 웹 앱이 구글 로그인을 요구합니다. Apps Script [배포] › 배포 관리 › 수정에서 액세스 권한을 「모든 사용자」로 바꿔 주세요(비밀값 TOKEN이 맞는 요청만 받습니다).'; core.writeJson(pushState(), st); throw new Error(me.error); }
  if (!o || o.error || !o.ok) { me.error = (o && o.error) || ('시트 웹 앱이 알 수 없는 답을 했습니다(웹 앱 주소 · 배포 「모든 사용자」를 확인): ' + t.slice(0, 120).replace(/\s+/g, ' ')); core.writeJson(pushState(), st); throw new Error(me.error); }
  Object.assign(me, { wall: 0, at: Date.now(), sig, error: '', rows: o.rows, by: core.meName() || C.pcName }); core.writeJson(pushState(), st);
  if (!C.readonly) { try { core.writeJson(pushedShared(T), { sig, at: me.at, by: me.by, pc: C.pcName, rows: o.rows }); } catch (e) {} }
  return { ok: true, rows: o.rows, cols: o.cols, name: o.name, at: me.at };
}
/* 브라우저가 보내기(2026-12-21): 웹 앱이 회사 계정만 열려 있으면(서버는 구글 로그인 불가) 일정 탭을 연 브라우저가
   그 사람의 구글 로그인으로 보낸다. 보낼 표 · 주소 · 비밀값을 「일정/작업 · 쓰기」 권한이 있는 화면에만 준다.
   due: 10분에 한 번까지, 바뀌었거나 1시간 지났을 때(force면 늘). 결과는 브라우저가 읽을 수 없어 「보냄(확인 안 됨)」으로 남긴다 */
function pushForBrowser(T, force) {
  const cf = core.readJson(T.sheetConf) || {}, p = cf.push || {};
  if (!p.webapp || !p.token || !p.gid || !core.okWebapp(p.webapp)) return { due: false, reason: 'off' };
  const d = core.readJson(path.join(T.sheetCache, 'azure.json')) || ((core.readJson(azShared(T)) || {}).data);
  if (!d || !d.values) return { due: false, reason: 'nodata' };
  const me = (core.readJson(pushState()) || {})[T.team] || {}, body = pushPayload(d), sig = require('crypto').createHash('sha1').update(JSON.stringify(body)).digest('hex');
  const due = !!force || (!!me.wall && Date.now() - (me.bAt || 0) >= 600000 && (me.bSig !== sig || Date.now() - (me.bAt || 0) >= 3600000));
  return due ? { due: true, webapp: String(p.webapp), body: Object.assign({ token: String(p.token), action: 'put', gid: String(p.gid) }, body), sig, rows: body.values.length } : { due: false, reason: me.wall ? 'recent' : 'server' };
}
function pushedByBrowser(T, sig) {
  const st = core.readJson(pushState()) || {}, me = st[T.team] || {};
  Object.assign(me, { bAt: Date.now(), bSig: String(sig || ''), bBy: core.meName() || C.pcName }); st[T.team] = me; core.writeJson(pushState(), st);
  return { ok: true, at: me.bAt };
}
/* 토큰 없는 PC도 보내기(2026-12-21, 「토큰 없는 PC도 공유 사본 바뀌면 시트로 보내게」): 팀 공유 사본(azure_shared.json)이 바뀌었는데
   시트에 들어간 기록(sheet_pushed.json)과 다르면 보낸다. 토큰 있는 PC가 받자마자 보내므로, 사본이 10분 넘게 지나도 그대로일 때만(그 PC가 못 보냈을 때 대신) */
async function azureSharedPush(T) {
  if (C.readonly || hasAzPat(T)) return null;
  const cf = core.readJson(T.sheetConf) || {}; if (cf.provider !== 'azure' || !(cf.push || {}).webapp) return null;
  const sh = core.readJson(azShared(T)); if (!sh || !sh.data || !sh.data.values) return null;
  if (Date.now() - Number(sh.at || 0) < 600000) return null;
  return azurePush(T, sh.data, false, { onlyNew: true });
}
async function azureRefresh(T) {
  const d = await azureItems(T), txt = JSON.stringify(d);
  if (C.readonly) return d;
  azurePush(T, d, false).catch(() => {});   // 시트로 보내기가 설정돼 있으면 뒤에서(실패는 [연결 바꾸기]에 보임)
  const ck = path.join(T.sheetCache, 'azure.json'); fs.mkdirSync(path.dirname(ck), { recursive: true }); fs.writeFileSync(ck, txt, 'utf8');
  try {
    const f = azShared(T), old = core.readJson(f) || {}, key = (x) => JSON.stringify(Object.assign({}, x, { at: 0 }));
    if (!old.data || key(old.data) !== key(d) || Date.now() - (old.at || 0) > 3600000) { core.writeJson(f, { at: Date.now(), pc: C.pcName, by: core.meName(), data: d }); core.syncWant(); }
  } catch (e) {}
  return d;
}
on('GET', '/api/sheet/data', async ({ q, T, res, send, sendJson }) => {
  // Azure DevOps로 연결된 팀: 작업 항목을 표로(마지막으로 받은 사본은 cache=1로 먼저)
  if ((core.readJson(T.sheetConf) || {}).provider === 'azure') {
    const ck = path.join(T.sheetCache, 'azure.json');
    // 이 PC에 토큰이 없으면 팀 공유 사본(누가 · 언제 받았는지 함께)
    if (!hasAzPat(T)) {
      const sh = core.readJson(azShared(T));
      if (!sh || !sh.data) return sendJson(res, 502, { error: '아직 팀에 공유된 일정이 없습니다. 토큰이 있는 팀원이 일정 탭을 한 번 열면 모두에게 보입니다.' });
      return sendJson(res, 200, Object.assign({}, sh.data, { shared: { at: sh.at, pc: sh.pc, by: sh.by } }));
    }
    if (q.get('cache') && core.exists(ck)) return send(res, 200, 'application/json; charset=utf-8', '{"cache":true,"cachedAt":"' + localIso(fs.statSync(ck).mtime) + '","data":' + core.readText(ck) + '}');
    try {
      const d = await azureRefresh(T);
      return send(res, 200, 'application/json; charset=utf-8', JSON.stringify(d));
    } catch (e) {
      if (core.exists(ck)) return send(res, 200, 'application/json; charset=utf-8', '{"cached":true,"error":' + JSON.stringify(e.message) + ',"data":' + core.readText(ck) + '}');
      return sendJson(res, 502, { error: e.message });
    }
  }
  const sq = { action: 'read' };
  if (q.get('gid')) sq.gid = q.get('gid'); if (q.get('name')) sq.sheet = q.get('name'); if (q.get('style')) sq.style = 1;
  const ck = path.join(T.sheetCache, ((String(sq.gid || '') + '_' + String(sq.sheet || '')).replace(/[^A-Za-z0-9가-힣_-]/g, '_')) + '.json');
  if (q.get('cache') && core.exists(ck)) return send(res, 200, 'application/json; charset=utf-8', '{"cache":true,"cachedAt":"' + localIso(fs.statSync(ck).mtime) + '","data":' + core.readText(ck) + '}');
  const cf = core.readJson(T.sheetConf) || {};
  if (!cf.webapp || !cf.token) return sendJson(res, 502, { error: '구글 시트가 아직 연결되지 않았습니다. 일정/작업의 [시트 연결]에서 웹 앱 주소와 비밀값을 넣어 주세요.' });
  if (!core.okWebapp(cf.webapp)) return sendJson(res, 502, { error: '시트 연결 설정의 웹 앱 주소가 구글 Apps Script 주소가 아닙니다. [시트 연결]에서 주소를 다시 넣어 주세요.' });
  sq.token = String(cf.token);
  let txt;
  try {
    const r = await fetch(String(cf.webapp), { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(sq), redirect: 'follow', signal: AbortSignal.timeout(90000) });
    txt = sheetCheck(await r.text());
    if (!C.readonly) { fs.mkdirSync(path.dirname(ck), { recursive: true }); fs.writeFileSync(ck, txt, 'utf8'); }
  } catch (e) {
    const err = /시트|웹 앱/.test(e.message) ? e.message : '구글 시트에 닿지 못했습니다: ' + e.message;
    if (core.exists(ck)) return send(res, 200, 'application/json; charset=utf-8', '{"cached":true,"error":' + JSON.stringify(err) + ',"data":' + core.readText(ck) + '}');
    return sendJson(res, 502, { error: err });
  }
  send(res, 200, 'application/json; charset=utf-8', txt);
});

// 쓰기 API(2단계)
const helpers = { azurePush, pushedByBrowser, projSum, teamSchedule, pasteKeys: (j, io) => require('./keys').pasteKeys(j, io), pasteNoPlug: (j, alive, step) => require('./keys').pasteNoPlug(j, alive, step), showTab: (key, alive) => require('./keys').showTab(key, alive), winState: () => require('./keys').winState(), restoreWin: (s, after) => require('./keys').restoreWin(s, after), azureItems, protoSnapshot, testKey, projDir, readProj, keyOf, workKey, readMinute, readNotes, noteKey, readGuides, origPath, writeOrig, keepFirst, docPathsOk, mainName, applyKeys, appliedDocs, agentInfo, findClaudeCode, claudeWay: claudeWayOf, sheetCheck, isStageDoc, specDoc, specFiles, pendingPaths, readPendingTable, screenHead, readWorkLog, firstPath, setupEnv: () => { envCache = null; return setupEnv(); } };
require('./figma')(on, helpers);   // Figma 토큰(REST API) — 캡처. writes.js가 요청 완료 때 helpers.figmaAfterDone을 부른다
require('./writes')(on, helpers);
require('./assist')(on, helpers);   // Claude 채팅(2026-12-17)
require('./policy')(on, helpers);   // 정책 변경 내역 · 모아 보기 · 화면 뒤처짐 · 직접 수정 자동 수정본(2026-12-07)
require('./selfupdate')(on, helpers);   // 켜 둔 채 업데이트(2026-11-30, 위쪽 메뉴 [지금 업데이트])

module.exports = { helpers, find, routes, testKey, projDir, readProj, keyOf, workKey, azureRefresh, azureSharedPush, hasAzPat };
