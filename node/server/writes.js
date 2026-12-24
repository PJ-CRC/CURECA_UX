// 쓰기 API(2단계) — 기존 guide_server.ps1의 POST 처리와 같게. api.js가 register(on, h)로 부른다
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawn, spawnSync } = require('child_process');
const core = require('./core');
const usage = require('./usage');
const { C } = core;
// 문서 ID(= 폴더 이름): 영문 · 숫자 · 한글 등 글자와 _ . ( ) - (2026-11-13~ 알아보기 쉬운 이름, 예 「작업규칙_STAgora-작업규칙」). _ 로 시작하거나 .. 이 들어가면 안 된다
const GID_RE = /^(?!_)(?!.*\.\.)[\p{L}\p{N}_.()\-]{1,100}$/u;

module.exports = function register(on, h) {
  const histShots = path.join(C.histDir, 'shots'), histAttach = path.join(C.histDir, 'attach');
  const attachDir = path.join(C.root, 'workbench', 'req_images'), attachTmp = path.join(attachDir, '_tmp');
  // 첨부 조건 = Claude가 읽을 수 있는 것(Claude 문서 기준, 2026-11-11): 이미지 PNG · JPG · GIF · WEBP는 base64 10MB(파일 7.5MB) · 8000px 이하,
  //  PDF · 글(txt · md · csv)은 30MB 이하(claude.ai 파일 한도), 한 요청에 20개(claude.ai 한 메시지 한도). Word · Excel은 Claude가 바로 읽지 못해 받지 않는다
  const ATT_IMG = ['png', 'jpg', 'gif', 'webp'], ATT_DOC = ['pdf', 'txt', 'md', 'csv', 'docx', 'xlsx', 'pptx'], ATT_OFFICE = ['docx', 'xlsx', 'pptx'], ATT_N = 20;   // Office 문서(2026-11-26): 올릴 때 글(md)을 뽑아 둔다(office.js)
  const ATT_IMG_MAX = 7.5 * 1024 * 1024, ATT_DOC_MAX = 30 * 1024 * 1024;
  const ATT_RE = /^[0-9a-f]{32}\.(png|jpg|gif|webp|pdf|txt|md|csv|docx|xlsx|pptx)$/;

  const noLink = (p) => { try { return !fs.lstatSync(p).isSymbolicLink(); } catch (e) { return false; } };   // 복사할 때 심볼릭 링크 빼기
  // 맥 터미널에 넘기는 명령: 셸 따옴표(sq) · AppleScript 글자(as) - 폴더 · 파일 이름에 따옴표가 있어도 명령으로 읽히지 않게(보안 점검 5번 F43)
  const sq = (x) => "'" + String(x).replace(/'/g, "'\\''") + "'", as = (x) => '"' + String(x).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
  // 그림을 JPG(품질 85, 흰 바탕)로: 윈도우 System.Drawing(기존 서버와 같은 결과), 맥 sips. 안 되면 원본 그대로 복사(기존과 같음)
  function toJpeg(src, dst) {
    try {
      if (process.platform === 'win32') {
        const ps = `Add-Type -AssemblyName System.Drawing; $img=[System.Drawing.Image]::FromFile($env:WB_SRC); try { $w=$img.Width; $h=$img.Height; $bmp=New-Object System.Drawing.Bitmap $w,$h; $g=[System.Drawing.Graphics]::FromImage($bmp); $g.Clear([System.Drawing.Color]::White); $g.InterpolationMode='HighQualityBicubic'; $g.DrawImage($img,0,0,$w,$h); $g.Dispose(); $enc=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|Where-Object{$_.MimeType -eq 'image/jpeg'}; $p=New-Object System.Drawing.Imaging.EncoderParameters 1; $p.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality),([long]85); $bmp.Save($env:WB_DST,$enc,$p); $bmp.Dispose() } finally { $img.Dispose() }`;
        const r = spawnSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', ps], { env: Object.assign({}, process.env, { WB_SRC: src, WB_DST: dst }), windowsHide: true, timeout: 60000 });
        if (r.status === 0 && core.exists(dst)) return dst;
      } else if (process.platform === 'darwin') {
        const r = spawnSync('/usr/bin/sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', src, '--out', dst], { timeout: 60000 });
        if (r.status === 0 && core.exists(dst)) return dst;
      }
    } catch (e) {}
    return null;
  }
  // 작업 이력에 캡처 사본(Copy-HistShot): projects/{key}/shots/{node}.png|jpg → .history/shots/{name}.jpg
  function copyHistShot(key, nid, name) {
    if (!key || !h.testKey(key) || !/^\d+:\d+$/.test(String(nid))) return '';
    let src = null; for (const x of ['png', 'jpg']) { const f = path.join(h.projDir(key), 'shots', String(nid).replace(':', '-') + '.' + x); if (core.exists(f)) src = f; }
    if (!src) return '';
    fs.mkdirSync(histShots, { recursive: true });
    let dst = path.join(histShots, name + '.jpg');
    if (!toJpeg(src, dst)) { dst = path.join(histShots, name + path.extname(src)); fs.copyFileSync(src, dst); }
    return 'shots/' + path.basename(dst);
  }
  function saveHistEntry(name, e) { core.writeJson(path.join(C.histEntries, name + '.json'), e); core.syncWant(); }
  const nn = (v) => (v == null ? '' : String(v));
  // 요청 → 작업 이력(Hist-FromRequest): 상태가 바뀔 때마다. 완료면 고친 프레임 캡처를 붙인다
  function histFromRequest(r) {
    if (core.preReset(r)) return;   // 초기화 앞의 요청(아직 비우기 전)은 이력으로 다시 올리지 않는다
    const name = C.pcSlug + '_' + nn(r.id);
    core.rmGlob(histShots, (x) => x.startsWith(name + '.') || x.startsWith(name + '-'));
    let shot = ''; const shots = [];
    if (r.status === '완료') {
      let fr = core.arr(r.frames).filter((f) => f && f.nodeId);
      if (!fr.length) fr = [{ nodeId: nn(r.nodeId), name: nn(r.frame) }];
      let k = 0;
      for (const f of fr) { const nm = k ? `${name}-${k + 1}` : name; const s = copyHistShot(r.fileKey, nn(f.nodeId), nm); if (s) { shots.push({ file: s, nodeId: nn(f.nodeId), frame: nn(f.name) }); k++; } }
      if (shots.length) shot = shots[0].file;
    }
    const att = []; let n = 0;
    for (const a of core.arr(r.images).filter(Boolean)) {
      n++; const src = a.small ? path.join(C.root, String(a.small)) : '';
      if (!src || !core.exists(src)) continue;
      const dst = path.join(histAttach, `${name}_${n}.jpg`);
      if (!core.exists(dst)) { if (!core.plainIn(dst)) continue; fs.mkdirSync(histAttach, { recursive: true }); fs.copyFileSync(src, dst, fs.constants.COPYFILE_EXCL); }   // 끊긴 링크를 따라 다른 곳에 만들지 않게(보안 점검 5번 F4)
      att.push('attach/' + path.basename(dst));
    }
    saveHistEntry(name, { id: name, kind: 'request', team: core.itemTeam(r), status: nn(r.status), at: nn(r.updatedAt), createdAt: nn(r.createdAt), by: nn(r.author), doneBy: nn(r.updatedBy), pc: C.pcName,
      reqId: nn(r.id), fileKey: nn(r.fileKey), fileName: nn(r.fileName), page: nn(r.page), pageId: nn(r.pageId), frame: nn(r.frame), nodeId: nn(r.nodeId),
      type: nn(r.type), layout: nn(r.layout), text: nn(r.text), note: nn(r.note), shot, shots, images: att,
      frames: core.arr(r.frames).filter(Boolean), marks: core.arr(r.marks).filter(Boolean), ask: r.ask === undefined ? null : r.ask, replies: core.arr(r.replies).filter(Boolean), raws: core.arr(r.raws).filter(Boolean), work: nn(r.work), handoff: r.handoff || null, prevNote: r.prevNote || null,
      uid: nn(r.uid) || core.reqUid(C.pcSlug, nn(r.id)), case: nn(r.case), takeover: r.takeover || null });
  }
  function histRemove(id) {
    const name = C.pcSlug + '_' + nn(id);
    core.rmGlob(C.histEntries, (x) => x === name + '.json');
    core.rmGlob(histShots, (x) => x.startsWith(name + '.') || x.startsWith(name + '-'));
    core.rmGlob(histAttach, (x) => x.startsWith(name + '_'));
    core.syncWant();
  }
  // 첨부(Save-Attach): _tmp에 올린 원본 · 이미지의 줄인 사본을 요청 ID 이름으로 옮긴다(최대 ATT_N개). PDF · 글은 사본이 없어 이 PC에만 남는다
  function saveAttach(id, list) {
    core.rmGlob(attachDir, (x) => x.startsWith(id + '_'));
    const out = []; let n = 0;
    for (const a of core.arr(list).filter(Boolean).slice(0, ATT_N)) {
      const t = nn(a.tmp), s = nn(a.small);
      if (!ATT_RE.test(t) || !core.exists(path.join(attachTmp, t))) continue;
      n++; const f = `${id}_${n}${path.extname(t)}`;
      fs.renameSync(path.join(attachTmp, t), path.join(attachDir, f));
      let sf = '';
      if (/^[0-9a-f]{32}\.jpg$/.test(s) && core.exists(path.join(attachTmp, s))) { sf = `${id}_${n}_s.jpg`; fs.renameSync(path.join(attachTmp, s), path.join(attachDir, sf)); }
      // Office 문서는 올릴 때 뽑아 둔 글(.txt.md)도 옮겨 text로 — Claude는 원본 대신 이것을 읽는다
      let tf = ''; const tt = t.replace(/\.[a-z]+$/, '.txt.md');
      if (ATT_OFFICE.includes(path.extname(t).slice(1)) && core.exists(path.join(attachTmp, tt))) { tf = `${id}_${n}.md`; fs.renameSync(path.join(attachTmp, tt), path.join(attachDir, tf)); }
      let nm = nn(a.name); if (nm.length > 80) nm = nm.slice(0, 80);
      out.push(Object.assign({ file: 'workbench/req_images/' + f, small: sf ? 'workbench/req_images/' + sf : '', name: nm, size: fs.statSync(path.join(attachDir, f)).size }, tf ? { text: 'workbench/req_images/' + tf } : {}));
    }
    return out;
  }
  // 페이지 이름 → 페이지 id(2026-11-27): 요청에 pageId를 남겨 페이지 이름이 바뀌어도 Workbench 「이 페이지」에 보이게.
  //  Workbench는 pageId를 보내지만 UX 문서 · 이어서 진행 등은 이름만 보내므로 서버가 그 파일 프레임 목록에서 찾는다(없으면 빈 값)
  function pageIdOf(k, name, given) {
    if (/^\d+:\d+$/.test(nn(given))) return nn(given);
    if (!nn(name) || !h.testKey(nn(k))) return '';
    const cat = core.readJson(path.join(h.projDir(nn(k)), 'catalog.json')) || {};
    const pg = core.arr(cat.pages).find((p) => p && p.name === nn(name));
    return pg && /^\d+:\d+$/.test(nn(pg.id)) ? nn(pg.id) : '';
  }
  // 요청 완료 때 Claude가 새로 만든 프레임을 프레임 목록 끝에(Add-CatalogFrames) — 배열 모양이 바뀌지 않게 글자로 끼워 넣는다
  function addCatalogFrames(k, pageName, frames) {
    const cf = path.join(h.projDir(k), 'catalog.json'); let txt = core.readText(cf); if (txt == null) return 0;
    let cat; try { cat = JSON.parse(txt); } catch (e) { return 0; }
    // 섹션 id(목록 줄의 8번째 칸)는 빼기(2026-12-10): 완료 frames에 섹션을 보내면 새 프레임으로 보고 (0,0)에 넣어,
    //  Workbench 페이지 전체 보기 맨 왼쪽 위에 섹션 캡처가 겹쳐 보이고 「TI-IVT-01-T #2」처럼 이름이 겹쳤다(R017, 섹션 12개)
    const known = {}; for (const pg of core.arr(cat.pages)) for (const f of core.arr(pg.frames)) if (f) { known[String(f[0])] = 1; if (f[7]) known[String(f[7])] = 1; }
    const neu = core.arr(frames).filter((f) => f && /^\d+:\d+$/.test(nn(f.nodeId)) && !known[nn(f.nodeId)]);
    if (!neu.length) return 0;
    // 토큰이 있으면 끼워 넣지 않고 목록을 다시 받는다 - 새 프레임의 실제 자리 · 섹션이 들어가고, 섹션 등 화면이 아닌 것은 들어가지 않는다
    if (h.figmaHasToken && h.figmaHasToken() && h.figmaCatalog) { h.figmaCatalog(k).catch((e) => console.log(`  [${core.now()}] 목록 다시 받기 실패 ${k.slice(0, 6)}: ${e.message}`)); return neu.length; }
    let pg = core.arr(cat.pages).find((p) => pageName && p.name === pageName && p.frames != null);
    if (!pg) pg = core.arr(cat.pages).find((p) => p.editable && p.frames != null);
    if (!pg) return 0;
    const sm = core.readJson(path.join(h.projDir(k), 'shots_meta.json'));
    const m = new RegExp('"id"\\s*:\\s*"' + String(pg.id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"').exec(txt); if (!m) return 0;
    const fi = txt.indexOf('"frames"', m.index); if (fi < 0) return 0;
    const st = txt.indexOf('[', fi); if (st < 0) return 0;
    let depth = 0, inStr = false, end = -1;
    for (let i = st; i < txt.length; i++) { const ch = txt[i]; if (inStr) { if (ch === '\\') i++; else if (ch === '"') inStr = false; continue; } if (ch === '"') inStr = true; else if (ch === '[') depth++; else if (ch === ']') { depth--; if (depth === 0) { end = i; break; } } }
    if (end < 0) return 0;
    const add = neu.map((f) => { const s = sm ? sm[nn(f.nodeId)] : null; return '[' + JSON.stringify(nn(f.nodeId)) + ',' + JSON.stringify(f.name ? nn(f.name) : nn(f.nodeId)) + ',' + (s ? parseInt(s.w, 10) || 0 : 0) + ',' + (s ? parseInt(s.h, 10) || 0 : 0) + ',null,null]'; }).join(',');   // 자리를 모르면 비움(null) - 페이지 전체 보기는 그리지 않는다(예전 0,0은 맨 왼쪽 위에 겹쳤다)
    const empty = txt.slice(st + 1, end).trim() === '';
    txt = txt.slice(0, end) + (empty ? '' : ',') + add + txt.slice(end);
    core.writeText(cf, txt);
    return neu.length;
  }
  // 요청 완료 → 그 구간 토큰 사용량 기록(2026-11-16~ Node 모듈 usage.js, 예전 usage.ps1 · usage.pl과 같은 기록. 기다리지 않음)
  function startUsage(id) {
    setTimeout(() => { usage.record({ reqId: id }).then((o) => console.log(`  [${core.now()}] 사용량 ${o}`)).catch((e) => console.log(`  [${core.now()}] 사용량 기록 실패 ${id}: ${e.message}`)); }, 1500);
  }
  // 「진행 중」 한 구간을 runs에 쌓는다(최근 20개)
  // 2026-11-27: 예전에는 최근 20개만 남겨, 질문이 많은 요청(R001 답 29번)은 앞 구간이 빠져 사용량이 절반쯤만 잡혔다 → 500개까지
  function closeRun(it, at) { it.runs = core.arr(it.runs).filter(Boolean).concat([{ from: nn(it.startedAt), to: at }]).slice(-500); }
  // 토큰으로 다시 캡처한 뒤 이력의 캡처를 새 것으로(2026-11-13 점검 F3): 완료 때 이력에 붙인 캡처는 다시 받기 전 그림이었다
  function histRefresh(id) {
    const it = core.arr((core.readJson(C.reqFile) || {}).items).find((x) => x && x.id === id);
    if (it && it.status === '완료') histFromRequest(it);
  }
  /* 이어 받기(2026-11-18): 같은 팀의 다른 PC가 내 요청과 같은 작업 기록(work)을 이어서 처리하면, 내 「보류」 요청에 이어 받음(handoff)을 표시하고
     질문(ask)을 내린다(두 사람이 같은 단계를 따로 하지 않게). 그 작업 기록이 「끝남」이 되면 내 요청도 「완료」로 닫는다. 1분마다(background.js) */
  function handoffTick() {
    const r = core.readJson(C.reqFile) || (core.exists(C.reqFile) ? null : { version: 1, items: [] }); if (!r) return;   // 새로 설치해 목록 파일이 없어도(되살릴 요청이 있으면 만든다)
    const items = core.arr(r.items).filter(Boolean);
    let changed = false;
    // 고유 ID가 없는 예전 요청에 붙인다(2026-11-27, 한 번)
    for (const x of items) if (!x.uid && x.id) { x.uid = core.pcCode() + '-' + x.id; changed = true; }
    // 목록에서 빠진 이 PC 요청 되살리기(2026-12-08)
    const back = adoptOrphans(items);
    if (back.length) { changed = true; for (const it of back) histFromRequest(it); console.log(`  [${core.now()}] 목록에서 빠진 요청 ${back.length}건을 변경 이력에서 되살렸습니다: ${back.map((x) => x.id).join(', ')}`); }
    const save = () => { if (changed) { r.items = items; r.version = (parseInt(r.version, 10) || 0) + 1; core.writeJson(C.reqFile, r); } };
    // 0) 다른 PC에서 보낸 답(2026-12-03, 「답할 것」 · 변경 이력): .history/answers/{이 PC slug}_{요청 ID}_{시각}.json을 「답하기」와 같게 반영하고 answers/done/으로 옮긴다
    const ad = path.join(C.histDir, 'answers');
    let afs = []; try { afs = fs.readdirSync(ad).filter((n) => n.endsWith('.json') && n.startsWith(C.pcSlug + '_')).sort(); } catch (e) {}
    for (const n of afs) {
      const f = path.join(ad, n), a = core.plainIn(f) ? core.readJson(f) : null;
      const done = (why) => { try { const o = {}; for (const k of ['to', 'reqId', 'by', 'pc', 'text', 'close', 'resolve', 'at']) if (a && a[k] !== undefined) o[k] = a[k]; Object.assign(o, { result: why, doneAt: core.now() });   // 아는 칸만(보안 점검 5번 F3)
        fs.mkdirSync(path.join(ad, 'done'), { recursive: true }); core.writeJson(path.join(ad, 'done', n), o); fs.rmSync(f, { force: true }); core.syncWant(); } catch (e) {}
        // 반영 못 한 답(2026-12-04): 보낸 사람은 모르고 지나갔다 - 그 사람에게 알림을 남긴다
        if (why !== '반영' && a && nn(a.by)) { try { require('./notices').add({ to: nn(a.by), team: x0 ? core.itemTeam(x0) : '', kind: 'answer', key: 'answer-fail-' + n, title: `${C.pcName}의 ${nn(a.reqId)}에 보낸 ${a.close ? '종료 처리' : '답'}을 반영하지 못했습니다`, body: `이유: ${why}
보낸 글: ${nn(a.text).slice(0, 300)}`, link: 'Change_History.html', from: C.pcName }); } catch (e) {} } };
      let x0 = null;
      if (!a || a.to !== C.pcSlug || !nn(a.text).trim()) { done('형식이 맞지 않음'); continue; }
      const x = items.find((i) => i.id === nn(a.reqId)); x0 = x || null;
      if (!x) { done('요청 없음'); continue; }
      /* 보낸 사람 확인(2026-12-18 보안 점검 4번 F2): 계정을 쓰면 답한 사람(by)이 그 요청 팀의 쓰는 계정이어야 한다 - 깃에 아무 이름으로나 쓴 답을 받지 않게 */
      if (core.hasAccounts() && !core.readAccounts().some((ac) => ac.active !== false && String(ac.name || '') === nn(a.by) && core.userTeams(ac).includes(core.itemTeam(x)))) { done('보낸 사람이 이 요청 팀 계정이 아님'); continue; }
      // 종료 처리(close)는 보류 · 대기 · 멈춘 요청도 닫는다. 답은 「보류」(멈추지 않은)만
      //  2026-12-04: 질문이 남은 「완료」(예전 데이터)도 답을 기다리는 것으로 본다
      if (a.close ? !['보류', '대기'].includes(nn(x.status)) : (!(nn(x.status) === '보류' || (nn(x.status) === '완료' && x.ask)) || x.stopped)) { done(`「${nn(x.status)}」라 반영하지 않음`); continue; }
      x.replies = core.arr(x.replies).filter(Boolean).concat([{ at: core.now(), by: nn(a.by), q: x.ask ? nn(x.ask.q) : nn(x.note), text: nn(a.text).trim(), from: nn(a.pc), close: !!a.close || undefined }]);
      x.ask = null;
      if (a.close) { x.status = '완료'; x.stopped = null; x.note = `종료 처리 — 더 하지 않고 닫았습니다 (${nn(a.by) || '사람'} · ${nn(a.pc)}${nn(a.text).replace(/^종료 처리( - )?/, '') ? ' · ' + nn(a.text).replace(/^종료 처리( - )?/, '') : ''}).` + (nn(x.note) ? '\n\n' + nn(x.note) : ''); }
      else if (a.resolve) x.status = '완료';
      /* 변경 이력에서 되살린 요청(restored)은 다른 PC의 답만으로 시작하지 않는다(2026-12-22 보안 점검 5번 F10): 요청도 답도 깃으로 온 것이라, 둘을 꾸며 올리면
         사람이 누르지 않아도 이 PC의 Claude가 그 글대로 일을 시작했다. 답은 남기고 「보류」로 두며, 이 PC에서 [다시 진행]을 눌러야 이어 간다 */
      else if (x.restored) { x.status = '보류'; x.note = `다른 PC에서 답이 왔습니다(${nn(a.by) || '사람'} · ${nn(a.pc)}). 요청 내용과 답을 확인한 뒤 [다시 진행]을 누르면 이어 합니다.` + (nn(x.note) ? '\n\n' + nn(x.note) : ''); }
      else { if (nn(x.note).trim()) x.prevNote = { at: nn(x.updatedAt), text: nn(x.note) }; x.status = '대기'; x.note = ''; }   // prevNote: 앞 보고를 남김(2026-12-04)
      x.updatedAt = core.now(); x.updatedBy = nn(a.by); histFromRequest(x); changed = true; done('반영');
    }
    const open = items.filter((x) => !x.stopped && (nn(x.status) === '보류' || nn(x.status) === '대기'));
    if (!open.length) return save();
    let names = []; try { names = fs.readdirSync(C.histEntries).filter((n) => n.endsWith('.json') && !n.startsWith(C.pcSlug + '_')); } catch (e) { return save(); }
    const all = names.map((n) => core.readJson(path.join(C.histEntries, n))).filter((e) => e && !core.preReset(e) && e.kind === 'request');
    const now = core.now();
    // 1) 이어서 진행(2026-11-27): 다른 PC가 변경 이력에서 내 요청을 골라 이어 받음 — 「대기」였어도 「보류」로(내 Claude가 같이 처리하지 않게), 그 요청이 끝나면 내 요청도 완료
    const took = {};
    for (const x of open) {
      const o = all.filter((e) => e.takeover && e.takeover.slug === C.pcSlug && e.takeover.req === x.id && core.itemTeam(e) === core.itemTeam(x))
        .sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')))[0];
      if (!o) continue;
      took[x.id] = 1;
      const ho = { by: nn(o.by), pc: nn(o.pc), req: nn(o.reqId), uid: nn(o.uid), status: nn(o.status), at: nn(o.at), take: true };
      if (nn(o.status) === '완료') {
        x.status = '완료'; x.ask = null; x.handoff = ho; x.updatedAt = now; x.updatedBy = ho.by;
        x.note = `이어 받아 끝남 — ${ho.by}(${ho.pc})가 ${ho.uid || ho.req}로 이어 받아 마쳤습니다.` + (x.note ? '\n' + x.note : '');
        histFromRequest(x); changed = true;
      } else if (!x.handoff || x.handoff.req !== ho.req || x.handoff.status !== ho.status || x.handoff.at !== ho.at || nn(x.status) !== '보류') {
        x.handoff = ho; x.ask = null; x.status = '보류'; x.updatedAt = now; histFromRequest(x); changed = true;
      }
    }
    // 2) 같은 작업 기록(work)을 이어 감(2026-11-18): 「보류」만
    const ents = all.filter((e) => e.work);
    for (const x of open.filter((y) => y.work && nn(y.status) === '보류' && !took[y.id])) {
      const team = core.itemTeam(x);
      const o = ents.filter((e) => e.work === x.work && core.itemTeam(e) === team && String(e.createdAt || '') > String(x.updatedAt || '')).sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')))[0];
      if (!o) continue;
      const ho = { by: nn(o.by), pc: nn(o.pc), req: nn(o.reqId), uid: nn(o.uid), status: nn(o.status), at: nn(o.at) };
      let st = ''; try { const t = String(core.readText(path.join(core.teamCtx(team).guideRoot, 'work-logs', x.work + '.md')) || ''); st = ((/^---[\s\S]*?^status:\s*(\S+)/m.exec(t)) || [])[1] || ''; } catch (e) {}
      if (/끝남/.test(st)) {
        x.status = '완료'; x.ask = null; x.handoff = ho; x.updatedAt = now; x.updatedBy = ho.by;
        x.note = `이어 받아 끝남 — ${ho.by}(${ho.pc}) ${ho.uid || ho.req}에서 작업 기록 「${x.work}」을 마쳤습니다.` + (x.note ? '\n' + x.note : '');
        histFromRequest(x); changed = true;
      } else if (!x.handoff || x.handoff.req !== ho.req || x.handoff.status !== ho.status || x.handoff.at !== ho.at) {
        x.handoff = ho; x.ask = null; histFromRequest(x); changed = true;
      }
    }
    save();
  }
  /* ── 작업 내역 초기화(2026-11-24): 공유 신호(.history/config/reset.json, core.resetInfo) ──
     resetLocal: 이 PC의 요청 · 작업 목록에서 초기화 시각 앞의 것을 비운다(PC마다 한 번, workbench/.reset_done.json에 기록).
     번호는 이어서 쓴다(R050 다음은 R051 — 같은 번호의 사용량 · 첨부 사본 파일을 덮어쓰지 않게). 단 신호에 num이 있으면(사용량도 지운 초기화, 2026-11-25)
     번호를 처음부터(R001 · J001) — 이 PC에 남은(초기화 뒤에 만든) 요청 · 작업이 있으면 그 다음부터. resetSweep: 초기화 앞의 변경 이력이
     다시 올라와 있으면(예전 버전 PC가 다시 올림) 지운다 */
  const resetDoneFile = path.join(C.root, 'workbench', '.reset_done.json');
  function seqNext(items, k) {
    let n = 1; for (const i of items) { const v = parseInt(nn(i && i.id).replace(/\D/g, ''), 10) || 0; if (v >= n) n = v + 1; }
    const d = core.readJson(resetDoneFile) || {}; const fl = parseInt(d[k], 10) || 0;
    // 요청은 공유 변경 이력({이 PC slug}_R번호.json, 초기화 뒤의 것)에 남은 번호도 넘긴다(2026-12-08 BREX_GRAM_2 R003 개발 요청):
    //  새로 설치해 요청 목록이 비면 R001부터 다시 세어 예전 이력 파일을 덮어썼다
    if (k === 'R') n = Math.max(n, ownHistMax() + 1);
    // 공유 사용량 기록({이 PC slug}_R번호 · _J번호.json)에 남은 번호도 넘긴다(2026-12-08 점검): 작업(J)은 새로 설치하면 J001부터 다시 세어
    //  예전 사용량 · 연관 항목 찾기 기록을 덮어썼고, 요청(R)도 지운 요청처럼 변경 이력 없이 사용량만 남은 번호를 다시 썼다
    n = Math.max(n, ownUsageMax(k) + 1);
    return Math.max(n, fl + 1);
  }
  function ownUsageMax(k) {
    const re = new RegExp('^' + C.pcSlug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '_' + k + '(\\d+)\\.json$'); let m = 0;
    try { for (const x of fs.readdirSync(C.histUsage)) { const r = re.exec(x); if (r) { const v = parseInt(r[1], 10) || 0; if (v > m) m = v; } } } catch (e) {}
    return m;
  }
  // 사람이 지운 요청(되살리지 않게, 2026-12-08 점검): 지우기가 변경 이력 파일을 못 지운 경우(OneDrive · 백신 잠금) 1분 뒤 되살리기가 다시 넣었다
  const delFile = path.join(C.root, 'workbench', '.req_deleted.json');
  function markDeleted(it) {
    if (!it) return; const d = core.readJson(delFile) || {}; const ids = core.arr(d.ids).filter((x) => x && x.id !== nn(it.id));
    ids.push({ id: nn(it.id), uid: nn(it.uid), at: core.now() }); try { core.writeJson(delFile, { ids: ids.slice(-500) }); } catch (e) {}
  }
  function ownHist() {   // 이 PC 요청의 변경 이력(초기화 뒤의 것) [{num, name, e}]
    const re = new RegExp('^' + C.pcSlug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '_R(\\d+)\\.json$'), out = [];
    let names = []; try { names = fs.readdirSync(C.histEntries).filter((x) => re.test(x)); } catch (e) {}
    for (const x of names) { const e = core.readJson(path.join(C.histEntries, x)); if (e && e.kind === 'request' && !core.preReset(e)) out.push({ num: parseInt(re.exec(x)[1], 10) || 0, name: x.replace(/\.json$/, ''), e }); }
    return out;
  }
  function ownHistMax() { let m = 0; for (const x of ownHist()) if (x.num > m) m = x.num; return m; }
  /* 목록에서 빠진 이 PC 요청 되살리기(2026-12-08): 새로 설치하면 요청 목록이 비어, 변경 이력에 「대기 · 보류 · 진행 중」으로 남은 이 PC 요청에
     답하기 · 다시 진행 · 종료 처리 · 「답할 것」이 모두 막혔다. 변경 이력 내용으로 같은 번호 · 고유 ID의 요청을 목록에 다시 넣는다(첨부 사본도).
     오래된 일을 Claude가 저절로 시작하지 않게 「보류」로 넣고 note에 적는다. 다른 PC가 이어 받은 요청(takeover)은 건너뛴다. handoffTick(1분마다)에서 */
  function adoptOrphans(items) {
    const have = new Set(items.map((x) => nn(x.id))), add = [];
    const own = ownHist().filter((x) => ['대기', '보류', '진행 중'].includes(nn(x.e.status)) && !have.has(nn(x.e.reqId || ('R' + String(x.num).padStart(3, '0')))));
    if (!own.length) return add;
    const dels = core.arr((core.readJson(delFile) || {}).ids), gone = new Set(dels.map((x) => nn(x && x.uid)).filter(Boolean)), goneId = new Set(dels.map((x) => nn(x && x.id)).filter(Boolean));
    const taken = new Set();
    try { for (const n of fs.readdirSync(C.histEntries)) { if (!n.endsWith('.json') || n.startsWith(C.pcSlug + '_')) continue; const o = core.readJson(path.join(C.histEntries, n)); if (o && o.takeover && o.takeover.entry && nn(o.status) !== '완료') taken.add(nn(o.takeover.entry)); } } catch (e) {}
    for (const { name, e } of own) {
      if (taken.has(name) || (e.handoff && e.handoff.take)) continue;
      const id = nn(e.reqId) || name.split('_').pop();
      if (!/^R\d+$/.test(id) || have.has(id)) continue;
      // 사람이 지운 요청 · 다른 PC가 남긴 기록(PC 이름이 겹쳐 slug가 같은 경우)은 되살리지 않는다(2026-12-08 점검)
      if ((nn(e.uid) && gone.has(nn(e.uid))) || (!nn(e.uid) && goneId.has(id))) continue;
      if (nn(e.pc) && nn(e.pc) !== C.pcName) continue;
      const imgs = []; let k = 0;
      for (const a of core.arr(e.images).filter(Boolean)) {
        const src = path.join(C.histDir, nn(a)); if (!/^attach\/[^\\/]+\.jpg$/.test(nn(a)) || !core.exists(src) || !core.plainIn(src)) continue;   // 링크는 복사하지 않는다(보안 점검 5번 F2)
        k++; const f = `${id}_${k}.jpg`; fs.mkdirSync(attachDir, { recursive: true }); fs.copyFileSync(src, path.join(attachDir, f));
        imgs.push({ file: 'workbench/req_images/' + f, small: 'workbench/req_images/' + f, name: '첨부 ' + k, size: fs.statSync(path.join(attachDir, f)).size });
      }
      const was = nn(e.status), msg = `새로 설치해 요청 목록에서 빠졌던 요청을 변경 이력에서 되살렸습니다(${core.now().slice(0, 16).replace('T', ' ')}, 그때 「${was}」).` + (was === '보류' ? '' : ' 이어 하려면 「다시 진행」을 누르세요.');
      const it = { id, uid: nn(e.uid) || core.reqUid(C.pcSlug, id), team: core.itemTeam(e), nodeId: nn(e.nodeId), frame: nn(e.frame), page: nn(e.page), pageId: nn(e.pageId), fileKey: nn(e.fileKey), fileName: nn(e.fileName),
        editable: true, type: nn(e.type), priority: '', layout: nn(e.layout), text: nn(e.text), status: '보류', note: msg + (nn(e.note) ? '\n\n' + nn(e.note) : ''),
        author: nn(e.by), updatedBy: nn(e.doneBy) || nn(e.by), createdAt: nn(e.createdAt) || nn(e.at), updatedAt: core.now(), restored: { at: core.now(), was } };
      for (const f of ['frames', 'marks', 'replies', 'raws']) if (core.arr(e[f]).length) it[f] = core.arr(e[f]).filter(Boolean);
      if (e.ask) it.ask = e.ask;
      if (e.prevNote) it.prevNote = e.prevNote;
      if (e.work) it.work = nn(e.work);
      if (['1', '2', '3'].includes(nn(e.case))) it.case = nn(e.case);
      if (e.takeover) it.takeover = e.takeover;
      if (e.handoff) it.handoff = e.handoff;
      if (imgs.length) it.images = imgs;
      items.push(it); have.add(id); add.push(it);
    }
    return add;
  }
  const maxNum = (items) => { let m = 0; for (const i of items) { const v = parseInt(nn(i && i.id).replace(/\D/g, ''), 10) || 0; if (v > m) m = v; } return m; };
  function resetLocal(force) {
    const info = core.resetInfo(); if (!info || !info.at) return null;
    const done = core.readJson(resetDoneFile) || {};
    if (!force && done.at === info.at) return null;
    const t = core.resetAt(), before = (x) => { const v = Date.parse(nn(x && (x.createdAt || x.updatedAt))) || 0; return !v || v < t; };
    const out = { at: info.at, requests: 0, jobs: 0 };
    /* 비우기 전 사본(2026-12-22 보안 점검 5번 F24): 초기화 신호는 깃으로 오는 파일이라 누가 올렸는지 확인할 수 없다. 요청 · 작업 목록과 첨부 원본은 이 PC에만 있으므로
       workbench/.reset_backup/{시각}/에 옮겨 두고 최근 3번만 남긴다(되돌리기는 사람이) */
    const bkRoot = path.join(C.root, 'workbench', '.reset_backup'), bk = path.join(bkRoot, core.now().slice(0, 19).replace(/[-:]/g, '').replace('T', '-'));
    const keepAtt = (id) => { let ns = []; try { ns = fs.readdirSync(attachDir).filter((f2) => f2.startsWith(id + '_')); } catch (e) {} for (const f2 of ns) { fs.mkdirSync(path.join(bk, 'req_images'), { recursive: true }); fs.renameSync(path.join(attachDir, f2), path.join(bk, 'req_images', f2)); } };
    for (const f0 of [C.reqFile, C.jobFile]) if (core.exists(f0)) { fs.mkdirSync(bk, { recursive: true }); fs.copyFileSync(f0, path.join(bk, path.basename(f0))); }
    try { for (const d of fs.readdirSync(bkRoot).sort().slice(0, -3)) fs.rmSync(path.join(bkRoot, d), { recursive: true, force: true }); } catch (e) {}
    // 요청
    const r = core.readJson(C.reqFile);
    const fresh = !!info.num;   // 번호도 처음부터
    let R = fresh ? 0 : Math.max(parseInt(done.R, 10) || 0, 0);
    if (r && Array.isArray(r.items)) {
      const all = r.items.filter(Boolean); R = fresh ? maxNum(all.filter((x) => !before(x))) : Math.max(R, maxNum(all));
      const gone = all.filter(before), keep = all.filter((x) => !before(x));
      const cancel = gone.filter((x) => nn(x.status) === '진행 중').map((x) => x.id);
      if (cancel.length) { try { const cf = path.join(C.root, 'workbench', '.agent_cancel'); const old = String(core.readText(cf) || ''); core.writeText(cf, (old ? old + '\n' : '') + cancel.join('\n')); } catch (e) {} }
      for (const x of gone) if (/^R\d+$/.test(nn(x.id))) keepAtt(nn(x.id));
      if (gone.length) { r.items = keep; r.version = (parseInt(r.version, 10) || 0) + 1; core.writeJson(C.reqFile, r); }
      out.requests = gone.length;
    }
    // 작업
    const jj = core.readJson(C.jobFile);
    let J = fresh ? 0 : Math.max(parseInt(done.J, 10) || 0, 0);
    if (jj && Array.isArray(jj.items)) {
      const all = jj.items.filter(Boolean); J = fresh ? maxNum(all.filter((x) => !before(x))) : Math.max(J, maxNum(all));
      const keep = all.filter((x) => !before(x)); out.jobs = all.length - keep.length;
      if (out.jobs) { jj.items = keep; jj.version = (parseInt(jj.version, 10) || 0) + 1; core.writeJson(C.jobFile, jj); }
    }
    // 옮긴 기록도 지웠으면 이 PC의 예전 기록(projects/{key}/transfer.json, 공유 기록이 없을 때 대신 읽는 것)과 옮기는 중 임시 파일도
    if (info.transfer) {
      let dirs = []; try { dirs = fs.readdirSync(C.projRoot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name); } catch (e) {}
      for (const d of dirs) core.rmGlob(path.join(C.projRoot, d), (x) => x === 'transfer.json');
      try { fs.rmSync(path.join(C.root, 'workbench', 'transfer'), { recursive: true, force: true }); } catch (e) {}
    }
    core.writeJson(resetDoneFile, { at: info.at, by: nn(info.by), doneAt: core.now(), R, J, requests: out.requests, jobs: out.jobs });
    console.log(`작업 내역 초기화(${info.at} · ${nn(info.by)}) — 이 PC 요청 ${out.requests}건 · 작업 ${out.jobs}건을 비웠습니다. 번호는 R${R + 1} · J${J + 1}부터`);
    return out;
  }
  function resetSweep() {
    if (!core.resetAt()) return 0;
    let n = 0;
    for (const f2 of core.listJson(C.histEntries)) {
      const e = core.readJson(path.join(C.histEntries, f2)); if (!e || !core.preReset(e)) continue;
      const name = f2.replace(/\.json$/, '');
      core.rmGlob(C.histEntries, (x) => x === f2);
      core.rmGlob(histShots, (x) => x.startsWith(name + '.') || x.startsWith(name + '-'));
      core.rmGlob(histAttach, (x) => x.startsWith(name + '_'));
      n++;
    }
    if (n) { core.syncWant(); console.log('초기화 앞의 변경 이력 ' + n + '건을 지웠습니다(다른 PC가 다시 올린 것)'); }
    return n;
  }
  Object.assign(h, { histFromRequest, histRemove, saveHistEntry, copyHistShot, addCatalogFrames, startUsage, toJpeg, closeRun, histRefresh, handoffTick, resetLocal, resetSweep });

  // ── POST /api/jobs {action: add | take | update} — 작업 대기열(캡처 · 목록 · UX 문서 · 프로토타입 · 회의록 · 일정/작업 · 글 수정) ──
  const upTmp = path.join(C.root, 'workbench', 'job_files', '_tmp'), upDir = path.join(C.root, 'workbench', 'job_files');
  const jobMenu = (k) => (['guide', 'guide-edit', 'guide-check'].includes(k) ? 'guide' : ['minutes', 'plan', 'weekly'].includes(k) ? 'plan' : /^prototype/.test(k) ? 'proto' : 'workbench');
  // (플러그인이 켜졌는지는 GET /api/jobs의 plugins[fileKey] — 창이 뒤에 있으면 1분에 한 번쯤 물으므로 Claude는 180초 안이면 켜진 것으로 본다)
  // fill(컴포넌트 채우기, 2026-11-24): Claude가 정한 행 데이터(컴포넌트 · 변형 · 글 · 글 꾸밈)를 플러그인이 인스턴스로 만들어 채운다. 모든 팀 공용 —
  //  어떤 컴포넌트를 어디에 채울지는 데이터로 오고(팀 작업규칙이 정함), 프로그램은 특정 팀의 패널 모양을 모른다. 감시(JOBS)에는 나오지 않는다(plugin 몫)
  const TOKBY = 'Figma API(토큰)';
  const tokOk = (x) => !!(h.figmaHasToken && h.figmaHasToken() && !(h.figmaLow && (h.figmaLow(x.from.key) || h.figmaLow(x.to.key))));   // 두 파일 모두 토큰으로 읽을 수 있을 때만
  // 플러그인 비교: ②(받는 파일)에도 플러그인이 켜져 있으면 먼저 ② 작업 페이지를 읽어 Figma에서 직접 복사해 옮긴 화면도 찾는다(2026-11-17, phase scan → check)
  const plugCheck = (x) => {
    const why = h.figmaLow && h.figmaHasToken && h.figmaHasToken() ? [x.from, x.to].filter((f) => h.figmaLow(f.key)).map((f) => f.name || f.key.slice(0, 6)) : [];
    const head = why.length ? `「${why.join('」 · 「')}」은 Figma가 토큰으로 읽는 횟수를 막아(무료 플랜 · 보기 권한 파일) 플러그인으로 비교합니다. ` : '';
    const live = C.pluginKeys && Date.now() - (C.pluginKeys[x.to.key] || 0) < 180000;   // 3분: Figma 창이 뒤에 있으면 플러그인이 1분에 한 번쯤만 묻는다
    return live ? { phase: 'scan', fileKey: x.to.key, scanSkip: core.arr(xRecRead(x.to.key).items).filter((r) => r && r.to && r.to.node).map((r) => r.to.node), note: head + (x.to.name || '받는 파일') + '의 플러그인이 작업 페이지 화면을 읽은 뒤 ' + (x.from.name || '보내는 파일') + '에서 바뀐 것 확인(옮기지 않음)' }
      : { phase: 'check', fileKey: x.from.key, note: head + (x.from.name || '보내는 파일') + '을(를) Figma에서 열고 플러그인을 켜면 바뀐 것 확인 시작(옮기지 않음)' };
  };
  h.xferPlug = (x) => plugCheck(x);
  const tokCheck = (x) => ({ phase: 'scan', status: '진행 중', takenBy: TOKBY, fileKey: x.from.key, note: 'Figma 토큰으로 두 파일을 읽어 비교하는 중(Figma · 플러그인을 켜지 않아도 됩니다)' });
  const KINDS = ['capture', 'catalog', 'guide', 'guide-check', 'guide-edit', 'text', 'fill', 'prototype', 'prototype-edit', 'prototype-sync', 'minutes', 'plan', 'transfer', 'weekly'];
  /* fill 데이터 모양 미리 보기(2026-11-27): 모양이 틀린 작업은 플러그인이 받아 몇 분 뒤에야 「실패」였다(R009 J288 · rows가 배열이 아님 등).
     Figma 없이 알 수 있는 것만 바로 돌려준다 — 배열 자리 · 앞 그룹 참조(@n) · 글 값 모양. 이름 경로가 실제로 있는지는 플러그인이 본다 */
  function fillShape(groups) {
    const bad = (gi, w) => { throw new Error(`채우기 데이터 모양이 틀렸습니다 — groups[${gi}] ${w}. 고쳐서 다시 쌓아 주세요(docs/claude/jobs.md 「fill」).`); };
    const isArr = (v) => v === undefined || Array.isArray(v);
    const refOk = (v, gi) => { const m = /^@(\d+)/.exec(nn(v)); return !m || +m[1] < gi; };
    const textOk = (v) => typeof v === 'string' || typeof v === 'number' || (v && typeof v === 'object' && !Array.isArray(v) && isArr(v.lines) && isArr(v.ranges) && isArr(v.highlight) && (v.text !== undefined || v.lines !== undefined));
    groups.forEach((g, gi) => {
      if (!g || typeof g !== 'object' || Array.isArray(g)) bad(gi, '가 객체가 아닙니다');
      for (const k of ['rows', 'set', 'clear', 'fit']) if (!isArr(g[k])) bad(gi, `.${k}가 배열이 아닙니다(한 개여도 [ ]로 — PowerShell ConvertTo-Json은 한 개짜리 배열을 풀어 버림)`);
      if (!refOk(g.parent, gi) || !refOk(g.near, gi)) bad(gi, `가 자기 뒤 그룹(@n)을 가리킵니다: ${nn(g.parent || g.near)}`);
      if (g.refont && !/^\d+:\d+$/.test(nn(g.refont.node))) bad(gi, '.refont.node가 노드 id가 아닙니다');
      if (g.clone && !/^\d+:\d+$/.test(nn(g.clone.node)) && !/^@\d+/.test(nn(g.clone.node))) bad(gi, '.clone.node가 노드 id가 아닙니다');
      core.arr(g.rows).forEach((r, ri) => {
        if (!r || typeof r !== 'object' || !nn(r.component)) bad(gi, `.rows[${ri}]에 component가 없습니다`);
        for (const [k, v] of Object.entries(r.texts || {})) if (!textOk(v)) bad(gi, `.rows[${ri}].texts「${k}」 값 모양이 틀렸습니다(글 · {text, ranges[]} · {lines[]})`);
      });
      core.arr(g.set).forEach((s, si) => {
        if (!s || (!nn(s.path) && !Array.isArray(s.path))) bad(gi, `.set[${si}]에 path가 없습니다`);
        if (!g.clone && !/^@\d+/.test(nn(s.path)) && !/^@\d+/.test(nn(g.parent))) bad(gi, `.set[${si}]는 이번에 복제한 틀 안만 고칠 수 있는데 clone이 없습니다`);
        for (const [k, v] of Object.entries(s.texts || {})) if (!textOk(v)) bad(gi, `.set[${si}].texts「${k}」 값 모양이 틀렸습니다`);
      });
    });
  }
  // Claude 모델(2026-11-24): 요청 · 작업마다 고른다(입력 칸 옆 「모델」). 빈 값 = 기본(CLI 기본 모델, 지금 Opus 5.5). 백그라운드 감시는 같은 모델끼리 한 세션(--model)으로 처리한다(agent.js)
  //  fable은 사용 크레딧이 따로 있어야 해서 뺐다. 이름은 CLI 별칭(최신 판을 가리킴)
  const MODELS = ['opus', 'sonnet', 'haiku'];   // Fable은 사용 크레딧이 따로 있어야 해서 뺐다
  const pickModel = (v) => (MODELS.includes(nn(v)) ? nn(v) : '');
  // 노력(강도, 2026-11-24, CLI --effort): 빈 값 = 기본(CLI 기본). 화면은 Claude 앱처럼 「노력」, 처음 값은 중간
  const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'];
  const pickEffort = (v) => (EFFORTS.includes(nn(v)) ? nn(v) : '');
  // 참고 파일(Save-Uploads): _tmp에 올린 것을 job_files/{작업 ID}/ 원래 이름으로
  function saveUploads(jid, list) {
    const out = [], dir = path.join(upDir, jid); let n = 0;
    for (const a of list) {
      let nm = nn(a.name).replace(/[\\/:*?"<>|\x00-\x1f]/g, '_').trim(); if (!nm) nm = nn(a.tmp);
      if (nm.length > 100) nm = nm.slice(nm.length - 100);
      // 형식은 올릴 때 이름만이 아니라 저장할 이름으로도 본다(보안 점검 6번 F3: 올린 글 파일을 claude.bat로 저장해 실행시킬 수 있었다)
      if (!UP_EXT.includes(path.extname(nm).slice(1).toLowerCase())) nm += path.extname(nn(a.tmp));
      fs.mkdirSync(dir, { recursive: true });
      n++; if (core.exists(path.join(dir, nm))) nm = `${n}_${nm}`;
      fs.renameSync(path.join(upTmp, nn(a.tmp)), path.join(dir, nm));
      out.push({ path: `workbench/job_files/${jid}/${nm}`, name: nm, size: fs.statSync(path.join(dir, nm)).size });
    }
    return out;
  }
  // 고칠 화면 · 연관 항목 찾기 결과를 그 수정본 옆에(Save-CheckLog, 깃으로 공유)
  //  다른 PC도 이 파일로 「누가 찾음 · 찾는 중 · 반영함」을 보고 같은 수정을 다시 찾지 않는다(2026-12-07, UX_Guide.html allChecks). 요청(add) · 멈춤(stop)에도 남긴다
  function saveCheckLog(j) {
    const T = core.teamCtx(core.itemTeam(j)), gid = nn(j.guide), rv = nn(j.revTo);
    if (!GID_RE.test(gid) ||!/^[A-Za-z0-9_-]{1,80}$/.test(rv) || !core.exists(path.join(T.guideRoot, gid, 'rev', rv + '.json'))) return;
    try { core.writeJson(path.join(T.guideRoot, gid, 'rev', `${rv}.check-${C.pcSlug}-${j.id}.json`), { jobId: nn(j.id), pc: C.pcName, by: nn(j.by), at: core.now(), status: nn(j.status), note: nn(j.note), scope: nn(j.scope), fileKey: nn(j.fileKey), revFrom: nn(j.revFrom), text: nn(j.text).slice(0, 3000), copyOf: j.copyOf || undefined, items: core.arr(j.items).filter(Boolean) }); core.syncWant(); } catch (e) {}
  }
  // ── 자동 캡처 목록(auto-plan): Workbench가 구분(페이지)을 열면 캡처 없는 프레임 전체를 받을 순서대로 맡긴다(파일마다 하나, 나중 것이 앞 것을 바꾼다).
  //  서버는 플러그인이 캡처 작업을 물어볼 때(GET /api/jobs?kind=capture, Origin null)마다 「대기」 자동 캡처가 AUTO_KEEP개가 되게 이 목록에서 채운다.
  //  그래서 Workbench가 5초마다 채우기를 기다리지 않고, Workbench 탭이 뒤에 있거나 닫혀도 플러그인이 쉬지 않고 이어 받는다(2026-11-11)
  const planFile = path.join(C.root, 'workbench', 'auto_capture.json'), AUTO_KEEP = 10;
  function autoFill(key) {
    if (C.readonly || !h.testKey(key)) return;
    const plans = core.readJson(planFile) || {}, pl = plans[key];
    if (!pl || !core.arr(pl.list).length) return;
    const jj = core.readJson(C.jobFile) || { version: 0, items: [] };
    let items = core.arr(jj.items).filter(Boolean);
    const caps = items.filter((x) => x.kind === 'capture' && x.fileKey === key);
    let pend = caps.filter((x) => x.auto && x.status === '대기').length;
    if (pend >= AUTO_KEEP) return;
    const meta = core.readJson(path.join(h.projDir(key), 'shots_meta.json')) || {};
    const busy = new Set(caps.filter((x) => x.status !== '완료').map((x) => x.nodeId));   // 대기 · 진행 중 · 실패는 다시 쌓지 않는다
    let n = seqNext(items, 'J');
    const list = core.arr(pl.list).slice(), add = [], now = core.now();
    while (pend < AUTO_KEEP && list.length) {
      const [nid, name] = core.arr(list.shift());
      if (!/^\d+:\d+$/.test(nn(nid)) || meta[nid] || busy.has(nid)) continue;
      busy.add(nid); pend++;
      add.push({ id: 'J' + String(n++).padStart(3, '0'), kind: 'capture', team: nn(pl.team) || 'cureca', fileKey: key, nodeId: nid, name: nn(name), link: '', text: '', guide: '', revFrom: '', revTo: '', items: [],
        status: '대기', note: '', by: nn(pl.by), takenBy: '', createdAt: now, updatedAt: now, auto: true });
    }
    pl.list = list; if (!list.length) delete plans[key];
    core.writeJson(planFile, plans);
    if (!add.length) return;
    items = add.reverse().concat(items);   // 앞이 최신(받을 순서는 id 오름차순)
    if (items.length > 300) items = items.slice(0, 300);
    core.writeJson(C.jobFile, { version: (parseInt(jj.version, 10) || 0) + 1, items });
  }
  h.autoFill = autoFill;

  // 작업 사용량(2026-11-26): Claude가 처리하는 작업만(캡처 · 목록 · 채우기 · 글 · 옮기기는 Figma API · 플러그인이 한다 — Claude 사용량이 없다)
  //  제목은 사용량 통계가 종류를 나누는 말(CLAUDE.md 「사용량」): 카테고리 이름 · 연관 항목 찾기 · 고칠 화면 찾기 · 회의록 요약 · 논의 대상 · 프로토타입
  // 플러그인 없이 옮기기(2026-12-23, xfer_claude.js): 두 파일 가운데 하나라도 플러그인이 꺼져 있으면(90초 안에 묻지 않음) 백그라운드 Claude가 한다
  const XC = require('./xfer_claude');
  const plugOn = (k) => { const t = (C.pluginKeys || {})[k]; return !!t && Date.now() - t < 90000; };
  const canClaude = (x) => x.auto !== false && x.from.nodeIds.length <= XC.MAX;
  const claudeXfer = () => ({ claude: true, phase: 'claude', text: '플러그인 없이 옮기기 - docs/claude/transfer-claude.md 대로 한다', note: '플러그인이 꺼져 있어 Claude가 옮깁니다 — 차례를 기다리는 중. 두 파일을 Figma 데스크톱에서 열어 두세요' });
  // 맡길 때는 켜져 있던 플러그인이 1분 넘게 받지 않으면 Claude로(background.js가 1분마다)
  h.xferToClaude = (x) => { if (!x || x.kind !== 'transfer' || x.mode !== 'paste' || x.claude || x.phase !== 'select' || x.status !== '대기' || !canClaude(x) || (plugOn(x.from.key) && plugOn(x.to.key)) || Date.now() - (Date.parse(x.updatedAt) || Date.now()) < 60000) return false; Object.assign(x, claudeXfer(), { updatedAt: core.now() }); return true; };
  const CLAUDE_JOBS = ['guide', 'guide-edit', 'guide-check', 'minutes', 'plan', 'prototype', 'prototype-edit', 'prototype-sync', 'weekly'];
  const CAT = { guide: 'UX가이드', rule: '작업규칙', policy: '정책서', data: '기준데이터', spec: '화면 정의서' };
  function jobTitle(j, T) {
    const k = nn(j.kind), meta = j.guide ? core.readJson(path.join(T.guideRoot, nn(j.guide), 'meta.json')) || {} : {};
    let kind = '기타', name = nn(j.name) || nn(meta.title) || nn(j.guide);
    if (k === 'guide') kind = CAT[nn(j.docKind)] || 'UX가이드';
    else if (k === 'guide-edit') kind = CAT[nn(meta.kind)] || 'UX가이드';
    else if (k === 'guide-check') kind = j.scope === 'spec' ? '연관 항목 찾기' : '고칠 화면 찾기';
    else if (k === 'minutes') { kind = '회의록 요약'; name = name || nn(j.minute); }
    else if (k === 'plan') { kind = '논의 대상'; name = nn(j.target) || nn(j.sub); }
    else if (/^prototype/.test(k)) { kind = '프로토타입'; name = name || nn(j.proto); }
    else if (k === 'weekly') { kind = '주간 요약'; name = nn(j.week); }
    else if (k === 'transfer') kind = '옮기기';
    return `${kind}: ${name || k} (${j.id})`;
  }
  function jobUsage(j, T) {
    const wins = core.arr(j.runs).filter((w) => w && w.from && w.to), id = nn(j.id);
    setTimeout(() => {
      usage.record({ wins, by: nn(j.by), title: jobTitle(j, T), team: nn(j.team) || T.team, fileKey: nn(j.fileKey), nodeId: nn(j.nodeId), strict: true, status: nn(j.status) })   // status: 사용량 통계 「기록 일시」 아래 상태(2026-12-04)
        .then((o) => console.log(`  [${core.now()}] 사용량 ${id} ${o}`)).catch((e) => console.log(`  [${core.now()}] 사용량 기록 실패 ${id}: ${e.message}`));
    }, 5000);
  }
  // 논의 대상(DS) 처리 표시(2026-12-04): 작업 목록(jobs.json)은 PC마다라 다른 PC는 이 DS에 답 · 정리안이 걸려 있는 줄 몰라 같은 항목에 또 답했다.
  //  plan 작업이 DS를 대상으로 쌓이거나 상태가 바뀔 때 그 팀 규칙 저장소 discussions/.busy/{DS}.json에 {job, sub, by, pc, status, at}을 남기고(.history = 깃 공유),
  //  대기 · 진행 중 · 확인 대기를 벗어나면 지운다(그 작업이 남긴 표시만). 화면은 /api/plan/files?dir=discussions의 busy로 읽고 하루 지난 표시는 버린다
  function planMark(j) {
    try {
      if (!j || j.kind !== 'plan' || !/^DS-\d{4}$/.test(nn(j.target))) return;
      const dir = path.join(core.teamCtx(core.itemTeam(j)).guideRoot, 'discussions', '.busy'), f = path.join(dir, nn(j.target) + '.json');
      if (['대기', '진행 중', '확인 대기'].includes(nn(j.status))) {
        fs.mkdirSync(dir, { recursive: true });
        core.writeJson(f, { job: nn(j.id), sub: nn(j.sub), by: nn(j.by) || core.meName(), pc: C.pcName, status: nn(j.status), at: core.now() });
      } else { const o = core.readJson(f); if (o && o.job === nn(j.id) && o.pc === C.pcName) fs.rmSync(f, { force: true }); else return; }
      core.syncWant();
    } catch (e) {}
  }
  on('POST', '/api/jobs', async ({ req, body, T }) => {
    const b = await body();
    /* Origin null = Figma 플러그인. 그런데 아무 웹 페이지의 샌드박스 iframe도 같은 값을 보낼 수 있어(2026-12-08 점검), 플러그인이 하는 일만 받는다:
       플러그인 종류(캡처 · 목록 · 글 · 채우기 · 옮기기) 작업을 집기(take) · 상태 바꾸기(update). 그 밖(add 등)은 막는다 -
       예전에는 외부 페이지가 prototype · guide-edit 작업을 쌓아 text에 적은 지시를 감시 Claude가 그대로 처리할 수 있었다 */
    if (String(req.headers.origin) === 'null') {
      const PK = ['capture', 'catalog', 'text', 'fill', 'transfer'], a = nn(b.action);
      if (a !== 'take' && a !== 'update') throw new Error('Figma 플러그인은 이 작업을 할 수 없습니다.');
      const cur = nn(b.id) ? core.arr((core.readJson(C.jobFile) || {}).items).find((x) => x && x.id === nn(b.id)) : null;
      const k = cur ? nn(cur.kind) : a === 'take' ? nn(b.kind) : '';
      if (!PK.includes(k)) throw new Error('Figma 플러그인은 이 작업을 할 수 없습니다.');
    }
    if (nn(b.action) === 'auto-plan') {
      const key = nn(b.fileKey); if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
      if (!core.canWrite(req, ['workbench'])) throw new Error(core.roMsg('workbench'));
      const list = core.arr(b.list).filter((x) => Array.isArray(x) && /^\d+:\d+$/.test(nn(x[0]))).slice(0, 2000).map((x) => [nn(x[0]), nn(x[1]).slice(0, 200)]);
      const plans = core.readJson(planFile) || {};
      if (list.length) plans[key] = { by: nn(b.by), team: b.team ? nn(b.team) : T.team, at: core.now(), list }; else delete plans[key];
      core.writeJson(planFile, plans);
      return { ok: true, count: list.length };
    }
    const jj = core.readJson(C.jobFile) || { version: 0, items: [] };
    let items = core.arr(jj.items).filter(Boolean); const now = core.now(); let hit = null, jobUsageId = '';
    switch (nn(b.action)) {
      case 'add': {
        const kind = nn(b.kind); let key = nn(b.fileKey), nid = nn(b.nodeId), srcs = [], mmode = '';
        if (!(kind === 'plan' && nn(b.sub) === 'pv-decide') && !core.canWrite(req, [jobMenu(kind)])) throw new Error(core.roMsg(jobMenu(kind)));
        if (!KINDS.includes(kind)) throw new Error('알 수 없는 작업: ' + kind);
        if (kind === 'prototype') {
          nid = ''; if (!nn(b.name).trim()) throw new Error('프로토타입 이름을 입력해 주세요.');
          if (!core.arr(b.frames).some((f) => f && /^\d+:\d+$/.test(nn(f.nodeId)) && nn(f.role) !== 'ref')) throw new Error('화면을 하나 이상 골라 주세요.');
        }
        if (kind === 'prototype-edit' || kind === 'prototype-sync') {
          nid = ''; if (!/^[A-Za-z0-9_-]{1,64}$/.test(nn(b.proto)) || !core.exists(path.join(C.protoRoot, nn(b.proto), 'meta.json'))) throw new Error('프로토타입을 찾지 못했습니다: ' + nn(b.proto));
          if (kind === 'prototype-edit' && !nn(b.text).trim()) throw new Error('수정 내용을 입력해 주세요.');
        }
        if (kind === 'text' && !core.arr(b.items).length) throw new Error('바꿀 글(items)이 없습니다.');
        if (kind === 'fill') {
          const gs = core.arr(b.groups).filter((g) => g && typeof g === 'object');
          if (!gs.length || !gs.some((g) => core.arr(g.rows).length || g.clone || core.arr(g.set).length || core.arr(g.fit).length || g.refont)) throw new Error('채울 행(groups[].rows) · 틀 복제(clone) · 고칠 것(set) · 글꼴 바꾸기(refont)가 없습니다.');
          const ref = (v) => /^\d+:\d+$/.test(nn(v)) || /^@\d+(\s*>.*)?$/.test(nn(v));   // 노드 id 또는 「@앞 그룹 번호 > 이름 > 이름」
          if (!gs.every((g) => ref(g.parent) || ref(g.near))) throw new Error('groups마다 넣을 곳(parent) 또는 옆에 둘 노드(near)가 있어야 합니다(노드 id 또는 @그룹 번호/경로).');
          if (JSON.stringify(gs).length > 400000) throw new Error('채울 내용이 너무 큽니다(400KB까지). 나눠서 쌓아 주세요.');
          fillShape(core.arr(b.groups));
          if (!/^\d+:\d+$/.test(nid)) nid = [gs[0].parent, gs[0].near].map(nn).find((v) => /^\d+:\d+$/.test(v)) || '';
        }
        // 다음 단계로 옮기기(팀 프로젝트, 2026-11-16): Claude가 아니라 Figma 플러그인이 한다 — 읽기(보내는 파일을 연 플러그인) → 만들기(받는 파일을 연 플러그인)
        let xfer = null;
        if (kind === 'transfer') {
          // 다시 그리는 옮기기(copy)는 2026-11-20에 없앴다 — 라이브러리에 없는 컴포넌트까지 새로 그려 버려서.
          //  그 대신 복사 · 붙여넣기 옮기기(paste, 2026-11-20): ① 플러그인이 화면을 골라 두고 → Figma의 복사(Ctrl+C) · 붙여넣기(Ctrl+V)로 옮긴다(컴포넌트 연결이 그대로 감).
          //  키는 이 PC 서버가 대신 누르고(keys.js), 안 되면 사람이 누른다. ② 플러그인이 붙은 화면을 찾아 제자리에 놓고 기록한다
          if (!['check', 'paste'].includes(nn(b.mode))) throw new Error('다시 그리는 옮기기는 없앴습니다. 비교 창에서 화면을 골라 「복사해 붙여넣기」로 옮기세요.');
          const f = b.from || {}, t = b.to || {};
          if (!h.testKey(nn(f.key)) || !h.testKey(nn(t.key))) throw new Error('보내는 · 받는 파일 키가 잘못되었습니다.');
          if (nn(f.key) === nn(t.key)) throw new Error('같은 파일로는 옮길 수 없습니다.');
          const tp = h.readProj(nn(t.key));
          if (!tp || !tp.editablePageId) throw new Error('받는 파일의 작업 페이지가 아직 없습니다. 그 탭에서 작업 페이지를 먼저 고르세요.');
          const ids = core.arr(f.nodeIds).filter((x) => /^\d+:\d+$/.test(nn(x))).slice(0, 200);
          if (!ids.length && !/^\d+:\d+$/.test(nn(f.pageId))) throw new Error('옮길 프레임 · 페이지가 없습니다.');
          if (nn(b.mode) === 'paste' && !ids.length) throw new Error('옮길 화면을 골라 주세요.');
          xfer = { from: { key: nn(f.key), name: nn(f.name).slice(0, 80), page: nn(f.page).slice(0, 120), pageId: /^\d+:\d+$/.test(nn(f.pageId)) ? nn(f.pageId) : '', nodeIds: ids, names: core.arr(f.names).slice(0, 200).map((s) => nn(s).slice(0, 120)), step: parseInt(f.step, 10) || 0 },
            to: { key: nn(t.key), name: nn(t.name).slice(0, 80) || tp.name || '', page: tp.editablePageName || '', pageId: tp.editablePageId, step: parseInt(t.step, 10) || 0 },
            // mode: check = 비교 창의 「바뀐 것 확인」(옮기지 않음), paste = 복사 · 붙여넣기 옮기기. 수정본(edit)은 2026-11-17, 다시 그리는 옮기기(copy)는 11-20에 없앰
            mode: nn(b.mode) === 'paste' ? 'paste' : 'check', priority: nn(b.priority), auto: nn(b.mode) === 'paste' && b.auto !== false };
          // 옮긴 기록은 없지만 받는 쪽에 이름이 같은 화면(비교 창 「같은 이름 · 다름」)을 사람이 바꿔 끼우기로 고른 짝(2026-12-23). GET record가 붙여넣는 동안만 기록처럼 보여 준다
          if (xfer.mode === 'paste') xfer.pair = core.arr(b.pair).filter((x) => x && /^\d+:\d+$/.test(nn(x.from)) && /^\d+:\d+$/.test(nn(x.to)) && ids.includes(nn(x.from))).slice(0, 200).map((x) => ({ from: nn(x.from), to: nn(x.to) }));
          key = xfer.from.key; nid = '';
        }
        if (kind === 'guide-check' || kind === 'guide-edit') { nid = ''; if (!GID_RE.test(nn(b.guide)) || !core.exists(path.join(T.guideRoot, nn(b.guide), 'meta.json'))) throw new Error('가이드를 찾지 못했습니다: ' + nn(b.guide)); }
        // 수정 요청에도 참고 파일(2026-11-16): md · csv · 그림 등을 올려 「이 파일 내용으로 바꿔 줘」처럼 맡긴다(만들기와 같은 _tmp → job_files/{작업 ID}/)
        //  프로토타입 수정 요청에도 붙여넣은 그림(2026-12-01): 화면 캡처 · 참고 그림을 job_files/{작업 ID}/로
        if (kind === 'guide-edit' || kind === 'prototype-edit') srcs = core.arr(b.files).filter((x) => x && /^[0-9a-f]{32}\.[a-z0-9]{1,8}$/.test(nn(x.tmp)) && core.exists(path.join(upTmp, nn(x.tmp)))).slice(0, 10);
        if (kind === 'guide') {
          key = h.keyOf(b.link); nid = ''; const m = /[?&]node-id=(\d+)[-:](\d+)/.exec(nn(b.link)); if (m) nid = m[1] + ':' + m[2];
          if (!nn(b.name).trim()) throw new Error('이름을 입력해 주세요.');
          srcs = core.arr(b.files).filter((x) => x && /^[0-9a-f]{32}\.[a-z0-9]{1,8}$/.test(nn(x.tmp)) && core.exists(path.join(upTmp, nn(x.tmp)))).slice(0, 10);
          if (!nn(b.link).trim() && !srcs.length) throw new Error('Figma 링크를 넣거나 참고 파일을 올려 주세요.');
          if (nn(b.link).trim() && !h.testKey(key)) throw new Error('Figma 링크 형식이 아닙니다.');
        }
        if (kind === 'minutes') {
          nid = ''; key = ''; const mf = path.join(T.minDir, nn(b.minute) + '.md');
          if (!/^m[0-9a-z-]{6,40}$/.test(nn(b.minute)) || !core.exists(mf)) throw new Error('회의록을 찾지 못했습니다: ' + nn(b.minute));
          mmode = nn(b.mode) === 'extract' ? 'extract' : '';
          if (!mmode && !h.readNotes(T.minDir, nn(b.minute)).length) throw new Error('각자 작성한 내용이 아직 없습니다.');
          if (mmode && (core.readText(mf) || '').replace(/^---[\s\S]*?---/, '').trim().length < 10) throw new Error('회의록 내용(정리본)이 아직 없습니다.');
          hit = items.find((x) => x.kind === 'minutes' && x.minute === nn(b.minute) && (nn(x.mode) === 'extract' ? 'extract' : '') === mmode && ['대기', '진행 중'].includes(x.status)) || null;
        }
        if (kind === 'plan') {
          nid = ''; key = '';
          // ds-new · DS-0000 = 논의 대상(새 흐름, 2026-11-12). pv-* · PV · PD · CA는 예전 구조를 쓰는 PC를 위해 남긴다
          // follow = 후속 확인 답(2026-12-04): plan.result 'same'(그대로 · 줄만 고침) | 'changed'(바뀜 · 정리안 → answer-apply)
          if (nn(b.sub) === 'follow' && !['same', 'changed'].includes(nn((b.plan || {}).result))) throw new Error('후속 확인 답은 「그대로 맞음」 · 「바뀜」 중 하나여야 합니다');
          // ds-hold · ds-unhold · ds-reopen(2026-12-04): 보류로 미루기 · 다시 꺼내기(보류 → 논의 중) · 다시 열기(종료 → 논의 중) — Claude가 상태 · 4절 기록 · list.md를 고친다(plan.md)
          if (!['ds-new', 'pv-new', 'pv-decide', 'answer', 'answer-apply', 'follow', 'ds-hold', 'ds-unhold', 'ds-reopen'].includes(nn(b.sub))) throw new Error('알 수 없는 처리: ' + nn(b.sub));
          if (['ds-hold', 'ds-reopen'].includes(nn(b.sub)) && !nn((b.plan || {}).reason).trim()) throw new Error('이유를 적어 주세요.');
          // 다른 PC에서 이 DS를 처리 중 · 확인 대기면 받지 않는다(2026-12-04, planMark 표시 · 하루 지난 것은 무시)
          if (/^DS-\d{4}$/.test(nn(b.target)) && nn(b.sub) !== 'answer-apply' && !b.force) {
            const mk = core.readJson(path.join(core.teamCtx(b.team ? nn(b.team) : T.team).guideRoot, 'discussions', '.busy', nn(b.target) + '.json'));
            if (mk && mk.pc && mk.pc !== C.pcName && Date.now() - (Date.parse(mk.at) || 0) < 86400000) throw new Error(`다른 PC(${nn(mk.pc)} · ${nn(mk.by) || '누군가'})에서 이 항목을 처리 중입니다(${nn(mk.status)}). 그 PC에서 끝난 뒤 다시 보내 주세요.`);
          }
          if (!['pv-new', 'ds-new'].includes(nn(b.sub)) && !/^(DS|PV|PD|CA)-\d{4}(-[A-Z])?$/.test(nn(b.target))) throw new Error('잘못된 항목 ID: ' + nn(b.target));
          if (nn(b.sub) === 'pv-decide' && !core.canApprove(req, 'pv')) throw new Error('임시 정책 승인 · 반려 권한이 없습니다. 최고관리자에게 「승인 권한 · 임시 정책 승인 · 반려」를 요청하세요.');
          if (nn(b.sub) === 'pv-decide') hit = items.find((x) => x.kind === 'plan' && x.target === nn(b.target) && x.sub === 'pv-decide' && ['대기', '진행 중'].includes(x.status)) || null;
        }
        // 주간 변경 요약(2026-12-03): 그 주 월요일(week)마다 하나. 이미 대기 · 진행 중이면 그것을 돌려준다
        if (kind === 'weekly') {
          nid = ''; key = '';
          if (!/^\d{4}-\d{2}-\d{2}$/.test(nn(b.week))) throw new Error('week(그 주 월요일 YYYY-MM-DD)가 필요합니다.');
          hit = items.find((x) => x.kind === 'weekly' && x.week === nn(b.week) && core.itemTeam(x) === T.team && ['대기', '진행 중'].includes(x.status)) || null;
        }
        const specNoFile = !key && ((kind === 'guide-check' && nn(b.scope) === 'spec') || ['guide-edit', 'guide', 'minutes', 'plan', 'weekly'].includes(kind));
        if (!h.testKey(key) && !specNoFile) throw new Error(kind === 'guide' ? 'Figma 링크 형식이 아닙니다.' : '잘못된 파일 키입니다.');
        if ((kind === 'capture' || kind === 'text' || kind === 'fill') && !/^\d+:\d+$/.test(nid)) throw new Error('잘못된 nodeId: ' + nid);
        if (!['guide', 'guide-check', 'guide-edit', 'text', 'fill', 'transfer', 'prototype', 'prototype-edit', 'prototype-sync', 'minutes', 'plan', 'weekly'].includes(kind)) hit = items.find((x) => x.kind === kind && x.fileKey === key && x.nodeId === nid && ['대기', '진행 중'].includes(x.status)) || null;
        if (kind === 'prototype-sync') hit = items.find((x) => x.kind === kind && x.proto === nn(b.proto) && x.status === '대기') || null;
        // 바뀐 것 확인은 같은 ① → ② 짝에 하나만(2026-11-18 — 여러 번 눌러 같은 확인이 겹쳐 돌다 Figma 연결 오류로 실패하던 것). 이미 대기 · 진행 중이면 그것을 돌려준다
        if (kind === 'transfer' && xfer && xfer.mode === 'check') hit = items.find((x) => x && x.kind === 'transfer' && x.mode === 'check' && x.from && x.to && x.from.key === xfer.from.key && x.to.key === xfer.to.key && ['대기', '진행 중'].includes(x.status)) || null;
        if (!hit) {
          let n = seqNext(items, 'J');
          hit = { id: 'J' + String(n).padStart(3, '0'), kind, team: b.team ? nn(b.team) : T.team, fileKey: key, nodeId: nid, name: nn(b.name).trim(), link: nn(b.link), text: nn(b.text).trim(),
            guide: kind === 'guide-check' || kind === 'guide-edit' ? nn(b.guide) : '', revFrom: nn(b.revFrom), revTo: nn(b.revTo), items: kind === 'text' ? core.arr(b.items) : [],
            status: '대기', note: '', by: nn(b.by), takenBy: '', createdAt: now, updatedAt: now };
          if (kind === 'guide-check') hit.scope = nn(b.scope) === 'spec' ? 'spec' : '';
          // 다른 PC 찾기 결과로 반영(2026-12-07): Claude가 다시 찾지 않고 그 결과(items)를 이 PC 작업으로 받아 바로 「완료」 - 반영 여부를 여기서 정하면 check 파일로 그 PC에도 보인다
          if (kind === 'guide-check' && b.copyOf && typeof b.copyOf === 'object' && nn(b.copyOf.jobId)) {
            hit.copyOf = { pc: nn(b.copyOf.pc).slice(0, 80), jobId: nn(b.copyOf.jobId).slice(0, 20), by: nn(b.copyOf.by).slice(0, 80) };
            hit.items = core.arr(b.items).filter((x) => x && typeof x === 'object').slice(0, 200); hit.note = nn(b.note); hit.status = '완료';
          }
          if (kind === 'guide-edit' && nn(b.file)) hit.file = nn(b.file);
          if ((kind === 'guide-edit' || kind === 'prototype-edit') && srcs.length) hit.files = saveUploads(hit.id, srcs);
          if (kind === 'capture' && b.auto) hit.auto = true;
          if (kind === 'fill') hit.groups = core.arr(b.groups).filter((g) => g && typeof g === 'object');
          if (pickModel(b.model)) hit.model = pickModel(b.model);
          if (pickEffort(b.effort)) hit.effort = pickEffort(b.effort);
          // Figma 토큰이 있으면 서버가 두 파일을 직접 읽어 비교한다(2026-12-23, figma.js compareTok) - 플러그인을 켜지 않아도 된다
          if (xfer && xfer.mode === 'check') { Object.assign(hit, xfer, tokOk(xfer) ? tokCheck(xfer) : plugCheck(xfer)); if (!hit.name) hit.name = '비교 · ' + (xfer.to.name || '다음 단계'); }
          else if (xfer && xfer.mode === 'paste') { Object.assign(hit, xfer, { phase: 'select', note: (xfer.from.name || '보내는 파일') + '을(를) Figma에서 열고 플러그인을 켜면 옮길 화면을 골라 둡니다' }); if (canClaude(xfer) && !(plugOn(xfer.from.key) && plugOn(xfer.to.key))) Object.assign(hit, claudeXfer()); if (!hit.name) hit.name = '복사 · ' + xfer.from.nodeIds.length + '개 → ' + (xfer.to.name || '다음 단계'); }
          else if (xfer) { Object.assign(hit, xfer, { phase: 'read', note: (xfer.from.name || '보내는 파일') + '을(를) Figma에서 열고 플러그인을 켜면 옮기기 시작' });
            if (!hit.name) hit.name = (xfer.from.nodeIds.length ? xfer.from.nodeIds.length + '개 프레임' : xfer.from.page + ' 페이지') + ' → ' + (xfer.to.name || '다음 단계'); }
          if (kind === 'minutes') { hit.minute = nn(b.minute); if (mmode) hit.mode = mmode; }
          if (kind === 'weekly') { hit.week = nn(b.week); hit.name = hit.name || nn(b.week) + ' 주'; }
          if (kind === 'plan') { hit.sub = nn(b.sub); hit.target = nn(b.target); hit.plan = b.plan === undefined ? null : b.plan; }
          if (kind === 'guide') { hit.docKind = ['spec', 'rule', 'policy', 'data'].includes(nn(b.docKind)) ? nn(b.docKind) : ''; hit.files = saveUploads(hit.id, srcs); }
          if (/^prototype/.test(kind)) {
            hit.proto = nn(b.proto);
            // role: screen(화면마다 HTML) · ref(상태 · 케이스 · 흐름 참고) — 페이지를 고르면 화면 목록을 골라 두는 요청(2026-11-12). 예전 요청은 role 없음 = 모두 화면
            hit.frames = kind === 'prototype' ? core.arr(b.frames).filter((f) => f && /^\d+:\d+$/.test(nn(f.nodeId))).map((f) => Object.assign({ nodeId: nn(f.nodeId), name: nn(f.name), page: nn(f.page) }, nn(f.role) === 'ref' ? { role: 'ref' } : {})) : core.arr(b.frames).filter(Boolean);
            hit.start = nn(b.start); hit.env = nn(b.env);
            if (kind === 'prototype' && b.page && /^\d+:\d+$/.test(nn(b.page.id))) hit.page = { id: nn(b.page.id), name: nn(b.page.name) };
          }
          items = [hit].concat(items);
        } else if (kind === 'transfer' && hit.status === '대기' && !hit.noTok && tokOk(xfer)) {
          Object.assign(hit, tokCheck(xfer));   // 플러그인을 기다리던 비교: 이제 토큰이 있으니 서버가 이어받는다
        } else if (kind === 'prototype-sync') {
          // 같은 프로토타입의 「대기」 맞추기에 이번 화면을 더한다(2026-12-04 점검: 예전에는 앞 작업만 돌려주고 새 화면을 버렸다 — 문서는 「합친다」)
          const have = new Set(core.arr(hit.frames).map((f) => f && nn(f.nodeId)));
          const add = core.arr(b.frames).filter((f) => f && nn(f.nodeId) && !have.has(nn(f.nodeId)));
          if (add.length) { hit.frames = core.arr(hit.frames).concat(add); if (nn(b.text)) hit.text = (nn(hit.text) ? nn(hit.text) + '\n' : '') + nn(b.text).trim(); hit.updatedAt = core.now(); }
        }
        break;
      }
      case 'take': {
        // 화면에서 집기(사용량 경고 [지금 시작] 등)는 쓰기 권한이 하나라도 있어야(2026-12-08 점검). Claude · 플러그인은 그대로
        if (!core.anyWrite(req)) throw new Error('읽기 권한만 있는 계정은 작업을 시작할 수 없습니다.');
        if (b.id) hit = items.find((x) => x.id === nn(b.id) && x.status === '대기') || null;
        else { const c = items.filter((x) => x.kind === nn(b.kind) && x.fileKey === nn(b.fileKey) && x.status === '대기'); hit = c.length ? c[c.length - 1] : null; }
        if (hit) { hit.status = '진행 중'; hit.takenBy = nn(b.by); hit.takenAt = now; hit.updatedAt = now; }
        break;
      }
      // 사람이 멈추기(2026-11-24, UX 문서 수정 요청 · 연관 항목 찾기 등): 대기 · 진행 중인 작업을 「취소」로. 처리 중이면 감시 세션을 끊는다(요청 멈추기와 같은 .agent_cancel)
      case 'stop': {
        hit = items.find((x) => x.id === nn(b.id)); if (!hit) throw new Error('작업을 찾지 못했습니다: ' + nn(b.id));
        if (!core.canWrite(req, [jobMenu(nn(hit.kind))])) throw new Error(core.roMsg(jobMenu(nn(hit.kind))));
        const prev = nn(hit.status);
        if (!['대기', '진행 중'].includes(prev)) throw new Error(`「${prev}」인 작업은 멈출 수 없습니다(대기 · 진행 중만).`);
        const who = nn(b.by) || core.meName() || '사람', hm = now.slice(11, 16);
        hit.status = '취소'; hit.stopped = { by: who, at: now, was: prev };
        if (nn(hit.kind) === 'transfer') hit.phase = 'stopped';   // 옮기기 멈추기(2026-12-04, Workbench 진행 줄): 붙여넣는 중 고리(phase pasting)도 끊긴다
        hit.note = `멈춤 — ${who}가 ${hm}에 멈췄습니다.` + (prev === '진행 중' ? ' 그때까지 Claude가 고친 것은 그대로 남습니다(수정 이력에서 볼 수 있음).' : '') + ' 다시 하려면 새로 요청하세요.';
        hit.updatedAt = now;
        if (prev === '진행 중') { try { const cf = path.join(C.root, 'workbench', '.agent_cancel'); const old = String(core.readText(cf) || ''); core.writeText(cf, (old ? old + '\n' : '') + hit.id); } catch (e) {} }
        break;
      }
      case 'update': {
        hit = items.find((x) => x.id === b.id); if (!hit) throw new Error('작업을 찾지 못했습니다: ' + nn(b.id));
        if (!core.canWrite(req, [jobMenu(nn(hit.kind))])) throw new Error(core.roMsg(jobMenu(nn(hit.kind))));
        const wasHeld = nn(hit.status) === '보류';
        // 사람이 멈춘 작업은 Claude가 다시 바꾸지 못한다(멈춘 줄 모르고 이어 하던 세션이 덮어쓰지 않게)
        if (nn(hit.status) === '취소' && hit.stopped && !core.isBrowser(req)) throw new Error(`사람이 멈춘 작업입니다: ${hit.id}. 처리하지 말고 멈추세요.`);
        if (nn(b.status) === '진행 중' && nn(hit.status) === '진행 중' && !b.force) throw new Error(`이미 진행 중인 작업입니다(다른 Claude 세션이 처리 중): ${hit.id}. 이 작업은 건너뛰세요.`);
        // 끝난 작업을 다시 집지 않기(F6): 「완료」 · 「실패」를 「진행 중」으로 바꾸려 하면 거절(다시 하려면 새 작업). force로도 안 된다(2026-12-08 점검 - force는 「이미 진행 중」에만)
        if (nn(b.status) === '진행 중' && ['완료', '실패'].includes(nn(hit.status))) throw new Error(`이미 끝난 작업입니다(${nn(hit.status)}): ${hit.id}. 이 작업은 건너뛰세요.`);
        // 작업 사용량 자동 기록(2026-11-26): 「진행 중」 구간(runs)을 적어 두고, 「진행 중」을 벗어나면 서버가 남긴다(요청 R과 같음). 예전에는 Claude가 POST /api/usage를 직접 불렀다
        if (b.status && nn(b.status) !== nn(hit.status)) {
          if (nn(b.status) === '진행 중') hit.startedAt = now;
          else if (nn(hit.status) === '진행 중' && hit.startedAt) { hit.runs = core.arr(hit.runs).filter(Boolean).concat([{ from: nn(hit.startedAt), to: now }]).slice(-500); jobUsageId = hit.id; }
        }
        if (b.status) hit.status = nn(b.status);
        if (b.note != null) hit.note = nn(b.note);
        // 질문 데이터(2026-12-14): 작업도 요청과 같이 ask.items로 받아 note 질문 칸을 한 모양으로(UX 문서 보류 카드가 고르기 버튼으로 그린다)
        if (!Object.prototype.hasOwnProperty.call(b, 'ask') && b.note != null && !core.isBrowser(req) && core.askInNote(b.note)) throw new Error('질문(Q○)은 ask.items로 보내세요: [{no, q, table?, options:[{t, rec?, why?, then?}] 2 ~ 6개, note?, basis?}]. note에 질문을 글로 적지 않습니다(docs/claude/requests.md 「요청마다」 4 「질문(ask)」).');
        if (Object.prototype.hasOwnProperty.call(b, 'ask')) hit.ask = core.askCheck(b.ask, hit.note);
        else if (b.status && nn(b.status) !== '보류') hit.ask = null;
        if (hit.ask && Array.isArray(hit.ask.items) && hit.ask.items.length && (b.note != null || Object.prototype.hasOwnProperty.call(b, 'ask'))) hit.note = core.askMd(hit.note, hit.ask);
        if (b.guide) hit.guide = nn(b.guide);
        for (const f of ['revFrom', 'revTo', 'proto']) if (b[f]) hit[f] = f === 'proto' && typeof b[f] === 'object' ? nn(b[f].id) : nn(b[f]);   // proto는 {id}로 와도 id만
        if (b.items != null) hit.items = core.arr(b.items);
        if (b.result && typeof b.result === 'object') hit.result = b.result;   // fill: 만든 행 수 · 넘침 · 겹침 점검(플러그인)
        // 보류 질문에 답하고 「대기」로 되돌릴 때(2026-12-14, 새 문서 만들기): 답을 작업 내용(text)에 덧붙인다. 화면에서 「보류」 작업에만
        if (b.text != null && nn(b.text).trim() && core.isBrowser(req) && nn(b.status) === '대기' && wasHeld) hit.text = nn(b.text).trim().slice(0, 20000);
        hit.updatedAt = now;
        break;
      }
      default: throw new Error('알 수 없는 action: ' + nn(b.action));
    }
    // 끝난 캡처 작업은 최근 30개만, 전체는 300개까지
    let cn = 0; items = items.filter((x) => { if (x.kind === 'capture' && !['대기', '진행 중'].includes(x.status)) { cn++; return cn <= 30; } return true; });
    // 300개를 넘으면 오래된 것부터 버리되, 끝나지 않은 옮기기 작업은 남긴다(자동 캡처에 밀려 사라지지 않게, 2026-11-17)
    // 끝나지 않은 작업(대기 · 진행 중 · 보류)은 종류와 상관없이 남긴다(2026-12-14 - 보류 질문 · 대기 작업이 밀려 사라졌다)
    if (items.length > 300) { let k = 0; items = items.filter((x) => ['대기', '진행 중', '보류'].includes(x.status) || ++k <= 300); }
    core.writeJson(C.jobFile, { version: (parseInt(jj.version, 10) || 0) + 1, items });
    if (hit && hit.kind === 'guide-check' && ['add', 'update', 'stop'].includes(nn(b.action))) saveCheckLog(hit);
    if (hit && hit.kind === 'plan' && ['add', 'update', 'stop'].includes(nn(b.action))) planMark(hit);   // 다른 PC에 보이는 DS 처리 표시(2026-12-04)
    if (jobUsageId && hit && (CLAUDE_JOBS.includes(nn(hit.kind)) || hit.claude)) jobUsage(hit, T);
    if (b.action === 'add' && hit && hit.kind === 'transfer' && hit.mode === 'check' && hit.takenBy === TOKBY && h.figmaCompare) h.figmaCompare(hit.id);   // 같은 작업이 돌고 있으면 그대로 둔다
    // 복사 옮기기를 맡기면 ① 탭을 앞으로(뒤에 있는 탭의 플러그인은 거의 멈춰 있다 — keys.js showTab)
    //  그 전에 지금 창 상태(맨 앞 창 · Figma 최소화)를 작업에 적어 두고, 끝나면 되돌린다(restoreWin)
    if (b.action === 'add' && hit && hit.kind === 'transfer' && hit.mode === 'paste' && hit.phase === 'select' && hit.auto && h.showTab) {
      const jid = hit.id, fromKey = hit.from.key;
      (async () => {
        const s = h.winState ? await h.winState() : null;
        if (s) { const x = xJob(jid); if (x.j && !x.j.restore) { x.j.restore = s; xSave(x.jj); } }
        await h.showTab(fromKey, () => { const x = xJob(jid).j; return !!x && x.phase === 'select' && ['대기', '진행 중'].includes(x.status); });
      })().catch(() => {});
    }
    // 프로토타입을 만들거나 고치거나 맞추면: 그때의 페이지 프레임 목록을 기준으로 남긴다(뒤에 생긴 화면만 「화면 추가됨」)
    //  맞추기(prototype-sync, 2026-12-04): 고른 화면만 맞춘 것이라 기준 목록을 새로 찍지 않고(고르지 않은 「화면 추가됨」이 사라졌다) 맞춘 화면에 frames[].syncedAt만 남긴다(api.js stale이 화면마다 봄)
    if (b.action === 'update' && hit && nn(hit.kind) === 'prototype-sync' && nn(hit.status) === '완료' && hit.proto && GID_RE.test(nn(hit.proto))) {
      try {
        const mf = path.join(C.protoRoot, nn(hit.proto), 'meta.json'), m = core.readJson(mf), ids = new Set(core.arr(hit.frames).map((x) => x && nn(x.nodeId)).filter(Boolean)), at = core.now();
        if (m && ids.size) { for (const fr of core.arr(m.frames)) if (fr && ids.has(nn(fr.nodeId))) fr.syncedAt = at; core.writeJson(mf, m); }
      } catch (e) {}
    } else if (b.action === 'update' && hit && /^prototype/.test(nn(hit.kind)) && nn(hit.status) === '완료' && hit.proto && h.protoSnapshot) {
      // UX 문서 변경 확인 수정은 기준 목록을 새로 찍지 않는다(2026-12-14 - 고르지 않은 「화면 추가됨」이 사라졌다, 맞추기와 같은 이유)
      if (!(nn(hit.kind) === 'prototype-edit' && /^\[UX 문서 변경 확인\]/.test(nn(hit.text)))) { try { h.protoSnapshot(nn(hit.proto)); } catch (e) {} }
      // UX 문서 변경 확인(2026-12-10, Prototype.html [선택한 것 반영 요청]): 끝나면 그 화면들의 「UX 문서 바뀜」은 지금까지 것을 본 것으로(api.js stale key doc:{nodeId})
      if (nn(hit.kind) === 'prototype-edit' && /^\[UX 문서 변경 확인\]/.test(nn(hit.text)) && GID_RE.test(nn(hit.proto))) {
        try {
          const mf = path.join(C.protoRoot, nn(hit.proto), 'meta.json'), m = core.readJson(mf), at = core.now();
          if (m) { m.ignore = m.ignore && typeof m.ignore === 'object' ? m.ignore : {}; for (const x of core.arr(hit.frames)) if (x && nn(x.nodeId)) m.ignore['doc:' + nn(x.nodeId)] = { at }; core.writeJson(mf, m); }
        } catch (e) {}
      }
    }
    return { ok: true, job: hit };
  });

  // ── 다음 단계로 옮기기(transfer, 2026-11-16): Figma 플러그인끼리 서버를 거쳐 프레임을 넘긴다(Claude를 거치지 않음 → 몇 초, 사용량 0) ──
  //  1) 보내는 파일 플러그인: GET record(받는 쪽 기록) → 바뀐 · 새 프레임만 읽어 put(+ 이미지 img) → 작업이 build 단계 · 받는 파일 키로
  //  2) 받는 파일 플러그인: GET 데이터 · 이미지 → 만들기 → done(기록 · 프레임 목록 · 수정본이면 Claude 수정 요청)
  const xDir = path.join(C.root, 'workbench', 'transfer');
  h.xferRec = (k) => xRecRead(k); h.xferAct = (b) => xAct(b);   // 토큰 비교(figma.js)가 같은 판정 · 기록을 쓴다
  // 받는 쪽 기록: .history(깃 공유)에 둔다 — 다른 PC에서 보내도 바꿔 끼우고 비교도 같게(2026-11-17, 예전 projects/{key}/transfer.json은 읽기만)
  const xRec = (k) => path.join(C.histDir, 'transfer', k + '.json');
  const xRecRead = (k) => core.readJson(xRec(k)) || core.readJson(path.join(h.projDir(k), 'transfer.json')) || { items: [] };
  const xRecWrite = (k, v) => { fs.mkdirSync(path.dirname(xRec(k)), { recursive: true }); core.writeJson(xRec(k), v); };
  const xJob = (id) => { const jj = core.readJson(C.jobFile) || { items: [] }; return { jj, j: core.arr(jj.items).find((x) => x && x.id === nn(id) && x.kind === 'transfer') }; };
  const xSave = (jj) => core.writeJson(C.jobFile, { version: (parseInt(jj.version, 10) || 0) + 1, items: core.arr(jj.items) });
  on('GET', '/api/transfer', ({ q }) => {
    if (q.get('record')) { const k = q.get('record'); if (!h.testKey(k)) throw new Error('잘못된 파일 키입니다.');
      const r = xRecRead(k), add = [];
      for (const j of core.arr((core.readJson(C.jobFile) || {}).items)) if (j && j.kind === 'transfer' && j.mode === 'paste' && ['paste', 'pasting'].includes(j.phase) && j.status === '진행 중' && j.to && j.to.key === k) for (const p of core.arr(j.pair)) add.push({ from: { key: j.from.key, node: p.from }, to: { node: p.to } });
      return add.length ? Object.assign({}, r, { items: core.arr(r.items).concat(add) }) : r; }
    const id = nn(q.get('id')); if (!/^J\d{3,}$/.test(id)) throw new Error('잘못된 작업 ID입니다.');
    if (q.get('img')) { const hs = nn(q.get('img')); if (!/^[0-9a-f]{40}$/.test(hs)) throw new Error('잘못된 이미지입니다.'); const f = path.join(xDir, id, hs + '.bin'); return core.exists(f) ? { b64: fs.readFileSync(f).toString('base64') } : { b64: '' }; }
    return core.readJson(path.join(xDir, id, 'data.json')) || { frames: [] };
  });
  // 플러그인 없이 옮기기: Claude가 use_figma로 그대로 돌릴 코드(step=before | place)
  on('GET', '/api/transfer/code', ({ q }) => {
    const { j } = xJob(q.get('id')); if (!j || !j.claude) throw new Error('Claude가 옮기는 작업이 아닙니다.');
    const names = core.arr(j.from.names), cat = core.readJson(path.join(h.projDir(j.from.key), 'catalog.json')) || {}, pg = core.arr(cat.pages).find((p) => p && p.id === j.from.pageId) || {};
    const at = {}, sec = {}, cnt = {}, kin = (k, ps, n) => { const s = [k, ps, n].join('\u0001'); cnt[s] = (cnt[s] || 0) + 1; return s; }, keyOf = {};
    // 프레임 목록으로 세는 같은 이름 수도 부모(페이지 · 섹션 이름)를 맞춘다(플러그인 xKin과 같은 기준, 2026-12-24)
    for (const f of core.arr(pg.frames)) if (f) { const p = f[7] ? nn(f[6]).split(' › ') : []; at[f[0]] = f; keyOf[f[0]] = kin('f', p[p.length - 1] || '', nn(f[1])); if (f[7] && !sec[f[7]]) { sec[f[7]] = p; keyOf[f[7]] = kin('s', p[p.length - 2] || '', p[p.length - 1]); } }
    const old = {}; for (const r of core.arr(xRecRead(j.to.key).items)) if (r && r.from && r.from.key === j.from.key && r.to) old[r.from.node] = r.to.node;
    for (const p of core.arr(j.pair)) old[p.from] = p.to;
    const src = {}; for (const s of core.arr(j.info && j.info.src)) src[s.from] = s;
    // 원본을 읽은 것(info.src)이 먼저. 못 읽었으면(보내는 파일 권한 없음) 프레임 목록에 있는 위치로
    const all = j.from.nodeIds.map((n, i) => { const f = at[n], s = src[n], p = f && f[7] ? nn(f[6]).split(' › ') : sec[n] ? sec[n].slice(0, -1) : [], name = s ? s.name : f ? nn(f[1]) : sec[n] ? sec[n][sec[n].length - 1] : nn(names[i]).split(' › ').pop(); return Object.assign({ from: n, name, old: old[n] || '', x: f && f[4] != null ? +f[4] : null, y: f && f[5] != null ? +f[5] : null, dup: cnt[keyOf[n]] || 1 }, f || sec[n] ? { pt: p.length ? 'SECTION' : 'PAGE', ps: p[p.length - 1] || '' } : {}, s || {}); });
    if (q.get('step') === 'before') return { list: [{ who: '①', fileKey: j.from.key, code: XC.srcCode(j.from.pageId, j.from.nodeIds, j.from.key) }, { who: '②', fileKey: j.to.key, code: XC.beforeCode(j.to.pageId, all.map((f) => f.name)) }] };
    if (j.phase !== 'place') throw new Error('아직 붙여넣지 않았습니다(keys 먼저): ' + j.id);
    const mine = new Set(j.from.nodeIds), taken = Object.keys(old).filter((k) => !mine.has(k)).map((k) => old[k]);
    return { list: [{ who: '②', fileKey: j.to.key, code: XC.placeCode(j.to.pageId, all.filter((f) => core.arr(j.pasted).includes(f.from)), core.arr(j.info && j.info.before), { taken, reg: '옮긴 컴포넌트 (예전 라이브러리)', key: j.from.key, toKey: j.to.key, fromPage: j.from.pageId, toPage: j.to.pageId, recs: old }) }] };
  });
  on('POST', '/api/transfer', async ({ body }) => xAct(await body()));
  // 확인값(크기.크기.레이어 수.글자.컴포넌트[.모양])이 어디가 다른지. 모양(위치 · 색 · 선)은 토큰 비교에만 있다
  function sigWhy(a, b) {
    const x = nn(a).split('.'), y = nn(b).split('.'); if (x.length < 5 || x.length !== y.length) return '';
    return [x[0] !== y[0] || x[1] !== y[1] ? '크기' : '', x[3] !== y[3] ? '글자' : '', x[2] !== y[2] ? '레이어 수' : '', x[4] !== y[4] ? '컴포넌트' : '', x[5] !== y[5] ? '모양' : ''].filter(Boolean).join(' · ');
  }
  // Claude가 옮긴 작업이 끝나면 쓴 사용량을 남긴다(jobs update를 거치지 않고 끝나므로)
  function closeXfer(j, now) { if (j.claude && h.restoreWin) h.restoreWin(null).catch(() => {}); if (!j.claude || !j.startedAt) return; j.runs = core.arr(j.runs).filter(Boolean).concat([{ from: nn(j.startedAt), to: now }]); j.startedAt = ''; jobUsage(j, core.teamCtx(core.itemTeam(j))); }
  // 원본 화면의 위치 · 종류 · 내용 확인값 · 같은 이름 수 · 부모(pt 종류 · ps 섹션 이름)(놓는 규칙 XPUT이 쓴다)
  const xWhere = (x) => Object.assign(Number.isFinite(x.x) && Number.isFinite(x.y) ? { type: nn(x.type).slice(0, 20), x: x.x, y: x.y, fp: nn(x.fp).slice(0, 12), dup: Math.max(1, parseInt(x.dup, 10) || 1) } : {}, ['PAGE', 'SECTION'].includes(x.pt) ? { pt: x.pt, ps: nn(x.ps).slice(0, 120) } : {});
  // 링크가 가리키는 곳(① 노드 id → 페이지 · 화면). 모양은 플러그인 xGoals
  function xGoalsIn(g) {
    const id = (v) => /^[\dI][\d:;]*$/.test(nn(v)) ? nn(v).slice(0, 200) : '', out = {}; if (!g || typeof g !== 'object') return {};
    for (const k of Object.keys(g).slice(0, 500)) { const v = g[k]; if (!id(k) || !v) continue; out[k] = v.gone ? { gone: 1 } : Object.assign({ pid: id(v.pid), page: nn(v.page).slice(0, 200) }, v.unit ? { unit: id(v.unit), name: nn(v.name).slice(0, 120), type: nn(v.type).slice(0, 20), x: +v.x || 0, y: +v.y || 0, up: core.arr(v.up).map(id).filter(Boolean).slice(0, 10), sub: core.arr(v.sub).slice(0, 40).map((s) => [parseInt(core.arr(s)[0], 10) || 0, nn(core.arr(s)[1]).slice(0, 120)]) } : {}); }
    return Object.keys(out).length ? { goals: out } : {};
  }
  // 링크 결과(플러그인 xLink) → 작업 메모
  function xLinkNote(l) {
    if (!l || typeof l !== 'object') return '';
    if (l.err) return '링크를 바꾸지 못함(' + nn(l.err).slice(0, 120) + ') - 보내는 파일을 가리키는 링크가 남아 있을 수 있음';
    const n = (v) => parseInt(v, 10) || 0, lost = core.arr(l.lost).filter(Array.isArray), ln = Math.max(n(l.lostN), lost.length);
    return [n(l.done) ? `링크 ${n(l.done)}개를 받는 파일의 같은 페이지로 연결` : '', n(l.kept) ? `받는 파일에 있던 링크 ${n(l.kept)}개 유지` : '', n(l.back) ? `다른 화면에서 이 화면으로 오는 링크 ${n(l.back)}개도 새 화면으로 연결` : '', ln ? `연결하지 못한 링크 ${ln}개(${lost.slice(0, 5).map((x) => `${nn(x[0]).slice(0, 40)}의 「${nn(x[1]).slice(0, 40)}」: ${nn(x[2]).slice(0, 100)}`).join(', ')}${ln > 5 ? ' …' : ''})` : '', n(l.rest) ? `시간이 오래 걸려 링크를 확인하지 못한 페이지 ${n(l.rest)}개` : ''].filter(Boolean).join(' · ');
  }
  function xAct(b) {
    const id = nn(b.id); if (!/^J\d{3,}$/.test(id)) throw new Error('잘못된 작업 ID입니다.');
    const { jj, j } = xJob(id); if (!j) throw new Error('옮기기 작업을 찾지 못했습니다: ' + id);
    const now = core.now();
    switch (nn(b.action)) {
      case 'img': {   // 이미지 한 장(보내는 파일의 이미지 채우기) — 받는 파일에서 figma.createImage로 다시 만든다
        const hs = nn(b.hash); if (!/^[0-9a-f]{40}$/.test(hs)) throw new Error('잘못된 이미지입니다.');
        if (j.phase !== 'read' || !['대기', '진행 중'].includes(nn(j.status))) throw new Error('이미지를 받을 단계가 아닙니다: ' + id);
        if (nn(b.b64).length > 40 * 1024 * 1024) throw new Error('이미지가 너무 큽니다(30MB까지).');
        fs.mkdirSync(path.join(xDir, id), { recursive: true }); fs.writeFileSync(path.join(xDir, id, hs + '.bin'), Buffer.from(nn(b.b64), 'base64'));
        return { ok: true };
      }
      case 'put': {
        if (j.phase !== 'read') throw new Error('이미 읽은 작업입니다: ' + id);
        const frames = core.arr(b.frames).filter(Boolean);
        fs.mkdirSync(path.join(xDir, id), { recursive: true });
        core.writeJson(path.join(xDir, id, 'data.json'), { frames, defs: b.defs || {}, fonts: core.arr(b.fonts), imgs: core.arr(b.imgs).filter((x) => /^[0-9a-f]{40}$/.test(nn(x))), at: now });
        const skip = core.arr(b.skipped).length;
        if (!frames.length) { j.status = '완료'; j.phase = 'done'; j.note = '바뀐 프레임이 없어 옮기지 않았습니다' + (skip ? `(같음 ${skip}개)` : ''); j.updatedAt = now; xSave(jj); try { fs.rmSync(path.join(xDir, id), { recursive: true, force: true }); } catch (e) {} return { ok: true, job: j }; }
        j.phase = 'build'; j.fileKey = j.to.key; j.status = '대기'; j.takenBy = ''; j.updatedAt = now;
        j.note = `읽음: ${frames.length}개` + (skip ? ` (바뀌지 않아 건너뜀 ${skip}개)` : '') + ` — ${j.to.name || '받는 파일'}을(를) Figma에서 열고 플러그인을 켜면 만들기 시작`;
        xSave(jj); return { ok: true, job: j };
      }
      // ── 복사 · 붙여넣기 옮기기(mode paste, 2026-11-20) ──
      // ① 플러그인: 옮길 화면을 골라 두고(선택 · 화면에 보이게) 화면마다 해시 · 확인값을 보낸다 → ② 차례(phase paste)
      case 'selected': {
        if (j.mode !== 'paste' || j.phase !== 'select') throw new Error('화면을 고를 단계가 아닙니다: ' + id);
        const fr = core.arr(b.frames).filter((x) => x && /^\d+:\d+$/.test(nn(x.from))).map((x) => Object.assign({ from: nn(x.from), name: nn(x.name).slice(0, 120), hash: nn(x.hash), sig: nn(x.sig) }, xWhere(x), xGoalsIn(x.goals)));
        if (!fr.length) { j.status = '실패'; j.note = '옮길 화면을 ①에서 찾지 못했습니다(지웠거나 다른 페이지)'; j.updatedAt = now; xSave(jj); return { ok: true, job: j }; }
        j.frames = fr; j.phase = 'paste'; j.fileKey = j.to.key; j.status = '대기'; j.takenBy = ''; j.updatedAt = now;
        j.note = `①에서 ${fr.length}개 골라 둠 — ${j.to.name || '받는 파일'}을(를) Figma에서 열고 플러그인을 켜면 붙여넣기 준비`;
        xSave(jj);
        if (j.auto && h.showTab) h.showTab(j.to.key, () => { const x = xJob(id).j; return !!x && x.phase === 'paste' && ['대기', '진행 중'].includes(x.status); }).catch(() => {});   // ② 탭을 앞으로(② 플러그인을 깨움)
        return { ok: true, job: j };
      }
      // ② 플러그인: 작업 페이지를 열고 선택을 비워 붙여넣을 준비가 됨 → 이 PC 서버가 키를 대신 누른다(① Ctrl+C → ② Ctrl+V). 안 되면 사람이 누른다
      case 'ready': {
        if (j.mode !== 'paste' || j.phase !== 'paste' || nn(j.status) !== '진행 중') throw new Error('붙여넣기 준비 단계가 아닙니다: ' + id);
        const CV = C.isMac ? ['⌘C', '⌘V'] : ['Ctrl+C', 'Ctrl+V'];
        j.phase = 'pasting'; j.updatedAt = now;
        j.note = j.auto && h.pasteKeys ? '붙여넣는 중 — 이 PC가 Figma에서 복사(①) · 붙여넣기(②) 키를 누릅니다. 키보드 · 마우스를 쓰고 있으면 손을 뗄 때 시작하고, 화면에 「옮기는 중」 안내가 있는 동안에는 쓰지 마세요' : `붙여넣기 기다림 — ${j.from.name || '①'}에서 ${CV[0]}(골라 둔 화면), ${j.to.name || '②'}에서 ${CV[1]}를 누르세요`;
        xSave(jj);
        // 플러그인과 주고받는 신호(keys.js): mark = 「지금 골라 · 지금 준비해」(copyReq · pasteReq), waitAck = 플러그인의 답(selAt · prepAt)을 기다림
        const io = {
          alive: () => { const x = xJob(id).j; return !!x && x.phase === 'pasting' && x.status === '진행 중'; },
          mark: (field) => { const x = xJob(id); const v = String(Date.now()); if (x.j) { x.j[field] = v; x.j.updatedAt = core.now(); xSave(x.jj); } return v; },
          waitAck: async (field, v, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { await new Promise((r) => setTimeout(r, 400)); const x = xJob(id); if (!x.j || x.j.phase !== 'pasting') return false; if (x.j[field] === v) return true; } return false; },
        };
        if (j.auto && h.pasteKeys) h.pasteKeys(j, io).then((r) => {
          const x = xJob(id); if (!x.j || x.j.phase !== 'pasting') return;
          x.j.note = r.ok ? '붙여넣음 — ② 플러그인이 붙은 화면을 제자리에 놓는 중' : `자동 키 누르기 실패(${r.msg}) — 3분 안에 ${j.from.name || '①'}에서 옮길 화면을 골라 ${CV[0]}, ${j.to.name || '②'}에서 빈 곳을 클릭하고 ${CV[1]}를 직접 누르세요`;
          x.j.updatedAt = core.now(); xSave(x.jj);
          // 키는 눌렀는데 25초가 지나도 놓기가 끝나지 않으면: 3분을 다 기다리지 않고 사람이 할 일을 알린다
          const said = x.j.note;
          if (r.ok) setTimeout(() => { try { const y = xJob(id); if (!y.j || y.j.phase !== 'pasting' || y.j.status !== '진행 중' || y.j.note !== said) return; y.j.note = `붙은 화면을 기다리는 중 — ${j.to.name || '②'}에 화면이 보이지 않으면 빈 곳을 클릭하고 ${CV[1]}를 한 번 누르세요(보이면 그대로 두세요)`; y.j.updatedAt = core.now(); xSave(y.jj); } catch (e) {} }, 25000).unref();
        }).catch(() => {});
        return { ok: true, job: j };
      }
      // 플러그인 없이(Claude가 부름): 화면마다 복사 · 붙여넣기 키를 누르고 끝나면 phase place
      case 'keys': {
        if (!j.claude || j.phase !== 'claude' || nn(j.status) !== '진행 중') throw new Error(`붙여넣기를 시작할 단계가 아닙니다: ${id} (${nn(j.status)} · ${nn(j.phase)})`);
        const okId = (v) => /^\d+:\d+$/.test(nn(v));
        if (!Array.isArray(b.before)) throw new Error('받는 파일을 먼저 읽어야 합니다(before): ' + id);
        j.info = { src: core.arr(b.src).filter((x) => x && okId(x.from) && j.from.nodeIds.includes(x.from)).map((x) => Object.assign({ from: x.from, name: nn(x.name).slice(0, 120) }, xWhere(x), xGoalsIn(x.goals))), before: b.before.map(nn).filter(okId).slice(0, 2000) };
        const names = core.arr(j.from.names), total = j.from.nodeIds.length, say = (n) => `붙여넣는 중 ${n} / ${total} — 플러그인이 꺼져 있어 이 PC가 화면을 하나씩 복사합니다. 화면에 「옮기는 중」 안내가 있는 동안에는 키보드 · 마우스를 쓰지 마세요`;
        j.frames = j.from.nodeIds.map((n, i) => ({ from: n, name: nn(names[i]), hash: '' })); j.phase = 'keying'; j.note = say(0); j.updatedAt = now; xSave(jj);
        const alive = () => { const x = xJob(id).j; return !!x && x.phase === 'keying' && x.status === '진행 중'; };
        (async () => {
          const s = h.winState ? await h.winState() : null;
          const r = await h.pasteNoPlug(j, alive, (p) => { const x = xJob(id); if (x.j && x.j.phase === 'keying') { x.j.note = say(p.length); x.j.pasted = p.slice(); x.j.updatedAt = core.now(); xSave(x.jj); } });
          if (h.restoreWin) h.restoreWin(s, r.pasted.length ? 'place' : '').catch(() => {});
          const x = xJob(id); if (!x.j || x.j.phase !== 'keying') return;
          x.j.pasted = r.pasted; x.j.keyMsg = r.ok ? '' : r.msg; x.j.updatedAt = core.now();
          if (r.pasted.length) { x.j.phase = 'place'; x.j.note = `${r.pasted.length}개 붙여넣음 — Claude가 자리를 잡는 중(잠깐 한곳에 겹쳐 보입니다. 되돌리지 마세요)` + (r.ok ? '' : `(나머지 ${total - r.pasted.length}개는 못 옮김: ${r.msg})`); }
          else { x.j.status = '실패'; x.j.phase = 'done'; x.j.note = `옮기지 못했습니다(${r.msg}) — 두 파일을 Figma 데스크톱에서 열어 두고 다시 옮기거나, 플러그인을 켜고 옮기세요`; }
          xSave(x.jj);
        })().catch((e) => { const x = xJob(id); if (x.j && x.j.phase === 'keying') { x.j.status = '실패'; x.j.phase = 'done'; x.j.note = '옮기지 못했습니다: ' + e.message; x.j.updatedAt = core.now(); xSave(x.jj); } });
        return { ok: true, job: j };
      }
      // 키를 누르기 직전 플러그인의 답: ①은 탭이 앞에 온 뒤 화면을 다시 골랐음(selAt), ②는 선택을 비우고 붙을 자리를 준비했음(prepAt)
      case 'ack': {
        if (j.mode !== 'paste' || j.phase !== 'pasting') throw new Error('붙여넣는 중인 작업이 아닙니다: ' + id);
        if (nn(b.field) === 'selAt' && nn(b.v) === nn(j.copyReq)) j.selAt = nn(b.v);
        else if (nn(b.field) === 'prepAt' && nn(b.v) === nn(j.pasteReq)) j.prepAt = nn(b.v);
        else return { ok: true, job: j };
        j.updatedAt = now; xSave(jj); return { ok: true, job: j };
      }
      case 'done': {
        if (!((j.phase === 'build' || j.phase === 'pasting' || (j.claude && j.phase === 'place')) && nn(j.status) === '진행 중')) throw new Error(`만들기 중인 작업이 아닙니다: ${id} (${nn(j.status)})`);
        const made = core.arr(b.made).filter((m) => m && /^\d+:\d+$/.test(nn(m.to)));
        const kept = core.arr(b.kept).map(nn), amb = core.arr(b.amb).map(nn);   // amb: 다시 켜지 않은 예전 플러그인만 보낸다
        // 멈춘 화면(2026-12-24): 바꿀 후보를 고르지 못해 옮기지 않음 - 후보 ID를 작업 · 메모에 남긴다
        const stop = core.arr(b.stop).filter((x) => x && /^\d+:\d+$/.test(nn(x.from))).slice(0, 200).map((x) => ({ from: nn(x.from), name: nn(x.name).slice(0, 120), ids: core.arr(x.ids).map(nn).filter((v) => /^\d+:\d+$/.test(v)).slice(0, 20) }));
        const stopNote = stop.length ? `어느 화면과 바꿀지 알 수 없어 옮기지 않은 것 ${stop.length}개(${stop.slice(0, 5).map((x) => `${x.name} - 받는 쪽 후보 ${x.ids.join(', ')}`).join(' / ')}${stop.length > 5 ? ' …' : ''})` : '';
        if (stop.length) j.stop = stop;
        b.note = [stopNote, nn(b.note), xLinkNote(b.links), made.some((m) => !m.replaced) ? ({ same: '새 화면은 원본과 같은 위치에 놓음', near: '새 화면은 바꿔 끼운 화면 옆 원래 배치대로 놓음', below: '원본 위치에 다른 화면이 있어 새 화면은 기존 내용 아래에 놓음' })[nn(b.place)] || '' : '', amb.length ? '같은 이름이 여럿이라 어느 것과 바꿀지 알 수 없어 새로 놓은 것 ' + amb.length + '개(' + amb.slice(0, 5).join(', ') + ')' : '', kept.length ? '예전에 옮긴 화면인지 확실하지 않아 그대로 둔 것 ' + kept.length + '개(' + kept.slice(0, 5).join(', ') + ')' : ''].filter(Boolean).join(' · ');
        if (j.claude) {
          const miss = core.arr(b.missing).map(nn), n = j.from.nodeIds.length - core.arr(j.pasted).length;
          b.note = [b.note, miss.length ? '붙은 화면을 찾지 못한 것 ' + miss.length + '개(' + miss.slice(0, 5).join(', ') + ')' : '', n > 0 ? '못 옮긴 것 ' + n + '개(' + nn(j.keyMsg) + ')' : ''].filter(Boolean).join(' · ');
          if (!made.length && !stop.length) { j.status = '실패'; j.phase = 'done'; j.note = '붙여넣기 키는 눌렀지만 받는 작업 페이지에서 화면을 찾지 못했습니다 — 받는 파일을 확인한 뒤 다시 옮기세요'; j.updatedAt = now; closeXfer(j, now); xSave(jj); return { ok: true, job: j }; }
        }
        if (!made.length && stop.length) {   // 모두 멈춤: 바뀐 것이 없다
          j.status = '실패'; j.phase = 'done'; j.made = []; j.note = nn(b.note).slice(0, 900); j.updatedAt = now; closeXfer(j, now);
          for (const f of core.arr(j.frames).concat(core.arr(j.info && j.info.src))) if (f) delete f.goals;
          xSave(jj); if (j.mode === 'paste' && j.restore && h.restoreWin) h.restoreWin(j.restore).catch(() => {});
          return { ok: true, job: j };
        }
        // 기록: 보내는 프레임 → 받는 프레임 · 해시(다음에 바뀐 것만 옮기기)
        const rec = xRecRead(j.to.key); const ri = core.arr(rec.items).filter(Boolean);
        for (const m of made) {
          const o = ri.find((x) => x.from && x.from.key === j.from.key && x.from.node === nn(m.from));
          const it = { from: { key: j.from.key, node: nn(m.from), name: nn(m.name), page: j.from.page }, to: { node: nn(m.to) }, hash: nn(m.hash), at: now, by: nn(j.by), job: id };
          if (o) Object.assign(o, it); else ri.push(it);
        }
        xRecWrite(j.to.key, { items: ri });
        try { addCatalogFrames(j.to.key, j.to.page, made.map((m) => ({ nodeId: nn(m.to), name: nn(m.name) }))); } catch (e) {}
        j.status = '완료'; j.phase = 'done'; j.updatedAt = now; j.made = made.map((m) => ({ nodeId: nn(m.to), name: nn(m.name), replaced: !!m.replaced }));
        closeXfer(j, now);
        const nNew = made.filter((m) => !m.replaced).length, nRep = made.length - nNew;
        j.note = (j.mode === 'paste' ? '복사해 옮김' : '옮김') + `: 새로 ${nNew}개` + (nRep ? ` · 바꿔 끼움 ${nRep}개` : '') + (nn(b.note) ? ' — ' + nn(b.note).slice(0, 900) : '');
        for (const f of core.arr(j.frames).concat(core.arr(j.info && j.info.src))) if (f) delete f.goals;   // 다 쓴 링크 정보는 작업 목록에 남기지 않는다
        xSave(jj);
        try { fs.rmSync(path.join(xDir, id), { recursive: true, force: true }); } catch (e) {}
        if (j.mode === 'paste' && j.restore && h.restoreWin) h.restoreWin(j.restore).catch(() => {});   // 옮기기 전 창 상태로
        return { ok: true, job: j };
      }
      // 비교 앞 단계(phase scan, 2026-11-17): ② 플러그인이 ② 작업 페이지 화면 해시를 보낸다 → ① 화면 중 기록이 없고 이름이 같은 것을 확인 대상에 더해 ①로 넘긴다
      case 'scan': {
        if (j.phase !== 'scan') throw new Error('② 화면 읽기 단계가 아닙니다: ' + id);
        // ② 작업 페이지 화면마다 내용 확인값(sig: 크기 · 레이어 수 · 글자 · 컴포넌트 이름 — 파일이 달라도 같게 나옴). rec = 이미 기록이 있는 ② 화면
        const scan = core.arr(b.frames).filter((x) => x && /^\d+:\d+$/.test(nn(x.node))).slice(0, 1000).map((x) => ({ node: nn(x.node), name: nn(x.name).trim(), sig: nn(x.sig), rec: x.rec ? 1 : 0, ps: x.ps == null ? null : nn(x.ps).trim() }));   // ps: 들어 있는 섹션 이름(페이지 바로 아래면 빈 글. null = 다시 켜지 않은 예전 플러그인)
        const recFrom = new Set(core.arr(xRecRead(j.to.key).items).filter((x) => x && x.from && x.from.key === j.from.key).map((x) => x.from.node));
        const names = new Set(scan.filter((x) => !x.rec).map((x) => x.name).filter(Boolean)), cat = core.readJson(path.join(h.projDir(j.from.key), 'catalog.json')) || {};
        const pg = core.arr(cat.pages).find((p) => p && p.id === j.from.pageId) || core.arr(cat.pages).find((p) => p && p.editable) || {};
        // 짝 후보: 기록이 없는 ① 화면 중 ②에 같은 이름이 있는 것(이름은 후보를 줄이는 데만 쓰고, 짝은 내용 확인값이 같아야 짓는다)
        const cands = core.arr(pg.frames).filter((f) => f && names.has(nn(f[1]).trim()) && !recFrom.has(f[0]) && !(f[7] && recFrom.has(f[7]))).map((f) => ({ node: f[0], name: nn(f[1]).trim(), ps: f[7] ? nn(f[6]).split(' › ').pop().trim() : '' })).slice(0, 1000);
        j.scan = scan; j.cands = cands; j.scanned = 1;   // ②를 읽었음(화면이 0개여도 — 「못 읽음」과 구분, 2026-11-20)
        // 짝 후보도 ①에서 확인값을 내게 넣는다(2026-12-04 — 이 줄이 위 주석 끝에 붙어 실행되지 않아, 손으로 옮긴 화면이 짝으로 잡히지 않았다)
        j.from.nodeIds = [...new Set(core.arr(j.from.nodeIds).concat(cands.map((x) => x.node)))].slice(0, 1000);
        j.phase = 'check'; j.fileKey = j.from.key; j.status = '대기'; j.takenBy = ''; j.updatedAt = now;
        j.note = `② 화면 ${scan.length}개 읽음 — ${j.from.name || '보내는 파일'}에서 확인 대기(Figma에서 열고 플러그인 켜기)`;
        xSave(jj); return { ok: true, job: j };
      }
      // 비교 「바뀐 것 확인」(phase check): ① 플러그인이 대상 화면의 해시(hash, 옮기기용) · 내용 확인값(sig)을 보낸다(옮기지 않음)
      //  ②를 읽었으면(scan) ① 기준으로 ②의 지금 내용과 바로 비교한다: 옮긴 화면마다 ② 쪽 sig가 ①과 같으면 같음, 다르면 바뀜, ②에 없으면 없어짐.
      //  ②를 못 읽었으면 예전처럼 ①의 지금 해시와 옮길 때 해시를 비교한다
      case 'check': {
        if (j.phase !== 'check') throw new Error('비교 확인 작업이 아닙니다: ' + id);
        const rec = core.arr(xRecRead(j.to.key).items).filter((x) => x && x.from && x.from.key === j.from.key), recOf = {};
        for (const x of rec) recOf[x.from.node] = x;
        const items = core.arr(b.frames).filter((x) => x && /^\d+:\d+$/.test(nn(x.from))).map((x) => ({ from: nn(x.from), hash: nn(x.hash), sig: nn(x.sig), gone: !!x.gone, err: x.err ? nn(x.err).slice(0, 120) : '' }));   // err: 그 화면만 Figma 연결이 늦어 확인 못 함(2026-11-18)
        const scan = core.arr(j.scan), sigOf = {}; for (const x of scan) sigOf[x.node] = x.sig;
        const direct = !!j.scanned || scan.length > 0;   // ②를 직접 읽었으면(0개여도) ② 기준으로 판정
        // 짝 짓기: 기록이 없던 ① 화면과 내용 확인값이 같은 ② 화면 → 옮긴 것으로 기록(Figma에서 직접 복사해 옮긴 화면도 「옮김」). 이름만 같으면 짓지 않는다
        let found = 0;
        if (core.arr(j.cands).length && scan.length) {
          const nameOf = {}; for (const c of j.cands) nameOf[c.node] = c.name;
          const used = new Set(rec.map((x) => x.to && x.to.node)), pairs = [];
          for (const x of items) {
            if (x.gone || x.err || !x.sig || nameOf[x.from] == null || recOf[x.from]) continue;
            const s2 = scan.find((y) => !y.rec && !used.has(y.node) && y.sig === x.sig) || scan.find((y) => !y.rec && y.sig === x.sig);   // ①에 똑같은 화면이 둘이면 같은 ② 화면과 짝
            if (s2) { used.add(s2.node); pairs.push({ from: x.from, to: s2, hash: x.hash }); }
          }
          if (pairs.length) {
            const all = core.arr(xRecRead(j.to.key).items).filter(Boolean);
            for (const p of pairs) { const it = { from: { key: j.from.key, node: p.from, name: nameOf[p.from], page: j.from.page }, to: { node: p.to.node }, hash: p.hash, at: now, by: nn(j.by), job: id }; all.push(it); rec.push(it); recOf[p.from] = it; }
            xRecWrite(j.to.key, { items: all }); found = pairs.length;
          }
        }
        // 이름만 같은 화면(2026-12-23): 옮긴 것으로 보지는 않지만, 양쪽에 그 이름이 하나씩뿐이면 「받는 쪽에 같은 이름 · 다름」으로 알려 준다(사람이 바꿔 끼울지 고른다)
        //  부모(페이지 바로 아래 · 같은 이름 섹션 안)도 맞춘다(2026-12-24, 놓는 규칙 xKin과 같게) - 이름이 같은 기획서 · 디자인을 서로 짝짓지 않게
        const named = [];
        if (scan.length) {
          const par = scan.every((x) => x.ps != null), nk = (x) => par ? nn(x.ps) + '\u0001' + x.name : x.name, cnt = (a) => { const m = {}; for (const x of a) m[nk(x)] = (m[nk(x)] || 0) + 1; return m; }, cn = cnt(core.arr(j.cands)), sn = cnt(scan), taken = new Set(rec.map((x) => x.to && x.to.node));
          for (const x of core.arr(j.cands)) if (!recOf[x.node] && cn[nk(x)] === 1 && sn[nk(x)] === 1) { const s2 = scan.find((y) => nk(y) === nk(x)); if (s2 && !s2.rec && !taken.has(s2.node)) named.push({ from: x.node, to: s2.node, why: sigWhy((items.find((y) => y.from === x.node) || {}).sig, s2.sig) }); }
        }
        // 옮긴 화면마다 상태(st): same · changed · gone2(②에 없음) · gone(①에 없음)
        for (const x of items) {
          const r = recOf[x.from]; if (!r) continue;
          if (x.err) x.st = 'unk';   // 확인 못 한 화면은 「확인 전」 그대로(다음 확인 때 다시)
          else if (x.gone) x.st = 'gone';
          else if (direct) { const s2 = sigOf[r.to && r.to.node]; x.st = s2 == null ? 'gone2' : s2 === x.sig ? 'same' : 'changed'; x.by2 = 1; if (x.st === 'changed') x.why = sigWhy(x.sig, s2); }
          else x.st = !r.hash ? 'unk' : r.hash === x.hash ? 'same' : 'changed';   // 토큰 비교로 지은 짝은 옮길 때 해시가 없다
        }
        // ②를 직접 읽어 ②에 없다고 확인된 화면(gone2)은 옮긴 기록을 지운다 → 비교 창에서 「안 옮김」(2026-11-20 — 「②에서 없어짐」으로 남겨 두지 않는다).
        //  다시 옮기면 새로 붙는다(바꿔 끼울 ② 화면이 없으므로)
        const drop = items.filter((x) => x.st === 'gone2' && recOf[x.from]);
        if (drop.length) {
          const dropKey = new Set(drop.map((x) => x.from + '>' + nn(recOf[x.from].to && recOf[x.from].to.node)));
          const keep = core.arr(xRecRead(j.to.key).items).filter((x) => !(x && x.from && x.from.key === j.from.key && dropKey.has(x.from.node + '>' + nn(x.to && x.to.node))));
          xRecWrite(j.to.key, { items: keep });
          for (const x of drop) delete recOf[x.from];
        }
        delete j.scan; delete j.cands; delete j.scanned; delete j.noTok;
        const mine = items.filter((x) => recOf[x.from]);
        const changed = mine.filter((x) => x.st === 'changed').length, gone = mine.filter((x) => x.st === 'gone').length, gone2 = drop.length;
        j.compare = { at: now, items: mine, named, changed, gone, gone2, direct: direct ? 1 : 0 }; j.status = '완료'; j.phase = 'done'; j.updatedAt = now;
        j.note = `바뀐 것 확인: 옮긴 화면 ${mine.length}개 중 ${direct ? '②가 ①과 다름' : '옮긴 뒤 바뀜'} ${changed}개` + (found ? ` (기록에 없던 옮긴 화면 ${found}개 찾음)` : '') + (mine.some((x) => x.err) ? ` · Figma 연결이 늦어 확인 못 함 ${mine.filter((x) => x.err).length}개(다음 확인 때 다시)` : '') + (gone2 ? ` · ②에 없어 「안 옮김」으로 돌림 ${gone2}개` : '') + (gone ? ` · ①에서 없어짐 ${gone}개` : '');
        xSave(jj); return { ok: true, job: j };
      }
      // 끝난 작업(완료 · 실패)은 바꾸지 않는다 — 늦게 온 실패가 「완료」를 덮지 않게(2026-11-17)
      case 'fail': { if (!['대기', '진행 중'].includes(nn(j.status))) return { ok: true, job: j }; try { fs.rmSync(path.join(xDir, id), { recursive: true, force: true }); } catch (e) {} j.status = '실패'; j.note = nn(b.note).slice(0, 500) || '옮기지 못함'; j.updatedAt = now; xSave(jj); if (j.mode === 'paste' && j.restore && h.restoreWin) h.restoreWin(j.restore).catch(() => {}); return { ok: true, job: j }; }
      default: throw new Error('알 수 없는 action: ' + nn(b.action));
    }
  }

  // ── 프로젝트(Ensure-Proj · Save-Proj · Set-EditablePage) ──
  function saveProj(p) { core.writeJson(path.join(h.projDir(p.key), 'project.json'), p); }
  function ensureProj(k, link) {
    let p = h.readProj(k);
    if (!p) { p = { key: k, name: '', link: nn(link), editablePageId: '', editablePageName: '', uxGuideLink: '', createdAt: core.now() }; saveProj(p); }
    else if (link && !p.link) { p.link = nn(link); saveProj(p); }
    return p;
  }
  // 작업 링크의 노드가 있는 페이지를 수정 가능 페이지로(catalog.json은 배열 모양이 바뀌지 않게 글자만 고친다)
  function setEditablePage(k, url) {
    const m = /[?&]node-id=(\d+)[-:](\d+)/.exec(nn(url)); if (!m) return false;
    const nid = m[1] + ':' + m[2], cf = path.join(h.projDir(k), 'catalog.json'); let txt = core.readText(cf); if (txt == null) return false;
    let cat; try { cat = JSON.parse(txt); } catch (e) { return false; }
    let pg = core.arr(cat.pages).find((x) => x.id === nid);
    if (!pg) pg = core.arr(cat.pages).find((x) => core.arr(x.frames).some((f) => f && f[0] === nid));
    if (!pg) return false;
    const esc = String(pg.id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    txt = txt.replace(/("editable"\s*:\s*)true/g, '$1false');
    txt = txt.replace(new RegExp('("id"\\s*:\\s*"' + esc + '"(?:(?!"id"\\s*:)[\\s\\S])*?"editable"\\s*:\\s*)false'), '$1true');
    txt = txt.replace(/("editablePageId"\s*:\s*)"[^"]*"/, '$1"' + pg.id + '"');
    core.writeText(cf, txt);
    const p = h.readProj(k); if (p) { p.editablePageId = String(pg.id); p.editablePageName = String(pg.name); saveProj(p); }
    return true;
  }
  /* 작업 페이지가 Figma에서 지워졌을 때(2026-12-23): 예전에는 지워진 페이지의 번호 · 이름 · 링크를 계속 들고 있어, 새 페이지(팀 링크)로 넘어가지 못하고 플러그인이 Check로 남았다.
     새로 받은 목록(페이지 전체)에 지금 작업 페이지가 없으면 → 플러그인이 찾은 페이지(want) · 팀 링크의 페이지로 바꾸고, 그것도 없으면 비워 사람이 고르게 한다 */
  const nodeUrl = (u, id) => { const n = id.replace(':', '-'); u = nn(u); return /[?&]node-id=[^&#]*/.test(u) ? u.replace(/([?&]node-id=)[^&#]*/g, '$1' + n) : u.replace(/#.*$/, '') + (u.includes('?') ? '&' : '?') + 'node-id=' + n; };
  function fixGonePage(k, want) {
    const p = h.readProj(k), cat = core.readJson(path.join(h.projDir(k), 'catalog.json')), pages = core.arr(cat && cat.pages);
    if (!p || !p.editablePageId || !pages.length || pages.some((x) => x && x.id === p.editablePageId)) return;
    const base = /figma\.com\/(?:design|file|proto)\//.test(nn(p.link)) ? p.link : `https://www.figma.com/design/${k}/file`;
    let team = ''; try { for (const t of core.teamIds()) { const x = core.readTeamProjects(t).find((y) => y.key === k); if (x && x.link) { team = x.link; break; } } } catch (e) {}
    let neu = '';
    if (/^\d+:\d+$/.test(nn(want)) && pages.some((x) => x && x.id === want)) neu = nodeUrl(base, want);
    else if (team && setEditablePage(k, team)) neu = team;
    const gone = p.editablePageName;
    if (neu && setEditablePage(k, neu)) {
      const p2 = h.readProj(k); p2.link = neu; if (team) p2.teamLink = team; saveProj(p2);
      const s = core.readSetup(); if (h.keyOf(s.figmaUrl) === k) { s.figmaUrl = neu; s.updatedAt = core.now(); core.writeJson(C.setupFile, s); }
      console.log(`  [${core.now()}] 지워진 작업 페이지 「${gone}」 → 「${p2.editablePageName}」`);
    } else { p.editablePageId = ''; p.editablePageName = ''; saveProj(p); console.log(`  [${core.now()}] 작업 페이지 「${gone}」이 Figma에서 지워짐 - 다시 골라야 함`); }
  }
  Object.assign(h, { saveProj, ensureProj, setEditablePage, fixGonePage });
  on('POST', '/api/projects', async ({ req, body }) => {
    const origin = req.headers.origin; if (origin && origin !== `http://localhost:${C.port}`) throw new Error('허용되지 않은 요청입니다.');
    const b = await body();
    if (b.action === 'add') {
      const k = h.keyOf(b.link); if (!h.testKey(k)) throw new Error('Figma 파일 링크가 아닙니다.');
      const p = ensureProj(k, nn(b.link)); if (p.link) setEditablePage(k, p.link);
      return { ok: true, project: h.readProj(k) };
    }
    if (b.action === 'editable') {
      const k = nn(b.key), pgId = nn(b.pageId);
      if (!h.testKey(k)) throw new Error('잘못된 파일 키입니다.');
      if (!/^\d+:\d+$/.test(pgId)) throw new Error('잘못된 페이지 id입니다.');
      const p = ensureProj(k, ''), nid = pgId.replace(':', '-'), old = nn(p.link); let neu;
      if (/figma\.com\/(?:design|file|proto)\//.test(old)) {
        if (/[?&]node-id=[^&#]*/.test(old)) neu = old.replace(/([?&]node-id=)[^&#]*/g, '$1' + nid);
        else if (old.includes('?')) neu = old.replace(/#.*$/, '') + '&node-id=' + nid;
        else neu = old.replace(/#.*$/, '') + '?node-id=' + nid;
      } else neu = `https://www.figma.com/design/${k}/file?node-id=${nid}`;
      if (!setEditablePage(k, neu)) throw new Error('프레임 목록에서 그 페이지를 찾지 못했습니다.');
      const p2 = h.readProj(k); p2.link = neu; saveProj(p2);
      const s = core.readSetup();
      if (h.keyOf(s.figmaUrl) === k) { s.figmaUrl = neu; s.updatedAt = core.now(); core.writeJson(C.setupFile, s); }
      return { ok: true, project: h.readProj(k) };
    }
    // 프로젝트 지우기(2026-11-12): 이 PC의 등록만 지운다(Figma 파일은 그대로). projects/_trash/{시각}_{key}로 옮겨 되살릴 수 있게.
    // 시작 안내 작업 링크의 파일은 지울 수 없다(시작 안내 3단계에서 링크를 바꾼 뒤 지운다)
    if (b.action === 'delete') {
      const k = nn(b.key); if (!h.testKey(k)) throw new Error('잘못된 파일 키입니다.');
      const src = path.join(C.projRoot, k); if (!core.exists(src)) throw new Error('등록된 프로젝트가 아닙니다.');
      if (h.keyOf(core.readSetup().figmaUrl) === k) throw new Error('시작 안내의 작업 링크 파일이라 지울 수 없습니다. 시작 안내 3단계에서 링크를 바꾼 뒤 지우세요.');
      const d = new Date(), p2 = (x) => String(x).padStart(2, '0');
      const tr = path.join(C.projRoot, '_trash'); fs.mkdirSync(tr, { recursive: true });
      fs.renameSync(src, path.join(tr, `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}_${k}`));
      return { ok: true };
    }
    throw new Error('알 수 없는 작업입니다.');
  });

  // ── POST /api/catalog: 프레임 목록(플러그인 · Claude). 받은 JSON 글을 그대로 두고 저장 시각만 앞에 붙인다 ──
  on('POST', '/api/catalog', async ({ raw }) => {
    const txt = (await raw()).toString('utf8').replace(/^﻿/, '').trim();
    let b; try { b = JSON.parse(txt); } catch (e) { throw new Error('잘못된 요청 형식입니다.'); }
    const key = nn(b.fileKey); if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
    // 화면들이 pages · frames를 배열로 보고 개수를 그대로 그린다 - 배열이 아닌 것은 받지 않는다(2026-12-24, 보안 점검 8번 F13)
    if (!txt.startsWith('{') || !Array.isArray(b.pages) || !b.pages.every((x) => x && typeof x === 'object' && (x.frames == null || (Array.isArray(x.frames) && x.frames.every(Array.isArray))))) throw new Error('프레임 목록 형식이 아닙니다.');
    const p = ensureProj(key, '');
    core.writeText(path.join(h.projDir(key), 'catalog.json'), '{"savedAt":"' + core.now() + '",' + txt.slice(1));
    if (b.fileName) { p.name = nn(b.fileName); core.syncTeamProjName(key, p.name); }
    saveProj(p);
    const ep = core.arr(b.pages).find((x) => x && x.id === nn(b.editablePageId));
    if (!setEditablePage(key, p.link) && ep && (!p.editablePageId || p.editablePageId === ep.id)) { p.editablePageId = ep.id; p.editablePageName = nn(ep.name); saveProj(p); }
    fixGonePage(key, ep ? ep.id : '');
    return { ok: true, fileKey: key };
  });

  // ── POST /api/shots: 프레임 캡처 저장(PNG · JPG). editAt = Figma에서 고쳐 플러그인이 올린 캡처(edit:true)의 시각 ──
  on('POST', '/api/shots', async ({ body }) => {
    const b = await body();
    let key = nn(b.fileKey); if (!key) key = h.workKey();
    if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
    const nid = nn(b.nodeId); if (!/^\d+:\d+$/.test(nid)) throw new Error('잘못된 nodeId: ' + nid);
    const bytes = Buffer.from(nn(b.png), 'base64');
    let ext = ''; if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50) ext = 'png'; else if (bytes.length >= 4 && bytes[0] === 0xFF && bytes[1] === 0xD8) ext = 'jpg';
    if (!ext) throw new Error('PNG · JPG 이미지가 아닙니다.');
    ensureProj(key, '');
    const dir = path.join(h.projDir(key), 'shots'); fs.mkdirSync(dir, { recursive: true });
    const base = nid.replace(':', '-');
    for (const x of ['png', 'jpg']) if (x !== ext) core.rmGlob(dir, (n) => n === base + '.' + x);
    fs.writeFileSync(path.join(dir, base + '.' + ext), bytes);
    const mf = path.join(h.projDir(key), 'shots_meta.json'); const meta = core.readJson(mf) || {};
    const prev = meta[nid] && meta[nid].editAt ? String(meta[nid].editAt) : '';
    meta[nid] = { at: core.now(), w: parseInt(b.w, 10) || 0, h: parseInt(b.h, 10) || 0, by: nn(b.by), name: nn(b.name), ext, editAt: b.edit === true ? core.now() : prev };
    core.writeJson(mf, meta);
    return { ok: true, fileKey: key, nodeId: nid, bytes: bytes.length, ext };
  });

  // 지금 로그인한 사람 이름(Me-Name)
  const meName = () => { const u = core.currentUser(); return u ? nn(u.name) : nn(core.readSetup().user); };
  /* 수정본 이름(2026-11-27): 초 단위 시각 + PC라, 한 초에 여러 파일을 저장하면 이름이 같아 앞 수정본의 기록(json)이 덮어써졌다(11-26 21:40 작업규칙 6개 중 4개 이력 빠짐).
     이미 있으면 뒤에 -2, -3을 붙인다(…_brex-01-2) */
  const revName = (rd) => { const b = stamp() + '_' + C.pcSlug; let r = b, k = 1; while (core.exists(path.join(rd, r + '.json')) || core.exists(path.join(rd, r)) || core.exists(path.join(rd, r + '.md'))) r = b + '-' + (++k); return r; };
  const stamp = () => { const d = new Date(), p = (x) => String(x).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; };
  // 문서 ID: 영문 · 숫자뿐 아니라 알아보기 쉬운 한글 이름도(2026-11-13, 예 「작업규칙_STAgora-작업규칙」). _ 로 시작 · .. 은 안 됨
  const okId = (x) => GID_RE.test(nn(x));

  /* 폴더 선택 창(2026-12-08, 목차 [+ 항목 추가]의 [찾아보기…]): 윈도우 = 탐색기 모양 폴더 선택(IFileOpenDialog + 폴더만, 맨 앞 숨은 창을 주인으로),
     맥 = Finder 「폴더 선택」(osascript). 고른 폴더의 전체 경로, 취소 = null. 한 번에 하나만 */
  let picking = false;
  const PICK_CS = [
    'using System; using System.Runtime.InteropServices;',
    'public static class WbFolderPick {',
    '  [ComImport, Guid("DC1C5A9C-E88A-4dde-A5A1-60F82A20AEF7")] class FileOpenDialogRCW {}',
    '  [ComImport, Guid("43826D1E-E718-42EE-BC55-A1E261C37BFE"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]',
    '  interface IShellItem { void BindToHandler(IntPtr a, ref Guid b, ref Guid c, out IntPtr d); void GetParent(out IShellItem p); void GetDisplayName(uint sigdn, [MarshalAs(UnmanagedType.LPWStr)] out string name); void GetAttributes(uint m, out uint a); void Compare(IShellItem o, uint h, out int r); }',
    '  [ComImport, Guid("42f85136-db7e-439c-85f1-e4075d135fc8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]',
    '  interface IFileDialog { [PreserveSig] int Show(IntPtr parent); void SetFileTypes(uint c, IntPtr f); void SetFileTypeIndex(uint i); void GetFileTypeIndex(out uint i); void Advise(IntPtr p, out uint c); void Unadvise(uint c); void SetOptions(uint o); void GetOptions(out uint o); void SetDefaultFolder(IShellItem si); void SetFolder(IShellItem si); void GetFolder(out IShellItem si); void GetCurrentSelection(out IShellItem si); void SetFileName([MarshalAs(UnmanagedType.LPWStr)] string n); void GetFileName([MarshalAs(UnmanagedType.LPWStr)] out string n); void SetTitle([MarshalAs(UnmanagedType.LPWStr)] string t); void SetOkButtonLabel([MarshalAs(UnmanagedType.LPWStr)] string t); void SetFileNameLabel([MarshalAs(UnmanagedType.LPWStr)] string t); void GetResult(out IShellItem si); }',
    '  [DllImport("shell32.dll", CharSet = CharSet.Unicode, PreserveSig = false)] static extern void SHCreateItemFromParsingName(string path, IntPtr pbc, [MarshalAs(UnmanagedType.LPStruct)] Guid riid, out IShellItem item);',
    '  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h); [DllImport("user32.dll")] static extern void keybd_event(byte k, byte s, uint f, UIntPtr e);',
    // 서버(뒤에서 도는 프로그램)가 띄운 창은 앞으로 못 나와 브라우저 뒤에 숨을 수 있다 - Alt를 한 번 눌렀다 떼면 앞으로 가져올 수 있다(윈도우 앞 창 규칙)
    '  public static void Front(IntPtr h) { keybd_event(0x12, 0, 0, UIntPtr.Zero); keybd_event(0x12, 0, 2, UIntPtr.Zero); SetForegroundWindow(h); }',
    '  public static string Pick(IntPtr owner, string start, string title, string ok) {',
    '    Front(owner);',
    '    IFileDialog d = (IFileDialog)new FileOpenDialogRCW(); uint o; d.GetOptions(out o); d.SetOptions(o | 0x20 | 0x40);',
    '    if (!String.IsNullOrEmpty(start)) { try { IShellItem si; SHCreateItemFromParsingName(start, IntPtr.Zero, typeof(IShellItem).GUID, out si); d.SetFolder(si); } catch (Exception) {} }',
    '    d.SetTitle(title); d.SetOkButtonLabel(ok);',
    '    if (d.Show(owner) != 0) return null;',
    '    IShellItem r; d.GetResult(out r); string p; r.GetDisplayName(0x80058000, out p); return p;',
    '  }',
    '}'].join('\n');
  function pickFolder(start, title) {
    if (picking) return Promise.reject(new Error('폴더 선택 창이 이미 열려 있습니다. 작업 표시줄에서 그 창을 찾아 주세요.'));
    picking = true;
    return new Promise((resolve, reject) => {
      let cmd, args, env = Object.assign({}, process.env);
      if (process.platform === 'win32') {
        const ps = [
          '[Console]::OutputEncoding = [Text.Encoding]::UTF8',
          'Add-Type -AssemblyName System.Windows.Forms',
          'Add-Type -TypeDefinition $env:WB_CS',
          '$f = New-Object System.Windows.Forms.Form; $f.TopMost = $true; $f.ShowInTaskbar = $false; $f.FormBorderStyle = "None"; $f.Opacity = 0; $f.StartPosition = "CenterScreen"; $f.Width = 1; $f.Height = 1; $f.Show(); $f.Activate()',
          '$p = [WbFolderPick]::Pick($f.Handle, $env:WB_START, $env:WB_TITLE, $env:WB_OK); $f.Close()',
          'if ($p) { [Console]::Out.Write($p) }'].join('\n');
        cmd = 'powershell'; args = ['-NoProfile', '-NonInteractive', '-STA', '-EncodedCommand', Buffer.from(ps, 'utf16le').toString('base64')];
        Object.assign(env, { WB_CS: PICK_CS, WB_START: start || '', WB_TITLE: title, WB_OK: '이 폴더 선택' });
      } else if (process.platform === 'darwin') {
        cmd = '/usr/bin/osascript'; args = ['-e', 'on run argv', '-e', 'POSIX path of (choose folder with prompt (item 1 of argv) default location (POSIX file (item 2 of argv)))', '-e', 'end run', title, start || '/'];
      } else { picking = false; reject(new Error('이 PC에서는 폴더 선택 창을 열 수 없습니다. 경로를 직접 입력해 주세요.')); return; }
      const p = spawn(cmd, args, { env, windowsHide: false });
      let out = '', err = '';
      p.stdout.on('data', (d) => { out += d.toString('utf8'); }); p.stderr.on('data', (d) => { err += d.toString('utf8'); });
      const tm = setTimeout(() => { try { p.kill(); } catch (e) {} }, 15 * 60 * 1000);
      p.on('error', (e) => { clearTimeout(tm); picking = false; reject(new Error('폴더 선택 창을 열지 못했습니다: ' + e.message)); });
      p.on('close', (code) => {
        clearTimeout(tm); picking = false;
        const v = out.trim().replace(/[\\/]+$/, '');
        // PowerShell 오류는 끝 코드 0이어도 stderr(CLIXML <S S="Error">)로 온다 - 진행 표시(CLIXML Progress)는 오류 아님
        const ers = (err.match(/<S S="Error">([\s\S]*?)<\/S>/g) || []).map((x) => x.replace(/<[^>]+>/g, '').replace(/_x000D__x000A_/g, ' ')).join(' ').trim();
        if (v) resolve(v);
        else if (/-128/.test(err)) resolve(null);   // 맥 취소
        else if (ers || (code !== 0 && err.trim())) reject(new Error('폴더 선택 창을 열지 못했습니다.\n' + (ers || err.trim()).slice(0, 400)));
        else resolve(null);   // 취소
      });
    });
  }

  // ── POST /api/guides {action: import | save | apply} — UX 문서 ──
  on('POST', '/api/guides', async ({ req, body, browser, qTeam, T: T0 }) => {
    const b = await body(); let T = T0;
    // 기본 템플릿으로 새 문서 만들기(2026-11-18): docs/templates/ux-base/{kind}/를 지금 팀 UX 문서로 복사한다(Claude 없이 바로).
    //  폴더가 곧 목록인 문서(folderList)로 만들어 파일을 더하고 지울 수 있다. 이름은 「{카테고리}_{제목}」(다른 팀 새 문서와 같은 모양)
    if (b.action === 'template') {
      if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
      const kind = nn(b.kind), base = path.join(C.root, 'docs', 'templates', 'ux-base');
      const tj = core.readJson(path.join(base, 'templates.json')) || {}, tk = tj[kind];
      if (!tk || !core.exists(path.join(base, kind))) throw new Error('기본 템플릿이 없는 종류입니다: ' + kind);
      const title = nn(b.name).trim().slice(0, 60); if (!title) throw new Error('문서 이름을 입력해 주세요.');
      const gid = (tk.label.replace(/\s+/g, '') + '_' + title).replace(/[^\p{L}\p{N}_.()\-]+/gu, '-').replace(/-+/g, '-').replace(/^[-_.]+|[-.]+$/g, '').slice(0, 100);
      if (!okId(gid)) throw new Error('쓸 수 없는 이름입니다: ' + title);
      const d = path.join(T.guideRoot, gid);
      if (core.exists(d)) throw new Error('같은 이름의 문서가 이미 있습니다: ' + title);
      fs.mkdirSync(d, { recursive: true });
      const src = path.join(base, kind), names = fs.readdirSync(src).filter((n) => /\.(md|csv)$/i.test(n));
      for (const n of names) fs.copyFileSync(path.join(src, n), path.join(d, n));
      const order = core.arr(tk.order).filter((n) => names.includes(n)), at = core.now(), who = nn(b.by) || meName();
      const files = order.concat(names.filter((n) => !order.includes(n)).sort((x, y) => x.localeCompare(y, 'ko', { numeric: true })));
      const meta = { id: gid, kind, title, summary: nn(tk.summary), link: '', fileKey: '', fileName: '', scope: '기본 템플릿', frames: 0, sources: [], by: who,
        request: '기본 템플릿으로 시작', jobId: '', team: T.team, createdAt: at, updatedAt: at, format: 'files', filesDir: '', folderList: true, files, fromTemplate: { kind, at } };
      if (tk.titles) meta.titles = tk.titles;
      core.writeJson(path.join(d, 'meta.json'), meta);
      core.syncWant();
      return Object.assign({ created: gid }, h.readGuides(T));
    }
    if (b.action === 'import') {   // 다른 팀 문서 가져오기(지금 내용 · 수정본, 그 팀의 연관 항목 기록 빼고)
      if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
      const from = nn(b.from);
      if (!core.teamIds().includes(from)) throw new Error('팀을 찾지 못했습니다: ' + from);
      if (from === T.team) throw new Error('지금 보는 팀의 문서입니다. 다른 팀을 고르세요.');
      if (browser && core.authRequired() && !core.myTeams().includes(from)) throw new Error('소속된 팀의 문서만 가져올 수 있습니다.');
      const srcRoot = core.teamCtx(from).guideRoot;
      const ids = [...new Set(core.arr(b.ids).map(nn).filter(okId))];
      if (!ids.length) throw new Error('가져올 문서를 고르세요.');
      const done = [], skip = [], who = meName();
      for (const gid of ids) {
        const s = path.join(srcRoot, gid), d = path.join(T.guideRoot, gid);
        if (!core.exists(path.join(s, 'meta.json'))) { skip.push(gid + '(원본 없음)'); continue; }
        if (core.exists(d)) { skip.push(gid + '(이미 있음)'); continue; }
        if (!core.inHist(path.join(s, 'meta.json')) || !core.inHist(d)) { skip.push(gid + '(폴더가 링크)'); continue; }
        fs.mkdirSync(T.guideRoot, { recursive: true }); fs.cpSync(s, d, { recursive: true, filter: noLink });
        core.rmGlob(path.join(d, 'rev'), (x) => /\.check-.*\.json$/i.test(x));
        const m = core.readJson(path.join(d, 'meta.json'));
        for (const p of core.arr(m.files)) {
          if (!nn(p).startsWith('../') || /\.\.\/.*\.\./.test(nn(p))) continue;
          const rel = nn(p).slice(3), sf = path.join(srcRoot, rel), df = path.join(T.guideRoot, rel);
          try { if (/[\\\0]/.test(rel)) continue; if (core.plainIn(sf) && fs.statSync(sf).isFile() && !core.exists(df) && core.plainIn(df) && !path.relative(T.guideRoot, df).startsWith('..')) { fs.mkdirSync(path.dirname(df), { recursive: true }); fs.copyFileSync(sf, df); } } catch (e) {}
        }
        m.importedFrom = { team: from, id: gid, at: core.now(), by: who };
        core.writeJson(path.join(d, 'meta.json'), m);
        done.push(gid);
      }
      if (done.length) core.syncWant();
      return { ok: true, imported: done, skipped: skip };
    }
    // ── 직접 수정(2026-11-12): UX 문서 보기 화면의 [직접 수정] — 사람이 원문(마크다운 · CSV)을 고쳐 바로 저장한다 ──
    //  - 새 흐름 팀(그 팀 UX 문서 폴더에 work-rules.md가 있음, 예: CURECA)의 파일형 문서는 원본 파일에 바로 쓴다(수정본이 없는 파일만, 깃 기록으로 남음)
    //  - 그 밖(UX가이드 · STAgora 문서 · 수정본이 있는 파일)은 지금처럼 수정본(rev/)으로 남긴다
    //  - base(연 때의 글)가 지금 글과 다르면(그사이 다른 사람 · Claude가 고침) 저장하지 않는다
    //  - 저장하면 guide-edit 작업 기록을 「완료」(direct:true)로 남겨, 화면의 「연관 항목 찾기 요청」으로 이어진다
    /* 목차 편집(2026-12-08, UX_Guide [목차 편집]): 파일형 문서(layout files)의 항목 이름 · 순서 · 묶음 - meta.json만 바꾼다(파일 이름 · 위치 · 내용은 그대로).
       항목 = 파일 하나 또는 시트 묶음(@book:키). titles[항목] = 목차 이름(빈 값이면 지움), files = 순서, tocGroups = 묶음(fileGroups · bookGroups는 이것으로 바꾼다) */
    const tocDoc = (gid) => {
      if (!okId(gid) || !core.exists(path.join(T.guideRoot, gid, 'meta.json'))) throw new Error('문서를 찾지 못했습니다: ' + gid);
      const gm = core.readJson(path.join(T.guideRoot, gid, 'meta.json')) || {};
      if (gm.format !== 'files' || !/^(files|folders)$/.test(gm.layout || 'files') || gm.view === 'screens' || h.isStageDoc(T, gm)) throw new Error('이 문서는 목차를 고칠 수 없습니다.');
      const g = core.arr(h.readGuides(T).items).find((x) => x.id === gid) || {};
      const files = core.arr(g.files && g.files.length ? g.files : gm.files).map(String);
      const inB = {}; Object.keys(gm.books || {}).forEach((k) => { const bk = gm.books[k] || {}; if (bk.overview) inB[bk.overview] = k; Object.keys(bk.sheets || {}).forEach((p) => { inB[p] = k; }); Object.values(bk.formulas || {}).forEach((p) => { inB[p] = k; }); Object.values(bk.styles || {}).forEach((p) => { inB[p] = k; }); });
      const units = new Set(files.filter((p) => !inB[p] && p !== gm.overview)); Object.keys(gm.books || {}).forEach((k) => units.add('@book:' + k));
      return { gm, files, units };
    };
    const oneLine = (v, n) => nn(v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);
    if (b.action === 'toc') {
      if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
      const gid = nn(b.id), { gm, files, units } = tocDoc(gid), set = new Set(files);
      // 화면이 연 뒤 다른 곳(다른 PC · Claude · 다른 탭)에서 목차가 바뀌었으면 덮어쓰지 않는다. sig가 없거나 빈 값(예전 화면 · v0.37.0 화면)은 예전처럼
      if (nn(b.sig) && nn(b.sig) !== core.tocSig(gm)) throw new Error('다른 곳에서 이 문서의 목차가 바뀌었습니다. 새 목차를 다시 읽었으니 한 번 더 해 주세요.');
      const ord = core.arr(b.files).map(nn).filter((p, i, a) => set.has(p) && a.indexOf(p) === i);
      gm.files = ord.concat(files.filter((p) => !ord.includes(p)));
      const tt = Object.assign({}, gm.titles || {}), bt = (b.titles && typeof b.titles === 'object') ? b.titles : {};
      units.forEach((u) => { if (!Object.prototype.hasOwnProperty.call(bt, u)) return; const v = oneLine(bt[u], 80); if (v) tt[u] = v; else delete tt[u]; });
      if (Object.keys(tt).length) gm.titles = tt; else delete gm.titles;
      const used = new Set(), groups = [];
      core.arr(b.groups).slice(0, 100).forEach((x) => {
        const items = core.arr(x && x.items).map(nn).filter((u) => units.has(u) && !used.has(u)); if (!items.length) return;
        items.forEach((u) => used.add(u));
        const o = { title: oneLine(x.title, 80) || '묶음', items }; const st = oneLine(x.strip, 60); if (st) o.strip = st;
        const keep = core.arr(x.keep).map(nn).filter((p) => items.includes(p)); if (keep.length) o.keep = keep;
        if (x.lead === true && items.length > 1) o.lead = true;   // 첫 항목이 위 항목(목차에서 항목 아래로 끌어 넣은 것)
        groups.push(o);
      });
      delete gm.fileGroups; delete gm.bookGroups; if (groups.length) gm.tocGroups = groups; else delete gm.tocGroups;
      // 폴더 대분류형(정책서): 화면이 폴더 묶음을 그대로 보내므로 이제부터는 tocGroups로 그린다(groups · groupOrder는 예전 PC용으로 둔다 - 예전 PC는 fileGroups를 읽게 layout을 뺀다)
      if (gm.layout === 'folders') delete gm.layout;
      // 아직 업데이트하지 않은 PC도 묶음이 보이게: 파일만 든 묶음은 fileGroups, 시트 묶음만 든 묶음은 bookGroups로도 남긴다(새 화면은 tocGroups를 읽는다)
      const fg = groups.filter((g) => !g.lead && g.items.every((u) => !u.startsWith('@book:'))).map((g) => Object.assign({ title: g.title, files: g.items }, g.strip ? { strip: g.strip } : {}, g.keep ? { keep: g.keep } : {}));
      const bg = groups.filter((g) => !g.lead && g.items.every((u) => u.startsWith('@book:'))).map((g) => ({ title: g.title, books: g.items.map((u) => u.slice(6)), names: Object.fromEntries(g.items.map((u) => [u.slice(6), (gm.titles || {})[u] || (gm.books[u.slice(6)] || {}).title || u.slice(6)])) }));
      if (fg.length) gm.fileGroups = fg; if (bg.length) gm.bookGroups = bg;
      gm.updatedAt = core.now();
      core.writeJson(path.join(T.guideRoot, gid, 'meta.json'), gm);
      core.syncWant();
      return { ok: true };
    }
    /* 목차에 항목 더하기(2026-12-08): 빈 글(md, 맨 위 「# 이름」) · 빈 표(csv, 열 이름 한 줄) · 올린 md/csv 파일. 문서 원본 폴더(filesDir) 바로 아래에 새 파일로 만들고 목록 맨 끝 · 목차 이름에 넣는다 */
    /* 저장 위치로 고를 수 있는 폴더(2026-12-08): 문서 원본 폴더(filesDir) 아래 지금 있는 폴더(4단계까지, rev · images · _ · . 로 시작하는 폴더 뺌) + 항목 파일이 있는 폴더.
       dir = 원본 폴더 기준 경로(''=원본 폴더), n = 그 폴더의 항목 수(시트 묶음 파일 빼고) */
    function tocDirList(gid, gm, files) {
      const fdir = Object.prototype.hasOwnProperty.call(gm, 'filesDir') ? nn(gm.filesDir).replace(/\/+$/, '') : 'files';
      const base = path.join(T.guideRoot, gid, ...(fdir ? fdir.split('/') : [])), out = new Map([['', 0]]);
      const walk = (abs, rel, lv) => {
        let ents = []; try { ents = fs.readdirSync(abs, { withFileTypes: true }); } catch (e) { return; }
        ents.filter((e) => e.isDirectory() && !/^(rev|images|_.*|\..*|node_modules)$/i.test(e.name)).sort((a, c) => a.name.localeCompare(c.name)).forEach((e) => {
          const r = rel ? rel + '/' + e.name : e.name; if (!out.has(r)) out.set(r, 0); if (lv < 4) walk(path.join(abs, e.name), r, lv + 1);
        });
      };
      walk(base, '', 1);
      const inB = new Set(); Object.values(gm.books || {}).forEach((bk) => { bk = bk || {}; if (bk.overview) inB.add(bk.overview); Object.keys(bk.sheets || {}).forEach((p) => inB.add(p)); Object.values(bk.formulas || {}).forEach((p) => inB.add(p)); Object.values(bk.styles || {}).forEach((p) => inB.add(p)); });
      files.forEach((p) => { if (inB.has(p) || p === gm.overview) return; const d = p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : ''; out.set(d, (out.get(d) || 0) + 1); });
      // path = UX 문서 폴더(guideRoot) 기준 경로 - 화면의 저장 위치 칸이 이 모양을 쓴다
      return [...out].map(([dir, n]) => ({ dir, n, path: path.relative(path.resolve(T.guideRoot), path.resolve(base, ...(dir ? dir.split('/') : []))).split(path.sep).join('/') })).filter((x) => x.path && !x.path.startsWith('..'));
    }
    /* 저장 위치 [찾아보기…](2026-12-08): 이 PC의 폴더 선택 창(윈도우 탐색기 모양 · 맥 Finder)을 서버가 띄워 고른 폴더를 돌려준다.
       서버는 이 PC 안(127.0.0.1)에서만 열리므로 창은 화면을 보는 사람 앞에 뜬다. UX 문서 폴더(guideRoot) 안의 폴더만 받는다 */
    if (b.action === 'tocPick') {
      if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
      tocDoc(nn(b.id));
      const root = path.resolve(T.guideRoot);
      let start = path.resolve(root, ...nn(b.start).replace(/\\/g, '/').split('/').filter((x) => x && x !== '..' && x !== '.'));
      while (start !== root && start.startsWith(root) && !core.exists(start)) start = path.dirname(start);
      const picked = await pickFolder(start, '저장할 폴더 선택 - UX 문서 폴더 안');
      if (picked == null) return { ok: true, cancel: true };
      const rel = path.relative(root, path.resolve(picked));
      if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) throw new Error('UX 문서 폴더 안의 폴더만 고를 수 있습니다.\nUX 문서 폴더: ' + root + '\n고른 폴더: ' + picked);
      const relp = rel.split(path.sep).join('/');
      if (relp.split('/').some((x) => /^[._]/.test(x) || /^(rev|images|node_modules)$/i.test(x))) throw new Error('이 폴더에는 넣을 수 없습니다(rev · images · _ · . 로 시작하는 폴더): ' + relp);
      return { ok: true, path: relp };
    }
    if (b.action === 'tocDirs') {
      const gid = nn(b.id), { gm, files } = tocDoc(gid);
      const fdir = Object.prototype.hasOwnProperty.call(gm, 'filesDir') ? nn(gm.filesDir).replace(/\/+$/, '') : 'files';
      return { ok: true, root: gid + '/' + (fdir ? fdir + '/' : ''), dirs: tocDirList(gid, gm, files) };
    }
    if (b.action === 'tocAdd') {
      if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
      const gid = nn(b.id), { gm, files } = tocDoc(gid), kind = nn(b.kind), title = oneLine(b.name, 80);
      if (!title) throw new Error('항목 이름을 입력해 주세요.');
      let ext = '', buf = null;
      if (kind === 'file') {
        const tmp = nn(b.tmp); if (!/^[0-9a-f]{32}\.(md|csv)$/.test(tmp) || !core.exists(path.join(upTmp, tmp))) throw new Error('올린 파일을 찾지 못했습니다(md · csv만 넣을 수 있습니다).');
        ext = path.extname(tmp).slice(1); buf = fs.readFileSync(path.join(upTmp, tmp));
      } else if (kind === 'md') { ext = 'md'; buf = Buffer.from('# ' + title + '\n\n', 'utf8'); }
      else if (kind === 'csv') {
        const cols = core.arr(b.cols).map((c) => oneLine(c, 60)).filter(Boolean).slice(0, 60); if (!cols.length) throw new Error('열 이름을 하나 이상 입력해 주세요.');
        buf = Buffer.from(cols.map((c) => (/[",]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c)).join(',') + '\n', 'utf8'); ext = 'csv';
      } else throw new Error('항목 종류가 맞지 않습니다.');
      const fdir = Object.prototype.hasOwnProperty.call(gm, 'filesDir') ? nn(gm.filesDir).replace(/\/+$/, '') : 'files';
      /* 저장 폴더(문서 원본 폴더 기준): 지금 있는 폴더(tocDirs 목록 - 「../alert」처럼 항목이 쓰는 문서 밖 폴더 포함) 하나 또는 문서 폴더 아래 새 폴더 */
      const base = path.join(T.guideRoot, gid, ...(fdir ? fdir.split('/') : []));
      let sub = '', dir = '';
      if (b.path != null && nn(b.path).trim()) {
        /* path = UX 문서 폴더 기준 경로(화면에서 직접 입력하거나 지금 있는 폴더에서 고름, 없으면 새로 만든다) */
        const segs = nn(b.path).replace(/\\/g, '/').split('/').map((x) => x.trim()).filter(Boolean);
        if (!segs.length || segs.length > 8 || segs.some((x) => /^[._]/.test(x) || /^(rev|images|node_modules)$/i.test(x) || !/^[\p{L}\p{N}_. -]+$/u.test(x))) throw new Error('저장 위치가 맞지 않습니다: ' + nn(b.path) + '\n(폴더 이름은 글자 · 숫자 · - · _ 로, . 이나 _ 로 시작하지 않게, rev · images 폴더는 안 됩니다)');
        dir = path.resolve(T.guideRoot, ...segs);
        sub = path.relative(base, dir).split(path.sep).join('/');
      } else {
        sub = nn(b.dir).replace(/\\/g, '/').replace(/^\/+|\/+$/g, ''); const dirs = new Set(tocDirList(gid, gm, files).map((x) => x.dir));
        if (sub && !dirs.has(sub) && !/^[\p{L}\p{N}_-]+(\/[\p{L}\p{N}_-]+){0,3}$/u.test(sub)) throw new Error('저장 폴더 이름이 맞지 않습니다: ' + sub);
        dir = path.resolve(base, ...(sub ? sub.split('/') : []));
      }
      if (path.relative(path.resolve(T.guideRoot), dir).startsWith('..')) throw new Error('UX 문서 폴더 밖에는 만들 수 없습니다.');
      /* 2026-12-08 점검: 이 문서 폴더 밖은 지금 항목이 쓰는 폴더(tocDirs 목록, 예 ../alert)만 - 다른 문서 폴더나 UX 문서 폴더 바로 아래에 새 폴더를 만들 수 있었다.
         「폴더가 곧 목록」 문서(folderList)는 원본 폴더 바로 아래 파일만 목차에 보이므로(api.js folderFiles) 하위 폴더에 넣으면 목차에 안 보였다 */
      const inDoc = !path.relative(path.join(T.guideRoot, gid), dir).startsWith('..');
      if (!inDoc && !new Set(tocDirList(gid, gm, files).map((x) => x.dir)).has(sub)) throw new Error('이 문서 폴더 밖에는 지금 항목이 쓰는 폴더에만 넣을 수 있습니다: ' + nn(b.path || b.dir));
      if (gm.folderList && path.resolve(dir) !== path.resolve(base)) throw new Error('이 문서는 원본 폴더의 파일이 곧 목차라, 원본 폴더(' + (gid + '/' + (fdir ? fdir + '/' : '')) + ') 바로 아래에만 넣을 수 있습니다.');
      const stem = (oneLine(b.file, 60).replace(/\.(md|csv)$/i, '') || title).replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/-+/g, '-').replace(/^[-_.]+|[-.]+$/g, '').slice(0, 60) || 'item';
      const pre = sub ? sub + '/' : '';
      let nm = stem + '.' + ext, n = 2;
      while (files.includes(pre + nm) || core.exists(path.join(dir, nm))) nm = stem + '-' + (n++) + '.' + ext;
      const rel = pre + nm;
      fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, nm), buf);
      gm.files = core.arr(gm.files).map(String).filter((p) => p !== rel).concat([rel]);
      gm.titles = Object.assign({}, gm.titles || {}, { [rel]: title });
      gm.updatedAt = core.now();
      core.writeJson(path.join(T.guideRoot, gid, 'meta.json'), gm);
      core.syncWant();
      return { ok: true, file: rel, title };
    }
    if (b.action === 'direct') {
      if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
      const gid = nn(b.id), md = nn(b.md).replace(/\r\n/g, '\n');
      if (!okId(gid) || !core.exists(path.join(T.guideRoot, gid, 'meta.json'))) throw new Error('문서를 찾지 못했습니다: ' + gid);
      if (!md.trim()) throw new Error('내용이 비어 있습니다.');
      if (md.length > 2000000) throw new Error('내용이 너무 깁니다.');
      const gm = core.readJson(path.join(T.guideRoot, gid, 'meta.json')) || {}, isFiles = gm.format === 'files';
      const g = core.arr(h.readGuides(T).items).find((x) => x.id === gid) || {};
      let file = '', curRel = '', hasRev = false, baseRev = '';   // baseRev: 고친 파일의 마지막 수정본(여러 파일 문서는 문서 전체 것이 아니라, 2026-12-14)
      if (isFiles) {
        file = nn(b.file).replace(/\\/g, '/');
        const fl = core.arr(g.fileList).find((x) => x.path === file);
        if (!file || !fl) throw new Error('고칠 파일을 찾지 못했습니다: ' + file);
        curRel = fl.mdPath; hasRev = !!fl.rev; baseRev = nn(fl.rev);
      } else { curRel = nn(g.mdPath); hasRev = !!g.rev; baseRev = nn(g.rev); }
      const curAbs = path.join(C.root, ...curRel.split('/'));
      /* 깃으로 받은 meta.json(files · filesDir)의 경로가 UX 문서 폴더 밖이면 쓰지 않는다(2026-12-18 보안 점검 2번 F1) */
      if (!h.docPathsOk(T, path.join(T.guideRoot, gid), gm, file, [{ root: T.guideRoot, p: curAbs }, { root: path.join(T.guideRoot, gid, 'rev'), p: path.join(T.guideRoot, gid, 'rev', 'x', ...file.replace(/\.\.\//g, '_up/').split('/')) }])) throw new Error('문서 경로가 UX 문서 폴더 밖을 가리켜 저장하지 않았습니다: ' + (file || gid));
      const now = String(core.readText(curAbs) || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
      if (nn(b.base).replace(/\r\n/g, '\n') !== now) { const e = new Error('그사이 다른 사람(또는 Claude)이 이 문서를 고쳤습니다. 새로 연 뒤 다시 고쳐 주세요.'); e.status = 409; throw e; }
      if (md === now) throw new Error('바뀐 내용이 없습니다.');
      const direct = isFiles && !hasRev && core.exists(path.join(T.guideRoot, 'work-rules.md'));
      let saved = '';
      if (direct) {
        /* \uC6D0\uBCF8 \uD30C\uC77C\uC5D0 \uBC14\uB85C \uC4F0\uB294 \uBB38\uC11C\uB3C4 \uC218\uC815\uBCF8\uC744 \uB0A8\uAE34\uB2E4(2026-12-10): \uC608\uC804\uC5D0\uB294 2\uBD84 \uB4A4 \uC790\uB3D9 \uAE30\uB85D(auto)\uC73C\uB85C\uB9CC \uB0A8\uC544, \uB2E4\uB978 PC\uAC00 [\uC9C1\uC811 \uC218\uC815]\uC778\uC9C0 \uCC44\uD305 \u00B7 \uC694\uCCAD \uCC98\uB9AC\uC778\uC9C0 \uAC00\uB974\uC9C0 \uBABB\uD588\uB2E4 */
        const bom = /^\uFEFF/.test(String(core.readText(curAbs) || '')) ? '\uFEFF' : '';
        h.keepFirst(path.join(T.guideRoot, gid), gm, file);
        core.writeText(curAbs, bom + md);
        const rd = path.join(T.guideRoot, gid, 'rev'); saved = revName(rd);
        core.writeText(path.join(rd, saved, ...file.replace(/\.\.\//g, '_up/').split('/')), md);
        core.writeJson(path.join(rd, saved + '.json'), { rev: saved, by: nn(b.by), at: core.now(), note: '\uC9C1\uC811 \uC218\uC815: ' + nn(b.name), base: '', pc: C.pcName, req: '(\uC9C1\uC811 \uC218\uC815)', jobId: '', file, direct: true, orig: true });
      } else {
        const rd = path.join(T.guideRoot, gid, 'rev'); saved = revName(rd);
        if (isFiles) core.writeText(path.join(rd, saved, ...file.replace(/\.\.\//g, '_up/').split('/')), md);
        else core.writeText(path.join(rd, saved + '.md'), md);
        h.keepFirst(path.join(T.guideRoot, gid), gm, file); h.writeOrig(h.origPath(path.join(T.guideRoot, gid), gm, file), md);   // 처음 내용을 남기고 원본 = 늘 최종, 수정본은 이력
        core.writeJson(path.join(rd, saved + '.json'), { rev: saved, by: nn(b.by), at: core.now(), note: '직접 수정: ' + nn(b.name), base: baseRev || 'guide.md', pc: C.pcName, req: '(직접 수정)', jobId: '', file, direct: true, orig: true });
      }
      // 작업 기록(완료) — 화면의 「수정을 마쳤습니다 · 연관 항목 찾기 요청」과 수정 요청 목록에 보이게
      const jj = core.readJson(C.jobFile) || { version: 0, items: [] }; let items = core.arr(jj.items).filter(Boolean);
      let n = seqNext(items, 'J');
      const at = core.now(), job = { id: 'J' + String(n).padStart(3, '0'), kind: 'guide-edit', team: T.team, fileKey: nn(gm.fileKey), nodeId: '', name: nn(b.name).trim() || file || gid, link: '', text: '(직접 수정)', guide: gid,
        revFrom: hasRev ? baseRev : '', revTo: saved, items: [], status: '완료', note: '직접 수정 · ' + (nn(b.by) || C.pcName) + (direct ? ' · 원본 파일에 저장' : ' · 수정본 ' + saved), by: nn(b.by), takenBy: '', createdAt: at, updatedAt: at, direct: true };
      if (file) job.file = file;
      items = [job].concat(items); if (items.length > 300) items = items.slice(0, 300);
      core.writeJson(C.jobFile, { version: (parseInt(jj.version, 10) || 0) + 1, items });
      core.syncWant();
      const out = h.readGuides(T); out.saved = saved; out.direct = direct; out.job = job.id; return out;
    }
    if (b.action === 'save') {   // 고치기: 원본(guide.md · 파일형은 그 파일)을 새 내용으로 바꾸고, 수정본(rev/)에 이력으로 남긴다(2026-11-13~, 예전에는 수정본만)
      if (!core.canWrite(req, ['guide'])) throw new Error(core.roMsg('guide'));
      if (!browser && !qTeam && b.jobId) { const jt = core.arr((core.readJson(C.jobFile) || {}).items).find((x) => x && nn(x.id) === nn(b.jobId)); if (jt && jt.team) T = core.teamCtx(nn(jt.team)); }
      const gid = nn(b.id), md = nn(b.md);
      if (!okId(gid) || !core.exists(path.join(T.guideRoot, gid, 'meta.json'))) throw new Error('가이드를 찾지 못했습니다: ' + gid);
      if (!md.trim()) throw new Error('가이드 내용이 비어 있습니다.');
      if (md.length > 2000000) throw new Error('가이드 내용이 너무 깁니다.');
      const rd = path.join(T.guideRoot, gid, 'rev'), rev = revName(rd);
      const gm = core.readJson(path.join(T.guideRoot, gid, 'meta.json')) || {}; let file = '';
      if (gm.format === 'files') {
        file = nn(b.file).replace(/\\/g, '/');
        // 폴더가 곧 목록인 문서(folderList)는 새 md 파일도 받는다(폴더 바로 아래 「이름.md」만) — 저장하면 목록에 바로 생긴다
        const newOk = gm.folderList && /^[^\/\\_.][^\/\\]*\.md$/i.test(file) && !/\.\./.test(file);
        // CURECA 화면 정의서는 asis/ · tobe/ 아래 화면 MD를 meta.files에 없어도 목록에 넣으니(api.js stageFiles) 그 파일도 받는다
        const stageOk = h.isStageDoc(T, gm) && /^(asis|tobe)\/[^\/\\_.][^\/\\]*\/[^\/\\_.][^\/\\]*\.md$/i.test(file) && !/\.\./.test(file);
        // 본문 파일(meta.main — 예: UX가이드 「Common UX 가이드.md」)도 받는다(2026-11-26 — 화면에는 보이는데 files에 없어 고칠 수 없던 것)
        const mainOk = !!gm.main && file === nn(gm.main) && !/\.\./.test(file);
        if (!file || !(core.arr(gm.files).includes(file) || newOk || stageOk || mainOk)) throw new Error(`고칠 파일을 정해 주세요(file: ${core.arr(gm.files).concat(gm.main ? [gm.main] : []).join(', ')}).`);
        /* 깃으로 받은 meta.json(files · filesDir)의 경로가 UX 문서 폴더 밖이면 쓰지 않는다(2026-12-18 보안 점검 2번 F1) */
        if (!h.docPathsOk(T, path.join(T.guideRoot, gid), gm, file, [{ root: path.join(T.guideRoot, gid, 'rev'), p: path.join(T.guideRoot, gid, 'rev', 'x', ...file.replace(/\.\.\//g, '_up/').split('/')) }])) throw new Error('문서 경로가 UX 문서 폴더 밖을 가리켜 저장하지 않았습니다: ' + (file || gid));
        core.writeText(path.join(rd, rev, ...file.replace(/\.\.\//g, '_up/').split('/')), md.replace(/\r\n/g, '\n'));
      } else core.writeText(path.join(rd, rev + '.md'), md.replace(/\r\n/g, '\n'));
      h.keepFirst(path.join(T.guideRoot, gid), gm, file);   // 처음 내용을 남긴 뒤
      h.writeOrig(h.origPath(path.join(T.guideRoot, gid), gm, file), md.replace(/\r\n/g, '\n'));   // 원본 = 늘 최종
      /* 요청한 사람(2026-12-08): 작업 · 요청 번호가 있으면 그 작업을 낸 사람, Claude가 번호 없이 고치면(채팅) 이 PC 작업자 */
      const reqBy = nn(b.by) !== 'Claude' ? nn(b.by) : (b.jobId ? require('./revwho').localBy()[nn(b.jobId)] : '') || meName();
      core.writeJson(path.join(rd, rev + '.json'), { rev, by: nn(b.by), reqBy, at: core.now(), note: nn(b.note), base: nn(b.base), pc: C.pcName, req: nn(b.request), jobId: nn(b.jobId), file, orig: true });
      // 작업 번호 없이 저장한 것(Claude가 채팅 · 요청 처리 중 API로 저장): 어디서 생겼는지 붙인다 - 채팅이면 UX 문서에 알림(policy.js revOrigin, 2026-12-10)
      if (!nn(b.jobId) && h.revOrigin) { const rj = path.join(rd, rev + '.json'); h.revOrigin(path.dirname(rd), Date.now()).then((o) => { const j = core.readJson(rj); if (j) core.writeJson(rj, Object.assign(j, o)); }).catch(() => {}); }
      core.syncWant();
      const out = h.readGuides(T); out.saved = rev; return out;
    }
    if (b.action === 'delete') {
      // 문서 지우기(최고관리자만, 2026-11-12): 폴더를 guides/_trash/{시각}_{id}로 옮긴다(깃으로 모든 PC에서 사라지지만 되살릴 수 있게).
      //  규칙 저장소의 기본 문서(여러 파일로 된 format 'files')는 지우지 않는다. 이 PC 작업 기준에 걸려 있으면 그 칸을 비운다
      const u = core.currentUser(); if (!u || !u.admin) throw new Error('문서 지우기는 최고관리자만 할 수 있습니다.');
      const gid = nn(b.id), dir = path.join(T.guideRoot, gid);
      if (!okId(gid) || gid.startsWith('_') || !core.exists(path.join(dir, 'meta.json'))) throw new Error('문서를 찾지 못했습니다: ' + gid);
      const gm = core.readJson(path.join(dir, 'meta.json')) || {};
      // 폴더가 곧 목록인 문서(folderList — STAgora 작업규칙 · CURECA 밖 팀의 새 문서)는 여러 파일이어도 일반 문서라 지울 수 있다(2026-11-13)
      // CURECA 밖 팀의 규칙 저장소형 문서는 CURECA에서 복사해 온 사본이라 지울 수 있다(2026-11-18 — 원본과 내용이 이미 다름). CURECA 원본만 막는다
      if (gm.format === 'files' && !gm.folderList && T.team === 'cureca') throw new Error('규칙 저장소의 기본 문서(여러 파일로 된 문서)는 지울 수 없습니다.');
      const trash = path.join(T.guideRoot, '_trash'), dst = path.join(trash, stamp() + '_' + gid);
      fs.mkdirSync(trash, { recursive: true });
      try { fs.renameSync(dir, dst); } catch (e) { fs.cpSync(dir, dst, { recursive: true }); fs.rmSync(dir, { recursive: true, force: true }); }
      const a = core.readJson(T.guideApply) || {}; let changed = false;
      for (const fk of Object.keys(a)) {
        const ap = a[fk]; if (!ap) continue;
        for (const k of Object.keys(ap.docs || {})) if (ap.docs[k] && ap.docs[k].id === gid) { ap.docs[k] = { id: '', by: meName(), at: core.now() }; changed = true; }
        if (ap.guideId === gid) { ap.guideId = ''; changed = true; }
      }
      if (changed) core.writeJson(T.guideApply, a);
      core.syncWant();
      return Object.assign({ deleted: gid, trash: path.basename(dst) }, h.readGuides(T));
    }
    if (b.action !== 'apply') throw new Error('알 수 없는 action: ' + nn(b.action));
    // 작업 기준 적용(이 PC만): 카테고리마다 이 PC의 모든 프로젝트에 같이(UX가이드도 — 2026-11-20, 11-12 ~ 11-19는 파일 하나에만)
    const key = nn(b.fileKey), gid = nn(b.guideId), kind = nn(b.kind) || 'guide';
    if (!h.testKey(key)) throw new Error('잘못된 파일 키입니다.');
    if (!/^[a-z]{1,20}$/.test(kind)) throw new Error('알 수 없는 문서 종류: ' + kind);
    if (gid && (!okId(gid) || !core.exists(path.join(T.guideRoot, gid, 'meta.json')))) throw new Error('문서를 찾지 못했습니다: ' + gid);
    if (gid) { const mk = nn((core.readJson(path.join(T.guideRoot, gid, 'meta.json')) || {}).kind) || 'guide'; if (mk !== kind) throw new Error(`종류가 다른 문서입니다(${mk}): ${gid}`); }
    const a = core.readJson(T.guideApply) || {};
    for (const fk of h.applyKeys(key)) {
      const old = a[fk]; const docs = {};
      if (old && old.docs) Object.assign(docs, old.docs); else if (old && old.guideId) docs.guide = { id: nn(old.guideId), by: nn(old.by), at: nn(old.at) };
      docs[kind] = { id: gid, by: nn(b.by), at: core.now() };
      a[fk] = { fileKey: fk, guideId: docs.guide ? nn(docs.guide.id) : '', by: nn(b.by), pc: C.pcName, at: core.now(), docs };
    }
    core.writeJson(T.guideApply, a);
    return h.readGuides(T);
  });

  // ── POST /api/minutes {action: save | note | delete} — 회의록(.md, 깃 공유) ──
  on('POST', '/api/minutes', async ({ body, browser, qTeam, T: T0 }) => {
    const b = await body(); let T = T0; let id = nn(b.id);
    /* 팀의 BREX Hub 프로젝트(2026-12-08): 허브 프로젝트 주소(brex.kr/hub?p=… 또는 …/exec?p=…)를 받아 {base, project}로 둔다. 빈 주소 = 연결 끊기 */
    if (b.action === 'hub') {
      const hf = path.join(T.hist, 'config', 'hub.json'), raw = nn(b.url).trim();
      if (!raw) { fs.rmSync(hf, { force: true }); core.syncWant(); return { ok: true, hub: null }; }
      let u; try { u = new URL(raw); } catch (e) { throw new Error('허브 프로젝트 주소를 붙여 넣어 주세요(예: https://brex.kr/hub?p=PRJ-…).'); }
      const okBase = (u.protocol === 'https:' && u.hostname === 'brex.kr' && /^\/hub\/?$/.test(u.pathname)) ||
        (u.protocol === 'https:' && u.hostname === 'script.google.com' && /^\/(a\/macros\/[A-Za-z0-9.-]+\/s|macros\/s)\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname));
      if (!okBase) throw new Error('BREX Hub 주소가 아닙니다. 허브에서 프로젝트를 열고 그 주소를 붙여 넣어 주세요.');
      const pj = String(u.searchParams.get('p') || '');
      if (!/^(PRJ|SPC)-[A-Za-z0-9_-]{4,40}$/.test(pj)) throw new Error('주소에 허브 프로젝트(p=PRJ-…)가 없습니다. 허브에서 보낼 프로젝트를 연 뒤 그 주소를 붙여 넣어 주세요.');
      const hub = { base: u.origin + u.pathname, project: pj, by: meName(), at: core.now() };
      core.writeJson(hf, hub); core.syncWant(); return { ok: true, hub };
    }
    if (id && !/^m[0-9a-z-]{6,40}$/.test(id)) throw new Error('잘못된 회의록 ID입니다.');
    if (!browser && !qTeam && id && !core.exists(path.join(T.minDir, id + '.md'))) { const hitT = core.teamIds().find((t) => core.exists(path.join(core.teamCtx(t).minDir, id + '.md'))); if (hitT) T = core.teamCtx(hitT); }
    const mf = path.join(T.minDir, id + '.md');
    if (b.action === 'delete') {
      if (!id || !core.exists(mf)) throw new Error('회의록을 찾지 못했습니다.');
      fs.rmSync(mf, { force: true }); fs.rmSync(path.join(T.minDir, id + '.notes'), { recursive: true, force: true });
      core.syncWant(); return { ok: true };
    }
    if (b.action === 'note') {
      if (!id || !core.exists(mf)) throw new Error('회의록을 찾지 못했습니다.');
      const nf = path.join(T.minDir, id + '.notes', h.noteKey() + '.md');
      const nb = nn(b.body).replace(/\r\n/g, '\n').replace(/\s+$/, '');
      if (!nb) fs.rmSync(nf, { force: true });
      else core.writeText(nf, `---\nauthor: ${meName()}\nauthorId: ${h.noteKey()}\nupdatedAt: ${core.now()}\n---\n${nb}\n`);
      core.syncWant(); return { ok: true, notes: h.readNotes(T.minDir, id) };
    }
    /* 허브 ID만 붙이기(2026-12-17): [BREX HUB 추가]로 보낸 뒤 허브가 돌려준 회의록 ID(MTG-…)를 남겨, 다음에 보낼 때 · 가져올 때 같은 회의록으로 맞춘다 */
    if (b.action === 'hubid') {
      const hid = nn(b.hubId).trim(); if (!/^[A-Za-z]+-[A-Za-z0-9]+$/.test(hid)) throw new Error('허브 회의록 ID가 올바르지 않습니다.');
      if (!id || !core.exists(mf)) throw new Error('회의록을 찾지 못했습니다.');
      let t0 = core.readText(mf).replace(/\r\n/g, '\n'); const hm = /^---\n([\s\S]*?)\n---\n/.exec(t0); if (!hm) throw new Error('회의록 형식이 올바르지 않습니다.');
      // hubAt(2026-12-17, 허브 v2): 허브가 돌려준 updatedAt(숫자). 다음에 고칠 때 함께 보내 허브가 그사이 수정을 알아본다
      const hat = /^\d{6,}$/.test(String(b.hubAt == null ? '' : b.hubAt).trim()) ? String(b.hubAt).trim() : '';
      const head = hm[1].split('\n').filter((l) => !/^hubId:/.test(l) && !(hat && /^hubAt:/.test(l))).concat('hubId: ' + hid).concat(hat ? ['hubAt: ' + hat] : []).join('\n');
      core.writeText(mf, '---\n' + head + '\n---\n' + t0.slice(hm[0].length)); core.syncWant();
      return { ok: true, item: h.readMinute(mf) };
    }
    if (b.action !== 'save') throw new Error('알 수 없는 작업입니다.');
    const date = nn(b.date).trim().replace(/T/g, ' ');
    if (!/^\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?$/.test(date)) throw new Error('일시를 넣어 주세요(예: 2026-11-03 10:00).');
    const title = nn(b.title).replace(/[\r\n]+/g, ' ').trim(); if (!title) throw new Error('제목을 넣어 주세요.');
    const att = nn(b.attendees).split(/\r?\n/).map((x) => x.trim()).filter(Boolean).join(' / ');
    let old = null, hubMatch = false;
    /* 허브에서 가져오기(2026-12-17): hubId가 같은 회의록이 있으면 그 회의록을 고친다(새로 만들지 않음). 없으면 허브 ID가 없거나 파일로 옮긴(HUBMD-) 회의록 중
       같은 날짜 · 같은 제목을 같은 회의록으로 본다. 등록자 · 등록 시각 · 요약 기록 · 각자 작성분은 그대로 */
    if (!id && /^[A-Za-z]+-[A-Za-z0-9]+$/.test(nn(b.hubId).trim())) {
      const hid = nn(b.hubId).trim(), day = date.slice(0, 10);
      const all = (() => { try { return fs.readdirSync(T.minDir); } catch (e) { return []; } })().filter((n) => /\.md$/i.test(n)).map((n) => h.readMinute(path.join(T.minDir, n))).filter(Boolean);
      const dup = all.find((x) => x.hubId === hid) || all.find((x) => (!x.hubId || /^HUBMD-/.test(x.hubId)) && String(x.date || '').slice(0, 10) === day && nn(x.title).trim() === title);
      if (dup) { id = String(dup.id); hubMatch = true; }
    }
    if (!id) id = 'm' + date.replace(/[^0-9]/g, '').slice(0, 8) + '-' + crypto.randomUUID().replace(/-/g, '').slice(0, 6);
    else old = h.readMinute(path.join(T.minDir, id + '.md'));
    let me = meName(); const now = core.now();
    if (!browser && b.by) me = nn(b.by);
    const created = old ? nn(old.createdAt) : now, by = old ? nn(old.by) : me;
    const sum = b.summary ? `${now} · ` + nn(b.summary).replace(/[\r\n]+/g, ' ') : old ? nn(old.summary) : '';
    // hubId(2026-12-17): BREX Hub에서 가져온 회의록의 허브 ID(MTG-…). 같은 허브 회의록을 두 번 가져오지 않게. 한 번 붙으면 저장해도 남는다
    const hubId = (/^[A-Za-z]+-[A-Za-z0-9]+$/.test(nn(b.hubId).trim()) ? nn(b.hubId).trim() : '') || (old ? nn(old.hubId) : '');
    // tags(2026-12-17): 쉼표로 구분한 태그(허브 회의록 태그와 같은 뜻). 보내지 않으면 원래 값을 둔다
    const hubAt = /^\d{6,}$/.test(String(b.hubAt == null ? '' : b.hubAt).trim()) ? String(b.hubAt).trim() : (old ? nn(old.hubAt) : '');
    const tags = b.tags == null ? (old ? nn(old.tags) : '') : [...new Set(nn(b.tags).split(/[,\n]/).map((x) => x.trim().replace(/^#+/, '').trim()).filter(Boolean))].slice(0, 12).join(', ');
    // mtype(2026-12-17): 회의 유형 내부 · 고객(허브 회의록 유형과 같다). 보내지 않으면 원래 값, 처음이면 내부
    const mtype = ['내부', '고객'].includes(nn(b.mtype).trim()) ? nn(b.mtype).trim() : (old && old.mtype) || '내부';
    const body1 = nn(b.body).replace(/\r\n/g, '\n').replace(/\s+$/, '');
    if (hubMatch && old && nn(old.title) === title && nn(old.date) === date && nn(old.attendees) === att && nn(old.body) === body1 && nn(old.tags) === tags && (old.mtype || '내부') === mtype && nn(old.hubId) === hubId) {
      if (nn(old.hubAt) !== hubAt) { const mf2 = path.join(T.minDir, id + '.md'); let t0 = core.readText(mf2).replace(/\r\n/g, '\n'); const hm = /^---\n([\s\S]*?)\n---\n/.exec(t0); if (hm) { core.writeText(mf2, '---\n' + hm[1].split('\n').filter((l) => !/^hubAt:/.test(l)).concat(hubAt ? ['hubAt: ' + hubAt] : []).join('\n') + '\n---\n' + t0.slice(hm[0].length)); core.syncWant(); } }
      return { ok: true, unchanged: true, item: h.readMinute(path.join(T.minDir, id + '.md')) };
    }
    const txt = `---\nid: ${id}\ndate: ${date}\ntitle: ${title}\nattendees: ${att}\nby: ${by}\ncreatedAt: ${created}\nupdatedBy: ${me}\nupdatedAt: ${now}\nsummary: ${sum}\n` + `mtype: ${mtype}\n` + (tags ? `tags: ${tags}\n` : '') + (hubId ? `hubId: ${hubId}\n` : '') + (hubId && hubAt ? `hubAt: ${hubAt}\n` : '') + '---\n' + nn(b.body).replace(/\r\n/g, '\n').replace(/\s+$/, '') + '\n';
    core.writeText(path.join(T.minDir, id + '.md'), txt);
    core.syncWant();
    return { ok: true, updated: hubMatch || undefined, item: h.readMinute(path.join(T.minDir, id + '.md')) };
  });

  // ── POST /api/reset {confirm:'초기화', usage, worklogs, transfer, num} — 작업 내역 초기화(최고관리자, 2026-11-24) ──
  //  공유: 변경 이력(entries) · 캡처 사본(shots) · 첨부 사본(attach) · 동기화 충돌 기록(conflicts)을 지우고, usage면 사용량 통계, worklogs면 모든 팀의 작업 기록(README 빼고)도.
  //  UX 문서 「변경이력」 탭은 이 시각부터 보이게(팀마다 guides/_log.json since). 그리고 신호(config/reset.json)를 남겨 모든 PC가 자기 요청 · 작업 목록을 한 번 비운다.
  //  transfer면 다음 단계로 옮긴 기록(.history/transfer)도 — 각 PC의 예전 기록(projects/{key}/transfer.json)은 resetLocal이 지운다(안 지우면 그것을 대신 읽음)
  //  num이면 요청 · 작업 번호도 처음부터(R001 · J001, 2026-11-25) — 사용량 기록 파일 이름이 {PC}_{요청 번호}라 사용량을 함께 지울 때만 받는다(안 지우면 새 번호가 옛 기록을 덮어씀)
  //  남기는 것: 계정 · 팀 · 팀 프로젝트 · 시트 연결 · UX 문서(작업 기록 말고) · 회의록 · 감시 상태(agents)
  on('POST', '/api/reset', async ({ req, body }) => {
    if (!core.isBrowser(req)) throw new Error('작업 내역 초기화는 계정 관리 화면에서만 할 수 있습니다.');   // 모든 PC의 목록을 비우는 신호라 curl 등은 받지 않는다(보안 점검 5번 F24)
    if (!core.isAdmin(req)) throw new Error('최고관리자만 작업 내역을 초기화할 수 있습니다.');
    const b = await body();
    if (nn(b.confirm) !== '초기화') throw new Error('확인 글자가 맞지 않습니다. 「초기화」를 입력하세요.');
    if (b.num && !b.usage) throw new Error('번호를 처음부터 하려면 사용량 통계도 함께 지워야 합니다(같은 번호의 사용량 기록을 덮어쓰지 않게).');
    const at = core.now(), who = core.meName() || '최고관리자', out = { at, entries: 0, shots: 0, attach: 0, conflicts: 0, usage: 0, worklogs: 0, transfer: 0 };
    const wipe = (dir, keep) => { let n = 0; let list = []; try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return 0; }
      for (const d of list) { if (keep && keep(d.name)) continue; try { fs.rmSync(path.join(dir, d.name), { recursive: true, force: true }); n++; } catch (e) {} } return n; };
    out.entries = wipe(C.histEntries, (x) => x === '.gitkeep');
    out.shots = wipe(histShots, (x) => x === '.gitkeep');
    out.attach = wipe(histAttach, (x) => x === '.gitkeep');
    out.conflicts = wipe(path.join(C.histDir, 'conflicts'), (x) => x === '.gitkeep');
    if (b.usage) out.usage = wipe(path.join(C.histDir, 'usage'), (x) => x === '.gitkeep');
    // 다음 단계로 옮긴 기록(① → ② 프레임 짝 · 바뀜 확인용). 지우면 이미 옮긴 화면도 다음 보내기 · 비교에서 처음 보는 화면으로 본다
    if (b.transfer) out.transfer = wipe(path.join(C.histDir, 'transfer'), (x) => x === '.gitkeep');
    const teams = core.teamIds ? core.teamIds() : ['cureca'];
    for (const t of teams) {
      const T = core.teamCtx(t);
      if (b.worklogs) out.worklogs += wipe(path.join(T.guideRoot, 'work-logs'), (x) => /^readme\.md$/i.test(x) || x === '.gitkeep');
      if (core.exists(T.guideRoot)) { const lf = path.join(T.guideRoot, '_log.json'), lj = core.readJson(lf) || {}; lj.since = at; lj.note = `작업 내역 초기화(${at.slice(0, 10)}, ${who}) — 이 시각 앞의 변경이력은 보이지 않음`; core.writeJson(lf, lj); }
    }
    fs.mkdirSync(path.dirname(core.resetFile()), { recursive: true });
    core.writeJson(core.resetFile(), { at, by: who, pc: C.pcName, transfer: !!b.transfer, num: !!b.num, note: '이 시각 앞의 요청 · 작업 · 변경 이력은 모든 PC에서 비운다(작업 내역 초기화)' });
    const local = resetLocal(true) || {};
    core.syncWant();
    console.log(`작업 내역 초기화 — ${who} · 변경 이력 ${out.entries} · 캡처 ${out.shots} · 첨부 ${out.attach} · 충돌 기록 ${out.conflicts} · 사용량 ${out.usage} · 작업 기록 ${out.worklogs} · 옮긴 기록 ${out.transfer}`);
    return Object.assign({ ok: true }, out, { requests: local.requests || 0, jobs: local.jobs || 0, num: !!b.num });
  });
  on('GET', '/api/reset', () => { const i = core.resetInfo(); const d = core.readJson(resetDoneFile); return { reset: i || null, done: d || null }; });

  // ── POST /api/worklogs {action: 'stop' | 'resume' | 'end', name, reason} — 작업 기록 멈추기 · 다시 시작(2026-11-20, 일정/작업 「작업 기록」 탭) ──
  //  규칙 저장소 reference-rules/work-log.md 「작업을 그만두면 status: 멈춤과 이유」 · pending-changes.md 「멈추면 작업 중 항목을 모두 대기로」를 사람이 화면에서 한다.
  //  멈추기: 머리말 status → 멈춤, `이어서 작업할 곳:` 줄 앞에 「멈춤 (날짜 · 누구): 이유」를 넣고 원래 줄은 「(멈추기 전) …」로 남김(Claude가 이어 갈 곳으로 읽지 않게),
  //   그 팀 규칙 저장소의 반영 대기 「작업 중 ({이름})」 → 「대기」, 이 PC의 열린 요청(work = 이름) 중 대기 · 진행 중 · 보류는 사람이 멈춘 것으로(요청은 PC마다라 다른 PC 요청은
  //   그 PC Claude가 작업 기록의 멈춤을 보고 멈춘다 — requests.md). 다시 시작: status → 진행 중, 「(멈추기 전)」을 떼어 이어 갈 곳을 되살린다. 대기로 되돌린 항목은 그대로(다시 고름)
  on('POST', '/api/worklogs', async ({ req, body, T }) => {
    const b = await body(), name = nn(b.name), act = nn(b.action);
    if (!/^[^\\/:*?"<>|]{1,120}$/.test(name) || /^readme$/i.test(name)) throw new Error('잘못된 작업 기록 이름입니다.');
    const f = path.join(T.guideRoot, 'work-logs', name + '.md');
    if (!core.exists(f)) throw new Error('작업 기록을 찾지 못했습니다: ' + name);
    let t = String(core.readText(f) || '');
    const st = (/^---\r?\n[\s\S]*?^status:\s*([^\s#]+(?: [^\s#]+)?)/m.exec(t) || [])[1] || '';
    const who = core.meName() || '사람', day = core.now().slice(0, 10), now = core.now();
    const setSt = (v) => { t = t.replace(/^(---\r?\n[\s\S]*?^)status:[^\r\n]*/m, `$1status: ${v}`); };
    if (act === 'stop') {
      if (st === '끝남' || st === '멈춤') throw new Error(`「${st}」인 작업 기록은 멈출 수 없습니다.`);
      const why = nn(b.reason).replace(/[\r\n]+/g, ' ').trim().slice(0, 300);
      if (!why) throw new Error('멈추는 이유를 적어 주세요.');
      setSt('멈춤');
      const line = `멈춤 (${day} · ${who}): ${why}. 반영 대기의 \`작업 중\` 항목은 모두 \`대기\`로 되돌림. 다시 하려면 일정/작업 「작업 기록」에서 [다시 시작]`;
      if (/^(?:이어서 작업할 곳|다음):/m.test(t)) t = t.replace(/^((?:이어서 작업할 곳|다음):)/m, `${line}\n\n(멈추기 전) $1`);
      else if (/\r?\n## 요청/.test(t)) t = t.replace(/(\r?\n)## 요청/, `$1${line}\n$1## 요청`);
      else t = t.replace(/\s*$/, `\n\n${line}\n`);
      core.writeText(f, t);
      // 반영 대기 「작업 중 (이름)」 → 「대기」: 그 팀 규칙 저장소의 문서 폴더(두 단계 아래까지). 작업 기록 · 예전(old-) · 보관 · 고친 판(rev)은 뺀다
      const esc = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), re = new RegExp(`작업 중\\s*\\(\\s*${esc}\\s*\\)`, 'g'); let rows = 0;
      const skip = (d) => /^(work-logs|archive|rev|_trash|\.git)$/i.test(d) || /^(old-|[_.])/i.test(d);
      const ls = (dir) => { try { return fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return []; } };
      const fileNames = (dir) => ls(dir).filter((d) => d.isFile()).map((d) => d.name), dirNames = (dir) => ls(dir).filter((d) => d.isDirectory()).map((d) => d.name);
      const walk = (dir, depth) => {
        for (const n of fileNames(dir)) { if (!/\.md$/i.test(n)) continue; const p = path.join(dir, n), s = String(core.readText(p) || ''); const m = s.match(re); if (m) { rows += m.length; core.writeText(p, s.replace(re, '대기')); } }
        if (depth < 2) for (const d of dirNames(dir)) if (!skip(d)) walk(path.join(dir, d), depth + 1);
      };
      walk(T.guideRoot, 0);
      // 이 PC의 열린 요청(이 작업 기록을 이어 가던 것)을 사람이 멈춘 것으로
      let reqs = 0; const r = core.readJson(C.reqFile);
      if (r && Array.isArray(r.items)) {
        for (const it of r.items) {
          if (!it || nn(it.work) !== name || it.stopped || !['대기', '진행 중', '보류'].includes(nn(it.status)) || core.itemTeam(it) !== T.team) continue;
          const prev = nn(it.status); if (prev === '진행 중' && it.startedAt) { h.closeRun(it, now); h.startUsage(it.id); }   // 멈춘 구간도 사용량에(2026-12-03)
          it.status = '보류'; it.ask = null; it.stopped = { by: who, at: now, was: prev };
          it.note = `멈춤 — ${who}가 작업 기록 「${name}」을 멈췄습니다(${why}). 다시 하려면 작업 기록을 [다시 시작]한 뒤 「다시 진행」을 누르세요.`;
          it.updatedAt = now; it.updatedBy = who; histFromRequest(it); reqs++;
          if (prev === '진행 중') { try { const cf = path.join(C.root, 'workbench', '.agent_cancel'); const old = String(core.readText(cf) || ''); core.writeText(cf, (old ? old + '\n' : '') + it.id); } catch (e) {} }
        }
        if (reqs) core.writeJson(C.reqFile, r);
      }
      core.syncWant();
      return { ok: true, rows, reqs };
    }
    // 끝내기(2026-11-30): 멈춘 기록을 다시 하지 않고 닫는다. status → 끝남, 멈춤 줄 아래에 「끝냄 (멈춘 채, 날짜 · 누구)」를 남겨
    //  5단계까지 마친 기록과 구분한다(목록 · 단계 막대가 멈춘 단계까지만 칠함). 반영 대기 · 요청은 멈출 때 이미 되돌렸으니 그대로
    if (act === 'end') {
      if (st !== '멈춤') throw new Error('멈춘 작업 기록만 끝낼 수 있습니다.');
      setSt('끝남');
      const line = `끝냄 (멈춘 채, ${day} · ${who}): 다시 하지 않고 닫음. 5단계(완료)는 하지 않았음`;
      t = t.replace(/(\s*다시 하려면 일정\/작업 「작업 기록」에서 \[다시 시작\])/, '');
      if (/^멈춤 \([^)]*\):[^\r\n]*$/m.test(t)) t = t.replace(/^(멈춤 \([^)]*\):[^\r\n]*)$/m, `$1\n${line}`);
      // 멈춤 줄 없이 status만 멈춤인 기록(채팅으로 멈춤 등): 이어 갈 곳 줄 앞에 넣고 그 줄은 「(끝내기 전)」으로 남겨 이어 갈 곳으로 읽히지 않게
      else if (/^(?:이어서 작업할 곳|다음):/m.test(t)) t = t.replace(/^((?:이어서 작업할 곳|다음):)/m, `${line}\n\n(끝내기 전) $1`);
      else t = t.replace(/\s*$/, `\n\n${line}\n`);
      core.writeText(f, t); core.syncWant();
      return { ok: true };
    }
    if (act === 'resume') {
      if (st !== '멈춤') throw new Error('멈춘 작업 기록만 다시 시작할 수 있습니다.');
      setSt('진행 중');
      t = t.replace(/^멈춤 (\([^)]*\)):/m, `멈췄음 $1:`);
      t = t.replace(/^(멈췄음 \([^)]*\):[^\r\n]*?)(?:\s*다시 하려면 일정\/작업 「작업 기록」에서 \[다시 시작\])?$/m, `$1 → 다시 시작 (${day} · ${who})`);
      t = t.replace(/^\(멈추기 전\) ((?:이어서 작업할 곳|다음):)/m, '$1');
      core.writeText(f, t); core.syncWant();
      return { ok: true };
    }
    throw new Error('알 수 없는 action: ' + act);
  });


  /* POST /api/backlog {action:'add', rows:[{cid, kind, now, to, why}]} — 반영 대기 줄 더하기(2026-12-14): UX 문서 「연관 항목 찾기」에서 고른 화면을
     Workbench 수정 요청으로 바로 보내지 않고 반영 대기(pending/open.md) → 화면설계서 작업대기로 보낸다(작업규칙 흐름대로 1단계부터 하게).
     reference-rules/pending-changes.md 3절: ID = {CID}-R{open · closed 통틀어 가장 큰 번호 + 1}, 같은 CID 마지막 줄 다음(없으면 같은 메뉴 끝, 없으면 표 끝),
     같은 CID · 같은 「변경 후」인 「대기」 줄이 있으면 새로 만들지 않고 근거 칸에 원인을 더한다. 메뉴 · 화면 이름은 같은 CID의 기존 줄, 없으면 화면 MD(머리말 path · title) */
  function backlogAdd(req, b, T) {
    if (!core.canWrite(req, ['guide']) && !core.canWrite(req, ['plan'])) throw new Error(core.roMsg('guide'));
    const P = h.pendingPaths(T); if (!core.exists(P.open)) throw new Error('이 팀은 반영 대기 목록(pending/open.md)을 쓰지 않습니다.');
    const cl = (t) => nn(t).replace(/[\r\n]+/g, ' ').replace(/(?<!\\)\|/g, '\\|').trim();
    const rows = core.arr(b.rows).filter((r) => r && nn(r.cid).trim() && nn(r.to).trim()).slice(0, 100);
    if (!rows.length) throw new Error('더할 줄이 없습니다(화면 CID · 변경 후가 있어야 합니다).');
    const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((x) => x.trim());
    const raw = String(core.readText(P.open) || ''), nl = /\r\n/.test(raw) ? '\r\n' : '\n', L = raw.split(/\r?\n/);
    // 번호 · 메뉴 · 화면 이름은 표 머리에 기대지 않고 줄마다 읽는다(closed.md는 표 머리 위에 줄이 끼어 있기도 했다)
    const all = (raw + '\n' + (core.exists(P.closed) ? String(core.readText(P.closed) || '') : '')).split(/\r?\n/).filter((l) => /^\s*\|/.test(l)).map(cells)
      .map((c) => { const m = /^(.+)-R(\d+)$/.exec(c[0] || ''); return m ? { n: c[0], cid: m[1], no: +m[2], menu: c[1] || '', screen: String(c[2] || '').replace(/\s*\([^()]*\)\s*$/, '') } : null; }).filter(Boolean);
    const spec = h.specDoc(T), heads = {};
    const head = (cid) => { if (cid in heads) return heads[cid]; heads[cid] = null; if (spec) for (const f of h.specFiles(T, spec)) { if (path.basename(f.rel, '.md') !== cid) continue; const x = h.screenHead(core.readText(f.abs)); const v = { menu: String(x.fm.path || '').split('>')[0].trim(), title: x.title }; if (!heads[cid] || /^tobe\//.test(f.rel)) heads[cid] = v; } return heads[cid]; };
    const out = [];
    for (const r of rows) {
      const cid = nn(r.cid).trim(), to = cl(r.to), why = cl(r.why) || '연관 항목 찾기';
      const ti = L.findIndex((l) => { if (!/^\s*\|/.test(l)) return false; const c = cells(l); return (c[2] || '').endsWith('(' + cid + ')') && c[5] === to && /^대기/.test(c[c.length - 1]); });
      if (ti >= 0) { const c = cells(L[ti]); if (!c[6].includes(why)) { c[6] = why + ', ' + c[6]; L[ti] = '| ' + c.join(' | ') + ' |'; } out.push({ id: c[0], merged: true }); continue; }
      const same = all.filter((x) => x.cid === cid), hd = head(cid);
      const menu = (same[0] && same[0].menu) || (hd && hd.menu) || '', title = (same[0] && same[0].screen) || (hd && hd.title) || cid;
      let mx = 0; for (const x of same) mx = Math.max(mx, x.no || 0);
      const id = cid + '-R' + String(mx + 1).padStart(2, '0');
      const line = '| ' + [id, cl(menu), cl(title) + ' (' + cid + ')', cl(r.kind) || '기준 자료 변경', cl(r.now) || '-', to, why, '대기'].join(' | ') + ' |';
      let at = -1, atMenu = -1, last = -1;
      L.forEach((l, k) => { if (!/^\s*\|/.test(l) || /^\s*\|[\s:|-]+\|?\s*$/.test(l)) return; last = k; const c = cells(l); if ((c[2] || '').endsWith('(' + cid + ')')) at = k; if (menu && c[1] === menu) atMenu = k; });
      L.splice((at >= 0 ? at : atMenu >= 0 ? atMenu : last) + 1, 0, line);
      all.push({ n: id, cid, no: mx + 1, menu, screen: title }); out.push({ id });
    }
    core.writeText(P.open, L.join(nl)); core.syncWant();
    return { ok: true, rows: out };
  }

  // ── POST /api/backlog {action:'exclude', id, reason} — 화면설계서 작업대기에서 반영 대기 항목 제외(2026-12-04) ──
  //  규칙 저장소 reference-rules/pending-changes.md 4절: 상태를 「제외 (날짜, 이유)」로 바꾸고 그 줄을 내용 그대로 pending/open.md → pending/closed.md로 옮긴다
  //  (closed.md에서는 같은 CID의 마지막 줄 다음, 없으면 표 끝). 「대기」 항목만(작업 중은 그 작업에서 정한다). pending/open.md를 쓰는 팀만
  on('POST', '/api/backlog', async ({ req, body, T }) => {
    const b = await body();
    if (nn(b.action) === 'add') return backlogAdd(req, b, T);
    if (!core.canWrite(req, ['plan']) && !core.canWrite(req, ['guide'])) throw new Error(core.roMsg('plan'));   // 더하기와 같은 권한(2026-12-14)
    if (nn(b.action) !== 'exclude') throw new Error('알 수 없는 action: ' + nn(b.action));
    const id = nn(b.id).trim(), why = nn(b.reason).replace(/[\r\n|]+/g, ' ').trim().slice(0, 200);
    if (!id) throw new Error('항목 ID가 없습니다.'); if (!why) throw new Error('제외하는 이유를 적어 주세요.');
    const dir = path.join(T.guideRoot, 'pending'), fo = path.join(dir, 'open.md'), fc = path.join(dir, 'closed.md');
    if (!core.exists(fo)) throw new Error('이 팀은 pending/open.md를 쓰지 않아 화면에서 제외할 수 없습니다. 화면 정의서의 반영 대기 목록에서 고쳐 주세요.');
    const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((x) => x.trim());
    const L = String(core.readText(fo) || '').split(/\r?\n/), i = L.findIndex((l) => /^\s*\|/.test(l) && cells(l)[0] === id);
    if (i < 0) throw new Error('반영 대기 목록(open.md)에서 항목을 찾지 못했습니다: ' + id);
    const c = cells(L[i]), st = c[c.length - 1];
    if (!/^대기/.test(st)) throw new Error(`「${st}」인 항목은 여기서 제외할 수 없습니다(「대기」만).`);
    const who = core.meName() || '사람', day = core.now().slice(0, 10);
    const line = L[i].replace(/\|[^|]*\|\s*$/, `| 제외 (${day}, ${why} · ${who}) |`), cid = (/\(([^()]+)\)\s*$/.exec(c[2] || '') || [])[1] || '';
    let ct = String(core.readText(fc) || '');
    if (!ct.trim()) { const hd = L.filter((l) => /^\s*\|/.test(l)).slice(0, 2); ct = `# 끝난 반영 대기 항목\n\n> 반영을 마쳤거나(\`반영 완료\`) 제외한(\`제외\`) 항목입니다. 쓰는 법은 [reference-rules/pending-changes.md](../reference-rules/pending-changes.md)입니다.\n\n${hd.join('\n')}\n`; }
    const nl = /\r\n/.test(ct) ? '\r\n' : '\n', CL = ct.split(/\r?\n/);
    let at = -1, last = -1; CL.forEach((l, k) => { if (/^\s*\|/.test(l)) { last = k; if (cid && cells(l)[2] && cells(l)[2].endsWith(`(${cid})`)) at = k; } });
    CL.splice((at >= 0 ? at : last) + 1, 0, line);
    core.writeText(fc, CL.join(nl));
    L.splice(i, 1); core.writeText(fo, L.join(/\r\n/.test(String(core.readText(fo) || '')) ? '\r\n' : '\n'));
    core.syncWant();
    return { ok: true, id, status: `제외 (${day}, ${why} · ${who})` };
  });

  // ── POST /api/upload?name=: UX 문서 만들기 참고 파일(이 PC에만, 작업을 만들 때 옮김) ──
  const UP_EXT = ['md', 'markdown', 'txt', 'csv', 'tsv', 'json', 'html', 'htm', 'pdf', 'docx', 'xlsx', 'pptx', 'png', 'jpg', 'jpeg', 'gif', 'webp'], UP_MAX = 20 * 1024 * 1024;
  on('POST', '/api/upload', async ({ q, raw }) => {
    const nm = nn(q.get('name')), ext = path.extname(nm).replace(/^\./, '').toLowerCase();
    if (!UP_EXT.includes(ext)) throw new Error(`올릴 수 없는 파일 형식입니다: ${nm} (가능: ${UP_EXT.join(', ')})`);
    let buf; try { buf = await raw(UP_MAX); } catch (e) { throw new Error('파일은 하나에 20MB 미만만 올릴 수 있습니다.'); }
    if (!buf.length || buf.length >= UP_MAX) throw new Error('파일은 하나에 20MB 미만만 올릴 수 있습니다.');
    fs.mkdirSync(upTmp, { recursive: true });
    const old = Date.now() - 6 * 3600 * 1000; core.rmGlob(upTmp, (x) => { try { return fs.statSync(path.join(upTmp, x)).mtimeMs < old; } catch (e) { return false; } });
    const tmp = crypto.randomUUID().replace(/-/g, '') + '.' + ext;
    fs.writeFileSync(path.join(upTmp, tmp), buf);
    return { tmp, name: nm, size: buf.length };
  });

  // ── POST /api/prototypes {action:'delete', id} — 프로토타입 지우기(prototypes/_trash로 옮김) ──
  on('POST', '/api/prototypes', async ({ body, T, req }) => {
    const b = await body();
    // 팀 목록에서 내리기(2026-12-04, 최고관리자): 다른 PC가 공유한 사본은 그 PC만 내릴 수 있어, 그 PC가 없어지면 남았다. sid = .history/prototypes 아래 폴더 이름 그대로만
    if (b.action === 'takedown') {
      if (!core.isAdmin(req)) throw new Error('최고관리자만 다른 PC가 공유한 프로토타입을 내릴 수 있습니다.');
      const sid = nn(b.sid).replace(/^shared--/, ''), root = path.join(C.histDir, 'prototypes');
      if (!/^[\w.-]+--[\w.()-]+$/.test(sid) || sid.includes('..')) throw new Error('잘못된 공유 ID: ' + sid);
      let names = []; try { names = fs.readdirSync(root); } catch (e) {}
      if (!names.includes(sid) || !core.exists(path.join(root, sid, 'share.json'))) throw new Error('공유한 프로토타입을 찾지 못했습니다: ' + sid);
      fs.rmSync(path.join(root, sid), { recursive: true, force: true }); core.syncWant();
      return { ok: true };
    }
    // 팀에 공유 · 다시 공유 · 공유 해제(2026-11-30): 이 PC 프로토타입 폴더를 통째로 .history/prototypes/{PC}--{id}/에 복사(깃으로 같은 팀 PC에 보임, 보기 전용)
    if (b.action === 'share' || b.action === 'unshare') {
      const id = nn(b.id); if (!okId(id)) throw new Error('프로토타입을 찾지 못했습니다: ' + id);
      const sid = C.pcSlug + '--' + id, dst = path.join(C.histDir, 'prototypes', sid);
      if (b.action === 'unshare') { fs.rmSync(dst, { recursive: true, force: true }); core.syncWant(); return { ok: true }; }
      // 다른 팀에 이미 공유했으면 옮길지 묻는다(2026-12-04): 예전에는 지금 보는 팀으로 말없이 옮겨 먼저 공유한 팀 목록에서 빠졌다. 화면이 묻고 move:true로 다시 보낸다
      const was = core.readJson(path.join(dst, 'share.json'));
      if (was && String(was.team || 'cureca') !== T.team && !b.move) { const e = new Error(`이미 ${String(was.team || 'cureca')} 팀에 공유했습니다. 지금 팀으로 옮기려면 다시 확인해 주세요.`); e.code = 'OTHER_TEAM'; throw e; }
      const src = path.join(C.protoRoot, id); if (!core.exists(path.join(src, 'meta.json'))) throw new Error('프로토타입을 찾지 못했습니다: ' + id);
      let size = 0; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else size += fs.statSync(p).size; } }; walk(src);
      if (size > 100 * 1024 * 1024) throw new Error(`프로토타입이 너무 큽니다(${Math.round(size / 1048576)}MB, 100MB까지 공유할 수 있음).`);   // 2026-12-01: 30MB → 100MB(화면 그림으로 만든 프로토타입이 19MB 안팎이라 합치면 넘음)
      fs.rmSync(dst, { recursive: true, force: true }); fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.cpSync(src, dst, { recursive: true });
      const at = core.now();
      core.writeJson(path.join(dst, 'share.json'), { id: sid, srcId: id, pc: C.pcName, pcSlug: C.pcSlug, by: core.meName() || nn(b.by) || C.pcName, team: T.team, at });
      core.syncWant();
      return { ok: true, id: sid, at };
    }
    // 합치기(2026-12-01, 여러 개 2026-12-01): 프로토타입 여러 개(첫째가 기준)를 새 프로토타입 하나로. 원본은 그대로 둔다
    //  - 기준 폴더를 통째로 복사(index.html 틀 · 시작 화면 · kit은 기준 것) → 나머지 각각의 화면 · 그림을 차례로 더한다
    //  - 그림 이름이 이미 있고 내용이 다르면 「{그 프로토타입 짧은id}-이름」으로 바꾸고 그 쪽 화면 파일 안의 참조도 바꾼다
    //  - 처음 보는 화면은 screens/에, 이미 있는 화면(nodeId)은 먼저 들어온 것을 쓰고 뒤의 것은 merge/{id}/screens/에(참고)
    //  - 각자의 index.html(그 화면의 상태 · 팝업 · 시뮬레이션 동작)은 merge/{id}/index.html에 둔다 → 이어서 쌓는 prototype-edit 작업에서
    //    Claude가 그 동작을 index.html로 옮기고 프로토타입 사이 화면 이동을 잇고 merge/를 지운다(meta.merge.pending)
    //  - 다른 PC가 팀에 공유한 것(shared--…)도 재료로 쓸 수 있다(복사만, 사본은 고치지 않음). 같은 Figma 파일 · 화면별 형식만
    if (b.action === 'merge') {
      const dirOf = (x) => { x = nn(x); if (/^shared--/.test(x)) { const sd = x.slice(8); return okId(sd) ? path.join(C.histDir, 'prototypes', sd) : ''; } return okId(x) ? path.join(C.protoRoot, x) : ''; };
      const ids = Array.from(new Set((Array.isArray(b.ids) ? b.ids : [b.a, b.b]).map(nn).filter(Boolean))).slice(0, 20);
      if (ids.length < 2) throw new Error('합칠 프로토타입을 두 개 이상 골라 주세요.');
      const src = ids.map((id) => { const d = dirOf(id), m = d && core.readJson(path.join(d, 'meta.json')); if (!m) throw new Error('프로토타입을 찾지 못했습니다: ' + id); if (m.format !== 'screens') throw new Error(`예전 한 파일 프로토타입은 합칠 수 없습니다(화면별 파일 형식만): ${m.name || id}`); return { id, d, m, key: /^shared--/.test(id) ? id.slice(8) : id }; });
      const A = src[0], ma = A.m;
      if (src.some((x) => String(x.m.fileKey || '') !== String(ma.fileKey || ''))) throw new Error('같은 Figma 파일의 프로토타입끼리만 합칠 수 있습니다.');
      const name = nn(b.name).trim() || src.map((x) => x.m.name).join(' + ').slice(0, 60);
      const d0 = new Date(), p2 = (x) => String(x).padStart(2, '0'), day = `${d0.getFullYear()}${p2(d0.getMonth() + 1)}${p2(d0.getDate())}`;
      let nid = '', k = 1; do { nid = `p${day}-m${String(k++).padStart(2, '0')}`; } while (core.exists(path.join(C.protoRoot, nid)));
      const dst = path.join(C.protoRoot, nid);
      fs.mkdirSync(C.protoRoot, { recursive: true });
      fs.cpSync(A.d, dst, { recursive: true, filter: noLink });   // 공유된 프로토타입 안의 링크는 옮기지 않는다(보안 점검 5번 F37)
      for (const f of ['share.json']) fs.rmSync(path.join(dst, f), { force: true });
      const imgA = path.join(dst, 'img'), renamed = {}, refs = [];
      let added = 0, same = 0;
      for (const B of src.slice(1)) {
        const bShort = (B.key.split('-').pop() || 'b').replace(/[^A-Za-z0-9]/g, '').slice(0, 12) || 'b';
        // 그림: 겹치는 이름은 내용이 같으면 그대로, 다르면 이름을 바꿔 둔다
        const ren = {}, imgB = path.join(B.d, 'img');
        if (core.exists(imgB) && noLink(imgB)) {
          fs.mkdirSync(imgA, { recursive: true });
          for (const f of fs.readdirSync(imgB)) {
            const s = path.join(imgB, f); if (!fs.lstatSync(s).isFile()) continue;
            let to = f; const t = path.join(imgA, f);
            if (core.exists(t) && !fs.readFileSync(t).equals(fs.readFileSync(s))) { to = bShort + '-' + f; let n = 2; while (core.exists(path.join(imgA, to))) to = bShort + '-' + (n++) + '-' + f; ren[f] = to; }
            if (!core.exists(path.join(imgA, to))) fs.copyFileSync(s, path.join(imgA, to));
          }
        }
        const fix = (txt) => { for (const [f, to] of Object.entries(ren)) txt = txt.split('img/' + f).join('img/' + to); return txt; };
        const mref = path.join(dst, 'merge', B.key); fs.mkdirSync(path.join(mref, 'screens'), { recursive: true });
        const sB = path.join(B.d, 'screens');
        if (core.exists(sB) && noLink(sB)) for (const f of fs.readdirSync(sB)) {
          if (!/\.html$/.test(f) || !noLink(path.join(sB, f))) continue;
          const txt = fix(fs.readFileSync(path.join(sB, f), 'utf8'));
          if (core.exists(path.join(dst, 'screens', f))) { fs.writeFileSync(path.join(mref, 'screens', f), txt); same++; }
          else { fs.mkdirSync(path.join(dst, 'screens'), { recursive: true }); fs.writeFileSync(path.join(dst, 'screens', f), txt); added++; }
        }
        if (core.exists(path.join(B.d, 'index.html')) && noLink(path.join(B.d, 'index.html'))) fs.writeFileSync(path.join(mref, 'index.html'), fix(fs.readFileSync(path.join(B.d, 'index.html'), 'utf8')));
        if (Object.keys(ren).length) renamed[B.key] = ren;
        refs.push('merge/' + B.key);
      }
      // meta: 기준 + 나머지 화면 · 페이지 목록 · 무시 항목
      const now = core.now(), m = Object.assign({}, ma), all = src.map((x) => x.m);
      const fr = [], have = new Set();
      for (const x of all) for (const f of core.arr(x.frames)) if (f && !have.has(String(f.nodeId))) { fr.push(f); have.add(String(f.nodeId)); }
      const envs = new Set(); for (const x of all) String(x.env || '').split('+').filter(Boolean).forEach((e) => envs.add(e));
      const synced = all.map((x) => String(x.syncedAt || '')).filter(Boolean).sort();
      Object.assign(m, { id: nid, name, frames: fr, env: Array.from(envs).sort().reverse().join('+'), by: core.meName() || nn(b.by) || m.by, jobId: '', createdAt: now, updatedAt: now,
        syncedAt: synced[0] || '',   // 가장 오래된 것 기준(그 뒤 Figma가 바뀐 화면이 「갱신 필요」로 뜨게)
        text: all.map((x, i) => x.text ? (i ? '[' + x.name + ']\n' : '') + x.text : '').filter(Boolean).join('\n\n'),
        merge: { at: now, from: src.map((x) => ({ id: x.id, name: x.m.name })), ref: refs[0], refs, renamed, added, same, pending: true } });
      if (all.every((x) => x.page && ma.page && x.page.id === ma.page.id)) m.page = ma.page; else delete m.page;
      const pfs = all.map((x) => x.pageFrames).filter(Boolean);
      if (pfs.length) {
        const u = (key) => Array.from(new Set([].concat(...pfs.map((p) => core.arr(p[key])))));
        m.pageFrames = { at: pfs.map((p) => p.at).filter(Boolean).sort()[0] || now, pages: u('pages'), secs: u('secs'), ids: u('ids') };
      }
      m.ignore = Object.assign({}, ...all.slice().reverse().map((x) => x.ignore || {}));
      delete m.shared; delete m.stale; delete m.dir; delete m.readonly;
      core.writeJson(path.join(dst, 'meta.json'), m);
      return { ok: true, id: nid, name, count: src.length, added, same, renamed: Object.values(renamed).reduce((s, r) => s + Object.keys(r).length, 0), refs };
    }
    if (b.action !== 'delete' && b.action !== 'ignore') throw new Error('알 수 없는 작업입니다.');
    const id = nn(b.id); if (!okId(id) || !core.exists(path.join(C.protoRoot, id))) throw new Error('프로토타입을 찾지 못했습니다: ' + id);
    // 갱신 필요 항목 무시(2026-11-13): items [{nodeId, at, add, gone}]
    //  추가됨 → 기준 목록(pageFrames.ids)에 넣어 다시 뜨지 않게, 없어짐 → 계속 무시, 고쳐짐 · 수정 완료 → 그 시각까지 무시(그 뒤에 또 바뀌면 다시 뜸)
    if (b.action === 'ignore') {
      const mf = path.join(C.protoRoot, id, 'meta.json'), m = core.readJson(mf); if (!m) throw new Error('프로토타입 정보를 읽지 못했습니다: ' + id);
      const its = core.arr(b.items).filter((x) => x && /^\d+:\d+$/.test(nn(x.nodeId))).slice(0, 200); if (!its.length) throw new Error('무시할 항목을 골라 주세요.');
      m.ignore = m.ignore && typeof m.ignore === 'object' ? m.ignore : {};
      for (const x of its) {
        const nid = nn(x.nodeId);
        if (x.add) { if (m.pageFrames && Array.isArray(m.pageFrames.ids)) { if (!m.pageFrames.ids.includes(nid)) m.pageFrames.ids.push(nid); } else m.ignore[nid] = { at: core.now(), add: true }; }
        else if (x.gone) m.ignore[nid] = { at: core.now(), gone: true };
        else if (x.doc) m.ignore['doc:' + nid] = { at: nn(x.at) || core.now() };   // UX 문서 바뀜(2026-12-10): 그 수정본까지 무시, 다시 고쳐지면 다시 뜬다
        else m.ignore[nid] = { at: nn(x.at) || core.now() };
      }
      core.writeJson(mf, m);
      return { ok: true, ignored: its.length };
    }
    const tr = path.join(C.protoRoot, '_trash'); fs.mkdirSync(tr, { recursive: true });
    fs.renameSync(path.join(C.protoRoot, id), path.join(tr, id + '_' + stamp()));
    // 팀에 공유한 것이면 공유도 내린다(남겨 두면 이 PC에서 해제할 길이 없어짐)
    const shd = path.join(C.histDir, 'prototypes', C.pcSlug + '--' + id); if (core.exists(shd)) { fs.rmSync(shd, { recursive: true, force: true }); core.syncWant(); }
    return { ok: true };
  });

  // ── POST /api/history {action: add | sync} — 요청 없이 채팅으로 고친 것을 이력에 남기기 · 깃 동기화 바로 ──
  on('POST', '/api/history', async ({ req, body, q, T }) => {
    const b = await body();
    if (b.action === 'add') {
      // 공유 작업 기록 더하기: 화면에서는 쓰기 권한(변경 이력 · Workbench)이 있어야(2026-12-08 점검). Claude(curl)는 그대로
      if (!core.canWrite(req, ['history', 'workbench'])) throw new Error(core.roMsg('history'));
      const title = nn(b.title).trim(), text = nn(b.text).trim();
      if (!title && !text) throw new Error('작업 내용을 입력해 주세요.');
      const name = C.pcSlug + '_' + stamp();
      saveHistEntry(name, { id: name, kind: 'work', team: b.team ? nn(b.team) : T.team, at: core.now(), by: nn(b.by), doneBy: nn(b.doneBy), pc: C.pcName,
        reqId: '', fileKey: nn(b.fileKey), fileName: nn(b.fileName), page: nn(b.page), frame: nn(b.frame), nodeId: nn(b.nodeId),
        type: nn(b.type), text: title || text, note: title ? text : '', shot: copyHistShot(b.fileKey, b.nodeId, name) });
    } else if (b.action === 'sync') { core.syncWant(); await new Promise((r) => setTimeout(r, 700)); }
    else throw new Error('알 수 없는 action: ' + nn(b.action));
    const all = q.get('all') === '1';
    let items = core.listJson(C.histEntries).map((n) => core.readJson(path.join(C.histEntries, n))).filter((x) => x != null && !core.preReset(x));   // 초기화 앞의 것은 보이지 않게
    if (!all) items = items.filter((e) => core.itemTeam(e) === T.team);
    const st = core.readJson(C.syncStat);
    return { pc: C.pcName, pcSlug: C.pcSlug, team: all ? '' : T.team, syncing: !!(st && st.busy), sync: st, items };
  });

  // ── POST /api/me/password {current, next} — 내 비밀번호 바꾸기 ──
  on('POST', '/api/me/password', async ({ body, res, sendJson }) => {
    const u = core.currentUser(); if (!u) return sendJson(res, 401, { error: '로그인이 필요합니다.', login: true });
    const b = await body();
    if (!core.testPw(u, nn(b.current))) { await new Promise((r) => setTimeout(r, 600)); throw new Error('지금 비밀번호가 맞지 않습니다.'); }
    const nw = nn(b.next);
    if (nw.length < 8) throw new Error('새 비밀번호는 8자 이상이어야 합니다.');
    if (nw === nn(b.current)) throw new Error('지금과 다른 비밀번호를 입력해 주세요.');
    core.setPw(u, nw); core.saveAccount(u); core.writeLogin(u);
    return { ok: true };
  });

  // ── POST /api/teamprojects {action: add|update|move|delete, team, key, link, name, group, dir} — 팀 프로젝트(Figma 링크) 목록 · 순서(2026-11-16) ──
  //  관리 권한 teamProjects(최고관리자는 늘) + 자기 소속 팀만. 배열 순서 = 작업 순서(1 → 2 → 3, 구분(group)마다 1부터 - 2026-12-23). 지워도 PC의 projects/{key}(캡처 · 목록)는 그대로
  on('POST', '/api/teamprojects', async ({ req, body, T }) => {
    const b = await body(), act = nn(b.action);
    const tid = nn(b.team) || T.team;
    if (!core.teamIds().includes(tid)) throw new Error('팀을 찾지 못했습니다: ' + tid);
    if (!core.canManage(req, 'teamProjects')) throw new Error('「팀 프로젝트 링크 관리」 권한이 없습니다. 최고관리자에게 요청하세요.');
    if (core.isBrowser(req) && core.authRequired() && !core.myTeams().includes(tid)) throw new Error('소속된 팀의 프로젝트만 고칠 수 있습니다.');
    const groupIn = (s) => nn(s).replace(/\s+/g, ' ').trim().slice(0, 30);
    let items = core.readTeamProjects(tid), groups = core.readTeamGroups(tid); const cu = core.currentUser();
    const k = nn(b.key), i = items.findIndex((x) => x.key === k);
    if (act === 'add') {
      const link = core.cleanFig(nn(b.link).trim()), key = h.keyOf(link);
      if (!h.testKey(key)) throw new Error('Figma 파일 링크가 아닙니다.');
      if (items.some((x) => x.key === key)) throw new Error('이미 이 팀 프로젝트에 있는 파일입니다.');
      if (items.length >= 20) throw new Error('팀 프로젝트는 20개까지 둘 수 있습니다.');
      items.push({ key, name: nn(b.name).trim().slice(0, 60), link, group: groupIn(b.group), addedAt: core.now(), by: cu ? cu.name || cu.id : '' });
    } else if (act === 'update') {
      if (i < 0) throw new Error('팀 프로젝트를 찾지 못했습니다.');
      if (b.name != null) items[i].name = nn(b.name).trim().slice(0, 60);
      // 링크 바꾸기(2026-11-19): 같은 파일의 다른 페이지 링크든 다른 파일이든 바꿀 수 있다. 다른 파일이면 프로젝트 키도 바뀐다(이 팀에 이미 있는 파일이면 거절)
      if (b.link != null) {
        const link = core.cleanFig(nn(b.link).trim()), nk = h.keyOf(link);
        if (!h.testKey(nk)) throw new Error('Figma 파일 링크(figma.com/design/…)를 넣어 주세요.');
        if (nk !== k && items.some((x, j) => j !== i && x.key === nk)) throw new Error('이 팀에 이미 있는 Figma 파일입니다.');
        items[i].link = link; items[i].key = nk;
      }
      // 일정 범위(2026-12-16): 일정의 메뉴 · 업무명에 이 말이 든 줄만 이 프로젝트 진척도로 센다. 비우면 팀 일정 전체
      if (b.schedule != null) items[i].schedule = nn(b.schedule).trim().slice(0, 60);
      // 구분을 바꾸면 그 구분의 맨 뒤로 간다. 처음 쓰는 구분이면 제자리(구분 순서가 밀리지 않게)
      if (b.group != null && groupIn(b.group) !== core.projGroup(items[i])) {
        const g = groupIn(b.group), og = core.projGroup(items[i]), it = items.splice(i, 1)[0], last = items.map(core.projGroup).lastIndexOf(g); it.group = g; items.splice(last < 0 ? i : last + 1, 0, it);
        // 구분 이름 바꾸기: 옛 구분에 남은 프로젝트가 없고 새 구분에 담당자가 없으면 담당자도 따라간다(2026-12-23)
        if (og && g && groups[og] && !items.some((x) => core.projGroup(x) === og) && !core.groupViewers(groups, g).length) { groups[g] = groups[og]; delete groups[og]; }
      }
    } else if (act === 'move') {
      if (i < 0) throw new Error('팀 프로젝트를 찾지 못했습니다.');
      const j = i + (parseInt(b.dir, 10) < 0 ? -1 : 1); if (j < 0 || j >= items.length || core.projGroup(items[j]) !== core.projGroup(items[i])) return { ok: true, items };   // 순서는 구분 안에서만
      const t = items[i]; items[i] = items[j]; items[j] = t;
    } else if (act === 'delete') {
      if (i < 0) throw new Error('팀 프로젝트를 찾지 못했습니다.');
      items.splice(i, 1);
    } else if (act === 'viewers') {
      // 구분별 담당자(2026-12-23): 그 팀 소속 계정만(최고관리자는 늘 보니 빼고). 비우면 팀 전체
      const g = groupIn(b.group); if (!g) throw new Error('구분을 정한 프로젝트만 담당자를 고를 수 있습니다.');
      if (!items.some((x) => core.projGroup(x) === g)) throw new Error('구분을 찾지 못했습니다: ' + g);
      const ok = new Set(core.readAccounts().filter((a) => !a.admin && a.active !== false && core.userTeams(a).includes(tid)).map((a) => String(a.id).toLowerCase()));
      const v = [...new Set(core.arr(b.viewers).map((x) => nn(x).toLowerCase()).filter((x) => ok.has(x)))];
      if (v.length) groups[g] = { viewers: v }; else delete groups[g];
    } else throw new Error('알 수 없는 작업: ' + act);
    core.saveTeamProjects(tid, items, groups);
    return { ok: true, items };
  });

  // ── POST /api/accounts — 계정 · 팀 관리(최고관리자) ──
  on('POST', '/api/accounts', async ({ req, body }) => {
    // 「팀 프로젝트 링크 관리」 권한으로 계정 관리에 들어온 사람은 계정 · 팀을 바꿀 수 없다(팀 프로젝트는 /api/teamprojects)
    //  화면이 아닌 호출(Claude · curl)도 이 PC에 최고관리자가 로그인해 있을 때만(2026-12-23 보안 점검 7번 F5: 머리글을 빼면 확인을 건너뛰어 관리자 비밀번호를 바꿀 수 있었다)
    if (!core.isAdmin(req) || (core.authRequired() && !(core.currentUser() || {}).admin)) throw new Error('계정 · 팀 설정은 최고관리자만 바꿀 수 있습니다.');
    const b = await body(); const act = nn(b.action);
    if (act.startsWith('team-')) {
      const tid = nn(b.team && b.team.id).trim().toLowerCase(), tname = nn(b.team && b.team.name).trim();
      let teams = core.readTeams(); const t = teams.find((x) => x.id === tid);
      if (act === 'team-add') {
        if (!/^[a-z][a-z0-9-]{1,31}$/.test(tid)) throw new Error('팀 아이디는 영문 소문자로 시작하고 영문 소문자 · 숫자 · - 로 2~32자입니다.');
        if (t) throw new Error('이미 있는 팀 아이디입니다: ' + tid);
        if (!tname) throw new Error('팀 이름을 입력해 주세요.');
        if (teams.some((x) => nn(x.name) === tname)) throw new Error('같은 이름의 팀이 있습니다: ' + tname);
        teams = core.fillTeamColors(teams); const cu = core.currentUser();
        teams.push({ id: tid, name: tname, createdAt: core.now(), by: cu ? cu.id : null }); teams = core.fillTeamColors(teams);
      } else if (act === 'team-update') {
        if (!t) throw new Error('팀을 찾지 못했습니다: ' + tid);
        if (!tname) throw new Error('팀 이름을 입력해 주세요.');
        if (teams.some((x) => nn(x.name) === tname && x.id !== tid)) throw new Error('같은 이름의 팀이 있습니다: ' + tname);
        t.name = tname;
      } else if (act === 'team-managers') {
        // 팀 관리자(2026-12-16): 그 팀 프로젝트 전체를 「프로젝트」 메뉴에서 본다(나중에 더한 프로젝트도)
        if (!t) throw new Error('팀을 찾지 못했습니다: ' + tid);
        const ids = new Set(core.readAccounts().filter((a) => !a.admin).map((a) => String(a.id).toLowerCase()));   // 최고관리자는 이미 모두 보니 빼고
        t.managers = [...new Set(core.arr(b.managers).map((x) => nn(x).toLowerCase()).filter((x) => ids.has(x)))];
      } else if (act === 'team-delete') {
        if (!t) throw new Error('팀을 찾지 못했습니다: ' + tid);
        if (t.legacy) throw new Error(`「${t.name}」 팀은 지금까지의 데이터가 있는 팀이라 지울 수 없습니다.`);
        const n = core.readAccounts().filter((a) => !a.admin && core.userTeams(a).includes(tid)).length;
        if (n) throw new Error(`「${t.name}」 팀에 계정이 ${n} 개 있습니다. 계정에서 이 팀을 먼저 빼 주세요.`);
        const td = path.join(C.histDir, 'teams', tid); let has = false;
        const walk = (d) => { let es = []; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; } for (const x of es) { if (has) return; if (x.isDirectory()) walk(path.join(d, x.name)); else has = true; } };
        walk(td); if (has) throw new Error(`「${t.name}」 팀의 데이터(.history/teams/${tid})가 있어 지울 수 없습니다.`);
        teams = teams.filter((x) => x.id !== tid);
      }
      core.saveTeams(teams); return { ok: true };
    }
    const id = nn(b.id).trim().toLowerCase(), allT = core.teamIds();
    const pickTeams = [...new Set(core.arr(b.teams).filter((x) => allT.includes(x)))];
    const pickMenus = core.arr(b.menus).filter((x) => core.MENU_KEYS.includes(x));
    const pickWrites = core.arr(b.writes).filter((x) => core.WRITE_KEYS.includes(x) && pickMenus.includes(x));
    const pickApproves = core.arr(b.approves).filter((x) => core.APPROVE_KEYS.includes(x));
    const pickManages = core.arr(b.manages).filter((x) => core.MANAGE_KEYS.includes(x));
    if (act === 'add') {
      if (!/^[a-z0-9._-]{3,32}$/.test(id)) throw new Error('아이디는 영문 소문자 · 숫자 · . _ - 로 3~32자입니다.');
      if (core.readAccount(id)) throw new Error('이미 있는 아이디입니다: ' + id);
      if (!nn(b.name).trim()) throw new Error('이름을 입력해 주세요.');
      if (nn(b.pw).length < 8) throw new Error('비밀번호는 8자 이상이어야 합니다.');
      const cu = core.currentUser();
      const a = { id, name: nn(b.name).trim(), admin: false, teams: pickTeams, menus: pickMenus, writes: pickWrites, approves: pickApproves, manages: pickManages, active: true, createdAt: core.now(), createdBy: cu ? cu.id : null };
      core.setPw(a, nn(b.pw)); core.saveAccount(a);
    } else if (act === 'update') {
      const a = core.readAccount(id); if (!a) throw new Error('계정을 찾지 못했습니다: ' + id);
      // 화면이 연 뒤 다른 곳(다른 관리자 · 깃 동기화 · 본인 비밀번호 바꾸기)에서 바뀌었으면 덮어쓰지 않는다(2026-12-08 점검). base가 없는 예전 화면은 그대로
      if (b.base !== undefined && nn(b.base) !== nn(a.updatedAt)) throw new Error('그사이 다른 곳에서 이 계정이 바뀌었습니다. 목록을 다시 읽었으니 확인한 뒤 다시 저장해 주세요.');
      const oldName = nn(a.name);
      if (nn(b.name).trim()) a.name = nn(b.name).trim();
      if (!a.admin) {
        if (b.menus != null) { a.menus = pickMenus; a.writes = pickWrites; }
        if (b.approves != null) a.approves = pickApproves;
        if (b.manages != null) a.manages = pickManages;
        if (b.teams != null) a.teams = pickTeams;
        if (b.active != null) a.active = !!b.active;
      }
      if (nn(b.pw).length) { if (nn(b.pw).length < 8) throw new Error('비밀번호는 8자 이상이어야 합니다.'); core.setPw(a, nn(b.pw)); }
      core.saveAccount(a);
      const me = core.readSetup(); if (me.login && nn(me.login.id) === id) core.writeLogin(a);
      // 이름을 바꾸면 알림 · 메시지의 받는 사람 · 보낸 사람 이름도(2026-12-04, 요청 작성자 이름은 그대로 - 계정 관리 화면에서 알린다)
      if (oldName && oldName !== a.name) { try { require('./notices').rename(id, oldName, a.name); } catch (e) {} }
    } else if (act === 'delete') {
      const a = core.readAccount(id); if (!a) throw new Error('계정을 찾지 못했습니다: ' + id);
      if (a.admin) throw new Error('최고관리자 계정은 지울 수 없습니다.');
      fs.rmSync(path.join(C.acctDir, id + '.json'), { force: true }); core.syncWant();
    } else throw new Error('알 수 없는 작업: ' + act);
    return { ok: true };
  });

  // ── POST /api/alive · /api/bye {id} — 브라우저 탭 열림(20초마다) · 닫힘. 열린 탭이 모두 닫히면 서버를 끈다(3단계에서) ──
  C.pages = C.pages || {}; C.anyPage = C.anyPage || false;
  for (const ep of ['/api/alive', '/api/bye']) on('POST', ep, async ({ raw }) => {
    let id = ''; try { id = nn(JSON.parse((await raw()).toString('utf8').replace(/^﻿/, '')).id); } catch (e) {}
    if (/^[A-Za-z0-9-]{6,64}$/.test(id)) { if (ep === '/api/alive') { C.pages[id] = Date.now(); C.anyPage = true; C.emptySince = null; } else delete C.pages[id]; }
    return { ok: true, pages: Object.keys(C.pages).length };
  }, { readSafe: true });
  // ── POST /api/usage — 요청 없이 한 작업의 토큰 사용량 기록(2026-11-16, 예전 usage.ps1 -From … 대신. 윈도우 · 맥 같음) ──
  //  {from(「진행 중」으로 바꾼 시각, 필수), to?, by, title, team, frame?, nodeId?, fileKey?, fileName?, page?} 또는 {reqId}
  on('POST', '/api/usage', async ({ body, browser }) => {
    // 사용량은 서버 · Claude만 남긴다. 화면에는 쓰는 곳이 없어 받지 않는다(2026-12-24, 보안 점검 8번 F29: 보기 권한만으로 다른 팀 · 다른 사람 기록을 넣을 수 있었다)
    if (browser) throw new Error('사용량은 화면에서 넣을 수 없습니다.');
    const b = await body(), s = (v) => (v == null ? '' : String(v));
    const out = await usage.record({ reqId: s(b.reqId), from: s(b.from), to: s(b.to), by: s(b.by), title: s(b.title), team: s(b.team), frame: s(b.frame), nodeId: s(b.nodeId), fileKey: s(b.fileKey), fileName: s(b.fileName), page: s(b.page) });
    return { ok: /^(USAGE|NOUSAGE)/.test(out), out };
  });
  // ── POST /api/shutdown — 서버 끄기(이 서버에서 연 페이지만) ──
  on('POST', '/api/shutdown', async ({ req, res, sendJson }) => {
    const o = req.headers.origin; if (o && o !== `http://localhost:${C.port}`) throw new Error('허용되지 않은 요청입니다.');
    if (!core.anyWrite(req)) throw new Error('읽기 권한만 있는 계정은 서버를 끌 수 없습니다.');   // 2026-12-08 점검
    sendJson(res, 200, { ok: true }); console.log(`\n  [${core.now()}] 종료 요청으로 서버를 껐습니다.`);
    require('./sync').waitIdle(30000).then(() => setTimeout(() => process.exit(0), 200));   // 깃 동기화가 합치는 중이면 끝난 뒤(2026-12-08 점검)
  }, { readSafe: true });

  // ── POST /api/setup · /api/setup/launch — 시작 안내 저장 · 앱 실행 버튼 ──
  const W = process.platform === 'win32', LAD = process.env.LOCALAPPDATA || '';
  const figmaExe = C.isMac ? '/Applications/Figma.app' : path.join(LAD, 'Figma', 'Figma.exe');
  // 서버와 따로 도는 프로그램 띄우기(기다리지 않음). 윈도우에서 PowerShell을 detached로 띄우면 콘솔이 없어 바로 끝나므로 윈도우는 detached 없이(서버가 꺼져도 남는다)
  const detach = (cmd, args, o) => { const p = spawn(cmd, args, Object.assign({ stdio: 'ignore', windowsHide: true, cwd: C.root }, o || {}, { detached: W ? !!(o && o.windowsHide === false) : true })); p.on('error', () => {}); p.unref(); return p; };
  // 윈도우에서 사람이 볼 창(터미널 · 설치 창) 띄우기(2026-11-24): 서버는 창 없이(숨김) 떠 있어서, spawn의 detached로 띄운 PowerShell은
  //  콘솔을 받지 못해 창이 안 보였다(정다예 PC 「Claude 로그인」 버튼). cmd의 start로 띄우면 늘 새 창(또는 Windows 터미널 탭)이 열린다.
  //  o.wait: 그 창이 닫힐 때까지 cmd가 기다린다(돌려준 프로세스로 열려 있는지 볼 수 있음, 깃허브 연결)
  const openWin = (title, exe, args, o) => {
    o = o || {};
    const q = (x) => { x = String(x); return /[\s"&|<>^()]/.test(x) ? '"' + x.replace(/"/g, '\\"') + '"' : x; };
    const line = '/d /s /c "start "' + String(title).replace(/"/g, '') + '" ' + (o.wait ? '/wait ' : '') + '/d "' + C.root + '" ' + [exe].concat(args || []).map(q).join(' ') + '"';
    const p = spawn('cmd.exe', [line], { stdio: 'ignore', windowsHide: true, windowsVerbatimArguments: true, cwd: C.root, env: o.env || process.env, detached: !o.wait });
    p.on('error', () => {}); if (!o.wait) p.unref();
    return p;
  };
  const shellOpen = (target) => (C.isMac ? detach('open', [target]) : detach('cmd', ['/c', 'start', '""', target], { windowsHide: true }));
  let loginProc = null;
  function startAgent() {
    const cc = h.findClaudeCode(); if (!cc) throw new Error('Claude Code를 찾지 못했습니다. Claude 데스크톱 앱(Code 탭)을 한 번 열거나 Claude Code를 설치해 주세요.');
    if (h.agentInfo().alive) throw new Error('이미 백그라운드 감시 중입니다.');
    fs.rmSync(path.join(C.root, 'workbench', '.agent_stop'), { force: true });
    // 2026-11-16~ Node 한 벌(node/agent.js, 감시까지 포함). 이 서버를 돌리는 Node로 띄운다(서버가 꺼져도 남는다). 파일이 없으면 예전 스크립트
    const aj = path.join(C.root, 'node', 'agent.js');
    if (core.exists(aj)) {
      const args = [aj, '--claude', cc, '--port', String(C.port)];
      // 윈도우: 이 서버가 다른 프로그램(Claude 앱 Code 탭 · 터미널)의 작업 그룹(Job) 안에서 떴으면, 그냥 띄운 자식도 그 그룹에 묶여
      //  그 프로그램이 로그아웃 · 종료할 때 함께 죽는다(2026-11-20 — Claude 앱 로그아웃마다 백그라운드 감시가 꺼지던 원인).
      //  WMI(Win32_Process.Create)로 띄우면 그룹 밖(WmiPrvSE 아래)에서 뜬다. 창은 숨김. 안 되면 예전 방식
      if (!C.isMac) {
        const q = (s) => "'" + String(s).replace(/'/g, "''") + "'";
        const cl = [process.execPath].concat(args).map((x) => '"' + String(x).replace(/"/g, '\\"') + '"').join(' ');
        const ps = `$si = New-CimInstance -ClassName Win32_ProcessStartup -ClientOnly -Property @{ShowWindow=[uint16]0}; ` +
          `$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine=${q(cl)}; CurrentDirectory=${q(C.root)}; ProcessStartupInformation=$si}; ` +
          `if ($r.ReturnValue -ne 0) { exit 1 }`;
        try {
          const r = spawnSync('powershell', ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(ps, 'utf16le').toString('base64')], { timeout: 20000, windowsHide: true });
          if (r.status === 0) return;
        } catch (e) {}
      }
      const p = spawn(process.execPath, args, { cwd: C.root, stdio: 'ignore', windowsHide: true, detached: true }); p.on('error', () => {}); p.unref(); return;
    }
    if (C.isMac) detach('/bin/sh', ['-c', `nohup perl ${sq(path.join(C.root, 'workbench', 'agent.pl'))} ${sq(cc)} >/dev/null 2>&1 &`]);
    else detach('powershell', ['-NoProfile', '-WindowStyle', 'Hidden', '-ExecutionPolicy', 'Bypass', '-File', path.join(C.root, 'workbench', 'agent.ps1'), '-Claude', cc]);
  }
  function openClaudeCli() {
    const cc = h.findClaudeCode(); if (!cc) throw new Error('Claude Code를 찾지 못했습니다. Claude 데스크톱 앱(Code 탭)을 한 번 열거나 Claude Code를 설치해 주세요.');
    // Figma MCP가 없으면 등록: 서버를 멈추지 않게 비동기로(2026-11-18 — spawnSync로 최대 2분 모든 API가 멈추던 것). npm으로 깐 claude.cmd는 cmd.exe로 감싼다(셸 없이 .cmd를 띄우면 EINVAL)
    const cli = (args, done) => {
      let p, out = '';
      try {
        p = !C.isMac && /\.(cmd|bat)$/i.test(cc)
          ? spawn('cmd.exe', ['/d', '/s', '/c', '"' + [cc].concat(args).map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(' ') + '"'], { windowsHide: true, windowsVerbatimArguments: true })
          : spawn(cc, args, { windowsHide: true });
      } catch (e) { return done(''); }
      const t = setTimeout(() => { try { p.kill(); } catch (e) {} }, 60000);
      p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; });
      p.on('error', () => { clearTimeout(t); done(out); }); p.on('close', () => { clearTimeout(t); done(out); });
    };
    cli(['mcp', 'list'], (o) => { if (!/^(claude\.ai )?figma/mi.test(o)) cli(['mcp', 'add', '--transport', 'http', '--scope', 'user', 'figma', 'https://mcp.figma.com/mcp'], (o2) => console.log(`  [${core.now()}] Figma MCP 등록: ` + String(o2).replace(/\s+/g, ' ').slice(0, 160))); });
    if (C.isMac) spawn('osascript', ['-e', 'tell application "Terminal" to do script ' + as(`cd ${sq(C.root)} && ${sq(cc)}`), '-e', 'tell application "Terminal" to activate'], { detached: true, stdio: 'ignore' }).unref();
    else {
      // 창을 닫으면 감시가 바로 다시 확인하게(2026-12-02): 창을 연 순간 확인하면 아직 로그인 전이라 「안 됨」 → 2분 뒤에야 다시 봐서,
      //  로그인하고 창을 닫아도 연결이 안 된 것처럼 보이고 창을 한 번 더 띄워야 했다. .agent_recheck = 세션은 그대로, 준비 확인만 다시
      const lp = openWin('Claude 로그인 · Figma 연결', 'powershell', ['-NoExit', '-Command', `& '${String(cc).replace(/'/g, "''")}'`], { wait: true });
      lp.on('exit', () => { try { core.writeText(path.join(C.root, 'workbench', '.agent_recheck'), new Date().toISOString()); } catch (e) {} });
    }
    try { core.writeText(path.join(C.root, 'workbench', '.agent_renew'), new Date().toISOString()); } catch (e) {}
  }
  on('POST', /^\/api\/setup(\/launch)?$/, async ({ req, body, res, send }) => {
    const o = req.headers.origin; if (o && o !== `http://localhost:${C.port}`) throw new Error('허용되지 않은 요청입니다.');
    const b = await body(); const p = new URL(req.url, 'http://x').pathname;
    if (p === '/api/setup') {
      const s = core.readSetup();
      // 옛 링크로 되돌리지 않기(2026-11-25): 화면이 알던 링크(figmaUrlWas)와 지금 링크가 다르면 그사이 Workbench 작업 페이지 바꾸기 등으로 바뀐 것 — 거절하고 다시 보게 한다
      if (b.figmaUrl != null && b.figmaUrlWas != null && nn(b.figmaUrlWas) !== nn(s.figmaUrl) && nn(b.figmaUrl) !== nn(s.figmaUrl)) throw new Error(`작업 링크가 그사이 다른 곳에서 바뀌었습니다(지금: ${nn(s.figmaUrl) || '없음'}). 칸을 지금 값으로 다시 채웠으니 확인한 뒤 바꿀 때만 다시 누르세요.`);
      // 이미 정한 작업 링크를 바꾸면 작업 페이지가 바뀐다 - Workbench 쓰기 권한이 있어야(2026-12-08 점검: Workbench의 「작업 페이지로」는 막는데 여기는 열려 있었다). 처음 정하기는 그대로
      // 비우기(시작 안내 [처음부터 다시])는 작업 페이지를 바꾸지 않으니 막지 않는다(2026-12-14)
      if (b.figmaUrl != null && nn(b.figmaUrl) && nn(s.figmaUrl) && nn(b.figmaUrl) !== nn(s.figmaUrl) && !core.canWrite(req, ['workbench'])) throw new Error(core.roMsg('workbench') + ' (작업 링크 바꾸기)');
      if (b.figmaUrl != null) b.figmaUrl = core.cleanFig(nn(b.figmaUrl));
      for (const k of ['done', 'user', 'figmaUrl', 'autoAt', 'autoWatch']) if (b[k] != null) s[k] = b[k];
      // 시작 안내에서 고른 방법(2026-11-13): Figma 연결 = plugin | token, Claude 연결 = app | cli
      if (['plugin', 'token'].includes(nn(b.figmaWay))) s.figmaWay = nn(b.figmaWay);
      if (['app', 'cli'].includes(nn(b.claudeWay))) s.claudeWay = nn(b.claudeWay);
      if (b.checks) s.checks = b.checks;
      if (b.claudePath != null) {
        let cp = (nn(b.claudePath).split(/\r?\n/).find((x) => x.trim()) || '').trim().replace(/^"+|"+$/g, '');
        if (cp) { let ok = false; try { ok = fs.statSync(cp).isFile(); } catch (e) {} if (!ok) throw new Error(`그 경로에서 Claude Code를 찾지 못했습니다: ${cp} (where claude 결과를 그대로 붙여 넣으세요)`);
          if (!core.okClaudePath(cp)) throw new Error(`Claude Code 경로로 쓸 수 없는 자리입니다: ${cp} (내 사용자 폴더나 프로그램 폴더에 설치된 claude만 됩니다. 비워 두면 저절로 찾습니다)`); }
        s.claudePath = cp;
      }
      s.updatedAt = core.now(); core.writeJson(C.setupFile, s);
      const k = h.keyOf(s.figmaUrl);
      if (h.testKey(k)) ensureProj(k, s.figmaUrl);
      if (b.figmaUrl != null && h.testKey(k)) { const pj = h.readProj(k); if (pj && pj.link !== s.figmaUrl) { pj.link = nn(s.figmaUrl); saveProj(pj); } setEditablePage(k, s.figmaUrl); }
      return { state: s, env: h.setupEnv() };
    }
    switch (nn(b.app)) {
      case 'figma': {
        if (!core.exists(figmaExe)) throw new Error('Figma 데스크톱 앱이 설치되어 있지 않습니다.');
        const u = nn(b.url), ok = /^https:\/\/(www\.)?figma\.com\//.test(u);
        if (C.isMac) detach('open', ok ? ['-a', 'Figma', u] : ['-a', 'Figma']); else detach(figmaExe, ok ? [u] : []);
        break;
      }
      case 'claude': {
        if (C.isMac) { if (!core.exists('/Applications/Claude.app')) throw new Error('Claude 데스크톱 앱이 설치되어 있지 않습니다.'); detach('open', ['-a', 'Claude']); break; }
        const app = (() => { try { const r = spawnSync('powershell', ['-NoProfile', '-Command', "(Get-AppxPackage -Name 'Claude' | Select-Object -First 1).PackageFamilyName"], { encoding: 'utf8', timeout: 15000, windowsHide: true }); const f = String(r.stdout || '').trim(); if (f) return `shell:AppsFolder\\${f}!Claude`; } catch (e) {} const exe = path.join(LAD, 'AnthropicClaude', 'claude.exe'); return core.exists(exe) ? exe : null; })();
        if (!app) throw new Error('Claude 데스크톱 앱이 설치되어 있지 않습니다.');
        if (app.startsWith('shell:')) detach('explorer.exe', [app]); else detach(app, []);
        break;
      }
      case 'folder': if (C.isMac) detach('open', [C.root]); else detach('explorer.exe', [C.root]); break;
      case 'install': {
        const ids = { git: 'Git.Git', figma: 'Figma.Figma', claude: 'Anthropic.Claude' }, pages = { git: 'https://git-scm.com/downloads', figma: 'https://www.figma.com/downloads/', claude: 'https://claude.ai/download' };
        const w = nn(b.what); if (!ids[w]) throw new Error('알 수 없는 설치: ' + w);
        if (C.isMac) { if (w === 'git') detach('/usr/bin/xcode-select', ['--install']); else detach('open', [pages[w]]); }
        else if (h.setupEnv().winget) openWin('설치 · ' + w, 'winget', ['install', '--id', ids[w], '-e']); else shellOpen(pages[w]);
        break;
      }
      case 'git-login': {
        if (C.demo) throw new Error('체험판은 깃허브에 연결하지 않습니다. 작업 이력은 이 PC에만 저장됩니다.');   // DEMO-ONLY
        if (loginProc && loginProc.exitCode == null) throw new Error('깃허브 연결 창이 이미 열려 있습니다.');
        const env = Object.assign({}, process.env, { WB_USER: nn(core.readSetup().user) });
        if (C.isMac) spawn('osascript', ['-e', 'tell application "Terminal" to do script ' + as('bash ' + sq(path.join(C.root, 'workbench', 'github_login.sh'))), '-e', 'tell application "Terminal" to activate'], { detached: true, stdio: 'ignore', env }).unref();
        else { loginProc = openWin('깃허브 연결', 'powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(C.root, 'workbench', 'github_login.ps1')], { wait: true, env }); loginProc.on('error', () => {}); loginProc.unref(); }
        break;
      }
      case 'claude-cli': openClaudeCli(); break;
      case 'agent-start': if (!core.anyWrite(req)) throw new Error('읽기 권한만 있는 계정은 감시를 켜고 끌 수 없습니다.'); startAgent(); break;
      case 'agent-stop': if (!core.anyWrite(req)) throw new Error('읽기 권한만 있는 계정은 감시를 켜고 끌 수 없습니다.'); fs.rmSync(path.join(C.root, 'workbench', '.agent_restart'), { force: true }); core.writeText(path.join(C.root, 'workbench', '.agent_stop'), 'person ' + new Date().toISOString()); break;   // 사람이 멈춤(에이전트가 「중지 (사람)」으로 기록, 업데이트 다시 켜기 표시도 지움)
      default: throw new Error('알 수 없는 앱: ' + nn(b.app));
    }
    return { ok: true };
  });
  Object.assign(h, { startAgent, isLoginOpen: () => !!(loginProc && loginProc.exitCode == null) });

  // ── POST /api/sheet {action: config | pat | test | write} — 일정 연결(구글 시트 · Azure DevOps) ──
  async function sheetCall(T, q) {
    const cf = core.readJson(T.sheetConf) || {};
    if (!cf.webapp || !cf.token) throw new Error('구글 시트가 아직 연결되지 않았습니다. 일정/작업의 [시트 연결]에서 웹 앱 주소와 비밀값을 넣어 주세요.');
    if (!core.okWebapp(cf.webapp)) throw new Error('시트 연결 설정의 웹 앱 주소가 구글 Apps Script 주소가 아니라 보내지 않았습니다. [시트 연결]에서 주소를 다시 넣어 주세요.');
    q.token = nn(cf.token);
    let r; try { r = await fetch(nn(cf.webapp), { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(q), redirect: 'follow', signal: AbortSignal.timeout(60000) }); }
    catch (e) { throw new Error('구글 시트에 닿지 못했습니다: ' + e.message); }
    return h.sheetCheck(await r.text());
  }
  on('POST', '/api/sheet', async ({ body, T, res, send }) => {
    const b = await body(); const old = core.readJson(T.sheetConf) || {};
    switch (nn(b.action)) {
      case 'config': {
        if (nn(b.provider) === 'azure') {
          const az = b.azure || {}, org = nn(az.org).trim().replace(/\/+$/, '');
          if (!/^https:\/\/(dev\.azure\.com\/[^/\s]+|[A-Za-z0-9-]+\.visualstudio\.com)$/.test(org)) throw new Error('조직 주소는 https://dev.azure.com/{조직} 또는 https://{조직}.visualstudio.com 형식입니다.');
          if (!nn(az.project).trim()) throw new Error('프로젝트 이름을 넣어 주세요.');
          const cf = Object.assign({}, old, { provider: 'azure', azure: { org, project: nn(az.project).trim(), scope: nn(az.scope).trim(), startField: nn(az.startField).trim(), endField: nn(az.endField).trim(), doneStates: nn(az.doneStates).trim(), report: nn(az.report).trim().slice(0, 80) }, by: meName(), at: core.now() });   // report: 주간보고 WBS(2026-11-19) — 이 제목의 최신 「… / All」 주간보고로 일정표
          // 시트로 보내기(2026-12-21): {sheetUrl(탭 링크), webapp, token} - 비밀값은 비우면 그대로, 시트 주소를 비우면 끔
          if (b.push !== undefined) {
            const pp = b.push || {}, op = old.push || {}, su = nn(pp.sheetUrl).trim();
            if (!su) delete cf.push;
            else {
              const gm = /[#&?]gid=(\d+)/.exec(su); if (!/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[A-Za-z0-9_-]+/.test(su) || !gm) throw new Error('보낼 시트는 탭 링크(…/spreadsheets/d/…/edit?gid=…)로 넣어 주세요.');
              let wa = nn(pp.webapp).trim() || nn(op.webapp); if (!/^https:\/\/script\.google\.com\/(a\/macros\/[A-Za-z0-9.-]+|macros)\/s\/[A-Za-z0-9_-]+\/exec$/.test(wa)) throw new Error('웹 앱 주소는 https://script.google.com/macros/s/…/exec(회사 계정이면 …/a/macros/회사/s/…/exec) 형식입니다.');
              const tk = nn(pp.token).trim() || nn(op.token); if (!tk) throw new Error('시트 웹 앱의 비밀값(TOKEN)을 넣어 주세요.');
              cf.push = { sheetUrl: su, gid: gm[1], webapp: wa, token: tk };
            }
          }
          core.writeJson(T.sheetConf, cf); core.syncWant(); return { ok: true };
        }
        let wa = nn(b.webapp).trim(); if (wa && !/^https:\/\/script\.google\.com\/(a\/macros\/[A-Za-z0-9.-]+|macros)\/s\/[A-Za-z0-9_-]+\/exec$/.test(wa)) throw new Error('웹 앱 주소는 https://script.google.com/macros/s/…/exec 형식입니다.');
        if (!wa) wa = nn(old.webapp);
        let tk = nn(b.token).trim(); if (!tk) tk = nn(old.token);
        core.writeJson(T.sheetConf, { provider: 'google', sheetUrl: nn(b.sheetUrl).trim(), webapp: wa, token: tk, wbsGid: nn(b.wbsGid).trim(), minutes: nn(b.minutes).trim(), cols: b.cols === undefined ? null : b.cols, azure: old.azure === undefined ? null : old.azure, by: meName(), at: core.now() });
        core.syncWant(); return { ok: true };
      }
      // 시트로 보내기(2026-12-21): 지금 일정표를 설정한 시트 탭에 바로 쓴다
      case 'push': return h.azurePush(T, null, true);
      case 'pushed': return h.pushedByBrowser(T, b.sig);   // 브라우저가 시트로 보냈음(결과는 못 읽음)
      case 'pat': {
        const f = path.join(C.setupDir, 'azure_pat.json'), pt = core.readJson(f) || {}, v = nn(b.pat).trim();
        if (v) pt[T.team] = v; else delete pt[T.team];
        core.writeJson(f, pt); return { ok: true, azurePat: !!v };
      }
      // 연결 확인: Azure DevOps면 작업 항목을 한 번 읽어 몇 개인지(2026-11-17), 구글이면 시트 목록
      case 'test': {
        if (nn(old.provider) === 'azure') { const d = await h.azureItems(T); return { ok: true, count: d.count, total: d.total, warn: d.warn, sample: d.values.slice(1, 4).map((r) => r[0] + ' ' + r[2]) }; }
        send(res, 200, 'application/json; charset=utf-8', await sheetCall(T, { action: 'sheets' })); return;
      }
      case 'write': {
        const cells = core.arr(b.cells).map((c) => ({ row: parseInt(c.row, 10) || 0, col: parseInt(c.col, 10) || 0, value: nn(c.value) }));
        if (!cells.length) throw new Error('바꿀 칸이 없습니다.');
        const q = { action: 'write', cells }; if (b.gid) q.gid = nn(b.gid); if (b.name) q.sheet = nn(b.name);
        send(res, 200, 'application/json; charset=utf-8', await sheetCall(T, q)); return;
      }
      default: throw new Error('알 수 없는 작업입니다.');
    }
  });

  // ── POST /api/attach?ext=: 첨부 원본(이미지 · PDF · 글)을 임시로(등록할 때 요청 ID 이름으로 옮김) ──
  on('POST', '/api/attach', async ({ q, raw }) => {
    let ext = String(q.get('ext') || '').toLowerCase(); if (ext === 'jpeg') ext = 'jpg'; if (ext === 'markdown') ext = 'md';
    const img = ATT_IMG.includes(ext);
    if (['doc', 'xls', 'ppt'].includes(ext)) throw new Error('옛 형식(' + ext.toUpperCase() + ')은 글을 읽을 수 없습니다. Office에서 「다른 이름으로 저장」으로 ' + ext.toUpperCase() + 'X 형식으로 저장해 올려 주세요.');
    if (!img && !ATT_DOC.includes(ext)) throw new Error('첨부할 수 없는 형식입니다(가능: 이미지 PNG · JPG · GIF · WEBP, PDF, 글 TXT · MD · CSV, 엑셀 · 워드 · 파워포인트 XLSX · DOCX · PPTX).');
    const max = img ? ATT_IMG_MAX : ATT_DOC_MAX, over = img ? '이미지는 7.5MB 이하만 첨부할 수 있습니다.' : '문서 · 글 파일은 30MB 이하만 첨부할 수 있습니다.';
    let buf; try { buf = await raw(max + 1); } catch (e) { throw new Error(over); }
    if (!buf.length || buf.length > max) throw new Error(over);
    // 암호 · 문서보안(DRM)이 걸린 Office 파일은 zip이 아니라 암호 컨테이너(D0 CF 11 E0)라 글을 읽을 수 없다 — 올리기 전에 알린다
    if (ATT_OFFICE.includes(ext) && buf.length > 8 && buf.readUInt32BE(0) === 0xD0CF11E0) throw new Error('암호나 문서보안(DRM)이 걸린 파일이라 글을 읽을 수 없습니다. 보안을 풀거나 PDF로 저장해 올려 주세요.');
    fs.mkdirSync(attachTmp, { recursive: true });
    const old = Date.now() - 6 * 3600 * 1000;   // 등록하지 않고 남은 임시 파일은 6시간 뒤 지운다
    core.rmGlob(attachTmp, (x) => { try { return fs.statSync(path.join(attachTmp, x)).mtimeMs < old; } catch (e) { return false; } });
    const tmp = crypto.randomUUID().replace(/-/g, '') + '.' + ext;
    fs.writeFileSync(path.join(attachTmp, tmp), buf);
    // Office 문서: 글을 뽑아 같은 이름의 .txt.md로(등록할 때 요청 ID 이름의 .md로 옮김). 뽑지 못하면 원본만 둔다
    let chars = 0;
    if (ATT_OFFICE.includes(ext)) { try { const t = require('./office').toText(buf, ext); if (t) { fs.writeFileSync(path.join(attachTmp, tmp.replace(/\.[a-z]+$/, '.txt.md')), t, 'utf8'); chars = t.length; } } catch (e) {} }
    return { tmp, chars };
  });

  // ── POST /api/requests {action: add | update | answer | delete} ──
  on('POST', '/api/requests', async ({ req, body, T, res, send }) => {
    const b = await body();
    if (!core.exists(C.reqFile)) core.writeText(C.reqFile, '{"version":1,"items":[]}');
    const r = core.readJson(C.reqFile) || { version: 1, items: [] };
    const now = core.now(); let items = core.arr(r.items).filter(Boolean);
    const find = () => { const x = items.find((i) => i.id === b.id); if (!x) throw new Error('요청을 찾지 못했습니다: ' + nn(b.id)); return x; };
    switch (b.action) {
      case 'add': {
        const txt = nn(b.text).trim(); if (!txt) throw new Error('수정 내용을 입력해 주세요.');
        let n = seqNext(items, 'R');
        const rid = 'R' + String(n).padStart(3, '0');
        const imgs = saveAttach(rid, b.images);
        // 작성자: 로그인을 쓰는 화면에서 온 요청은 지금 로그인한 사람(2026-12-08 점검 - 로그아웃 전 열어 둔 탭의 이름 칸 값이 남아 다른 사람 이름으로 저장됐다)
        const by = (core.isBrowser(req) && core.authRequired() && core.currentUser() && core.meName()) || nn(b.by);
        // pageId(2026-11-27): 페이지 이름이 바뀌면(Inventory_tobe → Inventory_tobe(진행중)) 이름만으로는 Workbench 「이 페이지」 목록에서 빠졌다
        const it = { id: rid, uid: core.pcCode() + '-' + rid, team: b.team ? nn(b.team) : T.team, nodeId: nn(b.nodeId), frame: nn(b.frame), page: nn(b.page), pageId: pageIdOf(b.fileKey, b.page, b.pageId), fileKey: nn(b.fileKey), fileName: nn(b.fileName),
          editable: !!b.editable, type: nn(b.type), priority: nn(b.priority), layout: nn(b.layout), text: txt, status: '대기', note: '', author: by, updatedBy: by, createdAt: now, updatedAt: now };
        if (imgs.length) it.images = imgs;
        if (pickModel(b.model)) it.model = pickModel(b.model);
        if (pickEffort(b.effort)) it.effort = pickEffort(b.effort);
        if (b.planFirst) it.planFirst = true;   // 계획 먼저(2026-12-03): 고치기 전에 계획 · 예상 비용을 보이고 「진행」을 받는다(requests-more.md 「큰 요청 계획 먼저」)
        // 화면설계 케이스(1 부분 수정 · 2 신규 · 3 다시 그리기, 규칙 저장소 flow/)와 이어 갈 작업 기록(work-logs/{work}.md, 비면 0단계부터 새 작업)
        if (['1', '2', '3'].includes(nn(b.case))) { it.case = nn(b.case); it.work = /^[^\\/:*?"<>|]{1,120}$/.test(nn(b.work)) ? nn(b.work) : ''; if (b.stage != null && b.stage !== '') it.stage = parseInt(b.stage, 10); }
        // 수정할 부분 표시(Workbench에서 캡처 위에 그린 사각형): Figma 프레임 좌표 {n, x, y, w, h}, att = 그 부분을 잘라 낸 첨부의 순번(images, 1부터), shotAt = 그때 캡처 시각
        const mk = core.arr(b.marks).filter((m) => m && +m.w > 0 && +m.h > 0).slice(0, 20)
          .map((m, i) => ({ n: i + 1, x: Math.round(+m.x || 0), y: Math.round(+m.y || 0), w: Math.round(+m.w), h: Math.round(+m.h), att: parseInt(m.att, 10) || 0 }));
        if (mk.length) { it.marks = mk; if (b.shotAt) it.shotAt = nn(b.shotAt); }
        if (b.fixRows) it.fixRows = core.arr(b.fixRows).slice(0, 200).map((x) => ({ doc: nn(x.doc), file: nn(x.file), n: nn(x.n), cid: nn(x.cid) }));
        // 작업대기에서 요청한 항목 표시(2026-12-04): 요청 목록은 PC마다라 다른 PC는 같은 반영 대기 항목을 또 요청했다 → 그 팀 규칙 저장소 pending/.busy/에
        //  항목마다 {key, req, by, pc, at}을 남긴다(깃 공유). 화면(/api/backlog의 marks)이 하루 동안 「다른 PC 요청」으로 보인다
        if (it.fixRows && it.fixRows.length) { try {
          const md = path.join(core.teamCtx(it.team).guideRoot, 'pending', '.busy'); fs.mkdirSync(md, { recursive: true });
          for (const x of it.fixRows) { const k = `${x.doc}|${x.file}|${x.n}`; core.writeJson(path.join(md, Buffer.from(k).toString('base64url') + '.json'), { key: k, req: it.id, uid: it.uid, by: it.author, pc: C.pcName, at: now }); }
          core.syncWant();
        } catch (e) {} }
        // 앞 단계에서 가져오기(팀 프로젝트, 2026-11-16): 요청은 받는 쪽(다음 단계) 파일 · 작업 페이지에 걸고, 원본은 from에. 원본 파일은 고치지 않는다
        //  mode 'copy' = 그대로 옮기기(「다음 단계로 보내기」 버튼), 'edit' = 원본을 읽고 고친 수정본을 받는 쪽에 만들기
        if (b.from && h.testKey(nn(b.from.key))) {
          const f = b.from;
          it.from = { key: nn(f.key), name: nn(f.name).slice(0, 80), page: nn(f.page).slice(0, 120), pageId: /^\d+:\d+$/.test(nn(f.pageId)) ? nn(f.pageId) : '',
            nodeId: /^\d+:\d+$/.test(nn(f.nodeId)) ? nn(f.nodeId) : '', frame: nn(f.frame).slice(0, 120), step: parseInt(f.step, 10) || 0, toStep: parseInt(f.toStep, 10) || 0 };
          it.mode = nn(b.mode) === 'copy' ? 'copy' : 'edit';
        }
        items = [it].concat(items); histFromRequest(it); break;
      }
      case 'update': {
        const hit = find();
        // 감시가 맡기면서 먼저 「진행 중」으로 바꾼 요청(claim, 2026-12-14): 그 세션이 규칙대로 「진행 중」을 한 번 더 보내도 거절하지 않는다(10분 안 · 한 번)
        if (nn(b.status) === '진행 중' && nn(hit.status) === '진행 중' && !b.force && hit.claimAt && !b.claim && Date.now() - (Date.parse(hit.claimAt) || 0) < 600000) { delete hit.claimAt; b.force = true; }
        if (nn(b.status) === '진행 중' && nn(hit.status) === '진행 중' && !b.force) throw new Error(`이미 진행 중인 요청입니다(다른 Claude 세션이 처리 중): ${hit.id}. 이 요청은 건너뛰세요.`);
        // 끝난 요청을 다시 집지 않기(2026-11-13 점검 F6, force로도 안 됨 2026-12-08): 「완료」를 Claude가 「진행 중」으로 바꾸려 하면 거절. 다시 하려면 사람이 Workbench 「다시 진행」(→ 대기)
        if (nn(b.status) === '진행 중' && nn(hit.status) === '완료') throw new Error(`이미 끝난 요청입니다: ${hit.id}. 이 요청은 건너뛰세요(다시 하려면 새 요청으로).`);
        // 사람이 멈춘 요청: 「다시 진행」(→ 대기)으로 풀기 전에는 Claude가 진행 중 · 완료로 바꾸지 못한다(멈춘 줄 모르고 이어 하던 세션이 덮어쓰지 않게)
        //  2026-11-17: force로도 넘지 못하고, 멈춤을 푸는 것(→ 대기)은 화면(사람)에서만 — 끊겼다 이어 하던 Claude가 force · 대기로 풀던 구멍을 막음
        if (hit.stopped && nn(hit.status) === '보류') {
          if (!core.isBrowser(req)) throw new Error(`사람이 멈춘 요청입니다: ${hit.id}. 처리하지 말고 멈추세요(다시 하려면 사람이 Workbench에서 「다시 진행」).`);
          if (nn(b.status) === '대기') hit.stopped = null;
        }
        if (nn(b.status) === '대기' && core.isBrowser(req)) delete hit.restored;   // 사람이 이 PC에서 다시 진행 - 이제 다른 PC의 답도 그대로 받는다
        if (b.status === '진행 중' && hit.status !== '진행 중') { hit.startedAt = now; hit.frames = []; }
        // 처리 구간(runs): 「진행 중」이 끝날 때마다 쌓아, 보류 · 대기로 갔다가 다시 한 요청도 사용량을 모두 더한다(usage.ps1 · F7)
        if (b.status && nn(b.status) !== '진행 중' && nn(hit.status) === '진행 중' && hit.startedAt) h.closeRun(hit, now);
        if (Object.prototype.hasOwnProperty.call(b, 'frames')) {
          const fr = []; for (const f of core.arr(b.frames).filter(Boolean)) { const nid = nn(f.nodeId); if (/^\d+:\d+$/.test(nid) && !fr.some((x) => x.nodeId === nid)) fr.push({ nodeId: nid, name: nn(f.name) }); }
          hit.frames = fr.slice(0, 12);
        }
        const wasDone = nn(hit.status) === '완료';
        if (!Object.prototype.hasOwnProperty.call(b, 'ask') && b.note != null && !core.isBrowser(req) && core.askInNote(b.note)) throw new Error('질문(Q○)은 ask.items로 보내세요: [{no, q, table?, options:[{t, rec?, why?, then?}] 2 ~ 6개, note?, basis?}]. note에 질문을 글로 적지 않습니다(docs/claude/requests.md 「요청마다」 4 「질문(ask)」).');
        if (Object.prototype.hasOwnProperty.call(b, 'ask')) hit.ask = core.askCheck(b.ask, b.note != null ? b.note : hit.note);   // 질문은 ask.items로(틀리면 여기서 거절, 2026-12-14)
        else if (b.status && nn(b.status) !== nn(hit.status)) hit.ask = null;
        // 넘겨 준 요청(2026-12-04): 다른 PC가 이어 받아 처리 중인 요청을 「대기」로 돌리면 두 PC가 같은 요청을 처리한다 - 종료 처리만 된다
        if (nn(b.status) === '대기' && hit.handoff && nn(hit.status) !== '대기') throw new Error(`다른 PC(${nn(hit.handoff.pc) || nn(hit.handoff.by)})가 이어 받은 요청이라 다시 진행할 수 없습니다: ${hit.id}. 끝내려면 「종료 처리」를 쓰세요.`);
        if (b.claim && nn(b.status) === '진행 중') hit.claimAt = now; else if (b.status) delete hit.claimAt;
        if (b.status) hit.status = nn(b.status);
        // 질문이 남은 「완료」(2026-12-04): 답을 기다리는 요청은 「보류」여야 「답할 것」 · 답 고르기에 나온다(requests-flow.md) - 「보류」로 바꿔 저장
        const askFix = !!(hit.ask && nn(hit.status) === '완료');
        if (askFix) hit.status = '보류';
        // 작업 기준 줄 지키기(2026-11-30 R014): note를 새로 보내면 앞 note가 통째로 바뀌어 끝의 「작업 기준: …」 줄이 사라졌다
        //  (「진행 중」으로 바꾸며 보내는 짧은 note, 답을 받아 note가 비워진 뒤 등). 새 note에 그 줄이 없으면 마지막 작업 기준 줄을 끝에 붙인다
        if (b.note != null) {
          const basisRe = /^작업 기준:.*$/m;
          let nt = nn(b.note);
          const mine = basisRe.exec(nt);
          if (mine) hit.basisLine = mine[0];
          else {
            const last = basisRe.exec(nn(hit.note));
            const keep = last ? last[0] : nn(hit.basisLine);
            if (keep && nt.trim()) { nt = nt.replace(/\s+$/, '') + '\n\n' + keep; hit.basisLine = keep; }
          }
          hit.note = nt;
        }
        if (hit.ask && Array.isArray(hit.ask.items) && hit.ask.items.length && (b.note != null || Object.prototype.hasOwnProperty.call(b, 'ask'))) hit.note = core.askMd(hit.note, hit.ask);
        if (askFix && !/질문이 남아 「보류」로/.test(nn(hit.note))) hit.note = (nn(hit.note).replace(/\s+$/, '') + '\n\n(서버: 질문이 남아 「보류」로 저장했습니다 - 답을 받으면 이어 처리합니다.)').trim();
        if (b.text != null && nn(b.text).trim()) hit.text = nn(b.text).trim();
        // 이 요청이 이어 가는 작업 기록 이름(2026-11-18 이어 받기): 다른 PC가 같은 기록을 이어 받으면 서버가 이 요청에 표시한다
        if (b.work != null && /^[^\\/:*?"<>|]{1,120}$/.test(nn(b.work).trim())) hit.work = nn(b.work).trim().replace(/\.md$/i, '');
        hit.updatedAt = now;
        if (b.by) hit.updatedBy = nn(b.by);
        if (nn(hit.status) === '완료' && core.arr(hit.frames).length) { try { addCatalogFrames(nn(hit.fileKey), nn(hit.page), hit.frames); } catch (e) {} }
        // 처음 완료될 때: Figma 토큰이 있으면 고친 프레임을 서버가 뒤에서 다시 캡처(figma.js)
        if (!wasDone && nn(hit.status) === '완료' && core.arr(hit.frames).length && h.figmaAfterDone) { try { h.figmaAfterDone(nn(hit.fileKey) || h.workKey(), hit.frames, nn(hit.id)); } catch (e) {} }
        histFromRequest(hit); break;
      }
      // 종료 처리(2026-12-03): 사람이 「보류」 · 「대기」 요청을 답 없이 닫는다(더 하지 않음). 답 기록에 「종료 처리 - 이유」, 이어 가던 작업 기록은 그대로 둔다
      case 'close': {
        const hit = find(), prev = nn(hit.status);
        if (!['보류', '대기'].includes(prev)) throw new Error(`「${prev}」인 요청은 종료 처리할 수 없습니다(보류 · 대기만, 진행 중이면 먼저 멈추세요).`);
        const why = nn(b.reason).trim().slice(0, 500);
        hit.replies = core.arr(hit.replies).filter(Boolean).concat([{ at: now, by: nn(b.by), q: hit.ask ? nn(hit.ask.q) : '', text: '종료 처리' + (why ? ' - ' + why : ''), close: true }]);
        hit.ask = null; hit.stopped = null; hit.status = '완료';
        hit.note = `종료 처리 — 더 하지 않고 닫았습니다 (${nn(b.by) || '사람'}${why ? ' · ' + why : ''}).` + (nn(hit.note) ? '\n\n' + nn(hit.note) : '');
        hit.updatedAt = now; if (b.by) hit.updatedBy = nn(b.by);
        histFromRequest(hit); break;
      }
      case 'answer': {
        const hit = find(); const txt = nn(b.text).trim(); if (!txt) throw new Error('답을 고르거나 입력해 주세요.');
        // 답할 수 있는 때만(2026-12-14 점검 - 두 탭 · Enter 두 번으로 처리 중인 요청이 「대기」로 돌아갔다). 다른 PC로 보내는 답(handoffTick)과 같은 조건
        if (!(nn(hit.status) === '보류' || (nn(hit.status) === '완료' && hit.ask)) || hit.stopped) throw new Error(`이미 답했거나 답할 수 없는 상태(「${nn(hit.status)}」)입니다: ${hit.id}. 화면을 새로 고쳐 확인하세요.`);
        const qq = hit.ask ? nn(hit.ask.q) : nn(hit.note);
        hit.replies = core.arr(hit.replies).filter(Boolean).concat([{ at: now, by: nn(b.by), q: qq, text: txt }]);
        hit.ask = null;
        // 앞 보고 남기기(2026-12-04): 답하면 note가 비워져 Claude의 앞 보고가 사라졌다 - prevNote로 두고 화면에서 접어 보인다
        if (b.resolve) hit.status = '완료'; else { if (nn(hit.note).trim()) hit.prevNote = { at: nn(hit.updatedAt), text: nn(hit.note) }; hit.status = '대기'; hit.note = ''; delete hit.restored; }
        hit.updatedAt = now; if (b.by) hit.updatedBy = nn(b.by);
        histFromRequest(hit); break;
      }
      // 원래 답변(2026-11-18): 백그라운드 감시가 한 차례를 마치면 Claude가 남긴 원래 답변(요약 글 전체)을 그 차례에 처리한 요청마다 붙인다.
      //  Workbench는 note(요약본)를 보이고 「자세히」를 누르면 이것을 보인다. 요청마다 최근 5개(차례마다 하나), 하나에 2만 자까지. 상태 · 변경 시각은 바꾸지 않는다
      case 'raw': {
        const txt = nn(b.text).trim(); if (!txt) throw new Error('원래 답변이 비어 있습니다.');
        const ids = core.arr(b.ids).map(nn).filter((x) => /^R\d+$/.test(x));
        for (const id of ids) {
          const hit = items.find((i) => i.id === id); if (!hit) continue;
          hit.raws = core.arr(hit.raws).filter(Boolean).concat([{ at: now, text: txt.slice(0, 20000), cut: txt.length > 20000 }]).slice(-5);
          histFromRequest(hit);
        }
        break;
      }
      // 감시가 센 일(2026-12-03): 새 세션으로 처리 시작(session) · 큰 대화로 세션을 닫음(sizeClose) · 사용 한도(limit) · 오류 응답(error)을
      //  요청마다 stats에 더한다. 사용량 기록(usage.js)이 그대로 옮겨 적는다. 상태 · 변경 시각은 바꾸지 않는다
      case 'agentEvent': {
        const k = { session: 'sessions', sizeClose: 'sizeCloses', limit: 'limits', error: 'errors' }[nn(b.kind)];
        if (!k) throw new Error('kind는 session · sizeClose · limit · error');
        for (const id of core.arr(b.ids).map(nn).filter((x) => /^R\d+$/.test(x))) {
          const hit = items.find((i) => i.id === id); if (!hit) continue;
          hit.stats = Object.assign({ sessions: 0, sizeCloses: 0, limits: 0, errors: 0 }, hit.stats || {});
          hit.stats[k]++;
        }
        break;
      }
      // 멈추기(2026-11-16): 「대기」 · 「진행 중」 요청을 사람이 멈춘다 → 「보류」(stopped). 진행 중이면 백그라운드 감시에 그 요청을 끊으라고 알린다
      //  (workbench/.agent_cancel에 요청 ID — agent.js가 그 요청을 처리 중인 Claude 세션만 끊는다). 이미 Figma에 반영된 것은 되돌리지 않는다
      case 'stop': {
        const hit = find(), prev = nn(hit.status);
        if (!['대기', '진행 중'].includes(prev)) throw new Error(`「${prev}」인 요청은 멈출 수 없습니다(대기 · 진행 중만).`);
        if (prev === '진행 중' && hit.startedAt) h.closeRun(hit, now);
        const hm = now.slice(11, 16), who = nn(b.by) || core.meName() || '사람';   // 누가 멈췄는지: 로그인 계정 이름(없으면 시작 안내 이름)
        hit.status = '보류'; hit.ask = null; hit.stopped = { by: who, at: now, was: prev };
        if (nn(hit.note).trim()) hit.prevNote = { at: nn(hit.updatedAt), text: nn(hit.note) };   // Claude의 마지막 보고를 남긴다(답할 때와 같게, 2026-12-14)
        hit.note = `멈춤 — ${who}가 ${hm}에 멈췄습니다.` + (prev === '진행 중' ? ' 그때까지 Figma에 반영된 것은 그대로입니다.' : '') + ' 다시 하려면 「다시 진행」을 누르세요.';
        hit.updatedAt = now; hit.updatedBy = who;
        if (prev === '진행 중') { try { const cf = path.join(C.root, 'workbench', '.agent_cancel'); const old = String(core.readText(cf) || ''); core.writeText(cf, (old ? old + '\n' : '') + hit.id); } catch (e) {} }
        histFromRequest(hit); break;
      }
      /* 이어서 진행(2026-11-27): 변경 이력에서 같은 팀 다른 PC의 「대기 · 보류」 요청을 골라 이 PC의 새 요청으로 이어 받는다.
         요청 내용 · 대상 · 케이스 · 작업 기록(work) · 첨부 사본을 옮기고 takeover에 원래 요청을 남긴다. Claude는 원래 요청의 이력(note · 질문과 답)과
         작업 기록을 읽고 Figma 지금 상태에서 이어 한다(requests.md). 원래 요청은 그 PC의 handoffTick이 「이어 받음」으로 바꾸고, 이 요청이 끝나면 함께 닫는다 */
      case 'takeover': {
        const eid = nn(b.entry);
        if (!/^[a-z0-9-]+_R\d+$/.test(eid)) throw new Error('이어 받을 요청을 찾지 못했습니다.');
        const slug = eid.replace(/_R\d+$/, '');
        if (slug === C.pcSlug) throw new Error('이 PC의 요청은 이어 받지 않고 그대로 「다시 진행」하면 됩니다.');
        const e = core.readJson(path.join(C.histEntries, eid + '.json'));
        if (!e || e.kind !== 'request' || core.preReset(e)) throw new Error('이어 받을 요청을 찾지 못했습니다: ' + eid);
        if (core.itemTeam(e) !== T.team) throw new Error('다른 팀의 요청은 이어 받을 수 없습니다.');
        if (!['대기', '보류'].includes(nn(e.status))) throw new Error(`「${nn(e.status)}」인 요청은 이어 받을 수 없습니다(대기 · 보류만 — 진행 중이면 그 PC에서 멈춘 뒤).`);
        const dup = items.find((i) => i.takeover && i.takeover.entry === eid && nn(i.status) !== '완료');
        if (dup) throw new Error(`이미 이 PC에서 이어 받은 요청이 있습니다: ${nn(dup.uid) || dup.id}.`);
        const n = seqNext(items, 'R'), rid = 'R' + String(n).padStart(3, '0');
        const ouid = nn(e.uid) || core.reqUid(slug, nn(e.reqId)) || (nn(e.pc) + ' ' + nn(e.reqId));
        // 첨부: 변경 이력의 줄인 사본(attach/{이름}_n.jpg)을 이 요청 이름으로(원본 PDF · 글은 그 PC에만 있어 옮기지 못한다)
        const imgs = []; let k = 0;
        for (const a of core.arr(e.images).filter(Boolean)) {
          const src = path.join(C.histDir, nn(a)); if (!/^attach\/[^\\/]+\.jpg$/.test(nn(a)) || !core.exists(src) || !core.plainIn(src)) continue;
          k++; const f = `${rid}_${k}.jpg`; fs.mkdirSync(attachDir, { recursive: true }); fs.copyFileSync(src, path.join(attachDir, f));
          imgs.push({ file: 'workbench/req_images/' + f, small: 'workbench/req_images/' + f, name: '이어 받은 첨부 ' + k, size: fs.statSync(path.join(attachDir, f)).size });
        }
        const who = nn(b.by) || core.meName() || '';
        const it = { id: rid, uid: core.pcCode() + '-' + rid, team: T.team, nodeId: nn(e.nodeId), frame: nn(e.frame), page: nn(e.page), pageId: pageIdOf(e.fileKey, e.page, e.pageId), fileKey: nn(e.fileKey), fileName: nn(e.fileName),
          editable: true, type: nn(e.type), priority: '', layout: nn(e.layout), text: nn(e.text), status: '대기', note: '', author: who, updatedBy: who, createdAt: now, updatedAt: now,
          takeover: { entry: eid, uid: ouid, by: nn(e.by), pc: nn(e.pc), slug, req: nn(e.reqId), status: nn(e.status), at: now } };
        if (['1', '2', '3'].includes(nn(e.case))) it.case = nn(e.case);
        if (e.work) it.work = nn(e.work);
        if (imgs.length) it.images = imgs;
        if (core.arr(e.marks).length) it.marks = core.arr(e.marks).filter(Boolean);
        items = [it].concat(items); histFromRequest(it); break;
      }
      case 'delete': {
        { const d = items.find((i) => i.id === b.id); if (d && nn(d.status) === '진행 중') throw new Error(`처리 중인 요청은 지울 수 없습니다: ${d.id}. 먼저 멈추세요.`); }
        markDeleted(items.find((i) => i.id === b.id)); items = items.filter((i) => i.id !== b.id); histRemove(b.id);
        if (/^R\d+$/.test(nn(b.id))) core.rmGlob(attachDir, (x) => x.startsWith(b.id + '_'));
        break;
      }
      default: throw new Error('알 수 없는 action: ' + nn(b.action));
    }
    r.items = items; r.version = (parseInt(r.version, 10) || 0) + 1;
    core.writeJson(C.reqFile, r);
    // 사용량은 「진행 중」 구간이 끝날 때마다 다시 센다(2026-11-20): 완료 때만 세면 멈춘 요청 · 보류 · 나눠서 이어 가는 요청(대기)은 끝날 때까지 안 잡혔다.
    //  기록 이름이 {PC}_{요청 ID}라 그때까지의 구간(runs)을 모두 더한 값으로 덮어쓴다
    if (b.action === 'update' || b.action === 'stop') {
      const it2 = items.find((i) => i && i.id === b.id), lr = it2 ? core.arr(it2.runs).slice(-1)[0] : null;
      if (it2 && nn(it2.status) !== '진행 중' && lr && lr.to === now) startUsage(nn(b.id));
      else if (b.action === 'update' && b.status === '완료' && it2) startUsage(nn(b.id));
    }
    send(res, 200, 'application/json; charset=utf-8', fs.readFileSync(C.reqFile));
  });
};
