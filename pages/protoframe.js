/* 프로토타입을 샌드박스 iframe으로 열기(2026-12-17 보안 점검 F5)
   깃으로 들어온 프로토타입의 스크립트가 Workbench(같은 PC 로그인) 권한으로 API를 읽지 못하게, 프로토타입은 sandbox="allow-scripts"(따로 된 출처)로 연다.
   그러면 프로토타입이 자기 화면 파일(screens/…)을 fetch로 못 읽어 → 이 파일이 끼워 넣는 작은 스크립트가 fetch를 부모(이 화면)에 부탁하고,
   부모는 그 프로토타입 폴더 안 파일만 대신 읽어 돌려준다. localStorage는 프로토타입 안에서만 쓰는 메모리 저장소로 바꾼다.
   쓰는 곳: Prototype.html(가운데 화면) · ProtoView.html(새 창) */
(function(){
  var frames = [];   // { win, dir }
  function shim(hash){
    return '<script>(function(){' +
      'var seq=0,wait={},raw=window.fetch;' +
      'window.fetch=function(u,o){var s=String(u&&u.url||u);if(/^(data|blob):/i.test(s))return raw.apply(this,arguments);' +
      'var id=++seq;return new Promise(function(ok,no){wait[id]=[ok,no];parent.postMessage({type:"proto-fetch",id:id,url:s},"*");});};' +
      'addEventListener("message",function(e){var m=e.data;if(e.source!==parent||!m||m.type!=="proto-fetch-r")return;var w=wait[m.id];if(!w)return;delete wait[m.id];' +
      'if(m.error)w[1](new TypeError(m.error));else w[0](new Response(m.body,{status:m.status,headers:{"Content-Type":m.ctype||"text/plain"}}));});' +
      'var mem={},st={getItem:function(k){return Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null},setItem:function(k,v){mem[k]=String(v)},removeItem:function(k){delete mem[k]},clear:function(){mem={}},key:function(i){return Object.keys(mem)[i]||null}};' +
      'Object.defineProperty(st,"length",{get:function(){return Object.keys(mem).length}});' +
      'try{Object.defineProperty(window,"localStorage",{value:st,configurable:true})}catch(e){}' +
      'try{Object.defineProperty(window,"sessionStorage",{value:st,configurable:true})}catch(e){}' +
      (hash ? 'try{history.replaceState(null,"",' + JSON.stringify('#' + hash) + ')}catch(e){try{location.hash=' + JSON.stringify(hash) + '}catch(x){}}' : '') +
      '})();<\/script>';
  }
  /* frame: iframe, dir: 'prototypes/x' 또는 '.history/prototypes/x', entry: index.html, hash: 's=1-2' */
  function load(frame, dir, entry, hash){
    dir = String(dir || '').replace(/^\/+|\/+$/g, '');
    var base = location.origin + '/' + dir.split('/').map(encodeURIComponent).join('/') + '/';
    return fetch(base + encodeURIComponent(entry || 'index.html') + '?r=' + Date.now(), { cache: 'no-store' }).then(function(r){
      if (!r.ok) throw new Error('프로토타입을 읽지 못했습니다(' + r.status + ')');
      return r.text();
    }).then(function(html){
      var head = '<base href="' + base.replace(/"/g, '&quot;') + '">' + shim(hash);
      html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function(m){ return m + head; }) : head + html;
      frame.setAttribute('sandbox', 'allow-scripts');
      frames = frames.filter(function(f){ return f.frame !== frame; });
      frames.push({ frame: frame, dir: dir });
      frame.srcdoc = html;
    });
  }
  window.addEventListener('message', function(e){
    var m = e.data; if (!m || m.type !== 'proto-fetch') return;
    var f = frames.filter(function(x){ return x.frame.contentWindow === e.source; })[0]; if (!f) return;
    var reply = function(o){ try { e.source.postMessage(Object.assign({ type: 'proto-fetch-r', id: m.id }, o), '*'); } catch (x) {} };
    var u; try { u = new URL(String(m.url), location.origin + '/' + f.dir.split('/').map(encodeURIComponent).join('/') + '/'); } catch (x) { return reply({ error: 'bad url' }); }
    var pth = ''; try { pth = decodeURIComponent(u.pathname); } catch (x) {}
    // 그 프로토타입 폴더 안 파일만(다른 폴더 · API · 다른 사이트는 거절)
    if (u.origin !== location.origin || pth.indexOf('/' + f.dir + '/') !== 0 || /(^|\/)\.\.(\/|$)/.test(pth)) return reply({ error: '프로토타입 폴더 밖은 읽을 수 없습니다' });
    fetch(u.href, { cache: 'no-store' }).then(function(r){
      return r.text().then(function(t){ reply({ status: r.status, body: t, ctype: r.headers.get('Content-Type') || '' }); });
    }).catch(function(x){ reply({ error: String(x && x.message || x) }); });
  });
  window.WBProto = { load: load };
})();
