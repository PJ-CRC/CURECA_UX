/* 설정 › 메시지(2026-12-21 사용자 요청 「메일처럼 - 제목 · 답장 · 상태」, 시안 4장 확정)
   - 목록: 받은 메시지 / 보낸 메시지 · 상태(답 기다림 · 답함 · 끝남) · 한 쪽 10묶음. GET /api/notices/threads
   - 보기: 처음 메시지와 답장(오래된 것이 위) + 답장 칸 · [끝남으로 바꾸기]. GET /api/notices/thread?id= · POST /api/notices {action:send, th, body, images, close}
   - 쓰기: 받는 사람(비우면 우리 팀 전체) · 제목 · 관련(요청 · 화면 · 문서 · 일정, GET /api/notices/refs) · 기한 · 내용(그림 붙여 넣기)
   주소: #message(목록) · #message/{묶음 ID}(보기) · #message/write(쓰기). Account.html showSec이 WB_MSG.route를 부른다 */
(function(){
  var $ = function(id){ return document.getElementById(id); };
  var esc = window.WB.esc;
  var j = function(u){ return fetch(u, { cache: 'no-store' }).then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d && d.error || '불러오지 못했습니다.'); return d; }); }); };
  var post = function(b){ return fetch('/api/notices', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function(r){ return r.json(); }).then(function(d){ if (d.error) throw new Error(d.error); return d; }); };
  var ST = { wait: ['답 기다림', 'wait'], answered: ['답함', 'ans'], done: ['끝남', 'done'] };
  var RT = { req: '요청', screen: '화면', doc: '문서', sched: '일정' };
  var PER = 10, S = { box: 'in', st: 'all', page: 1, items: null, me: '', people: null };
  var today = function(){ var d = new Date(), p = function(n){ return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
  function when(t){
    var d = new Date(t); if (isNaN(d)) return '';
    var p = function(n){ return (n < 10 ? '0' : '') + n; }, ds = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), td = today();
    if (ds === td) return p(d.getHours()) + ':' + p(d.getMinutes());
    var y = new Date(); y.setDate(y.getDate() - 1);
    if (ds === y.getFullYear() + '-' + p(y.getMonth() + 1) + '-' + p(y.getDate())) return '어제';
    return ds.slice(5);
  }
  var full = function(t){ var d = new Date(t), p = function(n){ return (n < 10 ? '0' : '') + n; }; return isNaN(d) ? '' : p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); };
  var nm = function(n){ return n && n === S.me ? '나' : n; };
  var okLink = function(v){ v = String(v == null ? '' : v).trim(); return /^[A-Za-z0-9_\-]+\.html(?:[?#][^\s<>"'`\\]*)?$/.test(v) ? v : ''; };   // 이 사이트 페이지만(서버 safeLink와 같은 규칙)
  function refHtml(r){ var lk = okLink(r.link), in_ = '<b>' + esc(RT[r.t] || '') + '</b>' + esc(r.label); return lk ? '<a class="lk" href="' + esc(lk) + '" title="' + esc(r.label) + '">' + in_ + '</a>' : '<span class="lk">' + in_ + '</span>'; }
  function dueHtml(x){ if (!x.due || x.status === 'done') return ''; var over = x.due < today(); return '<span class="due' + (over ? ' over' : '') + '">기한 ' + esc(x.due.slice(5)) + (over ? ' 지남' : '') + '</span>'; }
  function imgsHtml(list){ var w = window.WB_MSG_IMGS && window.WB_MSG_IMGS(list); return w ? '<div class="nt-img">' + w.outerHTML + '</div>' : ''; }   // appnav.js 그림 줄
  function show(which){ $('mList').hidden = which !== 'list'; $('mView').hidden = which !== 'view'; $('mWrite').hidden = which !== 'write'; }
  function who(){ return S.me ? Promise.resolve() : j('/api/me').then(function(m){ S.me = m.user ? m.user.name : ''; }).catch(function(){}); }

  /* ── 목록 ── */
  function load(){ return who().then(function(){ return j('/api/notices/threads'); }).then(function(d){ S.items = d.items || []; draw(); }).catch(function(e){ $('mRows').innerHTML = '<p class="hint" style="margin:0">' + esc(e.message) + '</p>'; }); }
  function draw(){
    var all = S.items || [], inb = all.filter(function(x){ return !x.mine; }), outb = all.filter(function(x){ return x.mine || x.replied; });   // 보낸 = 내가 처음 쓴 묶음 + 내가 답장한 묶음(2026-12-21, 메일 보낸편지함처럼)
    var cnt = function(a){ var n = a.filter(function(x){ return x.unread; }).length; return n ? '<span class="n">' + n + '</span>' : ''; };
    [].forEach.call(document.querySelectorAll('#mList [data-box]'), function(b){ b.setAttribute('aria-pressed', String(b.dataset.box === S.box)); b.innerHTML = (b.dataset.box === 'in' ? '받은 메시지' + cnt(inb) : '보낸 메시지' + cnt(outb.filter(function(x){ return x.mine; }))); });
    [].forEach.call(document.querySelectorAll('#mList [data-st]'), function(b){ b.setAttribute('aria-pressed', String(b.dataset.st === S.st)); });
    var rows = (S.box === 'in' ? inb : outb).filter(function(x){ return S.st === 'all' || x.status === S.st; });
    if (!rows.length) { $('mRows').innerHTML = '<p class="hint" style="margin:0">' + (S.st !== 'all' ? '이 상태의 메시지가 없습니다.' : S.box === 'in' ? '받은 메시지가 없습니다. 최근 30일 것만 보입니다.' : '보낸 메시지가 없습니다. [메시지 쓰기]로 같은 팀 사람에게 요청을 보내 보세요.') + '</p>'; $('mPager').innerHTML = ''; return; }
    var pages = Math.max(1, Math.ceil(rows.length / PER)); if (S.page > pages) S.page = pages;
    $('mRows').innerHTML = '<ul class="ml">' + rows.slice((S.page - 1) * PER, S.page * PER).map(function(x){
      var w = S.box === 'in' ? x.from + (x.toMe ? '' : ' → ' + x.to) : x.mine ? x.to : x.from + '(답장)';
      var st = ST[x.status], lastBy = x.n ? nm(x.last.from) + ': ' : '';
      return '<li class="' + (x.unread ? 'new' : '') + '" tabindex="0" data-th="' + esc(x.id) + '"><span class="who" title="' + esc(w) + '">' + esc(w) + '</span>' +
        '<span class="sub"><span class="tt">' + esc(x.subj) + '</span>' + (x.n ? '<span class="rc">답장 ' + x.n + '</span>' : '') + '</span>' +
        '<span class="pv">' + (x.refs[0] ? refHtml(x.refs[0]) : '') + '<span>' + esc(lastBy + (x.last.body || '')) + '</span></span>' +
        '<span class="r">' + (st ? '<span class="st ' + st[1] + '">' + st[0] + '</span>' : '') + (dueHtml(x) || '<span class="tm">' + esc(when(x.at)) + '</span>') + '</span></li>';
    }).join('') + '</ul>';
    var h = ''; for (var i = 1; i <= pages && pages > 1; i++) h += '<button type="button" data-mp="' + i + '"' + (i === S.page ? ' class="on" aria-current="page"' : '') + '>' + i + '</button>';
    $('mPager').innerHTML = h;
  }
  $('mList').addEventListener('click', function(e){
    var b = e.target.closest('[data-box]'); if (b) { S.box = b.dataset.box; S.page = 1; return draw(); }
    var s = e.target.closest('[data-st]'); if (s) { S.st = s.dataset.st; S.page = 1; return draw(); }
    var p = e.target.closest('[data-mp]'); if (p) { S.page = +p.dataset.mp; return draw(); }
    if (e.target.closest('a')) return;   // 관련 링크는 그대로 연다
    var li = e.target.closest('li[data-th]'); if (li) location.hash = '#message/' + encodeURIComponent(li.dataset.th);
  });
  $('mList').addEventListener('keydown', function(e){ var li = e.target.closest('li[data-th]'); if (li && e.key === 'Enter') location.hash = '#message/' + encodeURIComponent(li.dataset.th); });

  /* 붙여 넣은 그림(쓰기 · 답장 칸): 4장까지, appnav.js WB_IMG_SHRINK로 줄여 보낸다 */
  function pasteImgs(ta, box, imgs, say){
    var draw = function(){ box.hidden = !imgs.length; box.innerHTML = ''; imgs.forEach(function(u, k){ var w = document.createElement('span'); w.className = 'ci'; var im = document.createElement('img'); im.src = u; im.alt = '붙여 넣은 이미지 ' + (k + 1); var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', '이미지 ' + (k + 1) + ' 빼기'); x.onclick = function(){ imgs.splice(k, 1); draw(); }; w.appendChild(im); w.appendChild(x); box.appendChild(w); }); };
    ta.addEventListener('paste', function(e){
      var fs0 = [].slice.call((e.clipboardData && e.clipboardData.items) || []).filter(function(it){ return it.kind === 'file' && /^image\/(png|jpeg|gif|webp)$/.test(it.type); }).map(function(it){ return it.getAsFile(); }).filter(Boolean);
      if (!fs0.length || !window.WB_IMG_SHRINK) return; e.preventDefault();
      fs0.forEach(function(file){ if (imgs.length >= 4) return say('이미지는 4장까지 붙일 수 있습니다.'); WB_IMG_SHRINK(file, function(u){ if (!u) return say('이미지를 읽지 못했습니다.'); if (imgs.length < 4) { imgs.push(u); draw(); } }); });
    });
    return draw;
  }

  /* ── 보기 · 답장 ── */
  var V = { id: '', imgs: [] };
  function view(id){
    V.id = id; V.imgs = [];
    $('mView').innerHTML = '<p class="hint" style="margin:0">불러오는 중…</p>';
    who().then(function(){ return j('/api/notices/thread?id=' + encodeURIComponent(id)); }).then(function(d){
      if (V.id !== id) return;
      var t = d.thread, st = ST[t.status], back = t.mine ? '보낸 메시지' : '받은 메시지';
      if (t.ids && t.ids.length) post({ action: 'read', ids: t.ids }).catch(function(){});
      var to = t.to.split(', ').map(nm).join(', ');
      var h = '<a class="m-back" href="#message" data-back="' + (t.mine ? 'out' : 'in') + '">← ' + back + '</a>' +
        '<div class="vh"><h2>' + esc(t.subj) + '</h2><span class="sp"></span>' + (st ? '<span class="st ' + st[1] + '">' + st[0] + '</span>' : '') + '</div>' +
        '<div class="vm"><span>' + esc(nm(t.from)) + ' → ' + esc(to) + '</span>' + (t.due ? '<span class="due' + (t.status !== 'done' && t.due < today() ? ' over' : '') + '">기한 ' + esc(t.due.slice(5)) + '</span>' : '') + t.refs.map(refHtml).join('') + '</div>' +
        '<ol class="th">' + d.msgs.map(function(m){
          return '<li><div class="h"><b>' + esc(m.from) + '</b>' + (m.mine ? '<span class="me">나</span>' : '') + '<span>' + esc(full(m.at)) + '</span></div>' +
            (m.body ? '<div class="b">' + esc(m.body) + '</div>' : '') + imgsHtml(m.img) + (m.close ? '<div class="cl">끝남으로 바꿨습니다.</div>' : '') + '</li>';
        }).join('') + '</ol>';
      if (t.status === 'done') h += '<p class="hint" style="margin:14px 0 0">끝난 메시지입니다. 이어서 할 이야기가 있으면 [메시지 쓰기]로 새로 보내 주세요.</p>';
      else if (!d.canReply) h += '<p class="hint" style="margin:14px 0 0">보낸 사람이 같은 팀 계정 목록에 없어 답장할 수 없습니다(다른 팀 · 사용 중지된 계정 · 계정 없는 PC).</p>';
      else h += '<div class="rp"><textarea class="m-ta" id="mvTa" maxlength="2000" aria-label="답장" placeholder="답장 (Ctrl+Enter 보내기 · 그림은 Ctrl+V로 붙여 넣기)"></textarea><div class="cimg" id="mvImg" hidden></div>' +
        '<div class="rb"><label class="chk"><input type="checkbox" id="mvClose"> 이 답으로 끝내기</label><span class="msg" id="mvMsg" role="status"></span><span class="sp"></span>' +
        '<button class="btn sm" type="button" id="mvDone">끝남으로 바꾸기</button><button class="btn primary sm" type="button" id="mvSend">답장 보내기</button></div></div>';
      $('mView').innerHTML = h;
      if (!$('mvTa')) return;
      var say = function(s){ $('mvMsg').textContent = s; };
      var redraw = pasteImgs($('mvTa'), $('mvImg'), V.imgs, say);
      var send = function(close){
        var body = $('mvTa').value.trim();
        if (!close && !body && !V.imgs.length) { say('답장을 적거나 이미지를 붙여 넣어 주세요.'); $('mvTa').focus(); return; }
        $('mvSend').disabled = $('mvDone').disabled = true; say('보내는 중…');
        post({ action: 'send', th: id, body: body, images: V.imgs, close: close })
          .then(function(){ S.items = null; view(id); })
          .catch(function(e){ say('보내지 못했습니다: ' + e.message); $('mvSend').disabled = $('mvDone').disabled = false; });
      };
      $('mvSend').onclick = function(){ send($('mvClose').checked); };
      $('mvDone').onclick = function(){ send(true); };
      $('mvTa').addEventListener('keydown', function(e){ if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.isComposing) { e.preventDefault(); send($('mvClose').checked); } });
      redraw();
    }).catch(function(e){ $('mView').innerHTML = '<a class="m-back" href="#message">← 받은 메시지</a><p class="hint" style="margin:0">' + esc(e.message) + '</p>'; });
  }
  $('mView').addEventListener('click', function(e){ var b = e.target.closest('[data-back]'); if (b) S.box = b.dataset.back; });

  /* ── 쓰기 ── */
  var W = { to: [], refs: [], imgs: [], rt: '', sel: -1, rq: 0 };
  var wsay = function(s, bad){ $('mwMsg').textContent = s; $('mwMsg').className = 'msg' + (bad ? ' bad' : ''); };
  var wImgs = pasteImgs($('mwBody'), $('mwImg'), W.imgs, function(s){ wsay(s, true); });
  function drawTo(){
    [].forEach.call($('mwTos').querySelectorAll('.p'), function(p){ p.remove(); });
    W.to.forEach(function(p, k){ var s = document.createElement('span'); s.className = 'p'; s.textContent = p.name; var b = document.createElement('button'); b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', p.name + ' 빼기'); b.onclick = function(){ W.to.splice(k, 1); drawTo(); $('mwTo').focus(); }; s.appendChild(b); $('mwTos').insertBefore(s, $('mwTo')); });
    $('mwTo').placeholder = W.to.length ? '이름 찾기' : '이름 찾기 · 비우면 우리 팀 전체';
  }
  function ppList(){ var q = $('mwTo').value.trim(); return (S.people || []).filter(function(p){ return !W.to.some(function(x){ return x.id === p.id; }) && (!q || p.name.indexOf(q) >= 0); }); }
  function drawPp(){
    var L = ppList(), pp = $('mwPp');
    if (W.sel >= L.length) W.sel = L.length - 1;
    pp.innerHTML = L.length ? L.map(function(p, i){ return '<li role="option" data-pid="' + esc(p.id) + '" aria-selected="' + (i === W.sel) + '">' + esc(p.name) + '</li>'; }).join('') : '<li class="em">' + (S.people && S.people.length ? '맞는 사람이 없습니다.' : '보낼 수 있는 팀 사람이 없습니다. 비워 두면 우리 팀 전체에게 갑니다.') + '</li>';
    pp.hidden = false; $('mwTo').setAttribute('aria-expanded', 'true');
  }
  function closePp(){ $('mwPp').hidden = true; $('mwTo').setAttribute('aria-expanded', 'false'); W.sel = -1; }
  function pick(p){ if (p && !W.to.some(function(x){ return x.id === p.id; })) W.to.push(p); $('mwTo').value = ''; drawTo(); drawPp(); }
  $('mwTo').addEventListener('focus', drawPp);
  $('mwTo').addEventListener('input', function(){ W.sel = 0; drawPp(); });
  $('mwTo').addEventListener('keydown', function(e){
    var L = ppList();
    if (e.key === 'ArrowDown') { e.preventDefault(); W.sel = Math.min(L.length - 1, W.sel + 1); drawPp(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); W.sel = Math.max(0, W.sel - 1); drawPp(); }
    else if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (L.length && ($('mwTo').value.trim() || W.sel >= 0)) pick(L[Math.max(0, W.sel)]); }
    else if (e.key === 'Backspace' && !$('mwTo').value && W.to.length) { W.to.pop(); drawTo(); drawPp(); }
    else if (e.key === 'Escape') closePp();
  });
  $('mwPp').addEventListener('mousedown', function(e){ var li = e.target.closest('[data-pid]'); if (!li) return; e.preventDefault(); pick((S.people || []).filter(function(p){ return p.id === li.dataset.pid; })[0]); });
  document.addEventListener('pointerdown', function(e){ if (!$('mwTos').contains(e.target)) closePp(); });
  $('mwTos').addEventListener('focusout', function(e){ if (!e.relatedTarget || !$('mwTos').contains(e.relatedTarget)) closePp(); });   // 다른 칸으로 가면 닫는다
  $('mwTos').addEventListener('click', function(e){ if (e.target === $('mwTos')) $('mwTo').focus(); });
  // 관련
  function drawRefs(){
    [].forEach.call($('mwRefs').querySelectorAll('.lk'), function(x){ x.remove(); });
    W.refs.forEach(function(r, k){ var s = document.createElement('span'); s.className = 'lk'; s.innerHTML = '<b>' + esc(RT[r.t]) + '</b>' + esc(r.label); var b = document.createElement('button'); b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', r.label + ' 빼기'); b.onclick = function(){ W.refs.splice(k, 1); drawRefs(); }; s.appendChild(b); $('mwRefs').insertBefore(s, $('mwRefBtn')); });
    $('mwRefBtn').hidden = W.refs.length >= 5;
  }
  var RF = [];
  function loadRf(){
    var n = ++W.rq; $('mwRl').innerHTML = '<li class="hint" style="padding:6px 8px">찾는 중…</li>';
    j('/api/notices/refs?q=' + encodeURIComponent($('mwRq').value.trim())).then(function(d){ if (n !== W.rq) return; RF = d.items || []; drawRf(); }).catch(function(e){ $('mwRl').innerHTML = '<li class="hint" style="padding:6px 8px">' + esc(e.message) + '</li>'; });
  }
  function drawRf(){
    var L = RF.filter(function(r){ return (!W.rt || r.t === W.rt) && !W.refs.some(function(x){ return x.t === r.t && x.label === r.label; }); });
    $('mwRl').innerHTML = L.length ? L.map(function(r, i){ return '<li><button type="button" data-ri="' + RF.indexOf(r) + '"><b>' + esc(RT[r.t]) + '</b><span>' + esc(r.label) + '</span></button></li>'; }).join('') : '<li class="hint" style="padding:6px 8px">' + ($('mwRq').value.trim() ? '맞는 항목이 없습니다.' : '걸 수 있는 항목이 없습니다(지금 팀의 요청 · 작업 페이지 화면 · UX 문서 · 받은 일정).') + '</li>';
  }
  $('mwRefBtn').onclick = function(){ var on = $('mwRf').hidden; $('mwRf').hidden = !on; this.setAttribute('aria-expanded', String(on)); if (on) { loadRf(); $('mwRq').focus(); } };
  var rqT = 0; $('mwRq').addEventListener('input', function(){ clearTimeout(rqT); rqT = setTimeout(loadRf, 200); });
  $('mwRf').addEventListener('click', function(e){
    var t = e.target.closest('[data-rt]'); if (t) { W.rt = t.dataset.rt; [].forEach.call($('mwRf').querySelectorAll('[data-rt]'), function(b){ b.setAttribute('aria-pressed', String(b === t)); }); return drawRf(); }
    var b = e.target.closest('[data-ri]'); if (!b) return;
    W.refs.push(RF[+b.dataset.ri]); drawRefs(); drawRf();
    if (W.refs.length >= 5) { $('mwRf').hidden = true; $('mwRefBtn').setAttribute('aria-expanded', 'false'); }
  });
  function write(q){
    show('write'); $('mwBack').textContent = '← ' + (S.box === 'out' ? '보낸 메시지' : '받은 메시지');
    W.to = []; W.refs = []; W.imgs.length = 0; W.rt = ''; $('mwTo').value = $('mwSubj').value = $('mwDue').value = $('mwBody').value = $('mwRq').value = '';
    $('mwRf').hidden = true; $('mwRefBtn').setAttribute('aria-expanded', 'false'); wImgs(); drawRefs(); drawTo(); closePp(); $('mwSend').disabled = false;
    wsay('받는 사람은 위쪽 종 아이콘(알림)에서 바로 봅니다.');
    $('mwDue').min = today();
    var pre = new URLSearchParams(q || '').get('to') || '';
    (S.people ? Promise.resolve() : j('/api/notices/people').then(function(d){ S.people = d.items || []; }).catch(function(){ S.people = []; })).then(function(){
      if (pre) { var p = S.people.filter(function(x){ return x.id === pre || x.name === pre; })[0]; if (p) { W.to.push(p); drawTo(); } }
    });
    setTimeout(function(){ (pre ? $('mwSubj') : $('mwTo')).focus(); closePp(); }, 0);
  }
  function sendW(){
    var body = $('mwBody').value.trim(), subj = $('mwSubj').value.trim();
    if (!subj) { wsay('제목을 적어 주세요.', true); $('mwSubj').focus(); return; }
    if (!body && !W.imgs.length) { wsay('내용을 적거나 이미지를 붙여 넣어 주세요.', true); $('mwBody').focus(); return; }
    var b = { action: 'send', subj: subj, body: body, images: W.imgs, refs: W.refs, due: $('mwDue').value || '' };
    if (!W.to.length) b.to = '*'; else b.toIds = W.to.map(function(p){ return p.id; });
    $('mwSend').disabled = true; wsay('보내는 중…');
    post(b).then(function(d){ S.items = null; S.box = 'out'; var it = d.item || {}; location.hash = '#message/' + encodeURIComponent(it.grp || it.id); })
      .catch(function(e){ wsay('보내지 못했습니다: ' + e.message, true); $('mwSend').disabled = false; });
  }
  $('mwSend').onclick = sendW;
  $('mwBody').addEventListener('keydown', function(e){ if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.isComposing) { e.preventDefault(); sendW(); } });

  window.WB_MSG = { route: function(sub){
    sub = String(sub || '');
    if (/^write(\?|$)/.test(sub)) return write(sub.slice(6));
    if (sub) { show('view'); return view(decodeURIComponent(sub)); }
    show('list'); if (!S.items) $('mRows').innerHTML = '<p class="hint" style="margin:0">불러오는 중…</p>'; else draw(); load();
  } };
  // 탭으로 돌아오면 목록을 새로(다른 사람 답장이 이력 공유로 들어온 것)
  document.addEventListener('wb:saved', function(e){ if (e.detail.path === '/api/notices' && $('mList').offsetParent) load(); });   // 알림 창에서 읽음 처리해도 바로(2026-12-22)
  document.addEventListener('visibilitychange', function(){ if (!document.hidden && !$('mList').hidden && !$('mList').closest('.set-sec').hidden) load(); });
})();
