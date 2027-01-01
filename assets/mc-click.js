/* Майнкрафт: щелчок при нажатии кнопок (меню партий, «Назад», «Главное меню», проигрыватель, форма отзывов).
   Подключение: <script src=".../assets/mc-click.js" defer></script>. Переход по ссылке чуть ждёт, чтобы щелчок успел прозвучать. */
(function(){
  var AC = window.AudioContext || window.webkitAudioContext, me = document.currentScript;
  if (!AC || !me || !window.fetch) return;
  var raw = null, buf = null, ctx = null;
  var BTN = '#bj-mc nav a,.UtePc .L7IXhc a,.UtePc .L7IXhc,#bj-song .pic,#bj-song-bar .pp,#bj-reviews .send,#bj-reviews .stars button';
  fetch(new URL('audio/mc-click.wav', me.src)).then(function(r){ if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function(b){ raw = b; }).catch(function(){});
  /* звук разрешён только после касания: готовим его на самом первом */
  function prep(){
    if (!raw || buf) { if (ctx && ctx.state !== 'running') ctx.resume(); return; }
    if (!ctx) ctx = new AC();
    if (ctx.state !== 'running') ctx.resume();
    var b = raw; raw = null;
    /* файл — обычный WAV (16 бит, моно): разбираем сами, это быстрее decodeAudioData и одинаково во всех браузерах */
    var v = new DataView(b), p = 12;
    while (p < v.byteLength - 8 && v.getUint32(p) !== 0x64617461) p += 8 + v.getUint32(p + 4, true);
    var n = Math.min(v.getUint32(p + 4, true), v.byteLength - p - 8) >> 1, out = ctx.createBuffer(1, n, v.getUint32(24, true)), ch = out.getChannelData(0);
    for (var i = 0; i < n; i++) ch[i] = v.getInt16(p + 8 + i * 2, true) / 32768;
    buf = out;
  }
  ['pointerdown', 'touchend', 'keydown'].forEach(function(e){ document.addEventListener(e, prep, {capture: true, passive: true}); });
  function play(){ var s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); s.start(); window.BJ_MC_CLICKS = (window.BJ_MC_CLICKS || 0) + 1; }
  function click(done){
    var t0 = Date.now(); prep();
    (function go(){
      if (buf && ctx.state === 'running') { play(); if (done) setTimeout(done, 130); }
      else if (Date.now() - t0 < 350) setTimeout(go, 15);
      else if (done) done();
    })();
  }
  /* выбор «Да / Нет» в отзыве */
  document.addEventListener('change', function(e){ if (e.target.matches && e.target.matches('#bj-reviews .seg input')) click(); });
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest(BTN); if (!b) return;
    var a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) { click(); return; }
    e.preventDefault(); click(function(){ location.href = a.href; });
  });
})();
