/* Мерцающие огоньки-боке. Использование: <div data-bokeh="40"></div> внутри блока с position:relative,
   или data-bokeh-fixed — слой на весь экран под содержимым. */
(function(){
  if (window.__bjBokeh) return; window.__bjBokeh = true;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css =
    '.bj-bokeh{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}' +
    '.bj-bokeh.fx{position:fixed;z-index:-5}' +
    '.bj-bokeh i{position:absolute;border-radius:50%;opacity:0;mix-blend-mode:screen;' +
      'background:radial-gradient(circle,rgba(var(--c),.55) 0,rgba(var(--c),.35) 52%,rgba(var(--c),.75) 64%,rgba(var(--c),.18) 70%,rgba(var(--c),0) 72%);' +
      'filter:blur(var(--bl));animation:bjBk var(--d) ease-in-out var(--dl) infinite alternate}' +
    '@keyframes bjBk{0%{opacity:var(--lo);transform:translate(0,0) scale(.92)}60%{opacity:var(--hi)}100%{opacity:var(--hi);transform:translate(var(--dx),var(--dy)) scale(1.06)}}' +
    '@media(prefers-reduced-motion:reduce){.bj-bokeh i{animation:none;opacity:.45}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var COLS = ['80,215,235','70,150,255','120,235,255','40,110,230','170,225,255','255,120,90','255,190,120','90,255,210'];
  var W = [5, 5, 4, 3, 3, 1, 1, 1];
  function pick(){ var t = 0, s = W.reduce(function(a, b){ return a + b; }), r = Math.random() * s; for (var i = 0; i < W.length; i++) { t += W[i]; if (r < t) return COLS[i]; } return COLS[0]; }
  function fill(box, n){
    for (var k = 0; k < n; k++) {
      var e = document.createElement('i'), sz = 14 + Math.pow(Math.random(), 1.7) * 120;
      e.style.cssText = 'width:' + sz + 'px;height:' + sz + 'px;left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;margin:-' + sz / 2 + 'px 0 0 -' + sz / 2 + 'px;' +
        '--c:' + pick() + ';--bl:' + (sz > 70 ? 3 + Math.random() * 4 : Math.random() * 2) + 'px;--d:' + (2.2 + Math.random() * 4.5) + 's;--dl:-' + (Math.random() * 6) + 's;' +
        '--lo:' + (0.05 + Math.random() * .15) + ';--hi:' + (0.45 + Math.random() * .5) + ';--dx:' + (Math.random() * 30 - 15) + 'px;--dy:' + (Math.random() * 24 - 12) + 'px';
      box.appendChild(e);
    }
  }
  function run(){
    [].slice.call(document.querySelectorAll('[data-bokeh]')).forEach(function(host){
      var n = +host.getAttribute('data-bokeh') || 30; if (innerWidth < 600) n = Math.round(n * .6);
      var box = document.createElement('div'); box.className = 'bj-bokeh' + (host.hasAttribute('data-bokeh-fixed') ? ' fx' : ''); box.setAttribute('aria-hidden', 'true');
      if (host.hasAttribute('data-bokeh-fixed')) document.body.appendChild(box); else host.insertBefore(box, host.firstChild);
      fill(box, still ? Math.round(n / 2) : n);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
