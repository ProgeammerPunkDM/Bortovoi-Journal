/* Живые сбои для страниц в стиле киберпанка:
   .bj-gl — битый текст, знаки которого время от времени подменяются;
   canvas.bj-noise — полосы цифровых помех;
   canvas.bj-sysfail — надпись SYSTEM FAILURE, которая рассыпается и собирается. */
(function(){
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. битый текст */
  var POOL = 'РСЃџЂЎЉЊЋЏђѓѕїјљњћќўЄЇІ�▒░▓█╬¤§¶¦µ±×÷ÐÑÃ';
  var els = [].slice.call(document.querySelectorAll('.bj-gl'));
  els.forEach(function(e){ e._o = e.textContent; });
  function tick(){
    var e = els[Math.floor(Math.random() * els.length)]; if (!e) return;
    var s = e._o.split(''), n = 1 + Math.floor(Math.random() * Math.max(2, s.length / (window.BJ_GL_FAST ? 8 : 25)));
    for (var k = 0; k < n; k++) { var i = Math.floor(Math.random() * s.length); if (/\S/.test(s[i])) s[i] = POOL[Math.floor(Math.random() * POOL.length)]; }
    e.textContent = s.join(''); if (Math.random() < .35) e.classList.add('bj-flick');
    setTimeout(function(){ e.textContent = e._o; e.classList.remove('bj-flick'); }, 70 + Math.random() * 220);
  }
  var FAST = !!window.BJ_GL_FAST;
  if (!still && els.length) (function loop(){ tick(); if (Math.random() < .5) tick(); if (FAST) { tick(); tick(); if (Math.random() < .6) tick(); } setTimeout(loop, FAST ? 20 + Math.random() * 70 : 50 + Math.random() * 200); })();

  /* 2. полосы помех */
  var PAL = {
    green: ['#00ff00','#00c400','#0b3d0b','#ff2a6d','#05d9e8','#ffffff','#1a1a1a','#7a00ff'],
    rgb:   ['#ff0040','#00e5ff','#ffffff','#2bff6a','#ffe600','#1a1a1a','#7a00ff','#ff7a00']
  };
  var cvs = [].slice.call(document.querySelectorAll('canvas.bj-noise'));
  function fit(c){ var r = c.getBoundingClientRect(); c.width = Math.max(40, Math.round(r.width / 2)); c.height = Math.max(8, Math.round(r.height / 2)); }
  cvs.forEach(function(c){ fit(c); c._burst = 0; });
  addEventListener('resize', function(){ cvs.forEach(fit); });
  function noise(c){
    var x = c.getContext('2d'), W = c.width, H = c.height, col = PAL[c.dataset.pal] || PAL.green;
    if (c._burst <= 0 && Math.random() < (window.BJ_GL_FAST ? .22 : .08)) c._burst = 3 + Math.floor(Math.random() * 12);
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    for (var s = 0; s < W * H * .012; s++) { x.fillStyle = Math.random() < .8 ? 'rgba(0,255,0,' + (.08 + Math.random() * .25) + ')' : 'rgba(255,255,255,.35)'; x.fillRect(Math.random() * W, Math.random() * H, 1, 1); }
    var n = c._burst > 0 ? 24 + Math.random() * 50 : 4 + Math.floor(Math.random() * 8);
    for (var i = 0; i < n; i++) {
      var bw = 2 + Math.random() * (c._burst > 0 ? W * .35 : W * .06), bh = 1 + Math.random() * (c._burst > 0 ? H * .5 : H * .2);
      var bx = Math.random() * W, by = Math.random() * H;
      x.globalAlpha = .35 + Math.random() * .65; x.fillStyle = col[Math.floor(Math.random() * col.length)]; x.fillRect(bx, by, bw, bh);
      if (Math.random() < .4) { x.fillStyle = '#000'; x.fillRect(bx + bw * .3, by, bw * .15, bh); }
    }
    x.globalAlpha = 1;
    if (c._burst > 0) { for (var j = 0; j < 4; j++) { var sy = Math.floor(Math.random() * H), sh = 1 + Math.floor(Math.random() * H / 3), dx = Math.floor((Math.random() - .5) * W * .2); try { x.drawImage(c, 0, sy, W, sh, dx, sy, W, sh); } catch (e) {} } c._burst--; }
  }

  /* 3. SYSTEM FAILURE */
  var sf = [].slice.call(document.querySelectorAll('canvas.bj-sysfail'));
  var GL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$<>/\\~';
  sf.forEach(function(c){
    c._t0 = performance.now();
    function fitS(){ var r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); c._d = d; }
    fitS(); addEventListener('resize', fitS);
    c._L = 'SYSTEM FAILURE'.split('').map(function(ch, i){ return {ch: ch, g: ch, y: 0, vy: 0, a: 1, ghosts: []}; });
  });
  function sysfail(c, now){
    var x = c.getContext('2d'), W = c.width, H = c.height, d = c._d;
    var fs = Math.min(W / 16.5, H / 4.2), cyc = 7200, t = (now - c._t0) % cyc;
    x.fillStyle = '#04060a'; x.fillRect(0, 0, W, H);
    x.font = '400 ' + fs + 'px "Press Start 2P", "Courier New", monospace'; x.textBaseline = 'middle';
    var L = c._L, cw = fs * .98, x0 = W / 2 - cw * L.length / 2, y0 = H * .42;
    // фазы: 0–2 c целая надпись (мерцает), 2–5 c буквы сбоят и осыпаются, 5–7.2 c снова собираются
    var ph = t < 2000 ? 0 : (t < 5000 ? 1 : 2), k = ph === 1 ? (t - 2000) / 3000 : (ph === 2 ? (t - 5000) / 2200 : 0);
    L.forEach(function(l, i){
      if (l.ch === ' ') return;
      if (ph === 0) { l.y = 0; l.a = 1; l.g = l.ch; l.ghosts.length = 0; }
      if (ph === 1) {
        if (Math.random() < .12 + k * .3) l.g = GL[Math.floor(Math.random() * GL.length)];
        if (Math.random() < .03 + k * .06 && l.ghosts.length < 6) l.ghosts.push({g: GL[Math.floor(Math.random() * GL.length)], dy: (0.6 + Math.random() * 2.6) * fs, a: .25 + Math.random() * .5});
        l.y += (Math.sin(i * 7.1 + t / 300) * .5 + k * 1.2) * d; l.a = 1 - k * .55;
      }
      if (ph === 2) { l.y *= .86; l.a = .45 + k * .55; if (Math.random() < .5 - k * .5) l.g = GL[Math.floor(Math.random() * GL.length)]; else l.g = l.ch; l.ghosts = l.ghosts.filter(function(){ return Math.random() > .06; }); }
      var px = x0 + i * cw, py = y0 + l.y;
      l.ghosts.forEach(function(gh){ x.fillStyle = 'rgba(57,225,214,' + gh.a * .55 + ')'; x.fillText(gh.g, px, y0 + gh.dy); });
      var fl = ph === 0 && Math.random() < .04 ? .35 : 1;
      x.fillStyle = 'rgba(255,0,80,' + .35 * l.a + ')'; x.fillText(l.g, px - 2 * d, py);
      x.fillStyle = 'rgba(0,229,255,' + .35 * l.a + ')'; x.fillText(l.g, px + 2 * d, py);
      x.shadowColor = 'rgba(57,225,214,.8)'; x.shadowBlur = 10 * d; x.fillStyle = 'rgba(57,225,214,' + l.a * fl + ')'; x.fillText(l.g, px, py); x.shadowBlur = 0;
    });
    // строки развёртки и случайный сдвиг полосы
    x.fillStyle = 'rgba(0,0,0,.25)'; for (var yy = 0; yy < H; yy += 3 * d) x.fillRect(0, yy, W, d);
    if (Math.random() < (ph === 1 ? .25 : .04)) { var sy = Math.random() * H, sh = H * (.03 + Math.random() * .1); try { x.drawImage(c, 0, sy, W, sh, (Math.random() - .5) * W * .08, sy, W, sh); } catch (e) {} }
  }

  var vis = new Set(), all = cvs.concat(sf);
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function(es){ es.forEach(function(e){ e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); }); }); all.forEach(function(c){ io.observe(c); }); }
  else all.forEach(function(c){ vis.add(c); });
  var last = 0;
  function frame(now){
    if (now - last > 50) { last = now; vis.forEach(function(c){ if (c.classList.contains('bj-sysfail')) sysfail(c, now); else noise(c); }); }
    requestAnimationFrame(frame);
  }
  if (still) { cvs.forEach(noise); sf.forEach(function(c){ sysfail(c, c._t0 + 500); }); }
  else requestAnimationFrame(frame);
})();
