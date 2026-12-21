/**
 * 일정/작업 ↔ 구글 시트 연결 (Apps Script 웹 앱)
 *
 * 프로그램(Figma AI Run 서버)이 이 웹 앱을 거쳐 시트를 읽고(탭 값 그대로) 고친 칸을 씁니다.
 * 시트는 공개하지 않습니다. 웹 앱은 「나(시트 소유자)」 권한으로 실행되고, 비밀값(TOKEN)이 맞는 요청만 받습니다.
 *
 * 설치(한 번, 시트 편집 권한이 있는 사람):
 *   1. 구글 시트 > 확장 프로그램 > Apps Script 를 열고, 이 파일 내용을 Code.gs 에 붙여 넣고 저장
 *   2. 왼쪽 [프로젝트 설정](톱니) > 스크립트 속성 > 속성 추가: 이름 TOKEN, 값 = 아무도 모를 긴 글(예: 32자 이상 무작위)
 *   3. 오른쪽 위 [배포] > 새 배포 > 유형 「웹 앱」, 실행 사용자 「나」, 액세스 권한 「모든 사용자」 > 배포 > 권한 허용
 *   4. 나온 웹 앱 URL(https://script.google.com/macros/s/…/exec)과 TOKEN 값을 프로그램 「일정/작업」의 [시트 연결]에 넣기
 *   스크립트를 고치면 [배포] > 배포 관리 > 수정 > 버전 「새 버전」으로 다시 배포합니다(URL은 그대로).
 *
 * 요청(POST JSON):
 *   {token, action:'sheets'}                         → {sheets:[{name, gid}]}
 *   {token, action:'read', gid:425564699 | sheet:'탭 이름', style:1}  → {name, gid, values:[[화면에 보이는 값…]…], fx:[[행, 열] 수식 칸(0부터)…], at}
 *        style:1이면 + bg · fc · fw(배경 · 글자색 · 굵기), hr · hc(숨긴 행 · 열), mg([행, 열, 행 수, 열 수] 병합), dv([행, 열, 목록 번호] 드롭다운 칸) · dvl(고를 값 목록), fzr · fzc(고정 행 · 열)
 *   {token, action:'write', gid | sheet, cells:[{row, col, value}]}  → {ok:true, n}   (row · col 은 1부터)
 *   {token, action:'put', gid | sheet, values, bg, fc, fw, mg, fzr, fzc, groups, widths, fmt, rowH, autoRows, grid, ctl(버전 필터 · 작업명 펼치기)}  → {ok:true, rows, cols}   (탭을 통째로 바꿈 - AI Run 일정 보내기)
 */
// 시트 ID: 시트에 붙인 스크립트(확장 프로그램 › Apps Script)면 쓰지 않는다. 따로 만든 스크립트면 이 시트를 연다
//  (다른 시트를 쓰려면 스크립트 속성 SHEET_ID에 그 시트 ID를 넣는다)
var SHEET_ID = '1S5tPFtNn77FLcaVBvWFO-Z48St2NxovfOoldWf6jO1w';

function doPost(e) {
  var p = {};
  try { p = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) { return out({ error: 'JSON 형식이 아닙니다.' }); }
  return run(p);
}
function doGet(e) { return run((e && e.parameter) || {}); }
function run(p) { try { return out(handle(p)); } catch (x) { return out({ error: '시트 스크립트 오류: ' + (x && x.message ? x.message : x) }); } }

function handle(p) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('TOKEN');
  if (!token || p.token !== token) return { error: '연결 비밀값(TOKEN)이 맞지 않습니다.' };
  var ss = SpreadsheetApp.getActive() || SpreadsheetApp.openById(props.getProperty('SHEET_ID') || SHEET_ID);
  if (p.action === 'sheets') return { sheets: ss.getSheets().map(function (s) { return { name: s.getName(), gid: s.getSheetId() }; }) };
  var sh = null;
  if (p.gid !== undefined && p.gid !== '') sh = ss.getSheets().filter(function (s) { return String(s.getSheetId()) === String(p.gid); })[0] || null;
  if (!sh && p.sheet) sh = ss.getSheetByName(String(p.sheet));
  if (!sh) return { error: '시트 탭을 찾지 못했습니다: ' + (p.sheet || p.gid) };
  if (p.action === 'read') {
    var r = sh.getDataRange(), nr = r.getNumRows(), nc = r.getNumColumns(), fx = [], f = r.getFormulas();
    for (var i = 0; i < f.length; i++) for (var j = 0; j < f[i].length; j++) if (f[i][j]) fx.push([i, j]);   // 수식 칸(프로그램에서 고치지 않게)
    var o = { name: sh.getName(), gid: sh.getSheetId(), values: r.getDisplayValues(), fx: fx, at: new Date().toISOString() };
    if (p.style) {   // 시트 모양: 배경 · 글자색 · 굵기(흰색 · 검정 · 보통은 ''), 숨긴 행 · 열, 병합, 드롭다운 칸, 고정 행 · 열(모두 0부터)
      o.bg = r.getBackgrounds().map(function (row) { return row.map(function (c) { return c === '#ffffff' ? '' : c; }); });
      o.fc = r.getFontColors().map(function (row) { return row.map(function (c) { return c === '#000000' ? '' : c; }); });
      o.fw = r.getFontWeights().map(function (row) { return row.map(function (c) { return c === 'bold' ? 1 : 0; }); });
      var hid = hiddenRC(ss, sh, nr, nc); o.hr = hid.r; o.hc = hid.c;
      o.mg = r.getMergedRanges().map(function (m) { return [m.getRow() - 1, m.getColumn() - 1, m.getNumRows(), m.getNumColumns()]; });
      // 드롭다운 칸 [행, 열, 고를 값 목록 번호] + 목록 dvl (목록 · 범위로 정한 드롭다운만, 같은 목록은 한 번만)
      o.dv = []; o.dvl = []; var dv = r.getDataValidations(), lk = {};
      for (var x = 0; x < dv.length; x++) for (var y = 0; y < dv[x].length; y++) {
        var d = dv[x][y]; if (!d) continue;
        var t = d.getCriteriaType(), vals = null;
        try {
          if (t === SpreadsheetApp.DataValidationCriteria.VALUE_IN_LIST) vals = d.getCriteriaValues()[0];
          else if (t === SpreadsheetApp.DataValidationCriteria.VALUE_IN_RANGE) vals = [].concat.apply([], d.getCriteriaValues()[0].getDisplayValues()).filter(String);
        } catch (e) { vals = null; }
        var idx = -1;
        if (vals) { var key = JSON.stringify(vals); if (!(key in lk)) { lk[key] = o.dvl.length; o.dvl.push(vals.map(String)); } idx = lk[key]; }
        o.dv.push([x, y, idx]);
      }
      o.fzr = sh.getFrozenRows(); o.fzc = sh.getFrozenColumns();
    }
    return o;
  }
  if (p.action === 'write') {
    var cells = p.cells || [], n = 0;
    var lock = LockService.getDocumentLock() || LockService.getScriptLock(); lock.waitLock(20000);   // 따로 만든 스크립트는 문서 잠금이 없다
    try {
      cells.forEach(function (c) {
        var row = Number(c.row), col = Number(c.col);
        if (row >= 1 && col >= 1) { sh.getRange(row, col).setValue(c.value); n++; }
      });
      SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
    return { ok: true, n: n };
  }
  /* 탭 통째로 바꾸기(2026-12-21, AI Run 일정 → 시트): 그 탭의 값 · 모양을 지우고 보낸 표로 채운다.
     {values:[[…]], bg, fc, fw(1 = 굵게), mg:[[행, 열, 행 수, 열 수]](0부터), fzr, fzc, groups:[[시작 행, 줄 수]](0부터, 접는 세부 줄), widths:{열: px}} */
  if (p.action === 'put') {
    var V = p.values || [], R = V.length, Cn = 0; V.forEach(function (r) { if (r.length > Cn) Cn = r.length; });
    if (!R || !Cn) return { error: '보낼 표가 비었습니다.' };
    var verMode = '', lk = LockService.getDocumentLock() || LockService.getScriptLock(); lk.waitLock(30000);
    try {
      var g = sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns());
      try { g.breakApart(); } catch (e) {}
      for (var gd = 0; gd < 4; gd++) { try { g.shiftRowGroupDepth(-1); } catch (e) { break; } }   // 지난번 접은 줄 묶음 풀기
      for (gd = 0; gd < 4; gd++) { try { g.shiftColumnGroupDepth(-1); } catch (e) { break; } }   // 지난번 달 열 묶음 풀기
      var of = sh.getFilter(); if (of) { try { of.remove(); } catch (e) {} }   // 예전 기본 필터
      try { ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'syncVerMonths') ScriptApp.deleteTrigger(t); }); } catch (e) {}   // 예전 1분 트리거
      try { sh.showRows(1, sh.getMaxRows()); sh.showColumns(1, sh.getMaxColumns()); } catch (e) {}   // 지난번에 숨긴 줄 · 열
      sh.setFrozenRows(0); sh.setFrozenColumns(0); g.clear(); try { g.clearDataValidations(); } catch (e) {}
      if (sh.getMaxRows() < R) sh.insertRowsAfter(sh.getMaxRows(), R - sh.getMaxRows());
      if (sh.getMaxColumns() < Cn) sh.insertColumnsAfter(sh.getMaxColumns(), Cn - sh.getMaxColumns());
      var pad = function (m, d) { var o = []; for (var i = 0; i < R; i++) { var r = (m && m[i]) || [], q = []; for (var j = 0; j < Cn; j++) q.push(r[j] == null || r[j] === '' ? d : r[j]); o.push(q); } return o; };
      var rg = sh.getRange(1, 1, R, Cn);
      rg.setValues(pad(V, ''));
      rg.setBackgrounds(pad(p.bg, null));
      rg.setFontColors(pad(p.fc, null));
      rg.setFontWeights(pad(p.fw, 0).map(function (r) { return r.map(function (x) { return x ? 'bold' : 'normal'; }); }));
      rg.setVerticalAlignment('middle');
      (p.mg || []).forEach(function (m) { try { sh.getRange(m[0] + 1, m[1] + 1, m[2], m[3]).merge(); } catch (e) {} });
      try { sh.setRowGroupControlPosition(SpreadsheetApp.GroupControlTogglePosition.BEFORE); } catch (e) {}   // 펼치기 [+]를 작업명 줄 옆에(AI Run ▸처럼)
      (p.groups || []).forEach(function (x) { try { sh.getRange(x[0] + 1, 1, x[1], 1).shiftRowGroupDepth(1); } catch (e) {} });
      try { if ((p.groups || []).length) sh.collapseAllRowGroups(); } catch (e) {}
      // 달 열 묶음(2026-12-21): 달마다 둘째 날부터 묶어 머리말 위 [−] / [+]로 접고 펼친다(화면의 달 접기처럼, 접으면 첫날 열만 남음)
      try { sh.setColumnGroupControlPosition(SpreadsheetApp.GroupControlTogglePosition.BEFORE); } catch (e) {}
      (p.colGroups || []).forEach(function (x) { try { sh.getRange(1, x[0] + 1, 1, x[1]).shiftColumnGroupDepth(1); } catch (e) {} });
      // 칸 모양: [{r, c, nr, nc(0부터), ha(left|center|right), va(top|middle|bottom), wrap, size, family,
      //            border:{color, style(SOLID|SOLID_MEDIUM|…), top · left · bottom · right · vertical · horizontal - 하나도 없으면 모두}}] (차례대로 덮어씀)
      (p.fmt || []).forEach(function (x) { try {
        var q = sh.getRange(x.r + 1, x.c + 1, x.nr || 1, x.nc || 1);
        if (x.ha) q.setHorizontalAlignment(x.ha); if (x.va) q.setVerticalAlignment(x.va); if (x.wrap != null) q.setWrap(!!x.wrap);
        if (x.size) q.setFontSize(Number(x.size)); if (x.family) q.setFontFamily(String(x.family));
        if (x.border) { var b = x.border, any = ['top', 'left', 'bottom', 'right', 'vertical', 'horizontal'].some(function (k) { return b[k]; }), v = function (k) { return any ? (b[k] ? true : null) : true; };
          q.setBorder(v('top'), v('left'), v('bottom'), v('right'), v('vertical'), v('horizontal'), b.color || '#000000', SpreadsheetApp.BorderStyle[b.style || 'SOLID']); }
      } catch (e) {} });
      (p.rowH || []).forEach(function (x) { try { if (x[1] > 0) sh.setRowHeightsForced(x[0] + 1, x[1], Number(x[2])); } catch (e) {} });   // [[시작 줄(0부터), 줄 수, px]]
      if (p.grid === false) { try { sh.setHiddenGridlines(true); } catch (e) {} }
      Object.keys(p.widths || {}).forEach(function (c) { try { sh.setColumnWidth(Number(c) + 1, Number(p.widths[c])); } catch (e) {} });
      (p.autoRows || []).forEach(function (x) { try { if (x[1] > 0) sh.autoResizeRows(x[0] + 1, x[1]); } catch (e) {} });   // 줄바꿈한 줄은 글에 맞춰 높이(지난번 고정 높이도 풀림)
      if (p.fzr) sh.setFrozenRows(Number(p.fzr)); if (p.fzc) sh.setFrozenColumns(Number(p.fzc));
      // 버전 고르기(ctl): 「버전」 칸 이름이 드롭다운. 지난번 고른 버전을 다시 적용
      if (p.ctl) {
        var ctl = p.ctl, props = PropertiesService.getScriptProperties(), key = 'AIRUN_' + sh.getSheetId();
        props.setProperty(key, JSON.stringify(ctl));
        var cell = sh.getRange(ctl.r + 1, ctl.c + 1), sel = props.getProperty(key + '_SEL') || ctl.all;
        if ((ctl.list || []).indexOf(sel) < 0) sel = ctl.all;
        cell.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList([ctl.all].concat(ctl.list || []), true).setAllowInvalid(false).build());
        try { if (!ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'verEdit'; })) ScriptApp.newTrigger('verEdit').forSpreadsheet(ss.getId()).onEdit().create(); } catch (e) { verMode = 'trigger: ' + (e && e.message ? e.message : e) + ' / '; }   // 버전을 바꾸면 바로(설치형 - API를 부를 수 있음)
        cell.setValue(sel); SpreadsheetApp.flush(); verMode += applyVer(sh, ctl, sel);
      }
      SpreadsheetApp.flush();
    } finally { lk.releaseLock(); }
    return { ok: true, rows: R, cols: Cn, name: sh.getName(), ver: verMode };
  }
  /* 점검(2026-12-21): {action:'diag', fix:1(트리거 없으면 만들기), v:'12.4'(그 버전으로 바꿔 보기)} → 트리거 목록 · 만들기 오류 · 바꾼 결과 · 걸린 시간 */
  if (p.action === 'diag') {
    var dg = { triggers: [] }, list = function () { return ScriptApp.getProjectTriggers().map(function (t) { return { fn: t.getHandlerFunction(), type: String(t.getEventType()), src: String(t.getTriggerSource()) }; }); };
    try { dg.triggers = list(); } catch (e) { dg.trigErr = String(e && e.message || e); }
    if (p.fix && !dg.triggers.some(function (t) { return t.fn === 'verEdit'; })) {
      try { ScriptApp.newTrigger('verEdit').forSpreadsheet(ss.getId()).onEdit().create(); dg.created = true; dg.triggers = list(); } catch (e) { dg.createErr = String(e && e.message || e); }
    }
    if (p.v != null) {
      var raw0 = props.getProperty('AIRUN_' + sh.getSheetId());
      if (!raw0) dg.verErr = '버전 설정(AIRUN)이 없습니다';
      else { var c0 = JSON.parse(raw0), t0 = Date.now(); sh.getRange(c0.r + 1, c0.c + 1).setValue(String(p.v)); SpreadsheetApp.flush(); props.setProperty('AIRUN_' + sh.getSheetId() + '_SEL', String(p.v)); dg.mode = applyVer(sh, c0, String(p.v)); dg.ms = Date.now() - t0; }
    }
    return dg;
  }
  return { error: '알 수 없는 action: ' + p.action };
}
/* 버전 고르기(2026-12-21): 「버전」 칸 이름 드롭다운을 바꾸면 바로(verEdit) -
   전체: 모든 줄 · 모든 달을 보이고 Task 줄은 접는다(▶).
   한 버전: 다른 버전 줄을 숨기고 Task 줄을 모두 펼치고(▼), 그 버전 일정(시작일 ~ 완료일)이 없는 달 묶음은 접는다.
   그 뒤에도 Task 줄(▶ · [+])과 달 묶음([−] · [+])은 자유롭게 접고 펼칠 수 있다 */
/* 빠르게(2026-12-21): 줄 숨기기 · Task 접고 펴기 · 달 접기 · ▶/▼를 Sheets API 한 번(batchUpdate)으로 보낸다 - 화면이 한 번에 바뀜.
   API는 단순 onEdit에서 못 부르니 put이 설치형 트리거(verEdit)를 만든다. API가 안 되면 예전 방식(applyVerSlow) */
function verEdit(e) {
  try {
    var sh = e.range.getSheet(), props = PropertiesService.getScriptProperties(), key = 'AIRUN_' + sh.getSheetId(), raw = props.getProperty(key);
    if (!raw) return; var ctl = JSON.parse(raw);
    if (e.range.getRow() !== ctl.r + 1 || e.range.getColumn() !== ctl.c + 1) return;
    var v = String(e.range.getValue() || '') || ctl.all; props.setProperty(key + '_SEL', v); applyVer(sh, ctl, v);
  } catch (x) {}
}
function ymd(x, tz) { return x instanceof Date ? Utilities.formatDate(x, tz, 'yyyy-MM-dd') : String(x || ''); }
function applyVer(sh, ctl, v) {
  var all = !v || v === ctl.all, F = ctl.from, n = sh.getLastRow() - F; if (n < 1) return;
  var W = Math.max(ctl.c, ctl.s, ctl.e, ctl.t == null ? 0 : ctl.t) + 1, tz = sh.getParent().getSpreadsheetTimeZone(), raw = sh.getRange(F + 1, 1, n, W).getValues();
  var kids = ctl.kids || [], par = {}; kids.forEach(function (k) { for (var j = 0; j < k[2]; j++) par[k[1] + j - F] = k[0] - F; });   // Task 줄은 작업명 줄을 따른다
  var hid = [], lo = '', hi = '';
  for (var i = 0; i < n; i++) {
    var b = i in par ? par[i] : i, h = !all && String(raw[b][ctl.c]) !== v; hid.push(h);
    if (!all && !h) { var s0 = ymd(raw[i][ctl.s], tz), e0 = ymd(raw[i][ctl.e], tz) || s0; if (s0 && (!lo || s0 < lo)) lo = s0; if (e0 && (!hi || e0 > hi)) hi = e0; }
  }
  var id = sh.getSheetId(), Q = [], m0 = lo.slice(0, 7), m1 = hi.slice(0, 7);
  var grp = function (d, a, z, c) { return { updateDimensionGroup: { dimensionGroup: { range: { sheetId: id, dimension: d, startIndex: a, endIndex: z }, depth: 1, collapsed: c }, fields: 'collapsed' } }; };
  kids.forEach(function (k) { Q.push(grp('ROWS', k[1], k[1] + k[2], false)); });   // 먼저 펼치고
  for (var st = 0, j = 1; j <= n; j++) if (j === n || hid[j] !== hid[st]) {   // 줄 보이기 · 숨기기(이어진 구간마다)
    Q.push({ updateDimensionProperties: { range: { sheetId: id, dimension: 'ROWS', startIndex: F + st, endIndex: F + j }, properties: { hiddenByUser: hid[st] }, fields: 'hiddenByUser' } }); st = j;
  }
  if (all) kids.forEach(function (k) { Q.push(grp('ROWS', k[1], k[1] + k[2], true)); });   // 전체면 Task 접기
  (ctl.months || []).forEach(function (m) { if (m[1] >= 2) Q.push(grp('COLUMNS', m[0] + 1, m[0] + m[1], !!(!all && lo && hi && (m[2] < m0 || m[2] > m1)))); });
  if (ctl.t != null) kids.forEach(function (k) {
    var t = (all ? '▶' : '▼') + '  ' + String(raw[k[0] - F] ? raw[k[0] - F][ctl.t] : '').replace(/^[▸▾▶▼]\s*/, '');
    Q.push({ updateCells: { start: { sheetId: id, rowIndex: k[0], columnIndex: ctl.t }, fields: 'userEnteredValue,textFormatRuns',
      rows: [{ values: [{ userEnteredValue: { stringValue: t }, textFormatRuns: [{ startIndex: 0, format: { fontSize: 13, bold: true, foregroundColor: { red: 58 / 255, green: 60 / 255, blue: 65 / 255 } } }, { startIndex: 1, format: {} }] }] }] } });
  });
  try {
    var res = UrlFetchApp.fetch('https://sheets.googleapis.com/v4/spreadsheets/' + sh.getParent().getId() + ':batchUpdate', { method: 'post', contentType: 'application/json',
      payload: JSON.stringify({ requests: Q }), headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) throw new Error(res.getContentText().slice(0, 300));
    return 'api';
  } catch (x) { applyVerSlow(sh, ctl, v); return 'slow: ' + (x && x.message ? x.message : x); }
}
function applyVerSlow(sh, ctl, v) {
  var all = !v || v === ctl.all, from = ctl.from + 1, n = sh.getLastRow() - from + 1; if (n < 1) return;
  var W = Math.max(ctl.c, ctl.s, ctl.e) + 1, tz = sh.getParent().getSpreadsheetTimeZone(), raw = sh.getRange(from, 1, n, W).getValues();
  sh.showRows(from, n);
  try { if (all) sh.collapseAllRowGroups(); else sh.expandAllRowGroups(); } catch (x) {}
  if (ctl.t != null) (ctl.kids || []).forEach(function (k) { try { var cc = sh.getRange(k[0] + 1, ctl.t + 1); arrow(cc, String(cc.getValue()), !all); } catch (x) {} });
  var lo = '', hi = '', st = -1;
  if (!all) {
    for (var i = 0; i <= n; i++) {
      var hide = i < n && String(raw[i][ctl.c]) !== v;
      if (i < n && !hide) { var s0 = ymd(raw[i][ctl.s], tz), e0 = ymd(raw[i][ctl.e], tz) || s0; if (s0 && (!lo || s0 < lo)) lo = s0; if (e0 && (!hi || e0 > hi)) hi = e0; }
      if (hide && st < 0) st = i; if (!hide && st >= 0) { sh.hideRows(from + st, i - st); st = -1; }
    }
  }
  var m0 = lo.slice(0, 7), m1 = hi.slice(0, 7);
  (ctl.months || []).forEach(function (m) {   // [첫 열(0부터), 열 수, 'yyyy-MM']
    var out = !all && lo && hi && (m[2] < m0 || m[2] > m1);
    if (m[1] < 2) return;   // 묶음은 둘째 날부터(첫날 열은 늘 보임)
    try { var gp = sh.getColumnGroup(m[0] + 2, 1); if (gp) { if (out) gp.collapse(); else gp.expand(); } } catch (x) {}
  });
}
// 작업명 앞 표시: 접힘 ▶ · 펼침 ▼ (글보다 크게 · 굵게)
function arrow(cell, text, open) {
  var t = (open ? '▼' : '▶') + '  ' + String(text || '').replace(/^[▸▾▶▼]\s*/, '');
  cell.setRichTextValue(SpreadsheetApp.newRichTextValue().setText(t).setTextStyle(0, 1, SpreadsheetApp.newTextStyle().setFontSize(13).setBold(true).setForegroundColor('#3a3c41').build()).build());
}
/* 작업명 펼치기(2026-12-21): ▶ 붙은 작업명 칸을 누르면(칸 하나를 고르면) 그 아래 Task 줄을 펼치고(▼) 다시 누르면 접는다(▶) */
function onSelectionChange(e) {
  try {
    var r = e.range; if (r.getNumRows() !== 1 || r.getNumColumns() !== 1) return;
    var sh = r.getSheet(), raw = PropertiesService.getScriptProperties().getProperty('AIRUN_' + sh.getSheetId()); if (!raw) return;
    var ctl = JSON.parse(raw); if (ctl.t == null || r.getColumn() !== ctl.t + 1) return;
    var row = r.getRow() - 1, k = (ctl.kids || []).filter(function (x) { return x[0] === row; })[0]; if (!k) return;
    var g = sh.getRowGroup(k[1] + 1, 1); if (!g) return;
    if (g.isCollapsed()) { g.expand(); arrow(r, String(r.getValue()), true); } else { g.collapse(); arrow(r, String(r.getValue()), false); }
  } catch (x) {}
}
// 숨긴 행 · 열: Sheets API 한 번으로(행 · 열마다 물으면 수십 초 걸림). 안 되면 하나씩
function hiddenRC(ss, sh, nr, nc) {
  var r = [], c = [];
  try {
    var url = 'https://sheets.googleapis.com/v4/spreadsheets/' + ss.getId() + '?ranges=' + encodeURIComponent("'" + sh.getName().replace(/'/g, "''") + "'") +
      '&fields=' + encodeURIComponent('sheets(data(rowMetadata(hiddenByUser,hiddenByFilter),columnMetadata(hiddenByUser)))');
    var res = UrlFetchApp.fetch(url, { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) throw new Error(res.getContentText().slice(0, 200));
    var d = (JSON.parse(res.getContentText()).sheets[0].data || [])[0] || {};
    (d.rowMetadata || []).forEach(function (m, i) { if (i < nr && (m.hiddenByUser || m.hiddenByFilter)) r.push(i); });
    (d.columnMetadata || []).forEach(function (m, i) { if (i < nc && m.hiddenByUser) c.push(i); });
    return { r: r, c: c };
  } catch (x) {
    r = []; c = [];
    for (var a = 1; a <= nr; a++) if (sh.isRowHiddenByUser(a) || sh.isRowHiddenByFilter(a)) r.push(a - 1);
    for (var b = 1; b <= nc; b++) if (sh.isColumnHiddenByUser(b)) c.push(b - 1);
    return { r: r, c: c };
  }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
