/* Трасса М-96: кинохроника на главной, кнопки между заездами, судьбы героев из облаков */
(function(){
  if (window.__bjTrassa) return; window.__bjTrassa = true;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = [
  /* --- кинохроника --- */
  '#bj-reel{max-width:760px;margin:0 auto;padding:26px 16px 30px;user-select:none;-webkit-user-select:none}',
  '#bj-reel .film{position:relative;background:#0b0a08;padding:12px 34px;border-radius:4px;box-shadow:0 14px 40px rgba(0,0,0,.6)}',
  '#bj-reel .film:before,#bj-reel .film:after{content:"";position:absolute;top:0;bottom:0;width:14px;background:repeating-linear-gradient(180deg,transparent 0 9px,#d9d2bf 9px 21px,transparent 21px 30px);opacity:.8;border-radius:2px}',
  '#bj-reel .film:before{left:10px}#bj-reel .film:after{right:10px}',
  '#bj-reel .frame{position:relative;aspect-ratio:4/3;overflow:hidden;background:#000;cursor:pointer;animation:bjFlick 3.5s steps(1) infinite}',
  '@keyframes bjFlick{0%{filter:brightness(1)}7%{filter:brightness(.88)}8%{filter:brightness(1.06)}40%{filter:brightness(.95)}41%{filter:brightness(1)}73%{filter:brightness(1.08)}74%{filter:brightness(.97)}}',
  '#bj-reel .f{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;filter:sepia(.22) contrast(1.08) saturate(.85);transition:opacity .12s}',
  '#bj-reel .f.on{opacity:1;animation:bjJit .45s steps(3) 1}',
  '@keyframes bjJit{0%{transform:translate(0,-6px) scale(1.02)}33%{transform:translate(2px,3px)}66%{transform:translate(-1px,-1px)}100%{transform:none}}',
  '#bj-reel canvas{position:absolute;inset:0;width:100%;height:100%;opacity:.07;mix-blend-mode:overlay;pointer-events:none;image-rendering:pixelated}',
  '#bj-reel .scr{position:absolute;top:0;bottom:0;width:1px;background:rgba(255,255,240,.35);left:30%;pointer-events:none;animation:bjScr 2.7s linear infinite}',
  '#bj-reel .scr+.scr{left:71%;animation-duration:4.1s;animation-delay:-1.3s;background:rgba(0,0,0,.4)}',
  '@keyframes bjScr{0%,100%{transform:translateX(0);opacity:0}10%{opacity:1}50%{transform:translateX(14px)}60%{opacity:0}}',
  '#bj-reel .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.75) 100%)}',
  '#bj-reel .flash{position:absolute;inset:0;background:#fffbe9;opacity:0;pointer-events:none}',
  '#bj-reel .flash.go{animation:bjFl .22s ease-out 1}@keyframes bjFl{0%{opacity:.85}100%{opacity:0}}',
  '#bj-reel .cnt{display:none!important;position:absolute;left:12px;top:10px;font:400 13px/1 "Courier New",monospace;letter-spacing:.12em;color:#f3ead0;text-shadow:0 0 4px #000;pointer-events:none}',
  '#bj-reel .ctl{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:14px}',
  '#bj-reel .ctl button.ar{width:40px;height:40px;border-radius:50%;border:1px solid #555;background:#141210;color:#eee;font:400 24px/1 Arial,sans-serif;cursor:pointer;padding:0 0 3px}',
  '#bj-reel .dots{display:flex;gap:8px}#bj-reel .dots button{width:9px;height:9px;border-radius:50%;border:0;padding:0;background:#555;cursor:pointer}#bj-reel .dots button.on{background:#f3ead0}',
  '@media(max-width:600px){#bj-reel{padding:16px 6px 20px}#bj-reel .film{padding:8px 24px}#bj-reel .film:before{left:6px}#bj-reel .film:after{right:6px}#bj-reel .film:before,#bj-reel .film:after{width:11px}}',
  /* --- кнопки между заездами --- */
  '.bj-rnav{display:flex;align-items:stretch;justify-content:center;gap:10px;flex-wrap:wrap;max-width:900px;margin:0 auto;padding:10px 16px}',
  '.bj-rnav a{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 14px;border-radius:6px;background:#1b1b1b;color:#fff!important;text-decoration:none;font:400 16px/1.2 Oswald,Arial,sans-serif;text-align:center;border:1px solid #333;transition:background .2s}',
  '.bj-rnav a:hover,.bj-rnav a:focus-visible{background:#333}',
  '.bj-rnav a small{font-size:12px;opacity:.7;letter-spacing:.06em;text-transform:uppercase}',
  '.bj-rnav a.all{flex:0 0 auto;background:#fff;color:#111!important;border-color:#1b1b1b}.bj-rnav a.all:hover{background:#ddd}',
  '.bj-rnav .ph{flex:1 1 0}',
  '@media(max-width:520px){.bj-rnav a{font-size:14px;padding:9px 8px}.bj-rnav a.all{order:-1;flex:1 1 100%}}',
  /* --- судьбы из облаков --- */
  '.bj-fate{position:relative;margin:26px 0;padding:4px 0}',
  '.bj-fate .body{position:relative;z-index:1;padding:18px 22px;border-radius:26px;background:rgba(255,255,255,.82);box-shadow:0 0 34px 18px rgba(255,255,255,.6);transition:opacity 1s ease .25s,transform 1.2s cubic-bezier(.2,.7,.2,1) .15s,filter 1s ease .25s}',
  '.bj-fate .body p{margin:0 0 .5em!important}.bj-fate .body p:last-child{margin-bottom:0!important}',
  '.bj-fate .puff{position:absolute;z-index:2;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,rgba(255,255,255,.97) 0,rgba(255,255,255,.9) 35%,rgba(255,255,255,.55) 65%,rgba(255,255,255,0) 100%);filter:blur(5px);transition:transform 2s cubic-bezier(.2,.7,.2,1),opacity 1.7s ease}',
  '.bj-on .bj-fate:not(.in) .body{opacity:0;transform:translateY(50px) scale(.97);filter:blur(6px)}',
  '.bj-fate.in .puff{opacity:0}',
  '@media(prefers-reduced-motion:reduce){#bj-reel .frame,#bj-reel .f.on,#bj-reel .scr{animation:none!important}.bj-fate .puff{display:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'bj-trassa-css'; st.textContent = css; document.head.appendChild(st);

  /* ===== кинохроника ===== */
  function reel(){
    var r = document.getElementById('bj-reel'); if (!r) return;
    var fr = r.querySelector('.frame'), imgs = [].slice.call(r.querySelectorAll('.f')), n = imgs.length, i = 0, t = 0, vis = false;
    var cnt = r.querySelector('.cnt'), fl = r.querySelector('.flash'), dots = r.querySelector('.dots');
    dots.innerHTML = imgs.map(function(_, k){ return '<button type="button" aria-label="Кадр ' + (k + 1) + '"></button>'; }).join('');
    var db = [].slice.call(dots.children);
    function set(k){ i = (k + n) % n; imgs.forEach(function(im, j){ im.classList.toggle('on', j === i); }); db.forEach(function(b, j){ b.classList.toggle('on', j === i); });
      cnt.textContent = 'ХРОНИКА · ' + ('0' + (i + 1)).slice(-2) + '/' + ('0' + n).slice(-2);
      if (!still) { fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); } }
    function plan(){ clearTimeout(t); if (vis && !still) t = setTimeout(function(){ set(i + 1); plan(); }, 1300); }
    fr.addEventListener('click', function(){ set(i + 1); plan(); });
    r.querySelector('.pv').addEventListener('click', function(){ set(i - 1); plan(); });
    r.querySelector('.nx').addEventListener('click', function(){ set(i + 1); plan(); });
    dots.addEventListener('click', function(e){ var b = e.target.closest('button'); if (b) { set(db.indexOf(b)); plan(); } });
    var sx = null; fr.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive: true});
    fr.addEventListener('touchend', function(e){ if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) { e.preventDefault(); set(i + (dx < 0 ? 1 : -1)); plan(); } });
    set(0);
    // зерно плёнки
    var cv = r.querySelector('canvas'), cx = cv.getContext('2d'), raf = 0, last = 0; cv.width = 160; cv.height = 120; var id = cx.createImageData(160, 120);
    function grain(ts){ if (!vis) return; raf = requestAnimationFrame(grain); if (ts - last < 70) return; last = ts; var d = id.data;
      for (var p = 0; p < d.length; p += 4) { var v = Math.random() * 255 | 0; d[p] = d[p + 1] = d[p + 2] = v; d[p + 3] = 255; } cx.putImageData(id, 0, 0); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ vis = es[0].isIntersecting; if (vis && !still) { cancelAnimationFrame(raf); raf = requestAnimationFrame(grain); } plan(); }, {threshold: .35}).observe(r);
    else { vis = true; plan(); }
  }

  /* ===== кнопки между заездами ===== */
  function rnav(){
    var m = /заезд-(\d+)/.exec(decodeURIComponent(location.pathname)); if (!m) return;
    var k = +m[1], MAX = 5, back = null;
    [].slice.call(document.querySelectorAll('section')).forEach(function(s){ if (/Назад к другим заездам/.test(s.textContent)) back = s; });
    if (!back) return;
    function lnk(j, dir){ if (j < 0 || j > MAX) return '<span class="ph"></span>';
      return '<a href="../заезд-' + j + '/"><small>' + (dir < 0 ? '← предыдущий' : 'следующий →') + '</small>Заезд ' + j + '</a>'; }
    var nav = document.createElement('nav'); nav.className = 'bj-rnav'; nav.setAttribute('aria-label', 'Заезды');
    nav.innerHTML = lnk(k - 1, -1) + '<a class="all" href="../"><small>трасса</small>Все заезды</a>' + lnk(k + 1, 1);
    var box = back.querySelector('.mYVXT') || back; box.innerHTML = ''; box.appendChild(nav);
  }

  /* ===== судьбы героев из облаков ===== */
  function fates(){
    if (!/заезд-\d/.test(decodeURIComponent(location.pathname))) return;
    var secs = [].slice.call(document.querySelectorAll('section.cJgDec.nyKByd')).filter(function(s){ return /[—-]\s*(ты|тебя|тебе)(?![а-яё])/i.test(s.textContent); });
    var sec = secs[secs.length - 1]; if (!sec) return;
    var start = /^\s*(⭐|★)?\s*[^—\-.!?]{2,40}\s[—-]\s/;
    [].slice.call(sec.querySelectorAll('.tyJCtd')).forEach(function(box){
      ps = [].slice.call(box.querySelectorAll(':scope > p'));
      if (!ps.length) return;
      var groups = [], g = null;
      ps.forEach(function(p){ var tx = p.textContent.trim(); if (!tx) { if (g) g.push(p); return; }
        if (!g || start.test(tx)) { g = []; groups.push(g); } g.push(p); });
      groups.forEach(function(gr){
        var w = document.createElement('div'); w.className = 'bj-fate';
        var b = document.createElement('div'); b.className = 'body'; w.appendChild(b);
        gr[0].parentNode.insertBefore(w, gr[0]); gr.forEach(function(p){ b.appendChild(p); });
        if (!still) for (var q = 0; q < 14; q++) { var pf = document.createElement('span'); pf.className = 'puff';
          var sz = 150 + Math.random() * 150, x = (q % 7) / 6 * 100 + (Math.random() * 10 - 5), y = (q < 7 ? 25 : 70) + Math.random() * 20 - 10;
          pf.style.cssText = 'width:' + sz + 'px;height:' + sz * .8 + 'px;left:calc(' + x + '% - ' + sz / 2 + 'px);top:calc(' + y + '% - ' + sz * .4 + 'px)';
          pf.dataset.dx = ((x - 50) * 6 + (Math.random() * 100 - 50)) | 0; pf.dataset.dy = (q < 7 ? -1 : 1) * (40 + Math.random() * 60) | 0; w.appendChild(pf); }
      });
    });
    // светлый текст на белом облаке не читается — делаем его чёрным (цветные имена не трогаем)
    [].slice.call(sec.querySelectorAll('.bj-fate .body, .bj-fate .body *')).forEach(function(e){ var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(getComputedStyle(e).color); if (m && +m[1] > 200 && +m[2] > 200 && +m[3] > 200) e.style.setProperty('color', '#111', 'important'); });
    /* облака не должны раздвигать страницу вбок (на телефоне появлялась белая полоса) */
    sec.style.overflowX = 'hidden'; sec.style.overflowX = 'clip';
    var all = [].slice.call(sec.querySelectorAll('.bj-fate'));
    function open(w){ w.classList.add('in'); [].slice.call(w.querySelectorAll('.puff')).forEach(function(pf){ pf.style.transform = 'translate(' + pf.dataset.dx + 'px,' + pf.dataset.dy + 'px) scale(1.6)'; }); }
    if (still || !('IntersectionObserver' in window)) { all.forEach(open); return; }
    document.documentElement.classList.add('bj-on');
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { open(e.target); io.unobserve(e.target); } }); }, {threshold: .3, rootMargin: '0px 0px -8% 0px'});
    all.forEach(function(w){ io.observe(w); });
    // страховка: если наблюдатель не сработал, через 2 с после прокрутки до блока всё равно показываем
    addEventListener('scroll', function chk(){ all.forEach(function(w){ var r = w.getBoundingClientRect(); if (r.top < innerHeight * .6 && !w.classList.contains('in')) setTimeout(function(){ open(w); }, 2000); }); }, {passive: true});
  }

  function run(){ reel(); rnav(); fates(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
