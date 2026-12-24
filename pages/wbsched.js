/* 일정 시트 읽기 공통(2026-12-15, Work.html에서 옮김): 일정/작업 화면과 홈(이번 주 일정 요약)이 같은 해석을 쓴다.
   시트 값(GET /api/sheet/data의 values) → 머리줄 · 열 맞춤 → 업무 한 건씩(메뉴 · 업무명 · 상태 · 담당 · 시작 · 완료일). 화면에 그리는 것은 각 화면이 한다 */
(function(){
  function day0(d){ return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function monday(d){ d = day0(d); var w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return d; }
  function addD(d, n){ var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  // 시트의 날짜 글 → Date 목록. 「11/6」 「11.6」 「2026-11-06」 「2026. 11. 6」 「26.11.06」 「11월 6일」. 해가 없으면 오늘과 가까운 해
  var DRE = /(?:(\d{4}|\d{2})\s*[.\-\/년]\s*)?(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})(?!\d)/g;
  function dates(s){
    var out = [], m, now = new Date(); s = String(s || ''); DRE.lastIndex = 0;
    while ((m = DRE.exec(s))) {
      var mo = +m[2], da = +m[3]; if (mo < 1 || mo > 12 || da < 1 || da > 31) continue;
      var y = m[1] ? +m[1] : 0; if (y && y < 100) y += 2000;
      if (!y) { y = now.getFullYear(); var c = new Date(y, mo - 1, da); if (c - now > 183 * 864e5) y--; else if (now - c > 183 * 864e5) y++; }
      out.push(new Date(y, mo - 1, da));
    }
    return out;
  }
  function inWeek(d, mon){ return d && d >= mon && d < addD(mon, 7); }

  /* ── 시트 → 표 해석 ── */
  var KW = /메뉴|업무|작업|상태|담당|완료|시작|마감|기간|일정|공유|UX|UI|비고|구분|화면|일자|날짜|제목|안건|참석/i;
  // 머리줄: 위 15줄 중 낱말이 가장 많이 맞는 줄. 바로 아래 줄도 머리말 같으면(날짜 없음 · 짧은 낱말) 두 줄 머리말(위 칸이 비면 앞 칸 이름을 이어 씀)
  function table(values){
    var V = values || [], best = -1, bi = 0;
    for (var i = 0; i < Math.min(15, V.length); i++) {
      var n = 0; (V[i] || []).forEach(function(c){ if (c && String(c).length <= 20 && KW.test(c)) n++; });
      if (n > best) { best = n; bi = i; }
    }
    var H1 = V[bi] || [], H2 = V[bi + 1] || [], two = false, hn = 0, dn = 0;
    H2.forEach(function(c){ if (!c) return; if (dates(c).length) dn++; else if (String(c).length <= 14 && KW.test(c)) hn++; });
    if (hn >= 2 && dn === 0) two = true;
    var width = 0; V.forEach(function(r){ if (r && r.length > width) width = r.length; });
    var rows = two ? [bi, bi + 1] : [bi], start = bi + (two ? 2 : 1), gantt = {};
    // 간트 눈금 줄(날짜 「6/22」 · 요일 「월」이 5칸 넘게 늘어선 줄)은 머리말로 보고, 그 칸이 있는 열은 간트 열
    while (start < V.length) {
      var ax = 0; (V[start] || []).forEach(function(c){ if (/^\s*(\d{1,2}\/\d{1,2}|[월화수목금토일])\s*$/.test(c)) ax++; });
      if (ax < 5) break;
      (V[start] || []).forEach(function(c, j){ if (String(c || '').trim()) gantt[j] = 1; });
      rows.push(start); start++;
    }
    var labels = [], top = '';
    for (var j = 0; j < width; j++) {
      var a = String(H1[j] || '').trim(), b = two ? String(H2[j] || '').trim() : '';
      if (a) top = a;
      var l = two ? (b ? ((a || top) + ' ' + b) : a) : a;
      // 머리말이 두 칸을 덮은 경우(예: 「업무 구분(메뉴 또는 작업명)」 아래 메뉴 · 작업명): 바로 다음 빈 칸은 「… (이어서)」
      if (!l && !gantt[j] && j > 0 && labels[j - 1] && !/\(이어서\)$/.test(labels[j - 1])) l = labels[j - 1] + ' (이어서)';
      labels.push((l || '').replace(/\s+/g, ' ').trim());
    }
    return { head: bi, rows: rows, start: start, labels: labels, width: width, gantt: gantt };
  }
  // 항목 → 열 찾기(앞에서 쓴 열은 다시 쓰지 않음)
  // [항목, 이름, 맞는 머리말(앞의 것부터 찾음)]
  var FIELDS = [
    ['uxStatus', 'UX 상태', [/^UX.*(상태|진행)/i]], ['uiStatus', 'UI 상태', [/^UI.*(상태|진행)/i]],
    ['uxOwner', 'UX 담당', [/^UX(\s*담당(자)?)?$/i]], ['uiOwner', 'UI 담당', [/^UI(\s*담당(자)?)?$/i]],
    ['status', '업무 상태', [/^(업무\s*)?상태$|진행\s*(상태|현황)|^상태/]], ['owner', '담당자', [/담당/]],
    ['task', '업무명', [/업무\s*(내역|명|내용)$|작업\s*(내역|명|내용)$/, /^업무$|^항목|^내용/, /메뉴.*\(이어서\)$/, /\(이어서\)$/]],
    ['menu', '메뉴', [/메뉴|화면\s*명/, /^구분$/]],
    ['share', '개발사 공유일', [/공유/]], ['start', '시작일', [/시작/]], ['end', '완료일(마감)', [/완료\s*일|마감|종료|작업\s*완료/]], ['period', '기간', [/기간|일정/]]
  ];
  function guessCols(labels, saved){
    var used = {}, cols = {}, short = labels.map(function(x){ return String(x == null ? '' : x).slice(0, 200); });   // 아주 긴 머리말로 멈추지 않게(보안 점검 8번 F22)
    if (saved) Object.keys(saved).forEach(function(f){ var i = labels.indexOf(saved[f]); if (saved[f] === '') cols[f] = -1; else if (i >= 0) { cols[f] = i; used[i] = 1; } });
    FIELDS.forEach(function(f){
      if (cols[f[0]] !== undefined) return;
      cols[f[0]] = -1;
      f[2].some(function(re){
        for (var i = 0; i < labels.length; i++) if (!used[i] && short[i] && re.test(short[i])) { cols[f[0]] = i; used[i] = 1; return true; }
      });
    });
    return cols;
  }
  function done(s){ return /완료|done|closed?|resolved/i.test(s) && !/미\s*완료|미완/.test(s); }
  function cat(s){ s = String(s || ''); if (done(s)) return 'done'; if (/리뷰|review/i.test(s)) return 'review'; if (/진행|작업\s*중|in\s*progress|active|ing\b/i.test(s)) return 'prog'; return 'etc'; }
  var CATN = { done: '완료', review: '리뷰 중(예정)', prog: '진행 중', etc: '' };
  // saved: 사람이 맞춘 열(GET /api/sheet의 cols, Azure DevOps면 null - 열 이름이 정해져 있다). withHidden: 일정 탭 「숨긴 행 · 열 보기」일 때 숨긴 줄도 상태를 읽는다(상태 거르기용, 집계에는 쓰지 않음)
  function wbsItems(sheet, saved, withHidden){
    if (!sheet || !sheet.values) return null;
    var V = sheet.values, T = table(V), C = guessCols(T.labels, saved || null), out = [];
    function g(r, f){ var i = C[f]; return i >= 0 ? String(r[i] == null ? '' : r[i]).trim() : ''; }
    var hid = {}; (sheet.hr || []).forEach(function(x){ hid[x] = 1; });   // 시트에서 숨긴 줄(접은 그룹 · 예전 줄)은 세지 않는다
    var sub = {}; (sheet.kids || []).forEach(function(k){ (k.rows || []).forEach(function(r){ sub[r] = 1; }); });   // 주간보고 일정표의 세부 일정 줄(작업명 아래 UX · UI 작업)은 세지 않는다
    for (var i = T.start; i < V.length; i++) {
      if ((hid[i] && !withHidden) || sub[i]) continue;
      var r = V[i] || []; if (!r.some(function(c){ return String(c || '').trim(); })) continue;
      var task = g(r, 'task'), menu = g(r, 'menu'); if (!task && !menu) continue;
      var st = g(r, 'status'), ux = g(r, 'uxStatus'), ui = g(r, 'uiStatus');
      if (!st && (C.uxStatus >= 0 || C.uiStatus >= 0)) {
        // UX 완료 · UI 완료(또는 작업필요X · 비어 있음)면 완료, UX만 완료면 진행 중, 그 밖에는 UX 상태
        if (done(ux) && (done(ui) || !ui || /필요\s*X|불필요|N\/?A|^-$/i.test(ui))) st = '완료';
        else if (done(ux)) st = '진행 중'; else st = ux || '(시작 전)';
      }
      var own = g(r, 'owner'), uo = g(r, 'uxOwner'), io = g(r, 'uiOwner');
      if (!own) { own =[uo && uo !== '-' ? 'UX ' + uo : '', io && io !== '-' ? 'UI ' + io : ''].filter(Boolean).join(' · '); }
      var pd = dates(g(r, 'period')), sd = dates(g(r, 'start'))[0] || pd[0] || null, ed = dates(g(r, 'end'));
      ed = ed[ed.length - 1] || (pd.length > 1 ? pd[pd.length - 1] : null) || (C.end < 0 && C.start < 0 ? pd[0] : null) || null;
      out.push({ row: i, menu: menu, task: task, status: st, cat: cat(st), ux: ux, ui: ui, uxOwner: uo, uiOwner: io, owner: own, start: sd, end: ed, share: dates(g(r, 'share'))[0] || null });
    }
    return { items: out, cols: C, labels: T.labels, T: T };
  }


  window.WBSCHED = { day0: day0, monday: monday, addD: addD, dates: dates, inWeek: inWeek, table: table, FIELDS: FIELDS, guessCols: guessCols, done: done, cat: cat, CATN: CATN, KW: KW, items: wbsItems };
})();
