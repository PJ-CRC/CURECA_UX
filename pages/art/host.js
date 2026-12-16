/* Hairline 그림을 화면에 넣는 곳(2026-12-16). 홈 빈 상태(tray) · 불러오는 중 화면(plug).
   hairline-kernel.js 다음, 그림 파일(art/*.js) 앞에 넣는다. 그림 파일 끝의 hairline({...})이
   이 페이지에서 data-art="{그림 이름}"인 칸을 찾아 그린다. 칸이 없으면 아무것도 하지 않는다.
   색은 그림 엔진의 선 색 그대로, 판 채움만 놓인 카드 바탕(--hairline-plate)에 맞춘다(CSS에서).
   다크 모드: 앱이 data-theme을 정했으면 그것, 아니면 시스템 설정을 따른다. */
(function(){
  window.hairline = function(fig){
    var el = document.querySelector('[data-art="' + fig.name + '"]');
    if (!el || el.dataset.hairline) return;
    HL.inject(document);
    el.setAttribute('data-hairline', fig.name);
    el.setAttribute('role', 'img');
    if (el.dataset.label) el.setAttribute('aria-label', el.dataset.label);
    var root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
    var theme = function(){
      var t = root.getAttribute('data-theme');
      el.setAttribute('data-hairline-theme', t === 'dark' || (t !== 'light' && mq.matches) ? 'dark' : 'light');
    };
    theme();
    mq.addEventListener && mq.addEventListener('change', theme);
    new MutationObserver(theme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    var svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, el);
    var read = { textContent: '' };
    fig.mount({ stage: el, svg: svg, read: read }, fig.range[1]);
  };
})();
