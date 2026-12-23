// 원본 xlsx(풀린 폴더)의 그림(xl/media + 시트 drawing의 위치)을 지금 시트 묶음(meta.books[KEY])에 더한다(2026-12-07).
// 그림 파일은 시트 CSV 옆 images/ 폴더에 「sheetNN_순번.확장자」로 복사하고, meta.books[KEY].images = {csv: [{at:"A61", dx, dy, w, h, src}]}
//   at = 왼쪽 위가 걸린 칸(엑셀 줄 번호 그대로, 1부터), dx · dy = 그 칸 안에서 떨어진 px, w · h = 보이는 크기(px), src = 문서 폴더 기준 경로.
// 시트는 원본의 보이는 시트와 묶음 시트를 앞에서부터 짝짓는다(xlsx2book.js와 같은 차례). 줄은 원본 줄 번호 그대로(xlsx2book으로 막 만든 묶음 기준).
// node images2book.js <풀린 xlsx> <glossary 폴더> <book key> [--dry]
const fs = require('fs'), path = require('path');
const [, , SRC, GDIR, KEY, DRY] = process.argv;
if (!SRC || !GDIR || !KEY) { console.log('node images2book.js <풀린 xlsx> <문서 폴더> <book key> [--dry]'); process.exit(1); }
const safe = require('./safe'), rd = (p) => safe.readIn(SRC, p);   // 풀린 폴더 안의 보통 파일만(보안 점검 7번)
const ent = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const attr = (tag, name) => { const m = new RegExp('\\s' + name + '="([^"]*)"').exec(tag); return m ? ent(m[1]) : null; };
const colName = (n) => { let s = ''; n++; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; };
const EMU = 9525;   // 1px = 9525 EMU
const px = (v) => Math.round((+v || 0) / EMU);
// 관계 파일: 대상 경로를 풀린 폴더 기준으로(「/xl/…」 절대 · 「../media/…」 상대 모두)
function relsOf(file) {
  const dir = path.posix.dirname(file), rf = dir + '/_rels/' + path.posix.basename(file) + '.rels', o = {};
  (rd(rf).match(/<Relationship [^>]*\/>/g) || []).forEach((t) => {
    const tg = attr(t, 'Target') || ''; o[attr(t, 'Id')] = { type: attr(t, 'Type') || '', target: tg.startsWith('/') ? tg.slice(1) : path.posix.normalize(dir + '/' + tg) };
  });
  return o;
}
const wb = rd('xl/workbook.xml'), wbRels = relsOf('xl/workbook.xml');
const srcSheets = (wb.match(/<sheet [^>]*\/>/g) || []).map((t) => ({ name: attr(t, 'name'), hidden: !!attr(t, 'state') && attr(t, 'state') !== 'visible', file: (wbRels[attr(t, 'r:id')] || {}).target })).filter((s) => !s.hidden && s.file);

function anchors(sheetFile) {
  const rels = relsOf(sheetFile), out = [];
  Object.values(rels).filter((r) => /\/drawing$/.test(r.type)).forEach((dr) => {
    const x = rd(dr.target), drels = relsOf(dr.target);
    (x.match(/<(?:xdr:)?(?:oneCellAnchor|twoCellAnchor|absoluteAnchor)[\s\S]*?<\/(?:xdr:)?(?:oneCellAnchor|twoCellAnchor|absoluteAnchor)>/g) || []).forEach((a) => {
      const emb = /<a:blip [^>]*r:embed="([^"]+)"/.exec(a); if (!emb || !drels[emb[1]]) return;   // 그림만(도형 · 차트는 뺌)
      const from = /<(?:xdr:)?from>([\s\S]*?)<\/(?:xdr:)?from>/.exec(a); if (!from) return;
      const g = (n) => +((new RegExp('<(?:xdr:)?' + n + '>(-?\\d+)<').exec(from[1]) || [])[1] || 0);
      // 크기: 그림 자체 크기(spPr a:xfrm a:ext) → 없으면 anchor의 ext
      const xe = /<a:xfrm[^>]*>[\s\S]*?<a:ext [^>]*\/>/.exec(a), ae = xe ? /<a:ext [^>]*\/>/.exec(xe[0])[0] : (/<(?:xdr:)?ext [^>]*\/>/.exec(a) || [''])[0];
      const w = px(attr(ae, 'cx')), h = px(attr(ae, 'cy')); if (!w || !h) return;
      out.push({ r: g('row'), c: g('col'), dx: px(g('colOff')), dy: px(g('rowOff')), w, h, media: drels[emb[1]].target });
    });
  });
  return out.sort((p, q) => p.r - q.r || p.c - q.c);
}

const metaPath = path.join(GDIR, 'meta.json'), meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')), book = meta.books && meta.books[KEY];
if (!book) { console.log('묶음이 없습니다: ' + KEY); process.exit(1); }
const keys = Object.keys(book.sheets || {});
keys.forEach((k) => { if (!safe.outPath(GDIR, k, safe.CSV)) safe.stop('시트 경로가 문서 폴더 밖이거나 모양이 다릅니다: ' + k); });
if (keys.length !== srcSheets.length) console.log(`! 시트 수가 다름: 묶음 ${keys.length} · 원본 ${srcSheets.length} (앞에서부터 짝지음)`);
const images = {}, copies = []; let total = 0, bytes = 0, skipped = 0;
keys.forEach((k, i) => {
  const src = srcSheets[i]; if (!src) return;
  // 그림은 xl/media의 그림 파일만: 받은 엑셀이 이 PC의 다른 파일(토큰 등)을 가리켜 공유 폴더로 복사하게 할 수 있었다(F2)
  const list = anchors(src.file).filter((a) => { if (safe.media(SRC, a.media)) return true; skipped++; console.log(`! 건너뜀(그림 파일이 아니거나 xl/media 밖): ${src.name} ← ${a.media}`); return false; }); if (!list.length) return;
  const dir = path.posix.dirname(k) + '/images/', stem = path.posix.basename(k).replace(/\.csv$/i, '');
  images[k] = list.map((a, n) => {
    const ext = (path.posix.extname(a.media) || '.png').toLowerCase(), rel = dir + stem + '_' + (n + 1) + ext;
    const to = safe.outPath(GDIR, rel, safe.PIC), from = safe.media(SRC, a.media); if (!to) safe.stop('그림을 둘 자리가 문서 폴더 밖입니다: ' + rel);
    copies.push([from, to]);
    try { bytes += fs.statSync(from).size; } catch (e) {}
    const o = { at: colName(a.c) + (a.r + 1), w: a.w, h: a.h, src: rel }; if (a.dx) o.dx = a.dx; if (a.dy) o.dy = a.dy; return o;
  });
  total += list.length;
  console.log(`${k} ← ${src.name} | 그림 ${list.length}: ${images[k].map((o) => o.at + ' ' + o.w + '×' + o.h).join(', ')}`);
});
console.log(`그림 ${total}개 · ${(bytes / 1048576).toFixed(1)}MB` + (skipped ? ` · 건너뜀 ${skipped}개` : ''));
// 예전 그림(이 묶음 images/ 폴더)만 지운다. 경로는 공유로 온 meta.json 값이라 이 도구가 만든 이름 · 자리가 아니면 두고 알린다(F8)
const olds = new Set(); Object.values(book.images || {}).forEach((l) => (Array.isArray(l) ? l : []).forEach((o) => { const r = o && o.src, f = safe.relOk(r, safe.PIC) ? safe.realIn(GDIR, r) : ''; if (f) olds.add(f); else if (r) console.log('! 지우지 않음(이 묶음의 그림이 아님): ' + r); }));
if (olds.size) console.log(`예전 그림 ${olds.size}개를 지움: ` + [...olds].map((f) => path.basename(f)).join(', '));
if (DRY === '--dry') { console.log('(시험 - 쓰지 않음)'); process.exit(0); }
olds.forEach((f) => { try { fs.unlinkSync(f); } catch (e) {} });
copies.forEach(([a, b]) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); });
if (total) book.images = images; else delete book.images;
meta.updatedAt = new Date().toISOString();
fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2), 'utf8');
console.log('저장함');
