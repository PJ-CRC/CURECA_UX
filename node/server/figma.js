// Figma 토큰(개인 액세스 토큰, Figma REST API) — 이 PC에만(설치 폴더 밖 setupDir/figma_token.json, 저장소 · 배포 · .history에 넣지 않는다)
//  - 토큰은 api.figma.com 말고 어디에도 보내지 않고, 화면에도 끝 4자리만 보인다. 기록 파일에 남기지 않는다
//  - 캡처: GET /v1/images/{파일}?ids=…로 Figma가 그린 PNG를 받아 projects/{fileKey}/shots에 저장(플러그인 · Claude 캡처와 같은 자리 · 같은 shots_meta)
//  - 요청 완료 때: Claude가 완료와 함께 보낸 frames(실제로 고친 프레임)를 서버가 토큰으로 다시 캡처한다(writes.js → h.figmaAfterDone)
'use strict';
const fs = require('fs');
const path = require('path');
const core = require('./core');
const { C } = core;

module.exports = function register(on, h) {
  const nn = (v) => (v == null ? '' : String(v));
  const tokFile = () => path.join(C.setupDir, 'figma_token.json');
  const readTok = () => core.readJson(tokFile()) || {};
  // 토큰 만료 기간(일): Figma에서 고를 수 있는 1 · 7 · 30 · 90일, 모르면 90일(기본 · 최대)
  const tokDays = (v) => { const n = parseInt(v, 10); return [1, 7, 30, 90].includes(n) ? n : 90; };
  // 만료일(YYYY-MM-DD, 이 PC 날짜) = 저장한 날 + 기간
  const expOf = (at, days) => { const d = new Date(at || Date.now()); if (isNaN(d)) return ''; d.setDate(d.getDate() + days); const p = (x) => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
  const API = 'https://api.figma.com/v1';
  // 쓸 수 있는 토큰: 있고, Figma가 거부(401 → deadAt)하지 않은 것. 거부된 토큰으로 3초마다 다시 시도하지 않는다(2026-11-13 점검 F5) — 시작 안내에서 새 토큰을 넣거나 [확인]이 되면 다시
  const liveTok = () => { const t = readTok(); return !!nn(t.token) && !t.deadAt; };
  const log = (t) => { try { console.log(new Date().toISOString() + ' [figma] ' + t); } catch (e) {} };

  /* 토큰으로 거의 못 읽는 파일(2026-12-23): Figma는 파일이 있는 플랜 · 내 자리(보기 권한)에 따라 파일 읽기 · 캡처를 한 달 몇 번 ~ 20번으로 막는다(무료 플랜 파일 등, 429 · 다시 되기까지 며칠).
     한 번 걸리면 풀릴 때까지 그 파일은 묻지 않고, 30일 동안 3분마다 하는 확인(verTick)도 하지 않는다(몇 번 안 되는 횟수를 다 써 버리지 않게). 다른 파일은 그대로 한다.
     figma_low.json(PC별 설정 폴더): { 파일 키: { until, at, why } } */
  const lowFile = () => path.join(C.setupDir, 'figma_low.json');
  const lowOf = (key) => { const x = (core.readJson(lowFile()) || {})[key]; return x && x.until > Date.now() ? x : null; };
  const lowSeen = (key) => { const x = (core.readJson(lowFile()) || {})[key]; return !!x && Date.now() - x.at < 30 * 86400000; };
  const lowErr = (x) => { const e = new Error(`${x.why}이라 Figma가 토큰으로 읽는 횟수를 막았습니다(${Math.max(1, Math.ceil((x.until - Date.now()) / 86400000))}일쯤 뒤 다시)`); e.status = 429; e.low = true; return e; };
  h.figmaLow = (key) => !!lowOf(key);

  async function figma(pathQ, token, post) {
    const tk = token || nn(readTok().token);
    if (!tk) throw new Error('Figma 토큰이 없습니다. 시작 안내에서 넣어 주세요.');
    const lk = !post && !token ? (/^\/(?:files\/([^/?]+)(?:\?|\/nodes)|images\/([^/?]+))/.exec(pathQ) || []) : [], lkey = lk[1] || lk[2] || '';   // 파일 읽기 · 캡처만(댓글은 한도가 따로)
    if (lkey && lowOf(lkey)) throw lowErr(lowOf(lkey));
    const o = { headers: { 'X-Figma-Token': tk }, signal: AbortSignal.timeout(60000) };
    if (post) { o.method = 'POST'; o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(post); }
    const r = await fetch(API + pathQ, o);
    const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
    if (r.status === 401 && !token) { try { const t = readTok(); if (nn(t.token) === tk && !t.deadAt) { t.deadAt = core.now(); core.writeJson(tokFile(), t); } } catch (e) {} }
    else if (r.ok && !token) { try { const t = readTok(); if (nn(t.token) === tk && t.deadAt) { delete t.deadAt; core.writeJson(tokFile(), t); } } catch (e) {} }
    if (!r.ok) {
      const ra = r.headers.get('retry-after');
      if (r.status === 429 && lkey && +ra > 600) {
        const x = { until: Date.now() + +ra * 1000, at: Date.now(), why: r.headers.get('x-figma-plan-tier') === 'starter' ? '무료 플랜 파일' : '보기 권한인 파일' };
        try { const all = core.readJson(lowFile()) || {}; all[lkey] = x; core.writeJson(lowFile(), all); } catch (e) {}
        log(`한도 ${lkey.slice(0, 6)}: ${x.why}, ${Math.round(+ra / 3600)}시간 뒤 다시`); throw lowErr(x);
      }
      const why = r.status === 401 ? '토큰이 만료됐거나 맞지 않습니다(시작 안내에서 새 토큰을 넣어 주세요)' : r.status === 403 ? '토큰이 맞지 않거나 이 파일을 볼 권한이 없습니다(댓글 쓰기는 토큰 권한 Comments: Read and write)' : r.status === 404 ? '파일 · 프레임을 찾지 못했습니다' : r.status === 429 ? 'Figma 사용 한도에 걸렸습니다' + (ra ? `(${ra}초 뒤 다시)` : '') : 'Figma 응답 오류';
      const e = new Error(`${why} (HTTP ${r.status}${j && (j.err || j.message) ? ' · ' + nn(j.err || j.message).slice(0, 120) : ''})`); e.status = r.status; e.retry = +ra || 0; throw e;
    }
    return j;
  }

  // 프레임 크기(목록 catalog.json) — 캡처 배율을 정한다(긴 변이 8000을 넘으면 줄인다: Claude 캡처와 같은 기준)
  function frameInfo(key) {
    const cat = core.readJson(path.join(h.projDir(key), 'catalog.json')) || {}, out = {};
    for (const pg of core.arr(cat.pages)) for (const f of core.arr(pg.frames)) if (f) out[nn(f[0])] = { name: nn(f[1]), w: +f[2] || 0, h: +f[3] || 0, page: nn(pg.name) };
    return out;
  }

  function saveShot(key, nid, bytes, o) {
    const dir = path.join(h.projDir(key), 'shots'); fs.mkdirSync(dir, { recursive: true });
    const base = nid.replace(':', '-'), pf = path.join(dir, base + '.png');
    // o.cmp: Figma 파일이 바뀌어 다시 받은 캡처 — 그림이 실제로 달라졌을 때만 「Figma에서 고침」(editAt)으로 본다(프로토타입 갱신 필요가 괜히 뜨지 않게)
    let edit = !!o.edit;
    if (o.cmp) { let old = null; try { old = fs.readFileSync(pf); } catch (e) {} edit = !!old && !old.equals(bytes); }
    core.rmGlob(dir, (n) => n === base + '.jpg');
    fs.writeFileSync(pf, bytes);
    const mf = path.join(h.projDir(key), 'shots_meta.json'); const meta = core.readJson(mf) || {};
    const prev = meta[nid] && meta[nid].editAt ? String(meta[nid].editAt) : '';
    meta[nid] = { at: core.now(), w: o.w || 0, h: o.h || 0, by: o.by || 'Figma API', name: o.name || '', ext: 'png', editAt: edit ? core.now() : prev };
    core.writeJson(mf, meta);
  }

  // 프레임 여러 개를 한 번에(같은 배율끼리 한 요청 — Figma 한도를 아낀다)
  async function capture(key, ids, by, edit, cmp) {
    if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
    ids = [...new Set(core.arr(ids).map(nn).filter((x) => /^\d+:\d+$/.test(x)))].slice(0, 50);
    if (!ids.length) throw new Error('캡처할 프레임이 없습니다.');
    const info = frameInfo(key), groups = {};
    for (const id of ids) { const f = info[id] || {}; const mx = Math.max(f.w || 0, f.h || 0); const sc = mx > 8000 ? Math.max(0.01, Math.floor(8000 / mx * 100) / 100) : 1; (groups[sc] = groups[sc] || []).push(id); }
    const results = [];
    for (const sc of Object.keys(groups)) {
      const part = groups[sc];
      const j = await figma(`/images/${encodeURIComponent(key)}?ids=${encodeURIComponent(part.join(','))}&format=png&scale=${sc}`);
      if (j && j.err) throw new Error('Figma 응답 오류: ' + nn(j.err));
      for (const id of part) {
        const url = j && j.images ? j.images[id] : null, f = info[id] || {};
        if (!url) { results.push({ nodeId: id, ok: false, error: 'Figma가 그림을 만들지 못했습니다(지워졌거나 보이지 않는 프레임)' }); continue; }
        try {
          const r = await fetch(url, { signal: AbortSignal.timeout(120000) });
          if (!r.ok) throw new Error('그림 받기 실패 HTTP ' + r.status);
          const buf = Buffer.from(await r.arrayBuffer());
          if (!(buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50)) throw new Error('PNG가 아닙니다');
          saveShot(key, id, buf, { w: f.w, h: f.h, name: f.name, by: by || 'Figma API', edit, cmp });
          results.push({ nodeId: id, ok: true, bytes: buf.length });
        } catch (e) { results.push({ nodeId: id, ok: false, error: e.message }); }
      }
    }
    log(`캡처 ${key.slice(0, 6)} ${results.filter((x) => x.ok).length}/${results.length}`);
    return results;
  }

  // 요청 완료 → 고친 프레임 다시 캡처(토큰이 있을 때만, 응답을 기다리지 않고 뒤에서). Figma 클라우드에 반영되는 시간을 조금 두고, 실패하면 한 번 더
  h.figmaAfterDone = function (key, frames, reqId) {
    if (!liveTok() || C.readonly) return;
    const ids = core.arr(frames).map((f) => nn(f && f.nodeId)).filter(Boolean); if (!ids.length) return;
    const run = (n) => capture(key, ids, 'Figma API · ' + reqId, false)
      .then((r) => { if (r.some((x) => x.ok) && h.histRefresh) { try { h.histRefresh(reqId); } catch (e) {} } const bad = r.filter((x) => !x.ok); if (bad.length && n < 2) setTimeout(() => run(n + 1), 15000); })
      .catch((e) => { log(`${reqId} 캡처 실패: ${e.message}`); if (n < 2 && e.status !== 403) setTimeout(() => run(n + 1), 15000); });
    setTimeout(() => run(1), 4000);
  };
  h.figmaCapture = capture;
  h.figmaHasToken = () => liveTok();

  /* ── 토큰으로 플러그인 대신(2026-11-13): 프레임 목록 · 캡처 작업(캡처 버튼 · 자동 캡처) · Figma에서 고친 화면 다시 캡처 ── */
  // 프레임 목록: 플러그인(figma_plugin/code.js topFrames)과 같은 기준 — 페이지 · 섹션 바로 아래 FRAME · COMPONENT · COMPONENT_SET · INSTANCE, 이름이 JUNK면 뺀다
  const JUNK = /^(ver|Description|Case-label|section title|SB_Section Divider|진행상태-.*|Frame \d+|Group \d+|Rectangle.*)$/;
  async function buildCatalog(key) {
    if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
    const f = await figma(`/files/${encodeURIComponent(key)}?depth=2`);
    const pages = [], secs = [];   // secs: [페이지 인덱스, 섹션 노드, 바깥 섹션 이름]
    const take = (pi, n, sec) => {
      if (!n || n.visible === false) return;
      if (n.type === 'SECTION') { const nm = nn(n.name).trim() || '섹션'; secs.push([pi, n, sec ? sec.name + ' › ' + nm : nm, sec]); return; }
      if (!/^(FRAME|COMPONENT|COMPONENT_SET|INSTANCE)$/.test(n.type) || JUNK.test(nn(n.name).trim())) return;
      const b = n.absoluteBoundingBox || {}, row = [n.id, nn(n.name).trim(), Math.round(b.width || 0), Math.round(b.height || 0), Math.round(b.x || 0), Math.round(b.y || 0)];
      if (sec) row.push(sec.name, sec.id);
      pages[pi].frames.push(row);
    };
    // 구분선 이름의 페이지(「-----」 등)는 뺀다(플러그인 · Claude 목록과 같게). editable은 setEditablePage가 글자로 바꾸니 처음부터 false로 둔다(없으면 작업 페이지 ★가 안 붙었다)
    const DIVIDER = /^[\s\-–—_=·.]*$/;
    core.arr(f && f.document && f.document.children).filter((pg) => !DIVIDER.test(nn(pg.name))).forEach((pg) => { const pi = pages.length; pages.push({ id: pg.id, name: nn(pg.name), frames: [], editable: false }); core.arr(pg.children).forEach((c) => take(pi, c, null)); });
    // 섹션 안: 섹션 children을 /nodes(depth 1)로 한 번에 20개씩(섹션 안 섹션도 이어서)
    for (let guard = 0; secs.length && guard < 20; guard++) {
      const batch = secs.splice(0, 20);
      const j = await figma(`/files/${encodeURIComponent(key)}/nodes?ids=${encodeURIComponent(batch.map((s) => s[1].id).join(','))}&depth=1`);
      for (const [pi, sn, name, outer] of batch) {
        const doc = j && j.nodes && j.nodes[sn.id] && j.nodes[sn.id].document, n0 = pages[pi].frames.length, s0 = secs.length;
        core.arr(doc && doc.children).forEach((c) => take(pi, c, { name, id: sn.id }));
        // 섹션 안에 화면으로 볼 프레임이 하나도 없으면(이름이 「Frame 123」 · 그룹뿐인 그림판 등) 섹션 자체를 한 화면으로 넣는다(2026-11-16 — 예전에는 0개로 보였다)
        if (pages[pi].frames.length === n0 && secs.length === s0) {
          const b = (doc && doc.absoluteBoundingBox) || sn.absoluteBoundingBox || {}, row = [sn.id, nn(sn.name).trim() || '섹션', Math.round(b.width || 0), Math.round(b.height || 0), Math.round(b.x || 0), Math.round(b.y || 0)];
          if (outer) row.push(outer.name, outer.id);
          pages[pi].frames.push(row);
        }
      }
    }
    pages.forEach((p) => p.frames.sort((a, b) => a[5] - b[5] || a[4] - b[4]));
    const body = { fileKey: key, fileName: nn(f && f.name), editablePageId: '', by: 'Figma API', pages };
    const p = h.ensureProj(key, '');
    core.writeText(path.join(h.projDir(key), 'catalog.json'), JSON.stringify(Object.assign({ savedAt: core.now() }, body)));
    if (body.fileName) { p.name = body.fileName; core.syncTeamProjName(key, body.fileName); }
    h.saveProj(p); if (!h.setEditablePage(key, p.link) && h.fixGonePage) h.fixGonePage(key, '');
    log(`목록 ${key.slice(0, 6)} 페이지 ${pages.length} · 프레임 ${pages.reduce((a, x) => a + x.frames.length, 0)}`);
    return { ok: true, pages: pages.length, frames: pages.reduce((a, x) => a + x.frames.length, 0) };
  }
  h.figmaCatalog = buildCatalog;

  /* ── 토큰으로 두 파일 비교(2026-12-23, transfer mode check): 플러그인 없이 서버가 ① · ② 작업 페이지 화면을 읽어 화면마다 확인값을 내고,
     판정 · 기록은 플러그인 비교와 같은 코드(writes.js xAct scan → check)가 한다. 읽기만 한다. Claude 사용량 0 ──
     확인값: 크기.크기.레이어 수.글자.컴포넌트 이름.모양(레이어마다 종류 · 화면 안 위치 · 크기 · 색 · 선 · 모서리 · 글꼴). 복사한 화면은 두 파일에서 같게 나온다
     (컴포넌트 · 스타일 id는 파일마다 달라 넣지 않는다. 숨긴 레이어는 뺀다) */
  const fnv = (s) => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193); } return (x >>> 0).toString(36); };
  function nodeSig(d) {
    const root = d.document, R = root.absoluteBoundingBox || {}, rd = (v) => Math.round((+v || 0) + 0.02);   // 0.5 근처 소수 오차로 반올림이 갈리지 않게
    const paint = (a) => core.arr(a).filter((p) => p && p.visible !== false).map((p) => [p.type, p.color ? [p.color.r, p.color.g, p.color.b, p.color.a].map((v) => Math.round((v == null ? 1 : v) * 255)).join() : '', p.opacity == null ? '' : p.opacity.toFixed(2), nn(p.imageRef), core.arr(p.gradientStops).map((g) => [g.color.r, g.color.g, g.color.b, g.color.a].map((v) => Math.round(v * 255)).join() + '@' + (+g.position).toFixed(2)).join()].join('/')).join('+');
    const one = (x) => { const q = x.absoluteBoundingBox || {}, s = x.style || {}; return [x.type, rd(q.x - R.x), rd(q.y - R.y), rd(q.width), rd(q.height), paint(x.fills), paint(x.strokes), core.arr(x.strokes).length ? x.strokeWeight : '', nn(x.cornerRadius), x.opacity == null ? '' : x.opacity.toFixed(2), s.fontFamily, s.fontWeight, s.fontSize, s.textDecoration, s.textAlignHorizontal].join('|'); };
    const txt = [], comp = [], look = [['', paint(root.fills), paint(root.strokes)].join('|')]; let n = 0;
    const walk = (x) => { if (!x || x.visible === false) return; n++; look.push(one(x)); if (x.type === 'TEXT') txt.push(nn(x.characters)); if (x.type === 'INSTANCE') comp.push(nn((d.components && d.components[x.componentId] || {}).name).split(' / ').pop().trim()); core.arr(x.children).forEach(walk); };
    core.arr(root.children).forEach(walk);
    return [rd(R.width), rd(R.height), n, fnv(txt.join('\u0001')), fnv(comp.join('\u0001')), fnv(look.join('\n'))].join('.');
  }
  const sigCache = {};   // 파일마다 { ver(lastModified), m: {노드: 확인값 | null(없음)} } - 파일이 그대로면 다시 읽지 않는다
  async function sigsOf(key, ver, ids, step) {
    const c = sigCache[key] && sigCache[key].ver === ver ? sigCache[key] : (sigCache[key] = { ver, m: {} });
    const q = []; const need = [...new Set(ids)].filter((id) => !(id in c.m)); for (let i = 0; i < need.length; i += 40) q.push(need.slice(i, i + 40));   // 요청 하나에 화면 수와 상관없이 5초쯤 걸려(큰 파일) 크게 묶는다
    const work = async () => {
      while (q.length) {
        const part = q.shift(); let j = null;
        for (let k = 0; ; k++) {
          try { j = await figma(`/files/${encodeURIComponent(key)}/nodes?ids=${encodeURIComponent(part.join(','))}`); break; }
          catch (e) {
            if (e.status === 429 && !e.low && k < 3 && (e.retry || 30) <= 90) { if (step) step(0, `Figma 읽기 한도라 ${e.retry || 30}초 기다리는 중`); await new Promise((r) => setTimeout(r, (e.retry || 30) * 1000)); continue; }
            if (part.length > 1 && ![401, 403, 404, 429].includes(e.status)) { const m = part.length >> 1; q.push(part.slice(0, m), part.slice(m)); break; }   // 너무 커서 끊기면 나눠 읽는다
            throw e;
          }
        }
        if (j) for (const id of part) { const d = j.nodes && j.nodes[id]; c.m[id] = d && d.document ? nodeSig(d) : null; }
        if (j && step) step(part.length);
      }
    };
    await Promise.all([work(), work()]);
    return c.m;
  }
  // 프레임 목록이 파일보다 오래됐으면 새로 받는다 → { ver, 작업 페이지 화면들 }
  async function pageOf(key, pageId, who) {
    const j = await figma(`/files/${encodeURIComponent(key)}?depth=1`), ver = nn(j && (j.lastModified || j.version)), cf = path.join(h.projDir(key), 'catalog.json');
    let cat = core.readJson(cf); if (!cat || !(Date.parse(nn(cat.savedAt)) >= Date.parse(ver))) { await buildCatalog(key); cat = core.readJson(cf); }
    const pg = core.arr(cat && cat.pages).find((p) => p && p.id === pageId); if (!pg) throw new Error(`${who}의 작업 페이지를 Figma에서 찾지 못했습니다(지웠거나 바뀜). 그 탭에서 작업 페이지를 다시 고르세요.`);
    return { ver, frames: core.arr(pg.frames).filter((f) => f && !/^옮긴 컴포넌트 \(예전 라이브러리\)/.test(nn(f[6]))) };
  }
  const cmpBusy = new Set();
  const cmpJob = (id, fn) => jobsSet((items) => { const x = items.find((y) => y.id === id); if (!x || x.status !== '진행 중' || x.takenBy !== 'Figma API(토큰)') return null; fn(x); x.updatedAt = core.now(); return x; }, true);
  async function compareTok(id) {
    if (cmpBusy.has(id)) return; cmpBusy.add(id);
    try {
      const j = core.arr((core.readJson(C.jobFile) || {}).items).find((x) => x && x.id === id); if (!j) return;
      const [a, b] = await Promise.all([pageOf(j.from.key, j.from.pageId, j.from.name || '보내는 파일'), pageOf(j.to.key, j.to.pageId, j.to.name || '받는 파일')]);
      const mine = new Set(); a.frames.forEach((f) => { mine.add(f[0]); if (f[7]) mine.add(f[7]); });
      const rec = core.arr(h.xferRec(j.to.key).items).filter((x) => x && x.from && x.from.key === j.from.key && x.to && x.to.node && mine.has(x.from.node)), recTo = new Set(core.arr(h.xferRec(j.to.key).items).map((x) => x && x.to && x.to.node));
      if (!cmpJob(id, (x) => { x.note = `Figma 토큰으로 읽는 중 - 보내는 화면 ${a.frames.length}개 · 받는 화면 ${b.frames.length}개`; })) return;   // 사람이 멈춤
      const ia = a.frames.map((f) => f[0]).concat(rec.map((x) => x.from.node)), nameB = {}, psB = {}; b.frames.forEach((f) => { nameB[f[0]] = nn(f[1]); psB[f[0]] = f[7] ? nn(f[6]).split(' › ').pop() : ''; });
      const ib = [...new Set(rec.map((x) => x.to.node).concat(b.frames.map((f) => f[0])))];
      let got = 0; const all = new Set(ia).size + ib.length, step = (n, why) => { got += n; cmpJob(id, (x) => { x.note = `Figma 토큰으로 읽는 중 ${got} / ${all}` + (why ? ` - ${why}` : ''); }); };   // 진행 표시 · 오래 걸려도 「멈춘 작업」으로 되돌리지 않게
      const [sa, sb] = await Promise.all([sigsOf(j.from.key, a.ver, ia, step), sigsOf(j.to.key, b.ver, ib, step)]);
      if (!cmpJob(id, () => {})) return;
      h.xferAct({ id, action: 'scan', frames: ib.filter((n) => sb[n]).map((n) => ({ node: n, name: nameB[n] || '', sig: sb[n], rec: recTo.has(n) ? 1 : 0, ps: psB[n] || '' })) });
      h.xferAct({ id, action: 'check', frames: [...new Set(ia)].map((n) => sa[n] ? { from: n, sig: sa[n] } : { from: n, gone: true }) });
    } catch (e) {
      log('토큰 비교 ' + id + ': ' + e.message);
      // 토큰으로 볼 수 없거나(권한) 횟수가 막힌 파일이면 예전처럼 플러그인이 하게 넘긴다. 그 밖(잠깐 한도 · 끊김)은 실패로 두고 이유를 보인다
      cmpJob(id, (x) => { x.takenBy = ''; if ([401, 403].includes(e.status) || e.low) Object.assign(x, h.xferPlug(x), { status: '대기', noTok: 1 }); else { x.status = '실패'; x.note = '비교하지 못했습니다: ' + nn(e.message).slice(0, 300); } });
    } finally { cmpBusy.delete(id); }
  }
  h.figmaCompare = (id) => { compareTok(id).catch(() => {}); };
  // 비교하다 서버가 꺼졌으면 「진행 중」으로 남지 않게(다시 확인을 누르면 새로 한다)
  if (!C.readonly) try { jobsSet((items) => { let n = 0; for (const x of items) if (x.kind === 'transfer' && x.mode === 'check' && x.status === '진행 중' && x.takenBy === 'Figma API(토큰)') { x.status = '실패'; x.takenBy = ''; x.note = '비교하다 서버가 다시 켜져 멈췄습니다. 「다시 확인」을 누르세요'; n++; } return n; }, true); } catch (e) {}

  // 캡처 작업 처리: 토큰이 있으면 「대기」 캡처 작업(캡처 버튼 · 자동 캡처)을 서버가 받는다 — 같은 파일끼리 10개씩 한 요청. 한도(429)에 걸리면 잠시 쉰다
  let busyCap = false, restUntil = 0;
  // onlyIf: fn이 무언가 돌려줄 때만 쓴다 — 받을 캡처가 없을 때도 3초마다 다시 써서 version · 수정 시각이 늘 바뀌었다(화면이 「작업 목록 바뀜」으로 보고 매번 다시 받음, 2026-11-18)
  function jobsSet(fn, onlyIf) { const jj = core.readJson(C.jobFile) || { version: 0, items: [] }; const items = core.arr(jj.items).filter(Boolean); const r = fn(items); if (onlyIf && !r) return r; core.writeJson(C.jobFile, { version: (parseInt(jj.version, 10) || 0) + 1, items }); return r; }
  // 서버가 캡처 중에 꺼졌거나 토큰이 거부되면 「진행 중」(Figma API(토큰))으로 남던 캡처 작업을 「대기」로 되돌린다(2026-11-13 점검 F2) — 플러그인 · Claude · 다음 차례가 다시 가져간다
  function freeStale() {
    const jj = core.readJson(C.jobFile); if (!jj) return;
    if (!core.arr(jj.items).some((x) => x && x.kind === 'capture' && x.status === '진행 중' && x.takenBy === 'Figma API(토큰)')) return;
    jobsSet((items) => { const at = core.now(); for (const x of items) if (x.kind === 'capture' && x.status === '진행 중' && x.takenBy === 'Figma API(토큰)') { x.status = '대기'; x.takenBy = ''; x.updatedAt = at; } });
  }
  async function capTick() {
    if (busyCap || C.readonly) return;
    try { freeStale(); } catch (e) {}   // busyCap이 아니면 지금 토큰으로 받는 캡처는 없다
    if (Date.now() < restUntil || !liveTok()) return;
    busyCap = true;
    try {
      const plans = core.readJson(path.join(C.root, 'workbench', 'auto_capture.json')) || {};
      Object.keys(plans).forEach((k) => { try { h.autoFill && h.autoFill(k); } catch (e) {} });   // 자동 캡처 목록에서 대기열 채우기(플러그인이 물을 때와 같게)
      const take = jobsSet((items) => {
        const wait = items.filter((x) => x.kind === 'capture' && x.status === '대기' && /^\d+:\d+$/.test(nn(x.nodeId)) && h.testKey(nn(x.fileKey)) && !lowOf(nn(x.fileKey))).reverse();   // 먼저 쌓인 것부터
        if (!wait.length) return null;
        const key = wait.find((x) => !x.auto) ? wait.find((x) => !x.auto).fileKey : wait[0].fileKey;   // 사람이 누른 캡처를 먼저
        const pick = wait.filter((x) => x.fileKey === key).sort((a, b) => (a.auto ? 1 : 0) - (b.auto ? 1 : 0)).slice(0, 10);
        const at = core.now(); pick.forEach((x) => { x.status = '진행 중'; x.takenBy = 'Figma API(토큰)'; x.updatedAt = at; });
        return { key, ids: pick.map((x) => x.id), nodes: pick.map((x) => x.nodeId) };
      }, true);
      if (!take) return;
      let res = [], err = null;
      try { res = await capture(take.key, take.nodes, 'Figma API(토큰)', false); } catch (e) { err = e; if (e.status === 429 && !e.low) restUntil = Date.now() + 60000; }
      const back = err && (err.status === 429 || err.status === 401);   // 한도 · 거부된 토큰이면 실패로 두지 않고 「대기」(다른 방법이 가져가게)
      jobsSet((items) => {
        const at = core.now();
        for (const x of items) {
          if (!take.ids.includes(x.id)) continue;
          if (err) { x.status = back ? '대기' : '실패'; x.note = back ? '' : err.message; x.takenBy = ''; x.updatedAt = at; continue; }
          const r = res.find((q) => q.nodeId === x.nodeId);
          x.status = r && r.ok ? '완료' : '실패'; x.note = r && r.ok ? 'Figma API(토큰)로 캡처' : nn(r && r.error) || '캡처 실패'; x.updatedAt = at;
        }
      });
    } catch (e) { log('캡처 작업 처리 오류: ' + e.message); }
    finally { busyCap = false; }
  }
  setInterval(() => { capTick(); }, 3000);

  // Figma에서 고친 화면: 3분마다 프로젝트 파일의 버전을 보고, 바뀌었으면 작업 페이지에서 이미 캡처가 있는 프레임을 뒤에서 다시 받는다(그림이 달라진 것만 「고침」)
  const verFile = () => path.join(C.setupDir, 'figma_versions.json');
  const recap = [];   // [{key, ids}] 다시 받을 차례
  async function verTick() {
    if (C.readonly || !liveTok()) return;
    const vers = core.readJson(verFile()) || {};
    let dirs = []; try { dirs = fs.readdirSync(C.projRoot, { withFileTypes: true }).filter((d) => d.isDirectory() && h.testKey(d.name)).map((d) => d.name); } catch (e) {}
    for (const key of dirs) {
      const p = h.readProj(key); if (!p || !p.link || lowSeen(key)) continue;
      try {
        // 바뀜 기준 = lastModified(고치면 바로 바뀜). version은 Figma가 버전 기록을 남길 때(수십 분 간격)만 바뀌어 붙여 넣은 화면을 못 알아챘다(2026-11-16)
        const j = await figma(`/files/${encodeURIComponent(key)}?depth=1`), v = nn(j && (j.lastModified || j.version));
        if (!v) continue;
        /* 파일 이름도 확인할 때마다 맞춘다(2026-12-14): 목록을 다시 받을 때만 맞췄더니, 이름만 바꾸고 내용은 그대로인 파일(lastModified 그대로)은 탭에 옛 이름이 남았다 */
        const fname = nn(j && j.name).trim();
        if (fname) { core.syncTeamProjName(key, fname); if (p.name !== fname) { p.name = fname; h.saveProj(p); } }
        // 서버를 켠 뒤 처음 볼 때(2026-11-20): 예전에는 버전만 적고 넘어가, 꺼져 있던 동안 바뀐 프레임 목록이 다음 수정 때까지 예전 것으로 남았다.
        //  목록이 그 파일의 마지막 수정보다 오래됐으면 목록만 다시 받는다(캡처는 다시 받지 않는다 — 꺼져 있던 동안의 캡처는 Workbench가 구분을 열 때 자동 캡처로)
        if (!vers[key]) {
          const cf = path.join(h.projDir(key), 'catalog.json'), cat0 = core.readJson(cf), lm = Date.parse(nn(j && j.lastModified));
          if (cat0 && lm && !(Date.parse(nn(cat0.savedAt)) >= lm)) { try { await buildCatalog(key); log(`목록 ${key.slice(0, 6)} 서버를 켠 뒤 처음 확인 — Figma가 더 새로워 다시 받음`); } catch (e) { if (e.status === 429) throw e; log(`목록 다시 받기 실패 ${key.slice(0, 6)}: ${e.message}`); } }
        }
        if (vers[key] && vers[key] !== v) {
          // 프레임 목록도 새로(2026-11-13): 화면이 생기거나 없어지면 Workbench 목록 · 프로토타입 「화면 추가됨 · 없어짐」에 바로 보이게
          if (core.exists(path.join(h.projDir(key), 'catalog.json'))) { try { await buildCatalog(key); } catch (e) { if (e.status === 429) throw e; log(`목록 다시 받기 실패 ${key.slice(0, 6)}: ${e.message}`); } }
          const meta = core.readJson(path.join(h.projDir(key), 'shots_meta.json')) || {}, cat = core.readJson(path.join(h.projDir(key), 'catalog.json')) || {};
          const pg = core.arr(cat.pages).find((x) => x.id === p.editablePageId);
          // 파일의 마지막 수정 뒤에 이미 받은 캡처는 뺀다(2026-11-20): 요청 완료 때 고친 프레임을 바로 캡처하고, 3분 뒤 여기서 같은 프레임을 또 받았다
          const lmT = Date.parse(nn(j && j.lastModified));
          const ids = core.arr(pg && pg.frames).map((f) => nn(f && f[0])).filter((id) => meta[id] && !(lmT && Date.parse(nn(meta[id].at)) >= lmT));
          // 같은 파일이 아직 다시 받는 중이면 새 줄을 더하지 않고 합친다(2026-11-13 점검 F8: 3분마다 바뀌면 같은 프레임을 여러 번 받았다)
          if (ids.length) { const cur = recap.find((x) => x.key === key); if (cur) { for (const id of ids) if (!cur.ids.includes(id)) cur.ids.push(id); } else recap.push({ key, ids }); log(`Figma 파일 바뀜 ${key.slice(0, 6)} → 작업 페이지 캡처 ${ids.length}개 다시 받기`); }
        }
        vers[key] = v;
      } catch (e) { if (e.low) continue; if (e.status === 429) { restUntil = Date.now() + 60000; break; } }
    }
    core.writeJson(verFile(), vers);
  }
  setInterval(() => { verTick().catch(() => {}); }, 180000);
  setTimeout(() => { verTick().catch(() => {}); }, 20000);
  // 다시 받기: 5초마다 10개씩(사람이 누른 캡처 작업이 먼저)
  setInterval(async () => {
    if (busyCap || !recap.length || Date.now() < restUntil || !liveTok()) return;
    const w = core.arr((core.readJson(C.jobFile) || {}).items).some((x) => x && x.kind === 'capture' && x.status === '대기' && !lowOf(nn(x.fileKey))); if (w) return;
    const r = recap[0], ids = r.ids.splice(0, 10); if (!r.ids.length) recap.shift();
    busyCap = true;
    try { await capture(r.key, ids, 'Figma API(토큰 · 파일 바뀜)', false, true); } catch (e) { if (e.status === 429 && !e.low) { restUntil = Date.now() + 60000; const cur = recap.find((x) => x.key === r.key); if (cur) { for (const id of ids) if (!cur.ids.includes(id)) cur.ids.unshift(id); } else recap.unshift({ key: r.key, ids }); } }
    finally { busyCap = false; }
  }, 5000);

  // ── 댓글 읽기(읽기만, 2026-11-12) ── Figma 댓글을 프레임 · 프레임 안 위치(프레임 왼쪽 위 기준 px)로 바꿔 돌려준다
  //  - 댓글 위치(client_meta)는 「어떤 노드 + 그 노드 왼쪽 위에서 떨어진 거리」다. 노드가 프레임 목록(catalog)에 있으면 바로,
  //    없으면(섹션 · 목록에서 뺀 노드) 그 노드의 절대 위치를 Figma에 한 번 물어(/nodes, 기억해 둠) 그 점을 품은 목록 프레임을 찾는다
  //  - Figma 한도를 아끼려고 댓글은 30초, 노드 위치는 서버가 켜져 있는 동안 기억한다
  const cmCache = {}, nodeBox = {};
  function catFrames(key) {
    const cat = core.readJson(path.join(h.projDir(key), 'catalog.json')) || {}, out = [];
    for (const pg of core.arr(cat.pages)) for (const f of core.arr(pg.frames)) if (f) out.push({ id: nn(f[0]), name: nn(f[1]), w: +f[2] || 0, h: +f[3] || 0, x: +f[4] || 0, y: +f[5] || 0, pageId: nn(pg.id), page: nn(pg.name) });
    return out;
  }
  async function comments(key) {
    const c = cmCache[key]; if (c && Date.now() - c.t < 30000) return c.v;
    const j = await figma(`/files/${encodeURIComponent(key)}/comments`);
    const list = core.arr(j && j.comments), frames = catFrames(key), byId = {}; frames.forEach((f) => { byId[f.id] = f; });
    // 목록에 없는 노드 위치를 한 번에 묻는다
    const need = [...new Set(list.map((x) => x.client_meta && x.client_meta.node_id).filter((id) => id && !byId[id] && !(key + '|' + id in nodeBox)))];
    if (need.length) {
      try {
        const nj = await figma(`/files/${encodeURIComponent(key)}/nodes?ids=${encodeURIComponent(need.slice(0, 100).join(','))}&depth=1`);
        for (const id of need) { const d = nj && nj.nodes && nj.nodes[id] && nj.nodes[id].document; const bb = d && d.absoluteBoundingBox; nodeBox[key + '|' + id] = bb ? { x: bb.x, y: bb.y, w: bb.width, h: bb.height, name: nn(d.name), page: '' } : null; }
      } catch (e) { log('댓글 노드 위치 실패: ' + e.message); }
      // 그 노드가 있는 페이지(2026-11-24): 페이지마다 좌표가 따로라, 다른 페이지 프레임과 좌표만 겹쳐도 거기에 붙던 것을 막는다.
      //  /files?ids=하나&depth=2는 페이지를 모두 돌려주지만 자식(그 노드로 가는 길)은 그 노드가 있는 페이지에만 있다(노드 하나씩 · 한 번에 20개까지, 기억해 둠)
      for (const id of need.filter((x) => nodeBox[key + '|' + x]).slice(0, 20)) {
        try { const fj = await figma(`/files/${encodeURIComponent(key)}?ids=${encodeURIComponent(id)}&depth=2`); const pg = core.arr(fj && fj.document && fj.document.children).find((p) => p && core.arr(p.children).length); if (pg) nodeBox[key + '|' + id].page = nn(pg.id); }
        catch (e) { log('댓글 노드 페이지 실패: ' + e.message); }
      }
    }
    const items = list.map((x) => {
      const m = x.client_meta || null, o = { id: nn(x.id), parent: nn(x.parent_id), by: nn(x.user && x.user.handle), at: nn(x.created_at), resolved: nn(x.resolved_at), text: nn(x.message), frame: '', fx: 0, fy: 0 };
      if (m && m.node_id) {
        const off = m.node_offset || { x: 0, y: 0 };
        if (byId[m.node_id]) { o.frame = m.node_id; o.fx = Math.round(off.x); o.fy = Math.round(off.y); }
        else {
          const bb = nodeBox[key + '|' + m.node_id];
          if (bb) {
            const px = bb.x + off.x, py = bb.y + off.y;
            // 그 점을 품은 목록 프레임(겹치면 노드와 가장 많이 겹치는 것)
            //  같은 페이지의 프레임만(페이지를 모르면 붙이지 않음 — 엉뚱한 프레임에 붙는 것보다 낫다)
            const hit = bb.page ? frames.filter((f) => f.pageId === bb.page && px >= f.x && px <= f.x + f.w && py >= f.y && py <= f.y + f.h) : [];
            if (hit.length) { const f = hit[0]; o.frame = f.id; o.fx = Math.round(px - f.x); o.fy = Math.round(py - f.y); }
            o.node = { id: m.node_id, name: bb.name, page: bb.page };
          }
        }
        if (m.region_width) { o.rw = Math.round(m.region_width); o.rh = Math.round(m.region_height || 0); }
      }
      return o;
    });
    const v = { at: core.now(), items };
    cmCache[key] = { t: Date.now(), v };
    return v;
  }
  // GET /api/figma/texts?key=&ids=a,b[&depth=N] (2026-12-16, 토큰 줄이기): 프레임 · 섹션 아래 글자를 줄글로(node/wb.js figma).
  //  Claude가 차례마다 2KB짜리 use_figma 읽기 코드를 새로 짜던 것을 대신한다. 토큰이 없으면 { token:false } - 그때는 use_figma로 읽는다
  //  줄 모양: 들여쓰기(깊이) + [종류 id] 이름: 글자. 숨긴 노드는 뺀다. 인스턴스 · 프레임 · 그룹 줄은 글자가 든 것만 남긴다
  on('GET', '/api/figma/texts', async ({ q }) => {
    if (!nn(readTok().token)) return { token: false, text: '' };
    const key = nn(q.get('key')) || h.workKey(); if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
    const ids = nn(q.get('ids')).split(',').map((s) => s.trim().replace(/-/g, ':')).filter((s) => /^[\d:;I]+$/.test(s)).slice(0, 30);
    if (!ids.length) throw new Error('ids(노드 id)가 필요합니다.');
    const dp = parseInt(q.get('depth'), 10);
    const r = await figma(`/files/${encodeURIComponent(key)}/nodes?ids=${encodeURIComponent(ids.join(','))}` + (dp > 0 ? `&depth=${dp}` : ''));
    const one = (s) => String(s || '').replace(/[\u2028\r\n]+/g, ' ⏎ ').trim();
    const out = [];
    const walk = (n, d) => {
      if (!n || n.visible === false) return [];
      if (n.type === 'TEXT') return [`${'  '.repeat(d)}[T ${n.id}] ${one(n.name) === one(n.characters) ? '' : one(n.name) + ': '}${one(n.characters)}`];
      const kids = []; for (const c of n.children || []) kids.push(...walk(c, d + 1));
      if (!kids.length) return [];
      const tag = n.type === 'INSTANCE' ? 'I' : n.type === 'SECTION' ? 'S' : n.type === 'COMPONENT' ? 'C' : n.type === 'GROUP' ? 'G' : 'F';
      return [`${'  '.repeat(d)}[${tag} ${n.id}] ${one(n.name)}${n.absoluteBoundingBox && d === 0 ? ` (${Math.round(n.absoluteBoundingBox.width)}x${Math.round(n.absoluteBoundingBox.height)})` : ''}`, ...kids];
    };
    for (const id of ids) { const nd = r && r.nodes && r.nodes[id]; out.push(...(nd && nd.document ? walk(nd.document, 0) : [`[없음 ${id}]`])); }
    let text = out.join('\n'); if (text.length > 200000) text = text.slice(0, 200000) + '\n… (20만 자에서 자름 - ids를 나눠 부르세요)';
    return { token: true, text };
  });
  // GET /api/figma/comments?key=: 토큰이 없으면 { token:false }
  on('GET', '/api/figma/comments', async ({ q }) => {
    if (!nn(readTok().token)) return { token: false, items: [] };
    let key = nn(q.get('key')); if (!key) key = h.workKey();
    if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
    const v = await comments(key);
    return Object.assign({ token: true }, v);
  });

  // ── GET /api/figma: 토큰이 있는지 · 누구 계정인지 · 끝 4자리(토큰 자체는 내보내지 않는다) ──
  on('GET', '/api/figma', () => {
    const t = readTok(), tk = nn(t.token);
    // deadAt: Figma가 이 토큰을 거부한 시각(만료 · 지운 토큰) — 날짜와 상관없이 바로 「만료됨」
    // days · expires: 만들 때 고른 만료 기간(Figma API는 만료일을 알려 주지 않는다). 기간을 모르는 예전 토큰은 90일(Figma 기본 · 최대)로 본다
    const days = tokDays(t.days);
    return { token: !!tk, last4: tk ? tk.slice(-4) : '', user: t.user || null, at: nn(t.at), deadAt: nn(t.deadAt), days, daysSet: !!t.days, expires: tk ? expOf(t.at, days) : '', low: Object.keys(core.readJson(lowFile()) || {}).filter((k) => lowOf(k)) };   // low: 지금 토큰 읽기가 막힌 파일
  });

  // ── POST /api/figma {action: token | clear | check | capture} ──
  on('POST', '/api/figma', async ({ req, body }) => {
    const b = await body();
    if (C.readonly) throw new Error('읽기 전용 PC입니다.');
    switch (nn(b.action)) {
      // 댓글 쓰기(2026-11-12): 새 댓글은 프레임 + 프레임 왼쪽 위 기준 위치(px)에, 답글은 그 댓글(comment_id)에. 토큰 주인의 Figma 계정으로 올라간다(토큰 권한 Comments: Read and write)
      case 'comment': {
        if (!core.canWrite(req, ['workbench'])) throw new Error(core.roMsg('workbench'));
        let key = nn(b.fileKey); if (!key) key = h.workKey();
        if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
        const msg = nn(b.message).trim(); if (!msg) throw new Error('댓글 내용을 적어 주세요.');
        if (msg.length > 5000) throw new Error('댓글이 너무 깁니다(5000자까지).');
        let post;
        if (nn(b.parentId)) { if (!/^\d{1,20}$/.test(nn(b.parentId))) throw new Error('잘못된 댓글 ID입니다.'); post = { message: msg, comment_id: nn(b.parentId) }; }
        else {
          const nid = nn(b.nodeId); if (!/^\d+:\d+$/.test(nid)) throw new Error('댓글을 달 프레임이 없습니다.');
          post = { message: msg, client_meta: { node_id: nid, node_offset: { x: Math.max(0, Math.round(+b.x || 0)), y: Math.max(0, Math.round(+b.y || 0)) } } };
        }
        const j = await figma(`/files/${encodeURIComponent(key)}/comments`, '', post);
        delete cmCache[key];   // 다음 읽기에서 바로 보이게
        log(`댓글 ${key.slice(0, 6)} ${post.comment_id ? '답글' : '새 댓글'} ${nn(j && j.id)}`);
        return { ok: true, id: nn(j && j.id) };
      }
      case 'token': {   // 넣기: Figma에 물어 맞는 토큰인지 확인(/v1/me)한 뒤 저장
        const tk = nn(b.token).trim();
        if (!/^[A-Za-z0-9_-]{20,200}$/.test(tk)) throw new Error('토큰 모양이 아닙니다. Figma 설정에서 만든 개인 액세스 토큰(figd_로 시작)을 붙여 넣어 주세요.');
        const me = await figma('/me', tk);
        const user = { id: nn(me.id), handle: nn(me.handle), email: nn(me.email) };
        // 만료 기간: Figma API가 개인 토큰의 만료일을 알려 주지 않아(/v1/me = id · 이메일 · 이름 · 사진), 만들 때 고른 기간(일)을 받아
        //  저장한 날 + 기간 = 만료일로 시작 안내에 D-day를 보인다(2026-11-12). 날짜가 남아도 Figma가 401로 거부하면 deadAt → 「만료됨」
        const days = tokDays(b.days);
        core.writeJson(tokFile(), { token: tk, user, at: core.now(), days });
        return { ok: true, token: true, last4: tk.slice(-4), user, days };
      }
      case 'days': {   // 이미 넣은 토큰의 만료 기간만 바꾸기(만료일 = 저장한 날 + 기간)
        const t = readTok(); if (!nn(t.token)) throw new Error('저장한 토큰이 없습니다.');
        t.days = tokDays(b.days); core.writeJson(tokFile(), t);
        return { ok: true, days: t.days, expires: expOf(t.at, t.days) };
      }
      case 'clear': { try { fs.unlinkSync(tokFile()); } catch (e) {} return { ok: true, token: false }; }
      case 'check': { const me = await figma('/me'); return { ok: true, user: { id: nn(me.id), handle: nn(me.handle), email: nn(me.email) } }; }
      case 'catalog': {   // 프레임 목록 만들기(토큰, 플러그인 · Claude 대신 — 몇 초)
        if (!core.canWrite(req, ['workbench'])) throw new Error(core.roMsg('workbench'));
        let key = nn(b.fileKey); if (!key) key = h.workKey();
        return await buildCatalog(key);
      }
      case 'capture': {   // 지금 바로 캡처(Workbench · Claude · 시험용)
        let key = nn(b.fileKey); if (!key) key = h.workKey();
        const r = await capture(key, b.nodeIds || [b.nodeId], nn(b.by) || 'Figma API', b.edit === true);
        return { ok: r.every((x) => x.ok), results: r };
      }
      default: throw new Error('알 수 없는 작업입니다.');
    }
  });
};
