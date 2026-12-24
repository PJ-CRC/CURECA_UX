/* Claude 답변 서식(2026-11-26): Figma Workbench · 변경 이력이 같이 쓴다 - window.WBMD.view(글) · note(글) · inline(한 줄).
   답변은 간략한 보고서: 사람이 할 일(질문 대기 · 변경 확인 등) 머리말을 눈에 띄게, 줄마다 띄우고, ▪ · – 목록, 번호 줄(Q1 · C1)은 내어 쓴다. 모양(CSS .md)은 appnav.css */
(function(){
  var esc = window.WB.esc;
  /* Claude 답변 서식(2026-11-26): 요약(note) · 질문(ask) · 원래 답변(자세히)에 같은 모양 - **굵게** · `코드` · 제목(#) · 글머리표(들여쓰기 2단) · 번호 목록 · 표 · 줄 바꿈 · 빈 줄 = 문단 */
  // 사람이 할 일을 여는 말: 줄 맨 앞의 [머리표], 또는 대괄호 없이 「질문 대기 · 변경 확인 · 확인 필요 · 요청자 확인 · 사용자 확인 목록」으로 시작하는 줄
  var MD_ACT = /^(질문 대기|변경 확인|확인 필요|요청자 확인|사용자 확인 목록|결정할 것)(\s*[-–—:]\s*[^(（\n]{0,30})?/;
  function mdInline(s){ return esc(s).replace(/^\[([^\]\n]{1,24})\]\s*/, function(m0, t){ return '<b class="tag' + (/질문|확인|결정|답|요청자|할 일|보류|필요/.test(t) ? ' act' : '') + '">' + t + '</b> '; }).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/`([^`\n]+)`/g, '<code>$1</code>'); }
  /* 한 줄에 「 / 」로 이어 쓴 것(3개 이상, 조각마다 6자 넘음)은 목록으로 푼다 - 「머리말: 가 / 나 / 다」면 머리말 + 목록 */
  // 「」 · 『』 · () · [] · "" 밖의 sep로만 자른다(예: 「Setting Ⓛ / Ⓣ_To Be」 안의 「 / 」는 그대로)
  function mdSplitTop(t, sep){
    var parts = [], cur = '', dep = 0, q = false, s = String(t);
    for (var k = 0; k < s.length; k++) {
      var ch = s[k];
      if (ch === '"') q = !q; else if ('「『([（'.indexOf(ch) >= 0) dep++; else if ('」』)]）'.indexOf(ch) >= 0 && dep > 0) dep--;
      if (!dep && !q && s.substr(k, sep.length) === sep) { parts.push(cur); cur = ''; k += sep.length - 1; continue; }
      cur += ch;
    }
    parts.push(cur);
    return parts;
  }
  function mdSlash(t){
    var parts = mdSplitTop(t, ' / ');
    if (parts.length < 3 || !parts.every(function(p){ return p.trim().length >= 6; })) return null;
    var head = '', m = /^(.{2,40}?:)\s+(.+)$/.exec(parts[0]); if (m) { head = m[1]; parts[0] = m[2]; }
    return { head: head, items: parts.map(function(p){ return p.trim(); }) };
  }
  function mdSub(items){ return '<ul class="sub">' + items.map(function(x){ return '<li>' + mdInline(x) + '</li>'; }).join('') + '</ul>'; }
  /* 문단 한 줄: 줄마다 따로 띄워 보이고, 「Q1 · C10 · R01 · 1)」처럼 번호로 시작하면 번호 뒤로 내어 써서 줄이 바뀌어도 글 머리가 맞게 */
  // 번호 표시: Q1 · Q1: → Q1. (「1)」은 그대로)
  function mdNo(n){ return /\)$/.test(n) ? n : n.replace(/[.:]$/, '') + '.'; }
  /* 질문 줄(2026-11-26): 「Q1 질문 - 값 / 값 (추천: 값, 근거)」 → 질문 · 고를 값(▪, 추천 표시) · 덧붙임.
     나눔은 괄호 밖의 「 - 」 · 「 - 」 가운데, 뒤에 괄호 밖 「 / 」가 있는 마지막 것. 끝의 「중 무엇으로 할지」는 질문 쪽으로 */
  // 끝에 붙은 괄호 「값 (덧붙임)」: 끝의 닫는 괄호에서 거꾸로 짝을 찾는다(안의 괄호는 한 겹까지). 예전 정규식은 글 길이의 제곱으로 느려졌다
  function mdTail(s){
    s = s.trim(); if (!/[)）]$/.test(s)) return null;
    for (var k = s.length - 1, dep = 0; k >= 0; k--) {
      if (s[k] === ')' || s[k] === '）') { if (++dep > 2) return null; }
      else if ((s[k] === '(' || s[k] === '（') && --dep === 0) return [s.slice(0, k).trim(), s.slice(k + 1, -1).trim()];
    }
    return null;
  }
  var MAX_Q = 8000;   // 이보다 긴 줄은 질문으로 나누지 않는다(2026-12-24, 보안 점검 8번 F21)
  function mdQ(body){
    var b = String(body), best = -1, sepLen = 3, at = [], end = b.lastIndexOf(' / '), k; if (b.length > MAX_Q || end < 0) return null;
    [' - ', ' — ', ' – '].forEach(function(sp){ var idx = -1; while ((idx = b.indexOf(sp, idx + 1)) >= 0 && idx < end) at.push(idx); });
    at.sort(function(x, y){ return y - x; });   // 뒤에서부터: 뒤에 괄호 밖 「 / 」가 있는 첫 자리가 답
    for (k = 0; k < at.length && k < 60; k++) if (mdSplitTop(b.slice(at[k] + sepLen), ' / ').length >= 2) { best = at[k]; break; }
    if (best < 0) return null;
    var q = b.slice(0, best).trim(), opts = mdSplitTop(b.slice(best + sepLen), ' / ').map(function(x){ return x.trim(); }).filter(Boolean);
    if (opts.length < 2 || opts.length > 6) return null;
    var note = '', last = opts[opts.length - 1];
    var nm = mdTail(last);
    if (nm && nm[0]) { note = nm[1]; last = nm[0]; }
    var ask = /\s*(중\s*(?:무엇으로|어느\s*쪽으로?|무엇을|어떤\s*것으로)\s*(?:할지|정할지|고를지)?)$/.exec(last);
    if (ask) { last = last.slice(0, ask.index).trim(); q += ' - ' + ask[1]; }
    opts[opts.length - 1] = last;
    var rec = /^추천\s*[:：]\s*([^,，]+)/.exec(note), recT = rec ? rec[1].trim() : '';
    if (rec) note = note.slice(rec[0].length).replace(/^\s*[,，]\s*/, '').trim();
    // 추천은 하나만(2026-12-01): 같은 글 → 없으면 어림으로 맞는 것 가운데 가장 긴 값
    var hit = -1;
    if (recT) { opts.forEach(function(o, k){ if (o === recT) hit = k; }); if (hit < 0) opts.forEach(function(o, k){ if ((o.indexOf(recT) >= 0 || recT.indexOf(o.replace(/^지금\s*/, '').slice(0, 6)) >= 0) && (hit < 0 || o.length > opts[hit].length)) hit = k; }); }
    var items = opts.map(function(o, k){ return { t: o, rec: k === hit }; });
    if (recT && !items.some(function(x){ return x.rec; })) note = '추천: ' + recT + (note ? ', ' + note : '');
    return { q: q, opts: items, note: note };
  }
  /* 이름 붙은 고를 값(2026-12-04 J1091): 「질문: 1-A 값 / 1-B 값」처럼 값 앞에 「번호-글자」를 붙여 한 줄로 쓴 질문 → 질문 번호는 그 번호(Q1), 값은 「1-A 값」 그대로 */
  function mdQAB(body){
    var b = String(body); if (b.length > MAX_Q) return null;
    var m = /(^|[\s:：(（])(\d{1,2})-A\s+/.exec(b); if (!m) return null;
    var n = m[2], at = m.index + m[1].length, q = b.slice(0, at).replace(/[\s:：(（]+$/, '').trim();
    var parts = b.slice(at).split(new RegExp('\\s*/\\s*(?=' + n + '-[A-Z]\\s)')).map(function(x){ return x.trim(); }).filter(Boolean);
    if (!q || parts.length < 2 || parts.length > 6 || !parts.every(function(p){ return new RegExp('^' + n + '-[A-Z]\\s').test(p); })) return null;
    var opts = parts.map(function(o){ var rm = /\s*[(（]\s*추천\s*(?:[,，:：]\s*([^()（）]*))?[)）]\s*$/.exec(o), why = ''; if (rm) { why = (rm[1] || '').trim(); o = o.slice(0, rm.index).trim(); } return { t: o, rec: !!rm, why: why }; });
    return { n: n, q: q, opts: opts, note: '' };
  }
  function mdQHtml(no, qq){
    return '<p class="hang qh"><b class="no">' + esc(mdNo(no)) + '</b>' + mdInline(qq.q) + '</p>' + (qq.tbl || '') +
      '<ul class="qopt">' + qq.opts.map(function(o){ return '<li' + (o.rec ? ' class="rec"' : '') + ' data-v="' + esc(o.t) + '">' + mdInline(o.t) + (o.rec ? '<span class="recb">추천</span>' : '') + (o.sub ? ' <span class="qsub">' + mdInline(o.sub) + '</span>' : '') + (o.why ? ' <span class="qsub qwhy">추천 이유: ' + mdInline(o.why) + '</span>' : '') + '</li>'; }).join('') + '</ul>' +
      (qq.note ? '<p class="qnote">' + mdInline(qq.note) + '</p>' : '') +
      (qq.basis ? '<p class="qbasis">' + mdInline(qq.basis) + '</p>' : '');
  }
  /* 질문 묶음(2026-11-27): data-q(Q1 …) · 선택지 data-v - Workbench가 질문마다 골라 한 번에 답하게 쓴다 */
  function qBlk(no, qq){ return '<div class="qblk" data-q="Q' + String(no).replace(/\D/g, '') + '">' + mdQHtml(no, qq) + '</div>'; }
  /* 표로 쓴 질문(2026-11-27, CURECA 4단계 사용자 확인 목록처럼 「| 번호 | … | 고를 것 | 추천 |」): 첫 칸이 Q1 · Q2 …이고 「고를 것」 칸이 「 / 」로 2 ~ 6개면
     그 칸을 고를 값 목록(qblk)으로 그린다. 추천 칸(괄호 앞 글)과 같은 값, 또는 **굵게** 쓴 값이 추천 */
  function qTd(no, c, rc){
    var nm = /^\**\s*([QC]\d{1,3})\b/.exec(String(no || '')); if (!nm) return '';
    var opts = mdSplitTop(c, ' / ').map(function(x){ return x.trim(); }).filter(Boolean); if (opts.length < 2 || opts.length > 6) return '';
    var rt = String(rc || '').replace(/\*\*/g, '').replace(/\s*[(（][^()（）]*[)）]\s*$/, '').trim();
    // 변경 확인(C, 2026-11-27): 「맞음 / 되돌림」은 추천이 없으면 「맞음」을 처음 값으로
    if (!rt && nm[1].charAt(0) === 'C' && !opts.some(function(o){ return /^\*\*/.test(o); }) && opts.indexOf('맞음') >= 0) { rt = '맞음'; var cDef = true; }
    /* 추천 칸과 맞는 값(2026-12-01): 같은 글이 있으면 그것 하나만. 없을 때만 앞부분이 맞는 값 가운데 가장 긴 것 하나 - 「대상 / 대상 아님」에 추천 「대상」이 둘 다 붙던 것 */
    var ts = opts.map(function(o){ var b = /^\*\*(.+)\*\*$/.exec(o); return { t: b ? b[1].trim() : o, b: !!b }; }), hit = -1;
    if (rt) { ts.forEach(function(x, k){ if (x.t === rt) hit = k; }); if (hit < 0) ts.forEach(function(x, k){ if ((rt.indexOf(x.t) === 0 || x.t.indexOf(rt) === 0) && (hit < 0 || x.t.length > ts[hit].t.length)) hit = k; }); }
    var items = ts.map(function(x, k){ return { t: x.t, rec: x.b || k === hit }; });
    return '<div class="qblk qtd' + (nm[1].charAt(0) === 'C' ? ' qc' : '') + '" data-q="' + nm[1] + '"><ul class="qopt">' + items.map(function(o){ return '<li' + (o.rec ? ' class="rec"' : '') + ' data-v="' + esc(o.t) + '">' + mdInline(o.t) + (o.rec && !cDef ? '<span class="recb">추천</span>' : '') + '</li>'; }).join('') + '</ul></div>';
  }
  /* 「Q1 질문」 줄 아래 「  - 값 (추천)」 · 「  - 값」 줄로 쓴 고를 값(requests.md 「note」 형식): j부터 들여쓰기 ind 이상 글머리표 2 ~ 6줄 */
  function qLook(L, j, ind){
    /* 값 줄 아래 더 들여 쓴 설명 줄(2026-11-27, 「  - 같은 글자 (추천)」 다음 「    05-T와 …」)은 그 값의 덧붙임(qsub)으로 */
    var opts = [], subs = [], j0 = j, bi = -1;
    for (; j < L.length; j++) {
      var m = /^(\s*)[-*•·]\s+(.+)$/.exec(L[j]), w = m ? m[1].replace(/\t/g, '  ').length : 0;
      if (!m && opts.length && /^\s+\S/.test(L[j]) && L[j].replace(/\t/g, '  ').search(/\S/) > bi && !/^\s*\d+[.)]\s/.test(L[j])) { subs[opts.length - 1] = (subs[opts.length - 1] ? subs[opts.length - 1] + ' ' : '') + L[j].trim(); continue; }
      if (!m || w < ind || (bi >= 0 && w !== bi) || /^[A-Z]{1,2}\d{1,3}[.:]?\s/.test(m[2])) break;
      bi = w; opts.push(m[2].trim());
    }
    if (opts.length < 2 || opts.length > 6) return null;
    return { n: j - j0, opts: opts.map(function(o, k){
      var rm = /\s*[(（]\s*추천\s*(?:[,，:：]\s*([^()（）]*))?[)）]\s*$/.exec(o), sub = '';
      if (rm) { sub = (rm[1] || '').trim(); o = o.slice(0, rm.index).trim(); }
      // 추천 이유(「(추천, 이유)」)와 값 아래 설명 줄(「고르면: …」)은 따로 보인다(2026-12-03)
      return { t: o, rec: !!rm, why: sub, sub: subs[k] || '' };
    }) };
  }
  function mdLine(t){
    var qm = /^(Q\d{1,3}[.:]?)\s+(.+)$/.exec(t), qq = qm && mdQ(qm[2]);
    if (qq) return qBlk(qm[1], qq);
    var ab = mdQAB(t.replace(/^(?:Q\d{1,3}[.:]?|\d{1,2}[.)])\s+/, '')); if (ab) return qBlk('Q' + ab.n, ab);
    var s = mdSlash(t); if (s) return (s.head ? '<p>' + mdInline(s.head) + '</p>' : '') + mdSub(s.items);
    var tb = /^\*\*(.+)\*\*$/.exec(t), t0 = tb ? tb[1] : t;   // 「**[4단계] 질문 대기 - …**」처럼 통째로 굵게 쓴 줄도
    var pre = /^\[([^\]\n]{1,24})\]\s*/.exec(t0), rest = pre ? t0.slice(pre[0].length) : t0, am = MD_ACT.exec(rest);
    if (am) return '<p><b class="tag act">' + (pre ? esc(pre[1]) + ' · ' : '') + esc(am[0].replace(/\s+$/, '')) + '</b> ' + mdInline(rest.slice(am[0].length).replace(/^\s+/, '')) + '</p>';
    // Q 번호를 앞에 내어 쓰는 것은 고를 값이 있는 질문(qBlk)만(2026-12-01): 「[한 일] Q1 답을 받음」처럼 질문을 가리키는 줄까지 「Q1.」로 내어 쓰면 아래 질문 대기 Q1과 헷갈렸다 - 그런 줄은 글 그대로
    var q = /^([A-Z]{1,2}\d{1,3}[.:]?|\d{1,2}\))\s+(.+)$/.exec(t);
    if (q && /^Q/.test(q[1]) && !qSec) q = null;   // 질문 칸([질문 대기] · 「답해 주실 것」 등 머리표 아래)에서는 고를 값이 없어도 질문이니 내어 쓴다
    if (q) return '<p class="hang"><b class="no">' + esc(mdNo(q[1])) + '</b>' + mdInline(q[2]) + '</p>';
    return '<p>' + mdInline(t) + '</p>';
  }
  /* qSec: 지금 줄이 질문 칸 아래인지 - 줄 맨 앞 [머리표] · 통째 굵은 줄 · # 제목 · 「질문 대기 …」로 여는 줄이 칸을 바꾼다 */
  var qSec = false;
  function secOf(t){
    var m = /^(?:#{1,4}\s+)?\**\s*(?:\[([^\]\n]{1,40})\]|(질문 대기|변경 확인|확인 필요|요청자 확인|사용자 확인 목록|결정할 것))/.exec(t);
    if (!m) { var b = /^\*\*([^*]+)\*\*:?$/.exec(t) || /^#{1,4}\s+(.+)$/.exec(t); return b ? /질문|답해|답할|물을/.test(b[1]) : null; }
    return /질문|답해|답할|물을/.test(m[1] || m[2] || '');
  }
  function mdView(src){
    qSec = false;
    // 줄 안의 아주 긴 빈칸은 줄인다(화면에는 어차피 한 칸): 아래 정규식들이 빈칸 수의 제곱으로 느려지지 않게(보안 점검 8번 F23 · F25 · F31)
    var L = String(src || '').replace(/\r/g, '').split('\n').map(function(l){ return l.length < 60 ? l : l.replace(/\s{60,}/g, function(w){ return w.slice(0, 59); }); }), html = '', para = [], lists = [], i = 0;
    function endPara(){ if (para.length) { html += para.map(mdLine).join(''); para = []; } }
    function endLists(d){ while (lists.length > d) { html += '</li></' + lists.pop().t + '>'; } }
    function endAll(){ endPara(); endLists(0); }
    for (; i < L.length; i++) {
      var l = L[i], t = l.trim();
      if (!/^\s/.test(l)) { var sc = secOf(t); if (sc !== null) { endPara(); qSec = sc; } }
      if (!t) { endAll(); continue; }
      var hm = /^(#{1,4})\s+(.+)$/.exec(t);
      if (hm) { endAll(); html += '<p class="mh"><b>' + mdInline(hm[2].replace(/\*\*/g, '')) + '</b></p>'; continue; }
      if (/^\|.*\|$/.test(t)) {   // 표: 연속한 | 줄
        endAll(); var rows = [];
        for (; i < L.length && /^\|.*\|$/.test(L[i].trim()); i++) rows.push(L[i].trim());
        i--;
        var cells = function(r){ return r.replace(/^\||\|$/g, '').split('|').map(function(c){ return c.trim(); }); };
        var body = rows.filter(function(r){ return !/^\|[\s:|-]+\|$/.test(r); });
        var hasH = rows.length > 1 && /^\|[\s:|-]+\|$/.test(rows[1]), hc = hasH ? cells(body[0]) : [], ci = -1, ri = -1;
        hc.forEach(function(h, x){ if (ci < 0 && /고를/.test(h)) ci = x; if (ri < 0 && /추천/.test(h)) ri = x; });
        // 고를 값을 칸 안에서 고르게 그리면 「추천」 칸은 뺀다(추천은 고를 값에 표시)
        var qRows = body.filter(function(r, k){ return k > 0 && /^\**\s*Q\d/.test(cells(r)[0]); });
        var dropR = ci >= 0 && ri >= 0 && qRows.length > 0 && qRows.every(function(r){ var cs = cells(r); return !!qTd(cs[0], cs[ci] || '', ''); });
        html += '<div class="mt"><table>' + body.map(function(r, k){ var tg = k === 0 && hasH ? 'th' : 'td', cs = cells(r); return '<tr>' + cs.map(function(c, x){ if (dropR && x === ri) return ''; return '<' + tg + (tg === 'th' && x === ci && dropR ? ' class="qth"' : '') + '>' + (tg === 'td' && x === ci ? (qTd(cs[0], c, ri >= 0 ? cs[ri] : '') || mdInline(c)) : mdInline(c)) + '</' + tg + '>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
        continue;
      }
      var qp = !lists.length && /^(Q\d{1,3}[.:]?)\s+(.+)$/.exec(t), ql = qp && !mdQ(qp[2]) ? qLook(L, i + 1, 0) : null, qtbl = '';
      /* 질문 줄과 고를 값 사이에 표가 낀 질문(2026-12-14 R032 Q8: 「Q8 질문」 → 빈 줄 → 표 → 빈 줄 → 「  - 값」): 예전에는 표에서 끊겨 고르기 버튼이 없었다. 표는 질문 아래에 그대로 보인다 */
      if (qp && !ql && !mdQ(qp[2])) {
        var tj = i + 1; while (tj < L.length && !L[tj].trim()) tj++;
        if (tj < L.length && /^\|.*\|$/.test(L[tj].trim())) {
          var t0 = tj; while (tj < L.length && /^\|.*\|$/.test(L[tj].trim())) tj++; var t1 = tj; while (tj < L.length && !L[tj].trim()) tj++;
          var ql3 = qLook(L, tj, 0); if (ql3) { var sv = qSec; qtbl = mdView(L.slice(t0, t1).join('\n')); qSec = sv; ql3.n += tj - (i + 1); ql = ql3; }
        }
      }
      if (ql) {   // 「Q1 질문」 줄 + 고를 값 줄(+ 들여 쓴 근거 한 줄)
        endAll(); i += ql.n; var qnote = '', qbasis = '';
        /* 값 줄 아래 2칸 들여 쓴 줄(2026-12-03 여러 줄): 「근거: …」는 맨 끝 작은 글씨(qbasis), 그 밖은 왜 묻는지(qnote, 카드에서는 질문 바로 아래에 보임) */
        while (i + 1 < L.length && /^\s{2,}\S/.test(L[i + 1]) && !/^\s*([-*•·]|\d+[.)])\s/.test(L[i + 1])) {
          var nl = L[++i].trim();
          if (/^근거\s*[:：]/.test(nl)) qbasis = qbasis ? qbasis + ' ' + nl.replace(/^근거\s*[:：]\s*/, '') : nl; else qnote = qnote ? qnote + ' ' + nl : nl;
        }
        html += qBlk(qp[1], { q: qp[2], opts: ql.opts, note: qnote, basis: qbasis, tbl: qtbl }); continue;
      }
      var lm = /^(\s*)([-*•·]|\d+[.)])\s+(.*)$/.exec(l);
      if (lm) {
        endPara();
        var d = Math.min(2, Math.floor(lm[1].replace(/\t/g, '  ').length / 2) + 1), tag = /\d/.test(lm[2]) ? 'ol' : 'ul';
        if (d > lists.length + 1) d = lists.length + 1;
        endLists(d);
        if (lists.length === d && lists[d - 1].t !== tag) endLists(d - 1);
        // 「- Q1 …」 · 「- C3 …」처럼 번호로 시작하는 항목은 글머리표 대신 번호를 앞에 두고 내어 쓴다
        var ab = mdQAB(lm[3]);
        if (ab) {   // 「1) 질문: 1-A 값 / 1-B 값」
          var liA = '<li class="qli">';
          if (lists.length === d) html += '</li>' + liA; else { html += '<' + tag + '>' + liA; lists.push({ t: tag }); }
          html += qBlk('Q' + ab.n, ab); continue;
        }
        var qn = /^([A-Z]{1,2}\d{1,3}[.:]?)\s+(.+)$/.exec(lm[3]), qq2 = qn && /^Q/.test(qn[1]) ? mdQ(qn[2]) : null, ql2 = qn && !qq2 && /^Q/.test(qn[1]) ? qLook(L, i + 1, lm[1].replace(/\t/g, '  ').length + 1) : null;
        if (qn && !qq2 && !ql2 && /^Q/.test(qn[1]) && !qSec) qn = null;   // 고를 값 없는 「- Q1 …」은 질문이 아니라 질문을 가리키는 줄 - 번호를 내어 쓰지 않고 보통 글머리표(위 mdLine과 같은 까닭)
        var liO = qq2 || ql2 ? '<li class="qli">' : qn ? '<li class="qn">' : '<li>';
        if (lists.length === d) html += '</li>' + liO;
        else { html += '<' + tag + '>' + liO; lists.push({ t: tag }); }
        var body = qn ? qn[2] : lm[3], sl = mdSlash(body);
        // 질문 줄은 위(qq2)에서 나눔
        if (qq2) { html += qBlk(qn[1], qq2); continue; }
        // 「- Q1 질문」 아래 더 들여 쓴 고를 값(ql2)
        if (ql2) { html += qBlk(qn[1], { q: qn[2], opts: ql2.opts, note: '' }); i += ql2.n; continue; }
        if (qn) html += '<b class="no">' + esc(mdNo(qn[1])) + '</b>';
        html += sl ? (sl.head ? mdInline(sl.head) : '') + mdSub(sl.items) : mdInline(body);
        continue;
      }
      if (lists.length && /^\s{2,}/.test(l)) { html += '<br>' + mdInline(t); continue; }   // 글머리표 아래 이어지는 줄
      endLists(0); para.push(t);   // 줄마다 따로 띄운다(mdLine)
    }
    endAll();
    return '<div class="md">' + html + '</div>';
  }
  function noteHtml(s){
    // 여러 줄이거나 마크다운 표시가 있으면 서식대로. 한 줄짜리 예전 note만 아래처럼 문장 · 「 / 」로 나눠 보인다
    if (/\n/.test(String(s)) || /\*\*|`/.test(String(s))) return mdView(s);
    var paras = [String(s)];
    paras = String(s).split(/(?<=[.。])\s+(?=\S)|;\s+/);
    var html = '', list = [];
    function flush(){ if (list.length) { html += '<ul>' + list.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; list = []; } }
    paras.forEach(function(p){
      p = p.trim(); if (!p) return;
      if (/^[-•·]\s+/.test(p)) { list.push(p.replace(/^[-•·]\s+/, '')); return; }
      // 「 / 」 나누기는 여러 줄 note(mdSlash)와 같은 기준으로: 괄호 · 「」 밖에서만, 셋 이상이고 조각이 6자 이상일 때(2026-11-30 - 「중(A: … / B: … / C: …)」가 괄호 안에서 잘려 목록으로 깨지던 것)
      var s = mdSlash(p);
      if (s) { flush(); if (s.head) html += '<p>' + esc(s.head) + '</p>'; s.items.forEach(function(x){ list.push(x); }); flush(); return; }
      flush(); html += '<p>' + esc(p) + '</p>';
    });
    flush();
    return html;
  }
  /* 질문 카드(2026-12-03): 고를 질문(qblk)이 있는 답변은 「요약 → 답해 주실 것(카드) → 나머지(접음)」로 다시 배치한다.
     - 덩어리: 머리표 줄([한 일] · **[질문 대기]** · # 제목 등)마다 끊는다. 머리표 앞은 요약
     - 질문이 든 덩어리는 카드로, 표로 쓴 질문(「| Q | … | 고를 것 | 답마다 하는 일 |」)은 줄마다 카드로 풀어 「답마다 하는 일」을 각 고를 값 아래 「고르면: …」로
     - 나머지 덩어리는 「자세히」 안으로, 「규칙 점검:」 · 「작업 기준:」 줄은 맨 끝 「규칙 점검 · 작업 기준」 안으로
     질문이 없는 답변은 그대로 둔다. qblk(data-q) · li[data-v]는 그대로 옮겨 Workbench의 고르기(qDecorate)가 그대로 동작한다 */
  function isHead(el){
    if (!el || el.nodeType !== 1) return false;
    if (el.matches('p.mh')) return true;
    if (el.tagName === 'P' && el.firstElementChild && el.firstElementChild.matches('b.tag') && el.firstElementChild === el.firstChild) return true;
    if (el.tagName === 'P' && el.children.length === 1 && el.firstElementChild.tagName === 'B' && el.textContent.trim() === el.firstElementChild.textContent.trim()) return true;
    if (el.tagName === 'P' && el.firstElementChild && el.firstElementChild.tagName === 'B' && el.firstElementChild === el.firstChild && /^\[[^\]]{1,24}\]/.test(el.firstElementChild.textContent.trim())) return true;   // 「**[언어셋]** (설명)」 · 「**[질문 대기] 답을 정해 주실 것** (…)」
    return false;
  }
  function headText(el){ return el.textContent.replace(/[\[\]]/g, '').replace(/\s*[·—-]\s*$/, '').trim().slice(0, 30); }
  function tableCards(tbl){
    var rows = [].slice.call(tbl.rows); if (rows.length < 2) return null;
    var hs = [].slice.call(rows[0].cells).map(function(c){ return c.textContent.trim(); });
    var ci = -1, ai = -1, qi = -1, ri = -1;
    hs.forEach(function(h, x){ if (/고를/.test(h)) ci = x; if (/답마다|하는 일/.test(h)) ai = x; if (qi < 0 && /^질문/.test(h)) qi = x; if (/추천/.test(h)) ri = x; });
    var out = [], any = false;
    rows.slice(1).forEach(function(tr){
      var cs = [].slice.call(tr.cells), qb = tr.querySelector('.qblk');
      if (!qb) { out.push(null); return; }
      any = true;
      var card = document.createElement('div'); card.className = 'qcard-row';
      var no = cs[0] ? cs[0].textContent.trim() : '', ti = qi;
      if (ti < 0) cs.forEach(function(c, x){ if (ti < 0 && x > 0 && x !== ci && x !== ai && x !== ri && c.textContent.trim()) ti = x; });   // 「질문」 칸이 없으면 첫 설명 칸을 제목으로
      var title = ti >= 0 && cs[ti] ? cs[ti].innerHTML : '';
      var h = document.createElement('p'); h.className = 'hang qh'; h.innerHTML = '<b class="no">' + esc(no.replace(/[.:]$/, '')) + '.</b>' + (title || '');
      qb.insertBefore(h, qb.firstChild);
      var meta = document.createElement('dl'); meta.className = 'qmeta';
      cs.forEach(function(c, x){ if (x === 0 || x === ci || x === ai || x === ti || x === ri || !c.textContent.trim()) return; meta.innerHTML += '<dt>' + esc(hs[x] || '') + '</dt><dd>' + c.innerHTML + '</dd>'; });
      if (meta.innerHTML) qb.insertBefore(meta, h.nextSibling);
      if (ai >= 0 && cs[ai]) {   // 「값: 설명 · 값: 설명」 → 고를 값마다 「고르면: 설명」
        var txt = cs[ai].textContent, lis = [].slice.call(qb.querySelectorAll('.qopt > li[data-v]'));
        var pos = lis.map(function(li){ var v = li.getAttribute('data-v'), k = txt.indexOf(v + ':'); if (k < 0) k = txt.indexOf(v + ' :'); return { li: li, k: k, v: v }; }).filter(function(p){ return p.k >= 0; }).sort(function(a, b){ return a.k - b.k; });
        pos.forEach(function(p, n){ var end = n + 1 < pos.length ? pos[n + 1].k : txt.length, d = txt.slice(p.k + p.v.length, end).replace(/^\s*:\s*/, '').replace(/[\s·]+$/, '').trim();
          if (d) { var s = document.createElement('span'); s.className = 'qsub'; s.textContent = '고르면: ' + d; p.li.appendChild(s); } });
        if (!pos.length && txt.trim()) { var pn = document.createElement('p'); pn.className = 'qnote'; pn.textContent = txt.trim(); qb.appendChild(pn); }
      }
      card.appendChild(qb); out.push(card);
    });
    return any ? out : null;
  }
  function cardHtml(html){
    if (!/class="qblk/.test(html)) return html;
    var box = document.createElement('div'); box.innerHTML = html;
    var md = box.querySelector('.md'); if (!md) return html;
    var kids = [].slice.call(md.children), secs = [], cur = { head: null, els: [] };
    kids.forEach(function(el){ if (isHead(el)) { secs.push(cur); cur = { head: el, els: [] }; } else cur.els.push(el); });
    secs.push(cur);
    var lead = secs.shift(), qs = [], rest = [], tail = [];
    // 요약 덩어리 끝의 규칙 점검 · 작업 기준 줄, 다른 덩어리 끝의 같은 줄도 맨 끝으로
    var pull = function(s){ s.els = s.els.filter(function(el){ if (el.tagName === 'P' && /^(규칙 점검|작업 기준)\s*[:：]/.test(el.textContent.trim())) { tail.push(el); return false; } return true; }); };
    pull(lead); secs.forEach(pull);
    secs.forEach(function(s){ (s.els.some(function(el){ return el.querySelector && (el.matches('.qblk') || el.querySelector('.qblk')); }) ? qs : rest).push(s); });
    if (!qs.length) return html;
    var n = 0, cardEls = [];
    qs.forEach(function(s){
      s.els.forEach(function(el){
        var t = el.matches('div.mt') ? el.querySelector('table') : null, tc = t ? tableCards(t) : null;
        if (tc) { tc.forEach(function(c, k){ if (c) { cardEls.push(c); n++; } else { var tr = t.rows[k + 1]; if (tr) { var p = document.createElement('p'); p.textContent = tr.textContent.trim(); cardEls.push(p); } } }); return; }
        n += el.matches('.qblk') ? 1 : el.querySelectorAll('.qblk').length;
        cardEls.push(el);
      });
    });
    var out = document.createElement('div'); out.className = 'md mdc';
    lead.els.forEach(function(el){ out.appendChild(el); });
    var card = document.createElement('section'); card.className = 'qcard';
    card.innerHTML = '<p class="qcard-h">답해 주실 것' + (n ? ' ' + n : '') + '</p>';
    cardEls.forEach(function(el){ card.appendChild(el); });
    out.appendChild(card);
    if (rest.length) {
      var d = document.createElement('details'); d.className = 'nrest';
      d.innerHTML = '<summary>' + esc(rest.map(function(s){ return s.head ? headText(s.head) : ''; }).filter(Boolean).join(' · ') || '자세히') + '</summary>';
      rest.forEach(function(s){ if (s.head) d.appendChild(s.head); s.els.forEach(function(el){ d.appendChild(el); }); });
      out.appendChild(d);
    }
    if (tail.length) { var d2 = document.createElement('details'); d2.className = 'nrest ntail'; d2.innerHTML = '<summary>규칙 점검 · 작업 기준</summary>'; tail.forEach(function(el){ d2.appendChild(el); }); out.appendChild(d2); }
    return out.outerHTML;
  }
  /* 질문 고르기(2026-12-04): Workbench에만 있던 「질문마다 골라 한 번에 보내기」를 변경 이력도 같이 쓴다(변경 이력에서는 선택지가 눌리지 않았다).
     카드 = 질문(qblk)과 답 칸(.ask .af)을 담은 요소. decorate(카드, id)가 class qpick · data-qcard를 붙이고 직접 입력 칸 · 보내기 줄을 넣는다.
     o.send(id, 글, 버튼) · o.extra(id) = 아래 답 칸 글 · o.warn(글). 이벤트는 페이지가 click · input · keydown에서 onClick · onInput · onKey로 넘긴다 */
  function picker(o){
    var picks = {}, typed = {};
    function val(id, k){ var t = String(((typed[id] || {})[k]) || '').trim(); return t || (picks[id] || {})[k]; }
    function keys(c){ var ks = []; [].forEach.call(c.querySelectorAll('.qblk[data-q]'), function(b){ if (b.querySelector('.qopt>li[data-v]') && ks.indexOf(b.dataset.q) < 0) ks.push(b.dataset.q); }); return ks; }
    function fit(t){ t.style.height = 'auto'; if (t.scrollHeight <= t.clientHeight + 1) return; t.style.height = Math.min(t.scrollHeight + 2, 180) + 'px'; }   // 한 줄이면 auto 그대로(선택지 카드와 같은 높이, 2026-12-07)
    function mark(c, id){
      var p = picks[id] || {}, ty = typed[id] || {}, ks = keys(c);
      [].forEach.call(c.querySelectorAll('.qblk[data-q] .qopt>li[data-v]'), function(x){ var k = x.closest('.qblk').dataset.q, on = !String(ty[k] || '').trim() && p[k] === x.dataset.v; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      [].forEach.call(c.querySelectorAll('.qblk[data-q] .qin'), function(x){ x.classList.toggle('on', !!String(ty[x.dataset.qin] || '').trim()); });
      var n = ks.filter(function(k){ return val(id, k) != null; }).length, e = c.querySelector('.qpk .qn'); if (e) e.textContent = n + ' / ' + ks.length;
    }
    function decorate(c, id){
      var ks = keys(c), box = c.querySelector('.ask'); if (!ks.length || !box || c.querySelector('.qpk')) return;
      c.classList.add('qpick'); c.setAttribute('data-qcard', id);
      ks.forEach(function(k){ var b = c.querySelector('.qblk[data-q="' + k + '"]'), u = b && b.querySelector('.qopt'); if (!u || k.charAt(0) === 'C') return;   // 변경 확인(C)은 맞음 / 되돌림만 - 직접 입력 칸 없음
        var t = document.createElement('textarea'); t.rows = 1; t.className = 'qin w-only'; t.dataset.qin = k; t.dataset.qid = id; t.placeholder = '직접 입력 (Shift+Enter 줄 바꿈)'; t.setAttribute('aria-label', k + ' 답 직접 입력'); t.value = (typed[id] || {})[k] || '';
        u.parentNode.insertBefore(t, u.nextSibling); if (t.value) fit(t); });
      if (!picks[id]) { picks[id] = {}; ks.forEach(function(k){ var x = c.querySelector('.qblk[data-q="' + k + '"] .qopt>li.rec[data-v]'); if (x) picks[id][k] = x.dataset.v; }); }
      var bar = document.createElement('div'); bar.className = 'qpk w-only';
      bar.innerHTML = '<span>질문마다 답을 눌러 고르세요(처음엔 추천, 변경 확인은 맞음). 고른 답 <b class="qn"></b></span><button type="button" data-qsend="' + esc(id) + '">고른 답 한 번에 보내기</button>';
      box.insertBefore(bar, box.querySelector('.af'));
      mark(c, id);
    }
    function has(c){ return !!(c && keys(c).length); }
    function send(id, btn){
      var c = btn && btn.closest('[data-qcard]'); if (!c) return;
      var ks = keys(c), d = String((o.extra && o.extra(id)) || '').trim(), miss = ks.filter(function(k){ return val(id, k) == null; });
      if (miss.length && !d) { o.warn(miss.join(', ') + '은(는) 아직 고르지 않았습니다. 고르거나 아래 칸에 직접 적어 주세요.'); return; }
      // 변경 확인(C)은 같은 답끼리 묶어 한 줄로(「C1 ~ C3, C5: 맞음」)
      var lines = [], cg = {}, co = [];
      ks.filter(function(k){ return val(id, k) != null; }).forEach(function(k){ var v = val(id, k); if (k.charAt(0) !== 'C') { lines.push(k + ': ' + String(v).replace(/\n/g, '\n  ')); return; } if (!cg[v]) { cg[v] = []; co.push(v); } cg[v].push(+k.slice(1)); });
      co.forEach(function(v){ var ns = cg[v].sort(function(a, b){ return a - b; }), rs = [], s = ns[0], e = ns[0];
        for (var x = 1; x <= ns.length; x++) { if (ns[x] === e + 1) { e = ns[x]; continue; } rs.push(s === e ? 'C' + s : 'C' + s + ' ~ C' + e); s = e = ns[x]; }
        lines.push(rs.join(', ') + ': ' + v); });
      o.send(id, lines.join('\n') + (d ? '\n' + d : ''), btn);
    }
    function onClick(e){
      var qs = e.target.closest('[data-qsend]'); if (qs) { send(qs.dataset.qsend, qs); return true; }
      var x = e.target.closest('.qpick .qblk[data-q] .qopt>li[data-v]'); if (!x) return false;
      var c = x.closest('[data-qcard]'), id = c.dataset.qcard, k = x.closest('.qblk').dataset.q; picks[id] = picks[id] || {};
      var hadT = typed[id] && String(typed[id][k] || '').trim(); if (typed[id]) delete typed[id][k];
      var qi = c.querySelector('.qin[data-qin="' + k + '"]'); if (qi) qi.value = '';
      if (picks[id][k] === x.dataset.v && !hadT) delete picks[id][k]; else picks[id][k] = x.dataset.v;
      mark(c, id); return true;
    }
    function onInput(e){
      if (e.target.matches('textarea.qin, .af textarea')) fit(e.target);
      var qi = e.target.closest('.qin[data-qin]'); if (!qi) return false;
      (typed[qi.dataset.qid] = typed[qi.dataset.qid] || {})[qi.dataset.qin] = qi.value; mark(qi.closest('[data-qcard]'), qi.dataset.qid); return true;
    }
    function onKey(e){
      var qi = e.target.closest && e.target.closest('.qin[data-qin]'); if (!qi || e.key !== 'Enter' || e.shiftKey || e.isComposing) return false;
      e.preventDefault(); var b = qi.closest('[data-qcard]').querySelector('[data-qsend]'); if (b) send(qi.dataset.qid, b); return true;
    }
    // 다시 그린 뒤 입력 중이던 직접 입력 칸으로 커서를 돌린다
    function focusOf(root){ var a = document.activeElement; return a && a.dataset && a.dataset.qin && root.contains(a) ? [a.dataset.qid, a.dataset.qin] : null; }
    function refocus(root, f){ if (!f) return; var x = root.querySelector('.qin[data-qid="' + f[0] + '"][data-qin="' + f[1] + '"]'); if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }
    function clear(id){ delete picks[id]; delete typed[id]; }
    return { decorate: decorate, has: has, send: send, onClick: onClick, onInput: onInput, onKey: onKey, clear: clear, fit: fit, focusOf: focusOf, refocus: refocus };
  }
  window.WBMD = { view: mdView, note: noteHtml, inline: mdInline, card: cardHtml, picker: picker };
})();
