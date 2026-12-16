'use strict';
// 언어셋 원본(db/*.md) → 엑셀 뽑기 (2026-12-15, 개발 요청 J889 · language-set/README.md 「엑셀로 뽑기」 · todo 5-3)
//   node langset2xlsx.js <language-set 폴더> [--out 파일] [--template 틀.xlsx] [--date YYYY-MM-DD]
//   - 틀: source/의 가장 높은 버전 엑셀(CURECA_Language_Set_v0.NN.xlsx). 표지 · 문서이력 · 서식(styles)은 틀 그대로 쓰고
//     A ~ D 공통 시트 · 목록 시트는 원본으로 다시 쓴다. E 안내 문구 시트를 D 뒤에 더하고, 숨긴 작업 시트(얼럿 · 컨펌 · Material Setup)는 뺀다.
//   - 공통 A ~ E: 구분 · 플랫폼 · Type · 번역 여부 · English · Korean · 다섯 언어 · 맥락 메모 · 비고 뒤에 Language ID · 검증 상태
//   - 목록: README 「메뉴 파일」 표 순서로 메뉴 파일을 이어 붙임. A열 = 틀 버전 뒤 항목 이력(db/history.md에서 「버전」 칸이 빈 줄)의
//     추가 · 변경 · 변경 (ID 변경) · 삭제와 날짜. English (기존 ver.) · (수정/추가 ver.)도 그 이력으로 채움. 뒤에 검증 상태
//   - 결과: <language-set>/export/CURECA_Language_Set_{틀 버전}_{YYMMDD}.xlsx
//   외부 모듈 없이 Node 내장(zlib)만 쓴다.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const { unzip } = require('../server/office.js');

// ── 인자 ──
const argv = process.argv.slice(2), opt = {}, pos = [];
for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[++i]; else pos.push(argv[i]); }
const LS = path.resolve(pos[0] || path.join(__dirname, '..', '..', '.history', 'guides', 'language-set'));
const today = opt.date || new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const vnum = (f) => { const m = /v(\d+)\.(\d+)/i.exec(f); return m ? +m[1] * 1000 + +m[2] : -1; };
const TPL = opt.template ? path.resolve(opt.template) : (() => {
  const d = path.join(LS, 'source'), fs_ = fs.readdirSync(d).filter((f) => /\.xlsx$/i.test(f) && vnum(f) >= 0).sort((a, b) => vnum(b) - vnum(a));
  if (!fs_.length) throw new Error('source/에 틀 엑셀이 없습니다'); return path.join(d, fs_[0]);
})();
const BASE = 'v' + (/v(\d+\.\d+)/i.exec(path.basename(TPL)) || [, '0.00'])[1];
const OUT = opt.out ? path.resolve(opt.out) : path.join(LS, 'export', 'CURECA_Language_Set_' + BASE + '_' + today.slice(2).replace(/-/g, '') + '.xlsx');

// ── 마크다운 표 읽기 ──
const splitRow = (line) => { const cells = []; let cur = ''; const s = line.trim().replace(/^\|/, '').replace(/\|$/, ''); for (let i = 0; i < s.length; i++) { if (s[i] === '\\' && s[i + 1] === '|') { cur += '|'; i++; } else if (s[i] === '|') { cells.push(cur); cur = ''; } else cur += s[i]; } cells.push(cur); return cells.map((c) => c.trim().replace(/<br\s*\/?>/gi, '\n')); };
// 첫 줄이 heads를 모두 가진 표들을 [{칸:값}]으로. section: 「## 」 제목마다 나눔
function tables(md, mustHave) {
  const out = []; let sec = '', head = null;
  for (const line of md.split(/\r?\n/)) {
    if (/^##\s/.test(line)) { sec = line.replace(/^##\s*/, '').trim(); head = null; continue; }
    if (!/^\s*\|/.test(line)) { head = null; continue; }
    const cells = splitRow(line);
    if (!head) { if (mustHave.every((h) => cells.includes(h))) head = cells; continue; }
    if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
    const o = { _sec: sec }; head.forEach((h, i) => { o[h] = cells[i] == null ? '' : cells[i]; }); out.push(o);
  }
  return out;
}
const rd = (p) => fs.readFileSync(path.join(LS, p), 'utf8');

// 메뉴 파일 순서: README 「메뉴 파일」 표의 링크
const menus = [];
for (const m of rd('README.md').matchAll(/^\|\s*\[([^\]]+)\]\((db\/[^)]+\.md)\)/gm)) if (!menus.some((x) => x.file === m[2])) menus.push({ name: m[1], file: m[2] });
if (!menus.length) throw new Error('README 「메뉴 파일」 표를 찾지 못했습니다');
const LANGS = ['German', 'Portuguese', 'Spanish', 'Italian', 'French'];
const listRows = [];
for (const mn of menus) for (const r of tables(rd(mn.file), ['Language ID', '재사용', '상태', 'English'])) listRows.push(Object.assign(r, { _menu: mn.name }));
const COMMON = [
  { key: 'A', tag: 'TRM', title: 'A. 고유명사 / 용어집', sheet: 'A.고유명사_용어집' }, { key: 'B', tag: 'MEN', title: 'B. 메뉴 / 내비게이션', sheet: 'B.메뉴_내비게이션' },
  { key: 'C', tag: 'SCD', title: 'C. 상태값 / 코드값', sheet: 'C.상태값_코드값' }, { key: 'D', tag: 'BTN', title: 'D. 버튼', sheet: 'D.버튼' }, { key: 'E', tag: 'MSG', title: 'E. 안내 문구', sheet: 'E.안내_문구' },
];
const comRows = tables(rd('db/common.md'), ['Language ID', '상태', '번역 여부', 'English']);
COMMON.forEach((c) => { c.rows = comRows.filter((r) => new RegExp('^LID-COM-' + c.tag + '-').test(r['Language ID'])); });

// ── 항목 이력: 틀 버전 뒤(「버전」 칸이 빈 줄) ──
const hist = tables(rd('db/history.md'), ['날짜', '버전', '키', '메뉴', '변경', '변경 전', '변경 후']).filter((h) => !h['버전'] && /^\d{4}-\d{2}-\d{2}$/.test(h['날짜']));
const H = {};
for (const h of hist) (H[h['키']] = H[h['키']] || []).push(h);
const byDate = (a, b) => a['날짜'].localeCompare(b['날짜']);
const inMenu = (h, menu) => h['메뉴'].split(/\s*\/\s*/).includes(menu);
/* A열 표시 · English (기존 ver.) · (수정/추가 ver.) - 틀 버전 때와 지금을 견줌
   - 있고 없음(추가 · 삭제 · 삭제 → 사용 · 사용 → 삭제, ref 줄은 「재사용 추가」 · 「재사용 삭제」도)은 이 메뉴의 줄만 봄
   - 영어가 바뀐 것(변경 · 변경 (표기 규칙) · 변경 (ID 변경))은 메뉴를 가리지 않음(다른 화면 작업에서 바꾼 줄도 그 ID의 글자가 바뀐 것). ref 줄은 원래 ID의 변경도 따름
   - 틀 때 없던(또는 삭제였던) 줄이 지금 있으면 추가, 틀 때 있던 줄이 지금 삭제면 삭제 (날짜), 그 사이 지웠다 되살렸으면 변경만 봄 */
function mark(key, menu, status, en) {
  const ref = /^ref:\s*/.test(key), id = key.replace(/^ref:\s*/, '');
  const own = (H[key] || []).filter((h) => menu === '공통' || inMenu(h, menu)).sort(byDate);
  const ADD = ref ? /^(추가|변경 \(삭제 → 사용\)|재사용 추가)$/ : /^(추가|변경 \(삭제 → 사용\))$/, DEL = ref ? /^(삭제|변경 \(사용 → 삭제\)|재사용 삭제)$/ : /^(삭제|변경 \(사용 → 삭제\))$/;
  const ev = own.filter((h) => ADD.test(h['변경']) || DEL.test(h['변경']));
  const was = ev.length ? DEL.test(ev[0]['변경']) : status !== '삭제';   // 틀 때 있었나(사용)
  const now = status !== '삭제', lastEv = ev[ev.length - 1];
  if (!now) return { a: was && lastEv ? '삭제 (' + lastEv['날짜'] + ')' : '삭제', old: en, neu: '' };
  if (!was) return { a: '추가 (' + (lastEv ? lastEv['날짜'] : '') + ')', old: '', neu: en };
  const TXT = /^변경( \(표기 규칙\)| \(English\))?$/;   // ID 변경은 이 메뉴 줄의 것만(원래 ID의 ID 변경은 다른 화면이 그 ID로 옮겨 온 것이라 글자가 바뀐 게 아님)
  const chg = (H[key] || []).filter((h) => TXT.test(h['변경']) || (/^변경 \(ID 변경\)$/.test(h['변경']) && (menu === '공통' || inMenu(h, menu)))).concat(ref ? (H[id] || []).filter((h) => TXT.test(h['변경'])) : []).sort(byDate);
  if (!chg.length) return { a: '', old: en, neu: '' };
  const first = chg[0], lastC = chg[chg.length - 1];
  if (/ID 변경/.test(first['변경'])) { const oid = (/\((LID-[A-Z]+-\d+)에서/.exec(first['근거'] || '') || [])[1]; return { a: '변경 (ID 변경, ' + lastC['날짜'] + ')', old: first['변경 전'] + (oid ? ' (' + oid + ')' : ''), neu: en }; }
  if (first['변경 전'] === en) return { a: '', old: en, neu: '' };
  return { a: '변경 (' + lastC['날짜'] + ')', old: first['변경 전'], neu: en };
}

// ── 틀 읽기 ──
const z = unzip(fs.readFileSync(TPL)), files = {};
for (const n of Object.keys(z)) files[n] = z[n]();
const txt = (n) => files[n].toString('utf8');
const wbXml = txt('xl/workbook.xml'), relXml = txt('xl/_rels/workbook.xml.rels');
const sheetFile = {};
for (const s of wbXml.match(/<sheet [^>]*\/>/g)) {
  const name = (/name="([^"]*)"/.exec(s) || [])[1], rid = (/r:id="([^"]*)"/.exec(s) || [])[1];
  const t = (new RegExp('<Relationship [^>]*Id="' + rid + '"[^>]*>').exec(relXml) || [''])[0];
  sheetFile[name] = { rid, file: 'xl/' + (/Target="([^"]*)"/.exec(t) || [])[1].replace(/^\/?xl\//, ''), tag: s };
}
const need = (n) => { if (!sheetFile[n]) throw new Error('틀에 「' + n + '」 시트가 없습니다'); return sheetFile[n]; };
const SH = { A: need('A.고유명사_용어집'), B: need('B.메뉴_내비게이션'), C: need('C.상태값_코드값'), D: need('D.버튼'), L: need('목록') };

// ── XML 도우미 ──
const esc = (s) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const colName = (n) => { let s = ''; n++; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; };
const cell = (col, row, val, s) => '<c r="' + col + row + '"' + (s != null ? ' s="' + s + '"' : '') + (val === '' || val == null ? '/>' : ' t="inlineStr"><is><t xml:space="preserve">' + esc(val) + '</t></is></c>');
const rowsOf = (x) => x.match(/<row [^>]*?(?:\/>|>[\s\S]*?<\/row>)/g) || [];
const rnum = (r) => +(/ r="(\d+)"/.exec(r) || [])[1];
const cellsOf = (r) => { const o = {}; for (const c of r.match(/<c [^>]*?(?:\/>|>[\s\S]*?<\/c>)/g) || []) { const ref = (/ r="([A-Z]+)\d+"/.exec(c) || [])[1]; o[ref] = { s: (/ s="(\d+)"/.exec(c) || [])[1], xml: c }; } return o; };
const ss = ((txt('xl/sharedStrings.xml') || '').match(/<si>[\s\S]*?<\/si>/g) || []).map((si) => (si.match(/<t[^>]*>[^<]*<\/t>/g) || []).map((t) => t.replace(/<[^>]+>/g, '')).join(''));
const valOf = (c) => { if (!c) return ''; const v = (/<v>([^<]*)<\/v>/.exec(c.xml) || [])[1]; return / t="s"/.test(c.xml) ? ss[+v] || '' : v || ''; };
// 시트 XML 한 벌 다시 쓰기: 머리(sheetData 앞) · sheetData · 꼬리(autoFilter · merge · 검증 · 여백 등)
function rebuild(x, o) {
  let head = x.slice(0, x.indexOf('<sheetData')), tail = x.slice(x.indexOf('</sheetData>') + '</sheetData>'.length);
  head = head.replace(/<dimension ref="[^"]*"\/>/, '<dimension ref="A1:' + o.lastCol + o.lastRow + '"/>');
  if (o.cols) head = head.replace(/<cols>[\s\S]*?<\/cols>/, o.cols);
  tail = tail.replace(/<autoFilter [^>]*?(?:\/>|>[\s\S]*?<\/autoFilter>)/, '').replace(/<mergeCells[\s\S]*?<\/mergeCells>/, '').replace(/<conditionalFormatting[\s\S]*?<\/conditionalFormatting>/g, '').replace(/<dataValidations[\s\S]*?<\/dataValidations>/, '');
  const add = (o.filter ? '<autoFilter ref="' + o.filter + '"/>' : '') + (o.merges.length ? '<mergeCells count="' + o.merges.length + '">' + o.merges.map((m) => '<mergeCell ref="' + m + '"/>').join('') + '</mergeCells>' : '');
  // 순서: sheetData → autoFilter → mergeCells → phoneticPr → conditionalFormatting → dataValidations → pageMargins
  tail = add + tail;
  if (o.dv && o.dv.length) { const dv = '<dataValidations count="' + o.dv.length + '">' + o.dv.join('') + '</dataValidations>'; tail = /<pageMargins/.test(tail) ? tail.replace('<pageMargins', dv + '<pageMargins') : tail.replace('</worksheet>', dv + '</worksheet>'); }
  return head + '<sheetData>' + o.rows.join('') + '</sheetData>' + tail;
}
const dvList = (sq, list) => '<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="' + sq + '"><formula1>"' + list + '"</formula1></dataValidation>';

// ── 공통 시트 A ~ E ──
//  새 칸: A 표시 · B 구분 · C 플랫폼 · D Type · E 번역 여부 · F English · G Korean · H ~ L 다섯 언어 · M 맥락 메모 · N 비고 · O Language ID · P 검증 상태
//  서식은 틀의 같은 칸(Korean은 German 칸, Language ID · 검증 상태는 비고 칸)의 머리 · 자료 줄에서 가져온다
const C_SRC = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'M', 'M'];
const C_HEAD = ['', '구분', '플랫폼', 'Type', '번역 여부', 'English', 'Korean'].concat(LANGS, ['맥락 메모', '비고', 'Language ID', '검증 상태']);
const C_W = [11.6, 14, 10, 10, 10.9, 40.6, 30, 40.6, 40.6, 40.6, 40.6, 40.6, 34, 34, 20, 14];
const cnt = { list: {}, common: {} };
function commonSheet(sec, srcName) {
  const x = txt(SH[srcName].file), R = rowsOf(x);
  const hdr = R.find((r) => rnum(r) === 4), dat = R.find((r) => rnum(r) === 6) || R.find((r) => rnum(r) === 5);
  const hs = cellsOf(hdr || ''), ds = cellsOf(dat || '');
  const top = R.filter((r) => rnum(r) <= 3).map((r) => r.replace(/ spans="[^"]*"/, ''));
  if (sec.key === 'E') { // D 틀의 머리 세 줄에서 제목만 바꾸고 설명은 비움
    top.forEach((r, i) => { top[i] = r.replace(/<c r="B(\d)"([^>]*?)(?:\/>|>[\s\S]*?<\/c>)/, (m, n, a) => { const s = (/ s="(\d+)"/.exec(a) || [])[1]; return n === '1' ? cell('B', 1, sec.title, s) : '<c r="B' + n + '"' + (s ? ' s="' + s + '"' : '') + '/>'; }); });
  }
  const rows = top.slice();
  rows.push('<row r="4" ht="18" customHeight="1">' + C_HEAD.map((h, i) => cell(colName(i), 4, h, (hs[C_SRC[i]] || hs.B || {}).s)).join('') + '</row>');
  let r = 5;
  for (const x of sec.rows) {
    const m = mark(x['Language ID'], '공통', x['상태'], x['English']); if (m.a) cnt.common[m.a.replace(/ \(.*/, '')] = (cnt.common[m.a.replace(/ \(.*/, '')] || 0) + 1;
    const v = [m.a, x['구분'], x['플랫폼'], x['Type'], x['번역 여부'], x['English'], x['Korean']].concat(LANGS.map((l) => x[l]), [x['맥락 메모'], x['비고'], x['Language ID'], x['검증 상태']]);
    rows.push('<row r="' + r + '" ht="18" customHeight="1">' + v.map((val, i) => cell(colName(i), r, val, (ds[C_SRC[i]] || ds.B || {}).s)).join('') + '</row>'); r++;
  }
  const last = Math.max(5, r - 1);
  return rebuild(x, { lastCol: 'P', lastRow: last, rows, merges: ['B1:P1', 'B2:P2', 'B3:P3'], filter: 'A4:P' + last,
    cols: '<cols>' + C_W.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols>',
    dv: [dvList('E5:E' + last, '번역,미번역'), dvList('P5:P' + last, '법인 검토 완료,AI 번역')] });
}

// ── 목록 ──
//  새 칸: A 표시 · B Language ID · C 구분 · D 플랫폼 · E Type · F 참조 시트 · G 비고 · H English (기존 ver.) · I English (수정/추가 ver.) · J Korean · K ~ O 다섯 언어 · P Menu · Q Figma CID · R 검증 상태
//  서식은 틀 목록의 같은 모양 줄(보통 · ref · 삭제 · 삭제 ref, 참조 시트가 찬 줄)에서 칸마다 가져온다. Korean은 German 칸, Menu · CID는 틀의 O · P, 검증 상태는 구분 칸
const L_SRC = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'C'];
const L_W = [16, 26, 16, 9, 9, 18, 30, 34, 34, 26, 34, 34, 34, 34, 34, 18, 40, 14];
function listSheet() {
  const x = txt(SH.L.file), R = rowsOf(x), kinds = {};
  for (const r of R) {
    if (rnum(r) < 9) continue; const c = cellsOf(r), a = valOf(c.A), b = valOf(c.B); if (!b) continue;
    const k = (/삭제/.test(a) ? 'del' : 'use') + (/^ref/.test(b) ? 'Ref' : ''), f = valOf(c.F) ? 'F' : '';
    if (!kinds[k]) kinds[k] = c; if (f && !kinds[k + f]) kinds[k + f] = c;
    if (/^추가/.test(a) && !kinds.markAdd) kinds.markAdd = c; if (/^변경/.test(a) && !kinds.markChg) kinds.markChg = c;
  }
  const GU = {}; for (const r of R) { if (rnum(r) < 9) continue; const c = cellsOf(r), mn = valOf(c.O), gu = valOf(c.C); if (mn && gu && !GU[mn]) GU[mn] = gu; }
  const st = (k, col) => { const c = kinds[k] || kinds[k.replace('Ref', '')] || kinds.use || {}; return (c[col] || {}).s; };
  const hdr7 = cellsOf(R.find((r) => rnum(r) === 7) || ''), hdr8 = cellsOf(R.find((r) => rnum(r) === 8) || '');
  const rows = R.filter((r) => rnum(r) <= 6).map((r) => r.replace(/ spans="[^"]*"/, ''));
  const H8 = ['', 'Language ID', '구분', '플랫폼', 'Type', '참조 시트', '비고', 'English (기존 ver.)', 'English (수정/추가 ver.)', 'Korean'].concat(LANGS, ['Menu', 'Figma CID', '검증 상태']);
  const s7 = (col) => (hdr7[col] || {}).s, s8 = (i) => (hdr8[L_SRC[i]] || hdr8.B || {}).s;
  rows.push('<row r="7" ht="18" customHeight="1">' + H8.map((_, i) => { const col = colName(i); return cell(col, 7, col === 'B' ? valOf(hdr7.B) || '기획파트 생성 ID' : col === 'J' ? '언어구분' : '', i === 0 ? s7('A') : i <= 5 ? s7(i === 1 ? 'B' : 'C') : i >= 9 && i <= 14 ? s7('L') : s7('H')); }).join('') + '</row>');
  rows.push('<row r="8" ht="18" customHeight="1">' + H8.map((h, i) => cell(colName(i), 8, h, s8(i))).join('') + '</row>');
  let r = 9;
  for (const x of listRows) {
    const ref = x['재사용'] === 'ref', key = (ref ? 'ref: ' : '') + x['Language ID'], m = mark(key, x._menu, x['상태'], x['English']);
    if (m.a) cnt.list[m.a.replace(/ \(.*/, '')] = (cnt.list[m.a.replace(/ \(.*/, '')] || 0) + 1;
    const k = (x['상태'] === '삭제' ? 'del' : 'use') + (ref ? 'Ref' : ''), kf = k + (x['참조 시트'] ? 'F' : '');
    const v = [m.a, key, GU[x._menu] || x._menu, x['플랫폼'], x['Type'], x['참조 시트'], x['비고'], m.old, m.neu, x['Korean']].concat(LANGS.map((l) => x[l]), [x['Menu'], x['CID'], x['검증 상태']]);
    rows.push('<row r="' + r + '" ht="18" customHeight="1">' + v.map((val, i) => {
      const col = colName(i), src = L_SRC[i];
      const s = i === 0 && m.a && x['상태'] !== '삭제' ? ((/^추가/.test(m.a) ? kinds.markAdd : kinds.markChg) || {}).A : null;
      return cell(col, r, val, (s && s.s) || st(col === 'F' || col === 'G' ? kf : k, src));
    }).join('') + '</row>'); r++;
  }
  const last = r - 1;
  return rebuild(x, { lastCol: 'R', lastRow: last, rows, merges: ['B7:F7', 'J7:O7'], filter: 'A8:R' + last,
    cols: '<cols>' + L_W.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols>',
    dv: [dvList('D9:D' + last, 'T/L,T,L'), dvList('E9:E' + last, 'txt,title,alt-txt,btn'), dvList('R9:R' + last, '법인 검토 완료,AI 번역')] });
}

// ── 통합 문서 짜기 ──
const out = {};
const keep = ['[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml', 'xl/_rels/workbook.xml.rels', 'xl/styles.xml', 'xl/theme/theme1.xml', 'xl/sharedStrings.xml', 'docProps/core.xml'];
for (const n of keep) if (files[n]) out[n] = files[n];
const order = ['표지', '문서이력', 'A.고유명사_용어집', 'B.메뉴_내비게이션', 'C.상태값_코드값', 'D.버튼', 'E.안내_문구', '목록'];
const newFile = { 'E.안내_문구': 'xl/worksheets/sheet_e.xml' };
let wb = wbXml, rels = relXml, ct = txt('[Content_Types].xml');
// 숨긴 · 안 쓰는 시트와 calcChain은 뺀다
for (const [name, s] of Object.entries(sheetFile)) {
  if (order.includes(name)) { out[s.file] = files[s.file]; continue; }
  wb = wb.replace(s.tag, ''); rels = rels.replace(new RegExp('<Relationship [^>]*Id="' + s.rid + '"[^>]*/>'), '');
  ct = ct.replace(new RegExp('<Override PartName="/' + s.file.replace(/\./g, '\\.') + '"[^>]*/>'), '');
}
rels = rels.replace(/<Relationship [^>]*calcChain[^>]*\/>/, ''); ct = ct.replace(/<Override PartName="\/xl\/calcChain\.xml"[^>]*\/>/, '');
// E 시트 더하기 (D 뒤)
const ids = (wb.match(/sheetId="(\d+)"/g) || []).map((s) => +/\d+/.exec(s)[0]);
wb = wb.replace(SH.D.tag, SH.D.tag + '<sheet name="E.안내_문구" sheetId="' + (Math.max(...ids) + 1) + '" r:id="rIdLsE"/>');
rels = rels.replace('</Relationships>', '<Relationship Id="rIdLsE" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet_e.xml"/></Relationships>');
ct = ct.replace('</Types>', '<Override PartName="/xl/worksheets/sheet_e.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>');
// 시트 차례를 order대로
const tags = {}; for (const t of wb.match(/<sheet [^>]*\/>/g)) tags[(/name="([^"]*)"/.exec(t) || [])[1]] = t;
wb = wb.replace(/<sheets>[\s\S]*?<\/sheets>/, '<sheets>' + order.filter((n) => tags[n]).map((n) => tags[n]).join('') + '</sheets>');
wb = wb.replace(/<bookViews>[\s\S]*?<\/bookViews>/, (m) => m.replace(/ activeTab="\d+"/, ' activeTab="' + order.indexOf('목록') + '"').replace(/ firstSheet="\d+"/, ''));
// 시트를 다시 쓰고 나서 필터 이름(definedNames)을 새 차례 · 범위로
for (const c of COMMON) { const f = c.key === 'E' ? newFile['E.안내_문구'] : SH[c.key].file; out[f] = Buffer.from(commonSheet(c, c.key === 'E' ? 'D' : c.key), 'utf8'); }
out[SH.L.file] = Buffer.from(listSheet(), 'utf8');
const lastList = listRows.length + 8;
const dn = ['<definedName name="_xlnm._FilterDatabase" localSheetId="' + order.indexOf('목록') + '" hidden="1">목록!$A$8:$R$' + lastList + '</definedName>']
  .concat(COMMON.map((c) => '<definedName name="_xlnm._FilterDatabase" localSheetId="' + order.indexOf(c.sheet) + '" hidden="1">\'' + c.sheet + '\'!$A$4:$P$' + Math.max(5, c.rows.length + 4) + '</definedName>'));
wb = /<definedNames>/.test(wb) ? wb.replace(/<definedNames>[\s\S]*?<\/definedNames>/, '<definedNames>' + dn.join('') + '</definedNames>') : wb.replace('</sheets>', '</sheets><definedNames>' + dn.join('') + '</definedNames>');
wb = wb.replace(/<calcPr [^>]*\/>/, '<calcPr calcId="191029" fullCalcOnLoad="1"/>');
out['xl/workbook.xml'] = Buffer.from(wb, 'utf8'); out['xl/_rels/workbook.xml.rels'] = Buffer.from(rels, 'utf8'); out['[Content_Types].xml'] = Buffer.from(ct.replace(/<Override PartName="\/docProps\/app\.xml"[^>]*\/>/, ''), 'utf8');
out['_rels/.rels'] = Buffer.from(txt('_rels/.rels').replace(/<Relationship [^>]*app\.xml"[^>]*\/>/, ''), 'utf8');

// ── zip 쓰기 (deflate) ──
const CRC = (() => { const t = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; } return t; })();
const crc32 = (b) => { let c = -1; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function zip(entries) {
  const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  const loc = [], cen = []; let off = 0;
  const names = Object.keys(entries).sort((a, b) => (a === '[Content_Types].xml' ? -1 : b === '[Content_Types].xml' ? 1 : 0));
  for (const name of names) {
    const raw = entries[name], comp = zlib.deflateRawSync(raw), nb = Buffer.from(name, 'utf8'), crc = crc32(raw);
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8); h.writeUInt16LE(time, 10); h.writeUInt16LE(date, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(comp.length, 18); h.writeUInt32LE(raw.length, 22); h.writeUInt16LE(nb.length, 26); h.writeUInt16LE(0, 28);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10); c.writeUInt16LE(time, 12); c.writeUInt16LE(date, 14); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(raw.length, 24); c.writeUInt16LE(nb.length, 28); c.writeUInt32LE(off, 42);
    loc.push(h, nb, comp); cen.push(c, nb); off += 30 + nb.length + comp.length;
  }
  const cd = Buffer.concat(cen), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(names.length, 8); e.writeUInt16LE(names.length, 10); e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(off, 16);
  return Buffer.concat(loc.concat([cd, e]));
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, zip(out));
console.log(JSON.stringify({ out: OUT, template: path.basename(TPL), base: BASE, menus: menus.length, list: listRows.length, common: Object.fromEntries(COMMON.map((c) => [c.key, c.rows.length])), marks: cnt }, null, 1));
