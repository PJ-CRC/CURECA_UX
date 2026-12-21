/* 공통 상단 메뉴 보조
   1. 탭 열림 · 닫힘을 서버에 알린다(20초마다 · 닫을 때). 마지막 Workbench 탭을 닫으면 3초 뒤 서버가
      묻지 않고 꺼진다. 새로고침 · 메뉴 이동은 곧바로 다시 연결돼 꺼지지 않는다.
   2. 버전 표시(VERSION). 실행할 때 자동 업데이트가 됐으면(workbench/.update.json) 한 번 알린다.
   3. 이 PC 작업자의 Claude 사용 한도(5시간 · 주간 %, 초기화까지 남은 시간)를 버전 앞에 표시한다.
      Claude가 깰 때마다 workbench/.plan_usage.json에 적는다(CLAUDE.md). %는 그때 값, 남은 시간은 여기서 계산한다.
   작업할 Figma 파일 · 페이지는 시작 안내 3단계의 작업 링크로만 정한다(상단 메뉴에서 고르지 않는다). */
/* ── 메뉴 이용 기록(2026-12-21): 어떤 화면에서 어떤 버튼을 누르고 어디로 옮겨 가는지만 서버에 남긴다(node/server/uilog.js).
   기록만 한다 - 화면 동작은 바뀌지 않는다. 머문 시간 · 입력한 글 · 사람 이름은 남기지 않는다.
   - view: 페이지를 열 때(어디서 · 어떻게: 위쪽 메뉴 nav · 화면 안 링크 link · 뒤로 back · 새로 고침 reload · 바로 direct)
   - tab: 같은 페이지 안에서 탭을 바꿀 때(일정/작업 ?tab= · UX 문서 ?doc=)
   - click: 버튼 · 링크 · 탭 · 펼치기를 누를 때(그 글자, 숫자는 #)
   - 30분 넘게 아무것도 안 하면 다음 것은 새 묶음(sid) ── */
(function(){
  if (location.protocol === 'file:' || !window.fetch) return;
  var EMBED = window.top !== window && (function(){ try { return window.top.location.origin === location.origin; } catch(e){ return false; } })();
  var DEF = { Work: 'schedule', Common_UX_Guide: 'rule' };   // 주소에 탭이 없을 때의 첫 탭
  function pageOf(loc){ return decodeURIComponent(String(loc.pathname || '').split('/').pop().replace(/\.html?$/i, '')) || 'Common_UX_Guide'; }
  function tabOf(loc, pg){ var q = new URLSearchParams(loc.search || ''); return q.get('tab') || q.get('doc') || DEF[pg] || ''; }
  /* 안쪽 틀(UX 문서 탭 안의 문서 보기)에서 누른 것은 바깥 화면 · 탭으로 센다 */
  var host = EMBED ? window.top.location : location;
  function here(){ var pg = pageOf(host); return { page: pg, tab: tabOf(host, pg) }; }
  function sid(){
    var o = null, now = Date.now(); try { o = JSON.parse(localStorage.getItem('wb.uilog.sid') || 'null'); } catch(e){}
    if (!o || now - o.last > 30 * 60000) o = { id: now.toString(36) + Math.random().toString(36).slice(2, 6) };
    o.last = now; try { localStorage.setItem('wb.uilog.sid', JSON.stringify(o)); } catch(e){}
    return o.id;
  }
  var Q = [];
  function push(o){ o.at = new Date().toISOString(); o.sid = sid(); Q.push(o); if (Q.length >= 50) flush(); }
  function flush(beacon){
    if (!Q.length) return; var body = JSON.stringify({ items: Q.splice(0, Q.length) });
    try {
      if (beacon && navigator.sendBeacon) navigator.sendBeacon('/api/uilog', new Blob([body], { type: 'application/json' }));
      else fetch('/api/uilog', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function(){});
    } catch(e){}
  }
  setInterval(flush, 10000);
  window.addEventListener('pagehide', function(){ flush(true); });
  document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden') flush(true); });

  /* 페이지 열기: 누른 링크가 남긴 표시(10초 안, 새 탭으로 연 것도)로 어디서 왔는지, 없으면 referrer */
  var cur = here();
  /* 따로 연 문서 화면(UX_Guide)은 곧바로 UX 문서 탭으로 넘어가니(2026-12-18) 세지 않고, 넘어간 화면이 어디서 왔는지 받는다 */
  if (!EMBED && cur.page !== 'UX_Guide') {
    var nx = null; try { nx = JSON.parse(localStorage.getItem('wb.uilog.next') || 'null'); localStorage.removeItem('wb.uilog.next'); } catch(e){}
    var nt = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type || '';
    var v = { t: 'view', page: cur.page, tab: cur.tab, from: '', fromTab: '', via: 'direct' };
    if (nt === 'reload') v.via = 'reload';
    else if (nt === 'back_forward') v.via = 'back';
    else if (nx && Date.now() - nx.at < 10000) { v.from = nx.page; v.fromTab = nx.tab; v.via = nx.via; }
    if (v.via !== 'link' && v.via !== 'nav' && document.referrer) { try { var r = new URL(document.referrer); if (r.origin === location.origin) { v.from = pageOf(r); v.fromTab = tabOf(r, v.from); } } catch(e){} }
    push(v);
    /* 탭 바꾸기: 화면이 주소의 ?tab= · ?doc=를 바꿀 때 */
    ['replaceState', 'pushState'].forEach(function(fn){
      var orig = history[fn]; if (!orig) return;
      history[fn] = function(){ var r = orig.apply(this, arguments), now = here(); if (now.tab !== cur.tab) { push({ t: 'tab', page: now.page, tab: now.tab, from: cur.page, fromTab: cur.tab, via: 'tab' }); } cur = now; return r; };
    });
  }

  /* 누르기: 버튼 · 링크 · 탭 · 펼치기만(입력칸은 빼고). 글자는 숫자를 #으로 바꿔 같은 버튼끼리 모이게 */
  var SEL = 'button, a[href], [role="tab"], [role="menuitem"], [role="button"], summary, [data-doc]';
  function label(el){
    var t = el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || el.value || '';
    t = String(t).replace(/\s+/g, ' ').trim().replace(/\d+/g, '#');
    return t.slice(0, 60) || ('<' + el.tagName.toLowerCase() + '>');
  }
  document.addEventListener('click', function(e){
    var el = e.target && e.target.closest && e.target.closest(SEL); if (!el || el.closest('input, textarea, select')) return;
    var h = here(), area = el.closest('.appnav') ? 'nav' : el.closest('dialog, [role="dialog"], .modal') ? 'dialog' : EMBED ? 'doc' : 'main';
    var key = el.id || el.getAttribute('data-doc') || el.getAttribute('data-act') || el.getAttribute('data-k') || el.name || '';
    var o = { t: 'click', page: h.page, tab: h.tab, label: label(el), key: key, el: el.getAttribute('role') || el.tagName.toLowerCase(), area: area, to: '' };
    /* 다른 페이지로 가는 링크면 다음 페이지가 어디서 · 어떻게 왔는지 알게 남긴다 */
    if (el.tagName === 'A' && el.href) {
      try {
        var u = new URL(el.href, location.href);
        if (u.origin === location.origin && /\.html?$|\/$/i.test(u.pathname) && pageOf(u) !== pageOf(location)) {
          o.to = pageOf(u);
          localStorage.setItem('wb.uilog.next', JSON.stringify({ at: Date.now(), page: h.page, tab: h.tab, via: area === 'nav' ? 'nav' : 'link' }));
        } else if (u.origin !== location.origin) o.to = 'external';
      } catch(x){}
    }
    push(o);
  }, true);
})();

(function(){
  var nav = document.querySelector('.appnav'); if (!nav || location.protocol === 'file:') return;

  /* ── 서버 표시(2026-11-30): 모든 페이지가 같은 글 · 같은 자리. 페이지에 #srv가 없으면 여기서 넣고, 아래 연결 신호로 맞춘다 ── */
  var srvEl = document.getElementById('srv');
  (function(){ var right = nav.querySelector('.appnav-right'); if (!srvEl && right) { srvEl = document.createElement('span'); srvEl.className = 'badge'; srvEl.id = 'srv'; srvEl.textContent = '확인 중…'; right.insertBefore(srvEl, right.firstChild); } })();
  function setSrv(on){ if (!srvEl) return; srvEl.textContent = on ? '서버 연결됨' : '서버 없음'; srvEl.className = 'badge ' + (on ? 'on' : 'off'); }
  window.WB_SET_SRV = setSrv;

  /* 넓은 본문(.app-wrap.wide)의 좌우 여백은 appnav.css에서 창 폭의 비율로 정한다(화면마다 보이는 양이 같게) */

  /* ── 버전 · 자동 업데이트 알림 ── */
  Promise.all([
    fetch('/VERSION', { cache: 'no-store' }).then(function(r){ return r.ok ? r.text() : ''; }),
    fetch('/workbench/.update.json', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
  ]).then(function(res){
    var v = String(res[0] || '').trim(), u = res[1]; if (!v) return;
    var b = document.createElement('span');
    b.className = 'badge appnav-ver'; b.textContent = 'v' + v;
    b.title = u && u.message ? '업데이트 확인: ' + String(u.checkedAt || '').replace('T', ' ').slice(0, 16) + ' · ' + u.message : '버전';
    /* 사용량 표시가 먼저 들어왔으면 그 뒤에 */
    var right = nav.querySelector('.appnav-right'), use = right && right.querySelector('.appnav-usage');
    if (right) right.insertBefore(b, use ? use.nextSibling : right.firstChild);
    /* 방금 새 버전으로 바뀌었으면 한 번만 알린다 */
    var key = 'cux.updated.' + (u && u.appliedAt);
    try {
      if (u && u.from && u.to && u.from !== u.to && Date.now() - Date.parse(u.appliedAt) < 864e5 && !localStorage.getItem(key)) {
        localStorage.setItem(key, '1');
        var t = document.createElement('div');
        t.setAttribute('role', 'status');
        t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#14171c;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.25)';
        t.textContent = '새 버전으로 업데이트했습니다: v' + u.from + ' → v' + u.to;
        document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 6000);
      }
    } catch(x){}
  }).catch(function(){});

  /* ── 켜 둔 채 업데이트(2026-11-30): 새 버전이 있으면 버전 옆에 [업데이트 vX] 버튼. 누를 때만 업데이트(서버가 파일을 바꾸고 다시 뜬다).
        화면은 5분마다 · 탭으로 돌아올 때 묻고, 서버는 3분에 한 번까지만 실제로 확인한다(GET /api/update). 열린 화면은 저절로 새로고침하지 않고 끝나면 「새로고침」 알림 ── */
  var updEl = null, updBusy = false;
  function note(text, btn, closable){
    var t = document.getElementById('wbUpdNote');
    if (!t) { t = document.createElement('div'); t.id = 'wbUpdNote'; t.setAttribute('role', 'status'); t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:12px;background:#14171c;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.25)'; document.body.appendChild(t); }
    t.textContent = text;
    if (btn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = '새로 보기'; b.style.cssText = 'font:inherit;font-weight:700;background:#fff;color:#14171c;border:0;border-radius:7px;padding:4px 12px;cursor:pointer'; b.onclick = function(){ location.reload(); }; t.appendChild(b); }
    /* 닫기(2026-12-04): 다시 실행 안내처럼 저절로 사라지지 않는 글은 사람이 닫는다 */
    if (closable) { var x = document.createElement('button'); x.type = 'button'; x.textContent = '닫기'; x.setAttribute('aria-label', '안내 닫기'); x.style.cssText = 'font:inherit;font-weight:700;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:7px;padding:4px 12px;cursor:pointer'; x.onclick = function(){ t.remove(); }; t.appendChild(x); }
    return t;
  }
  /* 업데이트가 끝나면 새로고침 안내는 화면 가운데 팝업으로(2026-12-01, 예전에는 아래쪽 띠라 눈에 덜 띄었다) */
  function reloadAsk(msg){
    var t = document.getElementById('wbUpdNote'); if (t) t.remove();
    if (!(window.WB && WB.confirm)) { note(msg, true); return; }
    WB.confirm(msg, { ok: '새로고침', cancel: '나중에' }).then(function(ok){ if (ok) location.reload(); else note('새로고침하면 새 버전 화면이 보입니다.', true); });
  }
  function ask(msg){ return window.WB && WB.confirm ? WB.confirm(msg, { ok: '지금 업데이트' }) : Promise.resolve(window.confirm(msg)); }
  function say(msg){ return window.WB && WB.alert ? WB.alert(msg) : (window.alert(msg), Promise.resolve()); }
  function drawUpd(u){
    var right = nav.querySelector('.appnav-right'); if (!right) return;
    if (!u || u.dev || !u.available) { if (updEl) { updEl.remove(); updEl = null; } return; }
    if (!updEl) { updEl = document.createElement('button'); updEl.type = 'button'; updEl.className = 'badge appnav-upd'; var v = right.querySelector('.appnav-ver'); right.insertBefore(updEl, v ? v.nextSibling : right.firstChild); updEl.onclick = applyUpd; }
    /* Claude가 처리 중이면 서버가 업데이트를 거절한다 → 글로 미리 알린다(2026-12-04, 예전에는 확인을 받은 뒤 오류) */
    updEl.textContent = u.busy ? '처리 끝나면 업데이트' : '업데이트' + (u.latest ? ' v' + u.latest : '');
    updEl.title = (u.latest ? '새 버전(v' + u.latest + ')이 있습니다. ' : '새 버전이 있습니다. ') + (u.busy ? '지금은 ' + u.busy + ' 끝난 뒤 업데이트할 수 있습니다.' : '누르면 지금 업데이트합니다(서버가 몇 초 다시 뜸).');
    updEl._u = u;
  }
  function checkUpd(force){ if (updBusy) return; fetch('/api/update' + (force ? '?force=1' : ''), { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).then(drawUpd).catch(function(){}); }
  function applyUpd(){
    if (updBusy) return;
    /* 누를 때 처리 중인지 다시 묻는다(2026-12-04): 처리 중이면 확인 대신 이유만 */
    fetch('/api/update', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }).then(function(v){
      if (v) drawUpd(v);
      if (!updEl) return;
      if (v && v.busy) { say('지금은 업데이트할 수 없습니다\n' + v.busy + '\n처리가 끝나면 다시 눌러 주세요.'); return; }
      applyUpd2();
    });
  }
  function applyUpd2(){
    var u = (updEl && updEl._u) || {};
    ask('지금 업데이트할까요? (v' + (u.current || '') + ' → ' + (u.latest ? 'v' + u.latest : '새 버전') + ')\n\n· 프로그램 파일을 바꾸고 서버를 다시 띄웁니다(몇 초).\n· 그 사이 저장 · 보내기를 누르면 실패할 수 있어 다시 눌러야 합니다.\n· 열린 화면은 끝난 뒤 새로고침하면 반영됩니다.').then(function(ok){
      if (!ok) return;
      updBusy = true; if (updEl) { updEl.disabled = true; updEl.textContent = '업데이트 중…'; }
      note('업데이트하는 중입니다…');
      fetch('/api/update', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'apply' }) })
        .then(function(r){ return r.json(); })
        .then(function(j){
          if (j.error) throw new Error(j.error);
          if (!j.updated) { updBusy = false; note(j.message || '이미 최신 버전입니다.'); setTimeout(function(){ var t = document.getElementById('wbUpdNote'); if (t) t.remove(); }, 5000); checkUpd(true); return; }
          /* Node가 바뀌어 여기서 다시 띄울 수 없음(2026-12-04): 버튼은 「다시 실행 필요」로 두고(updBusy 그대로 - 다시 누르지 않게) 안내는 닫을 수 있게 */
          if (!j.relaunch) { if (updEl) { updEl.disabled = true; updEl.textContent = '다시 실행 필요'; updEl.title = j.message || 'Figma AI Run을 한 번 다시 실행해야 새 버전이 적용됩니다.'; } note(j.message || 'Figma AI Run을 한 번 다시 실행해야 새 버전이 적용됩니다.', false, true); return; }
          note('새 버전(v' + j.to + ') 파일을 받았습니다. 서버를 다시 띄우는 중…');
          // 새 서버가 새 버전으로 응답할 때까지 기다린다(최대 60초)
          var n = 0, wait = function(){ n++; fetch('/VERSION', { cache: 'no-store' }).then(function(r){ return r.ok ? r.text() : ''; }).then(function(v){ if (String(v).trim() === j.to) { if (updEl) { updEl.remove(); updEl = null; } reloadAsk('업데이트했습니다 (v' + j.to + ')\n새로고침하면 새 버전 화면이 보입니다.'); } else if (n < 60) setTimeout(wait, 1000); else reloadAsk('서버가 아직 다시 뜨지 않았습니다\n잠시 뒤 새로고침하거나 Figma AI Run을 다시 실행해 주세요.'); }).catch(function(){ if (n < 60) setTimeout(wait, 1000); }); };
          setTimeout(wait, 1500);
        })
        .catch(function(e){ updBusy = false; var t = document.getElementById('wbUpdNote'); if (t) t.remove(); if (updEl) { updEl.disabled = false; drawUpd(updEl._u); } say(e.message || '업데이트하지 못했습니다.'); });
    });
  }
  setTimeout(function(){ checkUpd(false); }, 1500);
  // 5분마다 + 탭으로 돌아올 때 묻는다(2026-12-01, 예전 10분). 서버가 3분 안에 확인한 답을 쓰므로 자주 물어도 가볍다
  setInterval(function(){ if (!document.hidden) checkUpd(false); }, 5 * 60 * 1000);
  var updSeen = Date.now();
  document.addEventListener('visibilitychange', function(){ if (!document.hidden && Date.now() - updSeen > 60000) { updSeen = Date.now(); checkUpd(false); } });

  /* ── Claude 사용 한도 (이 PC 작업자 본인) ── */
  var usage = null, usageEl = null;
  var LABEL = { '5-hour limit': '5시간 한도', 'Weekly · all models': '주간 (전체 모델)' };
  /* 초기화 시각(2026-12-18 사용자 요청 - 「n시간 후」 대신 정확한 시각): 오늘 15:00 · 내일 15:00 · 12/20(토) 15:00 */
  function resetAt(t){
    var d = new Date(t); if (isNaN(d)) return '';
    var hm = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2), n = new Date(), day = function(x){ return new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(); };
    var gap = Math.round((day(d) - day(n)) / 864e5);
    return gap <= 0 ? hm : gap === 1 ? '내일 ' + hm : (d.getMonth() + 1) + '/' + d.getDate() + '(' + '일월화수목금토'[d.getDay()] + ') ' + hm;
  }
  function left(t){
    var m = Math.max(0, Math.round((Date.parse(t) - Date.now()) / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
    return d ? d + '일 ' + h + '시간' : h ? h + '시간 ' + (m % 60) + '분' : (m % 60) + '분';
  }
  function when(t){ var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function drawUsage(){
    var right = nav.querySelector('.appnav-right'); if (!right || !usage || !(usage.windows || []).length) { if (usageEl) usageEl.hidden = true; return; }
    if (!usageEl) {
      usageEl = document.createElement('span'); usageEl.className = 'badge appnav-usage';
      right.insertBefore(usageEl, right.querySelector('.appnav-ver') || right.firstChild);
    }
    var ws = usage.windows, five = ws.filter(function(w){ return /^5-hour/.test(w.label); })[0] || ws[0],
        week = ws.filter(function(w){ return /^Weekly · all/.test(w.label); })[0];
    /* 0%일 때는 아직 한도 구간이 시작되지 않아 초기화 시각(resetsAt)이 없다 → 남은 시간은 빼고 보인다 */
    var hasReset = !isNaN(Date.parse(five.resetsAt));
    var gone = hasReset && Date.parse(five.resetsAt) <= Date.now(), age = Math.round((Date.now() - Date.parse(usage.at)) / 60000), p = +five.percentUsed || 0;
    /* 초기화 시각이 지났으면 %는 알 수 없다(다음에 Claude가 깰 때 갱신) */
    /* 좁은 화면에서는 주간 · 남은 시간 순서로 접힌다(마우스를 올리면 전체) */
    /* 어느 창이든 100%이고 아직 초기화 전이면(주간 한도 등) 그 창을 앞에 보인다 - 5시간만 보던 것(2026-11-18) */
    var full = ws.filter(function(w){ return (+w.percentUsed || 0) >= 100 && Date.parse(w.resetsAt) > Date.now(); })[0];
    if (full) { usageEl.innerHTML = '<i style="width:100%"></i><b>Claude ' + (/^Weekly/.test(full.label) ? '주간 ' : '') + '한도 · ' + when(full.resetsAt) + ' 초기화</b>'; }
    else usageEl.innerHTML = '<i style="width:' + (gone ? 0 : Math.min(100, p)) + '%"></i>' + (gone ? '<b>Claude 한도 초기화됨 · 갱신 대기</b>' :
      '<b>Claude ' + p + '%</b>' + (hasReset ? '<b class="rs"> · ' + resetAt(five.resetsAt) + ' 초기화</b>' : '') +
      (week && Date.parse(week.resetsAt) > Date.now() ? '<b class="wk"> · 주간 ' + (+week.percentUsed || 0) + '%</b>' : ''));
    usageEl.hidden = false;
    usageEl.className = 'badge appnav-usage' + (full ? ' off' : gone || age > 180 ? ' old' : p >= 95 ? ' off' : p >= 80 ? ' warn' : '');
    usageEl.title = ws.map(function(w){
      if (isNaN(Date.parse(w.resetsAt))) return (LABEL[w.label] || w.label) + ' ' + w.percentUsed + '% 사용';
      return (LABEL[w.label] || w.label) + ' ' + w.percentUsed + '% 사용 · ' + when(w.resetsAt) + ' 초기화' + (Date.parse(w.resetsAt) > Date.now() ? ' (' + left(w.resetsAt) + ' 후)' : ' (지남)');
    }).join('\n') + '\n' + (usage.plan ? usage.plan + ' 요금제 · ' : '') + when(usage.at) + ' 기준(' + (age < 1 ? '방금' : age < 60 ? age + '분 전' : Math.round(age / 60) + '시간 전') + ')\nClaude가 요청 · 작업을 처리할 때마다 갱신합니다.';
  }
  function loadUsage(){
    fetch('/workbench/.plan_usage.json', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){ usage = d; drawUsage(); }).catch(function(){});
  }
  loadUsage(); setInterval(loadUsage, 60000); setInterval(drawUsage, 30000);

  /* ── 시작 안내 경고: 6단계 중 안 된 것이 있으면 [설정] 버튼과 설정 왼쪽 목록의 「시작 안내」 옆에 붉은 「!」(마우스를 올리면 단계 목록) ──
     2026-12-15: 시작 안내는 위쪽 메뉴에서 빼고 설정 안으로 옮겼다
     완료 기준은 시작 안내 화면과 같은 공통 함수(common.js WB.setupMissing). 1분마다 다시 확인 */
  function setupMissing(d){ return window.WB && window.WB.setupMissing ? window.WB.setupMissing(d) : []; }
  /* 시작 안내 페이지는 상태가 바뀔 때마다 받은 값으로 바로 고친다: window.WB_SETUP_WARN({state, env}) */
  function setupWarn(data){
    var els = [].slice.call(document.querySelectorAll('.appnav-acct .set-btn, #setSide a[href="Setup.html"]')); if (!els.length) return;
    (data ? Promise.resolve(data) : fetch('/api/setup', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; })).then(function(d){
      if (!d || !d.env) return;
      var miss = setupMissing(d);
      els.forEach(function(a){
        var w = a.querySelector('.appnav-warn');
        if (!w) { w = document.createElement('span'); w.className = 'appnav-warn'; w.setAttribute('role', 'img'); a.appendChild(w); }
        if (!a.dataset.title0) a.dataset.title0 = a.title || ' ';
        w.hidden = !miss.length; if (!miss.length) { a.title = a.dataset.title0.trim(); return; }
        w.textContent = '!';   // 개수는 마우스를 올리면(「! 2」는 작게 보면 12로 읽힌다)
        w.setAttribute('aria-label', '시작 안내에서 안 된 단계 ' + miss.length + '개');
        a.title = '시작 안내에서 안 된 단계가 있습니다:\n' + miss.join('\n');
      });
    }).catch(function(){});
  }
  window.WB_SETUP_WARN = setupWarn;
  /* ── 설정 왼쪽 목록(2026-12-15): 설정 화면(Account.html)과 시작 안내(Setup.html)에 #setSide가 있으면 같은 목록을 채운다 ── */
  var SET_ITEMS = [['Account.html#account', '계정 정보'], ['Account.html#password', '비밀번호 변경'], ['Account.html#message', '메시지'], ['Account.html#notices', '알림 내역'], ['Setup.html', '시작 안내']];
  function setSide(){
    var el = document.getElementById('setSide'); if (!el) return;
    var here = location.pathname.replace(/^.*\//, ''), h = location.hash || '#account';
    el.setAttribute('aria-label', '설정 목록');
    el.innerHTML = SET_ITEMS.map(function(x){
      var on = here === 'Setup.html' ? x[0] === 'Setup.html' : x[0] === here + h;
      return '<a href="' + x[0] + '"' + (on ? ' aria-current="page"' : '') + '>' + x[1] + '</a>';
    }).join('');
  }
  setSide(); window.addEventListener('hashchange', setSide);
  (function(){ var b = nav.querySelector('.appnav-brand'); if (!b) return; b.setAttribute('aria-label', '홈 (BREX AI Run)'); b.title = '홈'; if (/\/(Home\.html)?$/.test(location.pathname)) b.setAttribute('aria-current', 'page'); })();
  setupWarn(); setInterval(function(){ setupWarn(); }, 60000);

  /* ── 로그인 · 메뉴 권한 ──
     계정이 있으면(.history/accounts) 로그인한 계정의 메뉴만 보이고, 오른쪽에 [설정] · 로그아웃.
     작업자 이름 칸은 계정 이름으로 고정한다(요청 · 이력의 작성자). 서버도 페이지 · API를 막는다(이 표시는 화면 정리) */
  /* ── 작업 데이터 용량 알림(2026-11-18): .history 전체(작업 이력 · 사용량 통계 · UX 문서 · 회의록 · 캡처 · 첨부 …, 깃으로 모든 PC에 공유)가
     0.9GB를 넘으면 상단 메뉴 오른쪽에 배지(1GB부터 붉게), 그리고 이력이 바뀌는 동작(요청 · 답하기 · UX 문서 · 회의록 · 사용량 · 계정 저장 등)을
     한 뒤에 팝업 - 모든 작업자에게, 이 브라우저에서 하루 한 번. 백업 · 보관 기간을 검토하라는 알림이다. 서버 값은 5분 동안 같다 */
  var ST_HIST = /^\/api\/(requests|history|guides|minutes|usage|attach|shots|accounts|me\/password|teamprojects|sheet|transfer)(\?|$)/;
  var stLast = null;
  function stGB(n){ return (+n / 1073741824).toFixed(2) + 'GB'; }
  function stBadge(s){
    var right = nav.querySelector('.appnav-right'); if (!right || !s) return;
    var b = right.querySelector('.appnav-store'), tot = +s.totalBytes || 0;
    if (tot < +s.warnBytes) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('span'); right.insertBefore(b, right.firstChild); }
    b.className = 'badge appnav-store ' + (tot >= +s.limitBytes ? 'off' : 'warn');
    b.textContent = '작업 데이터 ' + stGB(tot);
    b.title = stText(s).join('\n');
  }
  function stText(s){
    var tot = +s.totalBytes || 0, k = s.kinds || {};
    var parts = Object.keys(k).filter(function(x){ return k[x] >= 1048576; }).sort(function(x, y){ return k[y] - k[x]; }).map(function(x){ return x + ' ' + (k[x] >= 107374182 ? stGB(k[x]) : Math.round(k[x] / 1048576) + 'MB'); });
    return ['작업 데이터가 ' + stGB(tot) + '입니다' + (tot >= +s.limitBytes ? ' (1GB 넘음)' : ' (1GB에 가까움)'),
      '작업 이력 · 사용량 통계 · UX 문서 · 캡처 등 모든 PC가 함께 쓰는 데이터의 합계입니다.',
      parts.length ? '항목별: ' + parts.join(' · ') : '',
      '커질수록 새 PC의 첫 동기화와 평소 동기화가 느려집니다. 백업과 보관 기간(오래된 캡처 · 기록 정리)을 검토해 주세요.'].filter(Boolean);
  }
  function stToday(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function stCheck(popup){
    return fetch('/api/storage', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(s){
      if (!s || s.totalBytes == null) return; stLast = s; stBadge(s);
      if (!popup || +s.totalBytes < +s.warnBytes) return;
      var seen = ''; try { seen = localStorage.getItem('wb.storeAlert') || ''; } catch (e) {}
      if (seen === stToday()) return;
      try { localStorage.setItem('wb.storeAlert', stToday()); } catch (e) {}
      if (window.WB && window.WB.alert) window.WB.alert(stText(s).join('\n'), { ok: '확인' });
    }).catch(function(){});
  }
  function storageWarn(){
    stCheck(false); setInterval(function(){ stCheck(false); }, 600000);
    // 이력이 바뀌는 동작(POST)이 성공하면 잠시 뒤 확인해 팝업(하루 한 번)
    var of = window.fetch;
    if (of && !of.__wbStore) {
      var wrapped = function(input, init){
        var p = of.apply(this, arguments);
        try {
          var url = typeof input === 'string' ? input : (input && input.url) || '', m = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
          var path = url.replace(/^https?:\/\/[^/]+/, '');
          if (m !== 'GET' && ST_HIST.test(path)) p.then(function(r){ if (r && r.ok) setTimeout(function(){ stCheck(true); }, 800); }).catch(function(){});
        } catch (e) {}
        return p;
      };
      wrapped.__wbStore = true; window.fetch = wrapped;
    }
  }

  /* ── 알림(2026-12-03) ──
     종 아이콘 버튼 하나(팀 앞, 계정 버튼과 같은 높이). 숫자 = 답할 것 + 읽지 않은 알림.
     누르면 목록 창: 위 「답할 것」(내가 낸 요청 가운데 내 답을 기다리는 것, GET /api/asks - 다른 PC 것 포함), 아래 「알림」(나에게 온 공유 알림, GET /api/notices).
     60초마다(탭이 보일 때만) · 탭으로 돌아오면 다시 셈. 하루 처음 열 때 읽지 않은 알림이 있으면 한 번 알린다 */
  var bells = null, bellBusy = false, bellData = { n: { items: [], unread: 0 }, a: { items: [] } };
  var BELL_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
  /* 메시지(2026-12-03): 알림 창 위 [메시지 보내기] → 받는 사람(같은 팀 사람 · 팀 전체) + 글. 받은 메시지는 글 전체와 [답장] */
  var bellPeople = null;
  /* 받는 사람은 계정 아이디로 고른다(2026-12-04, 이름을 바꿔도 닿게). to = 아이디 또는 이름(아이디 없는 예전 메시지의 답장) */
  function pKey(p){ return p.id || p.name; }
  /* 여러 명 고르기(2026-12-07): 받는 사람 드롭다운을 열어 체크 - 「우리 팀 전체」 또는 사람 여럿. 사람을 체크하면 팀 전체가 풀리고, 팀 전체를 체크하면 사람이 풀린다. 아무도 안 고르면 팀 전체.
     닫힌 버튼에는 고른 사람(「우리 팀 전체」 · 「서보경, 정다예」 · 「서보경 외 2명」) */
  function toBoxes(box){ return Array.prototype.slice.call(box.querySelectorAll('input[type=checkbox]')); }
  function picked(box){ return toBoxes(box).filter(function(c){ return c.checked && c.value !== '*'; }).map(function(c){ return c.value; }); }
  function toLabel(box){
    var ks = picked(box), nm = (bellPeople || []).filter(function(x){ return ks.indexOf(pKey(x)) >= 0; }).map(function(x){ return x.name; });
    box.querySelector('.tob span').textContent = !nm.length ? '우리 팀 전체' : nm.length <= 2 ? nm.join(', ') : nm[0] + ' 외 ' + (nm.length - 1) + '명';
    toBoxes(box).forEach(function(c){ if (c.value === '*') c.checked = !nm.length; });
  }
  function pickTo(box, to){ if (!to) return; var p = (bellPeople || []).filter(function(x){ return x.id === to || x.name === to; })[0]; if (!p) return;
    toBoxes(box).forEach(function(c){ c.checked = c.value === pKey(p); }); toLabel(box); }
  function bellCompose(pop, to){
    var f = pop.querySelector('.cmp'); if (f) { if (to) { pickTo(f.querySelector('.to'), to); f.querySelector('textarea').focus(); } else f.remove(); return; }
    f = document.createElement('div'); f.className = 'cmp';
    f.innerHTML = '<div class="tor"><span class="tol">받는 사람</span><div class="to"><button type="button" class="tob" aria-haspopup="true" aria-expanded="false"><span>우리 팀 전체</span></button>' +
      '<div class="tod" role="group" aria-label="받는 사람(여러 명 고를 수 있음)" hidden><label><input type="checkbox" value="*" checked> 우리 팀 전체</label></div></div></div>' +
      '<textarea rows="3" maxlength="1000" placeholder="보낼 글 (Ctrl+Enter 보내기 · 이미지는 Ctrl+V로 붙여 넣기)" aria-label="보낼 글"></textarea><div class="cimg" hidden></div>' +
      '<div class="cb"><span class="msg" role="status"></span><button type="button" class="cx">취소</button><button type="button" class="cs">보내기</button></div>';
    pop.insertBefore(f, pop.querySelector('.hd'));
    var sel = f.querySelector('.to'), ta = f.querySelector('textarea'), msg = f.querySelector('.msg'), bs = f.querySelector('.cs');
    var tob = sel.querySelector('.tob'), tod = sel.querySelector('.tod');
    var fill = function(){ (bellPeople || []).forEach(function(p){ var l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.value = pKey(p); l.appendChild(c); l.appendChild(document.createTextNode(' ' + p.name)); tod.appendChild(l); }); pickTo(sel, to); };
    var openTo = function(on){ tod.hidden = !on; tob.setAttribute('aria-expanded', String(on)); };
    tob.onclick = function(){ openTo(tod.hidden); };
    tod.addEventListener('change', function(e){
      var c = e.target; if (!c || c.type !== 'checkbox') return;
      if (c.value === '*') { if (c.checked) toBoxes(sel).forEach(function(x){ if (x !== c) x.checked = false; }); }
      toLabel(sel);
    });
    // 드롭다운 밖 어디를 눌러도 닫는다(2026-12-17 - 예전에는 보내기 칸 안을 눌러야만 닫혀, 설정 › 메시지 화면에서는 열린 채로 남았다)
    var outside = function(e){ if (!sel.isConnected) { document.removeEventListener('pointerdown', outside, true); return; } if (!tod.hidden && !sel.contains(e.target)) openTo(false); };
    document.addEventListener('pointerdown', outside, true);
    f.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !tod.hidden) { e.stopPropagation(); openTo(false); tob.focus(); } });
    if (bellPeople) fill(); else fetch('/api/notices/people', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : { items: [] }; }).then(function(d){ bellPeople = d.items || []; fill(); }).catch(function(){ bellPeople = []; });
    /* 이미지 붙여 넣기(2026-12-21): 4장까지. 큰 그림은 긴 변 1600px JPG로 줄여 보낸다(서버는 한 장 5MB까지) */
    var imgs = [], cimg = f.querySelector('.cimg');
    var drawImgs = function(){ cimg.hidden = !imgs.length; cimg.innerHTML = ''; imgs.forEach(function(u, k){ var w = document.createElement('span'); w.className = 'ci'; var im = document.createElement('img'); im.src = u; im.alt = '붙여 넣은 이미지 ' + (k + 1); var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', '이미지 ' + (k + 1) + ' 빼기'); x.onclick = function(){ imgs.splice(k, 1); drawImgs(); }; w.appendChild(im); w.appendChild(x); cimg.appendChild(w); }); };
    var shrink = function(file, done){
      var rd = new FileReader(); rd.onload = function(){ var u = rd.result, im = new Image(); im.onload = function(){ var W = im.naturalWidth, H = im.naturalHeight, m = Math.max(W, H);
        if (m <= 1600 && file.size <= 1.5 * 1024 * 1024) return done(u);
        var k = Math.min(1, 1600 / m), c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); done(c.toDataURL('image/jpeg', 0.85)); };
        im.onerror = function(){ done(null); }; im.src = u; }; rd.readAsDataURL(file);
    };
    ta.addEventListener('paste', function(e){
      var fs0 = Array.prototype.slice.call((e.clipboardData && e.clipboardData.items) || []).filter(function(it){ return it.kind === 'file' && /^image\/(png|jpeg|gif|webp)$/.test(it.type); }).map(function(it){ return it.getAsFile(); }).filter(Boolean);
      if (!fs0.length) return; e.preventDefault();
      fs0.forEach(function(file){ if (imgs.length >= 4) { msg.textContent = '이미지는 4장까지 붙일 수 있습니다.'; return; } shrink(file, function(u){ if (!u) { msg.textContent = '이미지를 읽지 못했습니다.'; return; } if (imgs.length < 4) { imgs.push(u); drawImgs(); msg.textContent = ''; } }); });
    });
    var sendIt = function(){
      var body = ta.value.trim(); if (!body && !imgs.length) { msg.textContent = '보낼 글을 적거나 이미지를 붙여 넣어 주세요.'; ta.focus(); return; }
      bs.disabled = true; msg.textContent = '보내는 중…';
      fetch('/api/notices', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify((function(){
        var ks = picked(sel), ps = (bellPeople || []).filter(function(x){ return ks.indexOf(pKey(x)) >= 0; });
        if (!ps.length) return { action: 'send', to: '*', body: body, images: imgs };
        if (ps.length === 1) return { action: 'send', to: ps[0].name, toId: ps[0].id || '', body: body, images: imgs };
        return { action: 'send', toIds: ps.map(function(p){ return p.id; }), body: body, images: imgs };
      })()) })
        .then(function(r){ return r.json(); }).then(function(d){ if (d.error) throw new Error(d.error); var n = picked(sel).length; ta.value = ''; imgs = []; drawImgs(); msg.textContent = (n > 1 ? n + '명에게 ' : '') + '보냈습니다. 받는 사람 PC에 이력 공유로 1 ~ 2분 안에 보입니다.'; bs.disabled = false; })
        .catch(function(e){ msg.textContent = '보내지 못했습니다: ' + e.message; bs.disabled = false; });
    };
    bs.onclick = sendIt; f.querySelector('.cx').onclick = function(){ f.remove(); };
    ta.addEventListener('keydown', function(e){ if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.isComposing) { e.preventDefault(); sendIt(); } });
    ta.focus();
  }
  /* 메시지 그림(2026-12-21): 작은 그림 줄, 누르면 새 탭에 원본. 받은 목록 · 보낸 목록 · 알림 창이 같이 쓴다 */
  window.WB_MSG_IMGS = function(list){
    list = (list || []).filter(function(n){ return /^[A-Za-z0-9_-]+\.(png|jpg|gif|webp)$/.test(n); }); if (!list.length) return null;
    var w = document.createElement('span'); w.className = 'mimg';
    list.forEach(function(n, k){ var a = document.createElement('a'); a.href = '/api/notices/img?f=' + encodeURIComponent(n); a.target = '_blank'; a.rel = 'noopener'; a.onclick = function(ev){ ev.stopPropagation(); };
      var im = document.createElement('img'); im.src = a.href; im.alt = '메시지 이미지 ' + (k + 1); im.loading = 'lazy'; a.appendChild(im); w.appendChild(a); });
    return w;
  };
  /* 설정 › 메시지(2026-12-15): 같은 쓰기 칸을 host(.wb-cmp) 안에 - to를 주면 그 사람을 고른다 */
  window.WB_COMPOSE = function(host, to){ bellCompose(host, to); };
  /* 알림 링크는 이 사이트 페이지만 연다(javascript: 등은 버림, 2026-12-18 보안 점검 4번 F1) - 서버 notices.js safeLink와 같은 규칙 */
  var nLink = function(v){ v = String(v == null ? '' : v).trim(); return /^[A-Za-z0-9_\-]+\.html(?:[?#][^\s<>"'`\\]*)?$/.test(v) ? v : ''; };
  function bellItem(kind, x){
    if (kind === 'n' && x.kind === 'message') {   // 받은 메시지: 글 전체 + [답장]
      var m = document.createElement('div'); m.className = 'it msg' + (!x.read ? ' new' : '');
      var mt = document.createElement('span'); mt.className = 't'; mt.textContent = x.title;
      var mb = document.createElement('span'); mb.className = 'b'; mb.textContent = x.body || '';
      if (x.cc && x.cc.length > 1) { var mc = document.createElement('span'); mc.className = 's'; mc.textContent = '함께 받은 사람: ' + x.cc.join(', '); mb.appendChild(document.createElement('br')); mb.appendChild(mc); }
      var mf = document.createElement('span'); mf.className = 's'; mf.textContent = String(x.at || '').slice(5, 16).replace('T', ' ') + ' ';
      /* 보낸 사람이 같은 팀 계정 목록에 없으면(다른 팀 · 사용 중지 · 계정 없는 PC) [답장] 대신 안내(2026-12-04, 서버 canReply) */
      if (x.canReply === false) { var nr = document.createElement('span'); nr.className = 'nr'; nr.textContent = '· 답장할 수 없음'; nr.title = '보낸 사람이 같은 팀 계정 목록에 없어 답장할 수 없습니다(다른 팀 · 사용 중지된 계정 · 계정 없는 PC).'; mf.appendChild(nr); }
      else { var rp = document.createElement('button'); rp.type = 'button'; rp.className = 'rp'; rp.textContent = '답장';
        rp.onclick = function(ev){ ev.stopPropagation(); bellRead([x.id]); bellCompose(m.closest('.appnav-pop'), x.fromId || x.from); };
        mf.appendChild(rp); } m.appendChild(mt); m.appendChild(mb); var mi = window.WB_MSG_IMGS(x.img); if (mi) m.appendChild(mi); m.appendChild(mf);
      m.onclick = function(){ if (!x.read) bellRead([x.id]); };
      return m;
    }
    if (kind === 'n' && x.kind === 'conflict') {   // 동시 수정 충돌(2026-12-08, sync.js): 어느 파일 · 진 쪽 내용 위치를 다 보여야 해 글 전체 + [문서 열기]
      var c = document.createElement('div'); c.className = 'it msg' + (!x.read ? ' new' : '');
      var ct = document.createElement('span'); ct.className = 't'; ct.textContent = x.title;
      var cb = document.createElement('span'); cb.className = 'b'; cb.textContent = x.body || '';
      var cf = document.createElement('span'); cf.className = 's'; cf.textContent = String(x.at || '').slice(5, 16).replace('T', ' ') + ' · ' + (x.from || '') + ' ';
      var cl = nLink(x.link);   // 이 사이트 페이지만(2026-12-18 보안 점검 4번 F1)
      if (cl) { var co = document.createElement('a'); co.className = 'rp'; co.href = cl; co.textContent = '문서 열기'; co.onclick = function(ev){ ev.stopPropagation(); bellRead([x.id]); }; cf.appendChild(co); }
      c.appendChild(ct); c.appendChild(cb); c.appendChild(cf);
      c.onclick = function(){ if (!x.read) bellRead([x.id]); };
      return c;
    }
    var a = document.createElement('a'); a.className = 'it' + (kind === 'n' && !x.read ? ' new' : '') + (kind === 'a' ? ' ask' : '');
    var nl = kind === 'n' ? nLink(x.link) : '';
    a.href = kind === 'n' ? (nl || '#') : 'Change_History.html?entry=' + encodeURIComponent(x.entry);   // 이 PC · 다른 PC 요청 모두 변경 이력에서 답한다
    var t = document.createElement('span'); t.className = 't'; t.textContent = kind === 'n' ? x.title : ((x.uid || x.reqId) + ' · ' + (x.frame || x.page || '요청'));
    var s = document.createElement('span'); s.className = 's';
    s.textContent = kind === 'n' ? ((x.body || '').split('\n')[0] + ' · ' + String(x.at || '').slice(5, 16).replace('T', ' ')) : ((x.q || '').split('\n')[0] + (x.local ? '' : ' · ' + (x.pc || '다른 PC')));
    a.appendChild(t); a.appendChild(s);
    if (kind === 'n') a.onclick = function(ev){ if (!nl) ev.preventDefault(); bellRead([x.id]); };
    return a;
  }
  function bellPanel(btn){
    var old = document.querySelector('.appnav-pop'); if (old) { old.remove(); return; }
    var pop = document.createElement('div'); pop.className = 'appnav-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', '알림');
    var top = document.createElement('div'); top.className = 'tp';
    var nb = document.createElement('button'); nb.type = 'button'; nb.textContent = '메시지 보내기'; nb.onclick = function(){ bellCompose(pop); };
    top.appendChild(nb); pop.appendChild(top);
    var sec = function(title, n, items, kind, empty){
      var hd = document.createElement('div'); hd.className = 'hd'; var b = document.createElement('b'); b.textContent = title + (n ? ' ' + n : ''); hd.appendChild(b);
      var ls = document.createElement('div'); ls.className = 'ls ls-' + kind;
      if (!items.length) { var e = document.createElement('p'); e.className = 'em'; e.textContent = empty; ls.appendChild(e); }
      var max = kind === 'n' ? 10 : 30;   // 알림은 최신 10개만(2026-12-17), 나머지는 [설정 → 알림 내역]
      items.slice(0, max).forEach(function(x){ ls.appendChild(bellItem(kind, x)); });
      if (kind === 'n' && items.length > max) { var mo = document.createElement('a'); mo.className = 'it more'; mo.href = 'Account.html#notices'; mo.textContent = '알림 내역 전체 보기 (' + items.length + '개)'; ls.appendChild(mo); }
      pop.appendChild(hd); pop.appendChild(ls); return hd;
    };
    /* 답을 이미 보낸 것(그 PC 반영 대기)은 따로 묶고 숫자에서 뺀다(2026-12-04) */
    var aTodo = bellData.a.items.filter(function(x){ return !x.sent; }), aSent = bellData.a.items.filter(function(x){ return x.sent; });
    sec('답할 것', aTodo.length, aTodo, 'a', '내 답을 기다리는 요청이 없습니다.');
    if (aSent.length) sec('답 보냄 · 전달 대기', aSent.length, aSent, 'a', '');
    var nh = sec('알림', bellData.n.unread, bellData.n.items, 'n', '알림이 없습니다.');
    if (bellData.n.unread) {
      var all = document.createElement('button'); all.type = 'button'; all.textContent = '모두 읽음';
      all.onclick = function(){ bellRead(bellData.n.items.filter(function(x){ return !x.read; }).map(function(x){ return x.id; })); pop.remove(); };
      nh.appendChild(all);
    }
    document.body.appendChild(pop);
    var r = btn.getBoundingClientRect(); pop.style.top = (r.bottom + 6 + window.scrollY) + 'px'; pop.style.left = Math.max(8, Math.min(r.right - pop.offsetWidth, window.innerWidth - pop.offsetWidth - 8)) + 'px';
  }
  document.addEventListener('click', function(ev){ var p = document.querySelector('.appnav-pop'); if (p && !p.contains(ev.target) && !(bells && bells.contains(ev.target))) p.remove(); });
  document.addEventListener('keydown', function(ev){ if (ev.key === 'Escape') { var p = document.querySelector('.appnav-pop'); if (p) p.remove(); } });
  function bellRead(ids){
    if (!ids.length) return;
    fetch('/api/notices', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'read', ids: ids }) }).then(function(){ bellCheck(true); }).catch(function(){});
  }
  function bellDraw(){
    if (!bells) return;
    var bt = bells.querySelector('button'), cnt = bells.querySelector('.cnt'), na = bellData.a.items.filter(function(x){ return !x.sent; }).length, nn = bellData.n.unread, n = na + nn;   // 답 보낸 것은 빼고(2026-12-04)
    cnt.hidden = !n; cnt.textContent = n > 99 ? '99+' : String(n);
    bt.title = '알림 · 답할 것 ' + na + '건 · 읽지 않은 알림 ' + nn + '건'; bt.setAttribute('aria-label', n ? '알림 ' + n + '건' : '알림');
  }
  function bellCheck(force){
    if (!bells || bellBusy || (document.hidden && !force)) return; bellBusy = true;
    var j = function(u){ return fetch(u, { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }); };
    Promise.all([j('/api/notices'), j('/api/asks')]).then(function(v){
      if (v[0]) bellData.n = v[0]; if (v[1]) bellData.a = v[1]; bellDraw(); bellBusy = false;
      /* 하루 처음: 읽지 않은 알림이 있으면 한 번 */
      var today = new Date().toISOString().slice(0, 10);
      var daily = bellData.n.unread && window.WB && WB.alert && WB.store && WB.store('wb.bell.day') !== today && !inFrame();
      msgToast(!!daily);   // 새 메시지는 화면 가운데 토스트(하루 처음 알림 창이 뜨면 그 창에 있으니 토스트는 건너뜀)
      if (daily) {   // 안에 띄운 화면(숨은 탭)에서 띄우고 「봤음」으로 적지 않게(2026-12-04)
        WB.store('wb.bell.day', today);
        var nw = bellData.n.items.filter(function(x){ return !x.read; }).slice(0, 5);
        WB.alert('읽지 않은 알림 ' + bellData.n.unread + '건\n' + nw.map(function(x){ return '- ' + x.title; }).join('\n') + '\n위쪽 메뉴의 종 아이콘(알림)에서 볼 수 있습니다.');
      }
    }, function(){ bellBusy = false; });
  }
  /* 새 메시지 토스트(2026-12-07): 알림 숫자만 늘어 메시지가 온 줄 몰랐다 → 화면 가운데 「○○님의 메시지가 왔습니다」 2초.
     같은 메시지는 한 번만(localStorage - 열린 탭 여럿 중 먼저 본 탭만), 30분 넘게 지난 것 · 읽은 것은 띄우지 않는다. 누르면 알림 창 */
  function msgToast(skip){
    if (inFrame()) return;
    var key = 'wb.msg.toasted', seen = {}, now = Date.now();
    try { seen = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { seen = {}; }
    var nw = (bellData.n.items || []).filter(function(x){ return x.kind === 'message' && !x.read && !seen[x.id] && now - (Date.parse(x.at) || 0) < 1800000; });
    if (!nw.length) return;
    nw.forEach(function(x){ seen[x.id] = now; });
    Object.keys(seen).forEach(function(k){ if (now - seen[k] > 2 * 86400000) delete seen[k]; });
    try { localStorage.setItem(key, JSON.stringify(seen)); } catch (e) {}
    if (skip) return;
    var old = document.querySelector('.wb-msgtoast'); if (old) old.remove();
    var t = document.createElement('div'); t.className = 'wb-msgtoast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite');
    var b = document.createElement('b'); b.textContent = nw.length === 1 ? (nw[0].from || '누군가') + '님의 메시지가 왔습니다' : '메시지 ' + nw.length + '건이 왔습니다';
    var p = document.createElement('span'); p.textContent = nw.length === 1 ? String(nw[0].body || '').split('\n')[0].slice(0, 60) : nw.map(function(x){ return x.from; }).filter(function(v, i, a){ return a.indexOf(v) === i; }).join(', ');
    t.appendChild(b); if (p.textContent) t.appendChild(p);
    t.onclick = function(){ t.remove(); var bt = bells && bells.querySelector('button'); if (bt && !document.querySelector('.appnav-pop')) bellPanel(bt); };
    document.body.appendChild(t);
    setTimeout(function(){ t.classList.add('out'); setTimeout(function(){ t.remove(); }, 300); }, 2000);
  }
  function wbBells(){
    var right = nav.querySelector('.appnav-right'); if (!right || bells) return;
    bells = document.createElement('span'); bells.className = 'appnav-bells';
    bells.innerHTML = '<button type="button" aria-label="알림">' + BELL_SVG + '<span class="cnt" hidden></span></button>';
    bells.querySelector('button').onclick = function(){ bellPanel(this); };
    var team = right.querySelector('.appnav-team');   // 팀 앞에(팀이 없으면 계정 앞, 둘 다 없으면 맨 뒤)
    right.insertBefore(bells, team || right.querySelector('.appnav-acct'));
    bellCheck(true); setInterval(bellCheck, 60000);
    document.addEventListener('visibilitychange', function(){ if (!document.hidden) bellCheck(); });
  }

  fetch('/api/me', { cache: 'no-store' }).then(function(r){ return r.json(); }).then(function(m){
    storageWarn();   // 모든 작업자(2026-11-18)
    /* 감시 상태: 개발 PC(workbench/dev.flag)만 - 다른 PC에는 메뉴가 없고 서버도 막는다(2026-11-19) */
    if (m && m.dev && !nav.querySelector('a[href="Agents.html"]')) {
      var ag = document.createElement('a'); ag.href = 'Agents.html'; ag.textContent = '감시 상태';
      if (/Agents\.html$/.test(location.pathname)) ag.setAttribute('aria-current', 'page');
      nav.insertBefore(ag, nav.querySelector('.appnav-sp'));
      /* 열린 개발 요청 수(다른 PC Claude가 남긴 고칠 내용, 2026-11-30) */
      fetch('/api/devreq', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
        if (!d || !d.open) return;
        var n = document.createElement('span'); n.className = 'appnav-n'; n.textContent = d.open; n.title = '처리 전 개발 요청 ' + d.open + '건';   // 화면 이름 「처리 전」과 같게(2026-12-04)
        ag.appendChild(n); fitNav();
      }).catch(function(){});
    }
    if (!m || !m.required) {
      var rt = nav.querySelector('.appnav-right');
      if (rt && !rt.querySelector('.appnav-acct')) {   // 계정을 쓰지 않는 PC도 [설정]으로 시작 안내에 간다(2026-12-15)
        var bx = document.createElement('span'); bx.className = 'appnav-acct';
        bx.innerHTML = '<a class="set-btn" href="Account.html" title="메시지 · 알림 내역 · 시작 안내">설정</a>';
        if (/(Account|Setup)\.html$/.test(location.pathname)) bx.firstChild.setAttribute('aria-current', 'page');
        rt.appendChild(bx);
      }
      wbBells(); setupWarn(); return;
    }
    if (!m.user) { location.replace('/Login.html?next=' + encodeURIComponent(location.pathname + location.search + location.hash)); return; }
    window.WB_ME = m;
    setupWarn();   // 계정을 알았으니 다시(로그인 이름 = 1단계, 읽기 전용 계정은 4 · 5단계 뺌 - common.js, 2026-12-04)
    var pageMenu = {}; (m.menus || []).forEach(function(x){ (x.pages || [x.page]).forEach(function(p){ pageMenu[p] = x.key; }); });
    /* 읽기 · 쓰기: 이 페이지 메뉴의 쓰기 권한이 없으면 html.perm-ro - 페이지의 .w-only(수정 요청 등 바꾸는 버튼)를 숨기고 .ro-only 안내를 보인다(서버도 막는다) */
    window.WB_CAN_WRITE = function(k){ return (m.writes || []).indexOf(k) >= 0; };
    var curMenu = (m.menus || []).filter(function(x){ return x.key === pageMenu[location.pathname.replace(/^\//, '')]; })[0];
    var ro = !!(curMenu && curMenu.write && !window.WB_CAN_WRITE(curMenu.key));
    document.documentElement.classList.toggle('perm-ro', ro);
    [].forEach.call(nav.querySelectorAll('a[href]'), function(a){
      var p = (a.getAttribute('href') || '').split(/[?#]/)[0], k = pageMenu[p];
      if (k && m.allowed.indexOf(k) < 0) a.hidden = true;
    });
    /* 계정 관리: 최고관리자, 또는 「팀 프로젝트 링크 관리」 권한이 있는 사람(서버 allowed에 accounts - 그 사람은 팀 프로젝트 칸만 봄) */
    if ((m.user.admin || (m.allowed || []).indexOf('accounts') >= 0) && !nav.querySelector('a[href="Accounts.html"]')) {
      var acc = document.createElement('a'); acc.href = 'Accounts.html'; acc.textContent = m.user.admin ? '계정 관리' : '프로젝트 링크 관리';   // 2026-12-16: 새 「프로젝트」 메뉴와 헷갈리지 않게(예전 「프로젝트 관리」)   // 권한만 있는 사람은 팀 프로젝트 칸만 보므로
      if (/Accounts\.html$/.test(location.pathname)) acc.setAttribute('aria-current', 'page');
      var sp = nav.querySelector('.appnav-sp'); nav.insertBefore(acc, sp);
    }
    /* 프로젝트(2026-12-16): 프로젝트 관리자로 지정된 사람만(서버 allowed에 projects) - 페이지마다 링크를 두지 않고 여기서 프로토타입 다음에 넣는다 */
    if ((m.allowed || []).indexOf('projects') >= 0 && !nav.querySelector('a[href="Projects.html"]')) {
      var pj = document.createElement('a'); pj.href = 'Projects.html'; pj.textContent = '관리';
      if (/Projects\.html$/.test(location.pathname)) pj.setAttribute('aria-current', 'page');
      var after = nav.querySelector('a[href="Prototypes.html"]') || nav.querySelector('a[href="Figma_Workbench.html"]'); nav.insertBefore(pj, after ? after.nextSibling : nav.querySelector('.appnav-sp'));   // 프로토타입 다음(2026-12-16)
    }
    var right = nav.querySelector('.appnav-right');
    if (right && ro) {
      var rb = document.createElement('span'); rb.className = 'badge appnav-ro'; rb.textContent = '읽기 전용';   // 권한 이름은 「읽기 전용」(2026-12-04)
      rb.title = '「' + curMenu.label + '」 메뉴는 읽기 권한만 있습니다. 쓰기(' + curMenu.write + ')는 최고관리자에게 「' + curMenu.label + ' · 쓰기」 권한을 요청하세요.';
      right.insertBefore(rb, right.firstChild);
    }
    /* 지금 보는 팀(이 PC): 한 팀이면 이름만, 여러 팀이면 고르기(바꾸면 새로 불러온다). 팀이 없으면 안내 */
    var teams = [].concat(m.teams || []);
    /* 팀 색(서버가 정한 0~7, 없으면 목록 순서) - appnav.css .tc0~.tc7, 계정 관리 팀 칩과 같은 색 */
    function tcol(t){ var i = teams.indexOf(t); return 'tc' + ((t && t.color != null ? +t.color : i) % 8); } window.WB_TEAM = m.team || ''; window.WB_TEAMS = teams;
    if (right && m.teams) {   // 팀을 모르는 예전 서버(다시 켜기 전)면 표시하지 않는다
      var tb = document.createElement('span'); tb.className = 'appnav-team';
      if (!teams.length) {
        tb.className += ' none'; tb.textContent = '소속 팀 없음';
        tb.title = '소속 팀이 없어 ' + (m.teamMenus || []).map(function(k){ var x = (m.menus || []).filter(function(y){ return y.key === k; })[0]; return x ? x.label : k; }).join(' · ') + ' 메뉴를 쓸 수 없습니다. 최고관리자에게 팀을 요청하세요.';
      } else if (teams.length === 1) {
        tb.innerHTML = '<span class="lb">팀</span><b></b>'; tb.lastChild.textContent = teams[0].name; tb.lastChild.className = tcol(teams[0]); tb.title = '지금 보는 팀';
      } else {
        tb.innerHTML = '<label class="lb" for="appnavTeam">팀</label><select id="appnavTeam" title="보는 팀 바꾸기(이 PC)" aria-label="보는 팀"></select>';
        var selT = tb.lastChild;
        teams.forEach(function(t){ var o = document.createElement('option'); o.value = t.id; o.textContent = t.name; if (t.id === m.team) o.selected = true; selT.appendChild(o); });
        selT.className = tcol(teams.filter(function(t){ return t.id === m.team; })[0] || teams[0]);
        selT.onchange = function(){
          selT.disabled = true;
          fetch('/api/me/team', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ team: selT.value }) })
            .then(function(r){ return r.json(); }).then(function(d){ if (d.error) throw new Error(d.error); window.WB_TEAM = selT.value; teamTell(selT.value); location.reload(); })
            .catch(function(e){ (window.WB && WB.alert ? WB.alert : alert)(e.message); selT.disabled = false; selT.value = m.team; });
        };
      }
      right.appendChild(tb);
    }
    if (right) {
      var box = document.createElement('span'); box.className = 'appnav-acct';
      /* 2026-12-15: 「내 정보(이름)」 버튼을 [설정]으로 - 계정 정보 · 비밀번호 · 메시지 · 알림 내역 · 시작 안내 */
      box.innerHTML = '<a class="set-btn" href="Account.html">설정</a><button type="button">로그아웃</button>';
      box.firstChild.title = m.user.name + (m.user.admin ? ' (최고관리자)' : '') + ' · 계정 정보 · 비밀번호 · 메시지 · 알림 내역 · 시작 안내';
      if (/(Account|Setup)\.html$/.test(location.pathname)) box.firstChild.setAttribute('aria-current', 'page');
      box.lastChild.onclick = function(){
        fetch('/api/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }).then(function(){ location.replace('/Login.html'); });
      };
      right.appendChild(box);
    }
    wbBells(); setupWarn();
    /* 작업자 이름 = 계정 이름 (입력 칸은 숨기고 값만 채워 페이지 스크립트가 그대로 쓰게) */
    try { localStorage.setItem('cux.user', m.user.name); } catch(x){}
    [].forEach.call(document.querySelectorAll('#cuxUser, #userName'), function(inp){
      inp.value = m.user.name; inp.readOnly = true; inp.title = '로그인한 계정 이름(설정 › 계정 정보에서 확인)';
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      var lab = inp.closest('.appnav-user'); if (lab) lab.hidden = true;
    });
    var us = document.getElementById('userSave'); if (us) us.hidden = true;
  }).catch(function(){});

  /* ── 팀이 바뀌면 다른 탭에도 알린다(2026-12-04) ──
     보는 팀은 이 PC에 하나라(서버 currentTeam) 한 탭에서 바꾸면 다른 탭은 예전 팀 화면인 채 새 팀에 저장됐다.
     바꾼 탭이 localStorage에 적으면 다른 탭이 storage 이벤트로 받아 「새로고침」 띠를 띄운다. 서버도 화면이 보내는 팀(X-WB-Team, common.js)이 다르면 쓰기를 막는다 */
  function teamTell(t){ try { localStorage.setItem('wb.team.changed', JSON.stringify({ team: t, at: Date.now() })); } catch (x) {} }
  window.addEventListener('storage', function(e){
    if (e.key !== 'wb.team.changed' || !e.newValue || window.WB_TEAM == null) return;
    var t = ''; try { t = JSON.parse(e.newValue).team || ''; } catch (x) { return; }
    if (!t || t === window.WB_TEAM || document.getElementById('wbTeamBar')) return;
    var nm = ((window.WB_TEAMS || []).filter(function(x){ return x.id === t; })[0] || {}).name || t;
    var bar = document.createElement('div'); bar.className = 'wb-off'; bar.id = 'wbTeamBar'; bar.setAttribute('role', 'alert');
    bar.innerHTML = '<span><b>팀이 바뀌었습니다 - 새로고침</b><i style="font-style:normal"></i></span><button type="button">새로고침</button>';
    bar.firstChild.lastChild.textContent = ' 다른 탭에서 보는 팀을 「' + nm + '」(으)로 바꿨습니다. 이 화면은 예전 팀이라 새로고침해야 저장할 수 있습니다.';
    bar.querySelector('button').onclick = function(){ location.reload(); };
    document.body.appendChild(bar);
  });

  /* ── 넘치면 단계별로 줄이기 ──
     창 폭 기준(@media)만으로는 메뉴 수 · 사용 한도 · 팀 · 계정 이름 길이에 따라 오른쪽(로그아웃)이 잘렸다(2026-11-10).
     실제로 넘칠 때만 nav-c1 → c4 순서로 줄인다(appnav.css): 1 사용 한도 짧게 · 버전 숨김, 2 로고 글자 · 팀 라벨 숨김 · 메뉴 여백 줄임,
     3 사용 한도 숨김 · 계정 버튼 작게, 4 메뉴 글자 작게 · 계정 이름 줄임 */
  var NAVC = ['nav-c1', 'nav-c2', 'nav-c3', 'nav-c4'], navBusy = false;
  function fitNav(){
    if (navBusy) return; navBusy = true;
    NAVC.forEach(function(c){ nav.classList.remove(c); });
    for (var i = 0; i < NAVC.length && nav.scrollWidth > nav.clientWidth + 1; i++) nav.classList.add(NAVC[i]);
    navBusy = false;
  }
  window.addEventListener('resize', fitNav);
  /* 메뉴 · 오른쪽 내용(사용 한도 · 버전 · 팀 · 계정)이 나중에 들어오면 다시 잰다 */
  if (window.MutationObserver) new MutationObserver(function(){ setTimeout(fitNav, 0); }).observe(nav, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNav);
  fitNav();

  /* ── 탭 열림 · 닫힘 ── */
  var pageId = Math.random().toString(36).slice(2) + Date.now().toString(36);
  /* 서버 연결(2026-11-13): 신호가 두 번 연달아 실패하면 화면 아래에 「서버에 연결되지 않음」을 띄우고 5초마다 다시 해 본다.
     다시 되면 안내를 닫는다(절전에서 깨어나 서버가 잠깐 늦거나, Figma AI Run을 다시 실행했을 때). 탭이 다시 보이거나 네트워크가 돌아오면 바로 신호 */
  var fails = 0, retry = null, offBar = null;
  function showOff(on){
    if (on && !offBar) {
      offBar = document.createElement('div'); offBar.className = 'wb-off'; offBar.setAttribute('role', 'alert');
      offBar.innerHTML = '<span><b>서버에 연결되지 않습니다.</b> 절전에서 깨어났다면 잠시 뒤 다시 이어집니다. 계속 안 되면 Figma AI Run을 다시 실행하세요.</span><button type="button">다시 연결</button>';
      offBar.querySelector('button').onclick = function(){ this.textContent = '연결 중…'; alive(); };
      document.body.appendChild(offBar);
    }
    if (!on && offBar) { offBar.remove(); offBar = null; }
    if (on && !retry) retry = setInterval(alive, 5000);
    if (!on && retry) { clearInterval(retry); retry = null; }
  }
  function alive(){
    fetch('/api/alive', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: pageId }), cache: 'no-store' })
      .then(function(r){ if (!r.ok) throw new Error(); fails = 0; showOff(false); setSrv(true); })
      .catch(function(){ fails++; if (offBar) { var b = offBar.querySelector('button'); if (b) b.textContent = '다시 연결'; } if (fails >= 2) { showOff(true); setSrv(false); } });
  }
  alive(); setInterval(alive, 20000);

  /* ── Claude 사용량 경고(2026-12-01): 감시가 5시간 80% · 주간 90% 이상에서 새 세션을 띄우기 전에 묻는다(node/agent.js usageGate).
     차례마다(id) 한 번 알럿 → [지금 시작]이면 띄움, [기다림](Esc)이면 그 요청을 「보류」로 빼고 감시는 다음 요청을 받는다(감시는 10분 답이 없으면 기다림으로 봄).
     뺀 것이 있는 창이 초기화되면 「다시 요청할 수 있습니다」를 한 번. 본 것은 이 브라우저에 적어 다른 탭 · 다시 열기에도 다시 안 띄움 ── */
  var holdBusy = false;
  /* 안에 띄운 화면(2026-12-04): UX 문서는 탭마다 UX_Guide.html을 iframe으로 띄워 둔다. iframe마다 경고를 띄우면 숨은 탭(작업규칙)이 먼저 띄우고 「봤음」으로 적어
     보고 있는 탭에는 안 떴다 → 바깥 화면에도 이 경고가 있으면 iframe은 띄우지 않는다 */
  window.__wbHold = true;
  function inFrame(){ try { return window.top !== window && !!window.top.__wbHold; } catch (x) { return false; } }
  function holdCheck(){
    if (holdBusy || document.hidden || !window.WB || !WB.confirm || inFrame()) return;
    // 읽기 권한만 있는 계정에는 띄우지 않는다(2026-12-08 점검: 다른 사람 요청을 [지금 시작]으로 고를 수 있었다 - 서버도 막음)
    var me = window.WB_ME; if (me && me.required && me.user && !(me.user.writes && me.user.writes.length)) return;
    fetch('/api/agent/hold', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      var h = d && d.hold; if (!h || !h.id) return;
      if (h.phase === 'hold' && WB.store('wb.hold.seen') !== h.id) {
        WB.store('wb.hold.seen', h.id); holdBusy = true;
        /* 버튼: 왼쪽 [지금 시작] · 오른쪽(권장) [○○까지 기다림]. Esc도 기다림 */
        WB.confirm('Claude 사용량 경고\n' + h.label + ' 사용량이 ' + h.pct + '%입니다. (' + h.hm + ' 초기화)\n작업을 진행하면 처리 중 한도에 걸려 끊길 수 있습니다.\n사용량 초기화 후 진행하는 걸 권장드립니다.',
          { ok: h.hm + '까지 기다림', cancel: '지금 시작', escOk: true })
          .then(function(wait){
            return fetch('/api/agent/hold', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: wait ? 'wait' : 'go', id: h.id }) })
              .then(function(r){ return r.json(); }).then(function(x){ if (x && x.error) return WB.alert('반영하지 못했습니다\n' + x.error); });
          }).then(function(){ holdBusy = false; }, function(){ holdBusy = false; });
      } else if (h.phase === 'resumed' && (h.aside || []).length && WB.store('wb.hold.done') !== h.win && Date.now() - Date.parse(h.resumedAt || 0) < 3600000) {
        WB.store('wb.hold.done', h.win); holdBusy = true;
        WB.alert('Claude 사용량이 초기화되었습니다\n사용량이 높아 처리하지 않은 요청을 다시 요청할 수 있습니다.\n대상: ' + h.aside.join(', ')).then(function(){ holdBusy = false; });
      }
    }).catch(function(){});
  }
  holdCheck(); setInterval(holdCheck, 5000);   // 감시가 고르기를 기다리는 동안 바로 뜨게(이 PC 서버라 가벼움)
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) holdCheck(); });
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) alive(); });
  window.addEventListener('online', alive);
  window.addEventListener('focus', alive);
  window.addEventListener('pagehide', function(){
    try { navigator.sendBeacon('/api/bye', JSON.stringify({ id: pageId })); } catch(x){}
  });
})();

/* ── Claude 채팅(2026-12-17): 우측 하단 버튼(길잡이 별) → 채팅창. 찾기 · 안내만 한다(아무것도 바꾸지 않음).
   1) 빠른 찾기(화면 안, AI 없음): 「12월 setting 수정」 같은 달 · 메뉴 → 변경 이력 건수 + [변경 이력에서 보기](?menu= &month=),
      페이지 이름(사용량 · 회의록 · 정책서 …) → 그 페이지로.
   2) 못 알아들은 말만 POST /api/assist(이 PC의 Claude, 몇 초 · 사용량 듦).
   Figma Workbench(작업 화면이 넓게 필요) · 로그인 · 불러오는 중 · 다른 페이지 안에 끼운 보기(iframe)에서는 띄우지 않는다 ── */
(function(){
  if (location.protocol === 'file:' || window.top !== window) return;
  var here = (location.pathname.split('/').pop() || 'Home.html');
  if (/^(Figma_Workbench|Login|Loading)\.html$/i.test(here) || !document.querySelector('.appnav')) return;
  var STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3.5 20.5c3-1 5.5-3.2 7.4-6.4" stroke-dasharray="0.1 3.2"/><path d="M15.5 3.5c.4 3.1 2 4.7 5 5-3 .4-4.6 2-5 5-.4-3-2-4.6-5-5 3-.3 4.6-1.9 5-5z" fill="currentColor" stroke="none"/></svg>';
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var box = document.createElement('div'); box.className = 'cl-chat'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Claude');
  box.innerHTML = '<div class="cl-hd"><span class="cl-ico">' + STAR + '</span><b>Claude</b><span class="cl-sub">찾기 · 안내</span><button type="button" class="cl-x" aria-label="닫기">×</button></div>' +
    '<div class="cl-log" aria-live="polite"><div class="cl-m cl-bot">무엇을 찾을까요?<br>「12월 setting 수정 내역」처럼 달 · 메뉴로 변경 이력을 찾거나, 기능이 어디 있는지 물어보세요.</div></div>' +
    '<div class="cl-sug"><button type="button">이번 달 수정 내역</button><button type="button">회의록은 어디서 봐?</button><button type="button">요청은 어떻게 등록해?</button></div>' +
    '<form class="cl-in"><input type="text" aria-label="Claude에게 묻기" maxlength="500"><button type="submit">보내기</button></form>';
  var fab = document.createElement('button'); fab.type = 'button'; fab.className = 'cl-fab'; fab.innerHTML = STAR;
  fab.setAttribute('aria-label', 'Claude에게 묻기'); fab.setAttribute('aria-expanded', 'false'); fab.title = 'Claude에게 묻기 (찾기 · 안내)';
  document.body.appendChild(box); document.body.appendChild(fab);
  var log = box.querySelector('.cl-log'), inp = box.querySelector('input');
  function toggle(open){ box.hidden = !open; fab.setAttribute('aria-expanded', String(open)); if (open) inp.focus(); }
  fab.onclick = function(){ toggle(box.hidden); };
  box.querySelector('.cl-x').onclick = function(){ toggle(false); fab.focus(); };
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !box.hidden) { toggle(false); fab.focus(); } });
  function add(cls, html){ var d = document.createElement('div'); d.className = 'cl-m ' + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function links(ls){ return ls && ls.length ? '<div class="cl-go">' + ls.map(function(l){ return '<a href="' + esc(l.href) + '">' + esc(l.label) + '</a>'; }).join('') + '</div>' : ''; }

  /* 빠른 찾기 */
  var MENU_KO = { '설정': 'setting', '세팅': 'setting', '재고': 'inventory', '인벤토리': 'inventory', '런': 'run', '실행': 'run', '로그인': 'login', '프로필': 'profile', '대시보드': 'dashboard', '장비': 'instrument', '기기': 'instrument', '이벤트': 'event-history', '정보': 'information', '퀵스타트': 'quick-start', '테스트': 'test-management', '샘플': 'sample-tracking', '통계': 'statistical-analysis' };
  var PAGE_KW = [
    [/사용량|비용|토큰/, '사용량 통계', 'Usage_Stats.html'], [/회의록/, '회의록', 'Work.html?tab=minutes'], [/일정|시트/, '일정/작업', 'Work.html?tab=schedule'],
    [/정책서/, 'UX 문서 › 정책서', 'Common_UX_Guide.html?doc=policy'], [/화면\s*정의서/, 'UX 문서 › 화면 정의서', 'Common_UX_Guide.html?doc=spec'], [/작업\s*규칙/, 'UX 문서 › 작업규칙', 'Common_UX_Guide.html?doc=rule'],
    [/기준\s*데이터/, 'UX 문서 › 기준데이터', 'Common_UX_Guide.html?doc=data'], [/ux\s*가이드/i, 'UX 문서 › UX가이드', 'Common_UX_Guide.html?doc=guide'], [/감시/, '감시 상태', 'Agents.html'],
    [/프로토타입/, '프로토타입', 'Prototypes.html'], [/계정|권한|비밀번호/, '계정 관리', 'Accounts.html'], [/진척|관리\s*메뉴|팀\s*현황/, '관리', 'Projects.html'], [/변경\s*이력|작업\s*이력/, '변경 이력', 'Change_History.html']
  ];
  var hist = null;
  function getHist(){ return hist || (hist = fetch('/api/history', { cache: 'no-store' }).then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ hist = null; return {}; })); }
  function menuOf(H, frame){
    var f = String(frame || '').split('/')[0].trim(), S = H.screens || {}, k = S[f] != null ? f : '';
    if (!k) Object.keys(S).forEach(function(id){ if (f.indexOf(id + '-') === 0 && id.length > k.length) k = id; });
    return k ? (H.screenMenu || {})[k] || '' : '';
  }
  function monthOf(t){
    var now = new Date(), y = now.getFullYear(), m = 0;
    if (/이번\s*달/.test(t)) m = now.getMonth() + 1;
    else if (/지난\s*달/.test(t)) { m = now.getMonth(); if (!m) { m = 12; y--; } }
    else { var x = /(?:(\d{4})\s*년\s*)?(\d{1,2})\s*월/.exec(t); if (x && +x[2] >= 1 && +x[2] <= 12) { m = +x[2]; y = x[1] ? +x[1] : (m > now.getMonth() + 1 ? y - 1 : y); } }
    return m ? y + '-' + (m < 10 ? '0' : '') + m : '';
  }
  /* 빠른 찾기 답(2026-12-18 다시 봄): 숫자는 「지금 보는 팀 · 그 달 변경 이력 전체(요청 + 채팅 작업)」이고, 목록은 그중 기록이 많은 화면 3개다.
     예전 답은 기준을 말하지 않아 「전체 531건인데 목록 3개를 더하면 42건」처럼 보였다. 답에 기준 · 나눔(요청 · 채팅 작업 · 화면 없는 기록)을 함께 적는다.
     부르는 조건: 이력 말(수정 · 변경 · 이력 · 내역 · 고친 · 바꾼)이 있고 달이나 메뉴가 있을 때, 또는 메뉴 + 달. 달만 있는 다른 질문(「12월 회의록 어디서 봐?」)은 페이지 찾기로.
     메뉴 이름은 낱말로만 맞춘다(「그런」 속 「런」 · 「running」 속 「run」을 메뉴로 보던 것) */
  function word(t, w){ return new RegExp('(^|[^0-9A-Za-z가-힣]|월)' + w.replace(/[-]/g, '\\-') + '(?=$|[^0-9A-Za-z가-힣]|메뉴|화면|수정|변경|내역|이력|에서|에|의|은|는|을|를|이|가|도)', 'i').test(t); }
  function quick(t){
    var mon = monthOf(t), histy = /수정|변경|이력|내역|고친|바꾼/.test(t);
    return getHist().then(function(H){
      var menu = '';
      (H.menuOrder || []).forEach(function(x){ if (word(t, x) && x.length > menu.length) menu = x; });
      if (!menu) Object.keys(MENU_KO).forEach(function(k){ if (word(t, k)) menu = MENU_KO[k]; });
      if (menu && !(H.menuOrder || []).length) menu = '';
      if ((histy && (mon || menu)) || (mon && menu)) {
        var rows = (H.items || []).filter(function(e){ return (!mon || String(e.at || '').slice(0, 7) === mon) && (!menu || menuOf(H, e.frame) === menu); });
        var req = rows.filter(function(e){ return e.kind === 'request'; }), work = rows.length - req.length;
        var reqDone = req.filter(function(e){ return e.status === '완료'; }).length;
        var by = {}, noScr = 0; rows.forEach(function(e){ var f = String(e.frame || '').split('/')[0].trim(); if (f) by[f] = (by[f] || 0) + 1; else noScr++; });
        var top = Object.keys(by).sort(function(a, b){ return by[b] - by[a] || a.localeCompare(b); }).slice(0, 3);
        var tm = (window.WB_ME && (window.WB_ME.teams || []).filter(function(x){ return x.id === H.team; })[0] || {}).name || String(H.team || '').toUpperCase();
        var label = (mon ? (mon.slice(0, 4) !== String(new Date().getFullYear()) ? mon.slice(0, 4) + '년 ' : '') + (+mon.slice(5)) + '월 ' : '') + (menu ? menu + ' 메뉴' : '');
        var q = [menu ? 'menu=' + encodeURIComponent(menu) : '', mon ? 'month=' + mon : ''].filter(Boolean).join('&');
        var parts = [];
        if (req.length) parts.push('요청 ' + req.length + '건' + (req.length !== reqDone ? '(완료 ' + reqDone + ' · 아직 ' + (req.length - reqDone) + ')' : ''));
        if (work) parts.push('채팅으로 바로 고친 작업 ' + work + '건');
        return { html: '<span class="cl-tag cl-fast">빠른 찾기</span>' + esc(tm) + ' 팀 ' + esc(label ? label + ' ' : '') + '변경 이력은 <b>' + rows.length + '건</b>입니다.' +
          (parts.length ? '<br>' + esc(parts.join(' · ')) : '') +
          (top.length ? '<br>기록이 많은 화면 ' + top.length + '개' + (noScr ? ' (화면 하나가 아닌 페이지 단위 기록 ' + noScr + '건은 빼고 셈)' : '') + ':<ul>' + top.map(function(f){ return '<li>' + esc(f) + ' ' + by[f] + '건</li>'; }).join('') + '</ul>' : '') +
          links([{ label: '변경 이력에서 보기', href: 'Change_History.html' + (q ? '?' + q : '') }]) };
      }
      var hit = PAGE_KW.filter(function(p){ return p[0].test(t); });
      if (hit.length === 1 && /어디|열어|가고|보고|봐|찾|이동|메뉴|페이지/.test(t)) return { html: '<span class="cl-tag cl-fast">빠른 찾기</span>「' + esc(hit[0][1]) + '」에서 볼 수 있어요.' + links([{ label: hit[0][1] + ' 열기', href: hit[0][2] }]) };
      return null;
    });
  }
  var busy = false;
  function ask(t){
    if (busy) return; t = String(t || '').trim(); if (!t) return;
    add('cl-me', esc(t));
    quick(t).then(function(r){
      if (r) { add('cl-bot', r.html); return; }
      busy = true; var w = add('cl-bot', '<span class="cl-dots" aria-label="답을 기다리는 중"><i></i><i></i><i></i></span>');
      fetch('/api/assist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: t, from: here }) })
        .then(function(r){ return r.json().then(function(j){ if (!r.ok) throw new Error(j.error || '답을 받지 못했습니다.'); return j; }); })
        .then(function(j){ w.innerHTML = (j.ai ? '<span class="cl-tag cl-ai">AI 답</span>' : '') + esc(j.answer).replace(/\n/g, '<br>') + links(j.links); })
        .catch(function(e){ w.innerHTML = '<span class="cl-err">' + esc(e.message || '답을 받지 못했습니다.') + '</span>'; })
        .then(function(){ busy = false; log.scrollTop = log.scrollHeight; });
    });
  }
  box.querySelector('form').onsubmit = function(e){ e.preventDefault(); var t = inp.value; inp.value = ''; ask(t); };
  box.querySelector('.cl-sug').onclick = function(e){ var b = e.target.closest('button'); if (b) ask(b.textContent); };
})();
