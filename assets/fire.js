/* Огненный финал: живой огонь вместо картинки, вспышка при появлении, искры.
   Разметка: <section data-fire> … </section> (Google Sites секция). */
(function(){
  if (window.__bjFire) return; window.__bjFire = true;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css =
  '[data-fire]{position:relative;overflow:hidden;background:#090302!important}' +
  '[data-fire] .IFuOkc{opacity:.0!important}' +
  '[data-fire] .bj-fire{position:absolute;left:-2%;right:-2%;bottom:-2%;width:104%;height:104%;z-index:0;display:block;filter:blur(3px) saturate(1.1) contrast(1.05)}' +
  '[data-fire]:after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(9,3,2,.85) 0,rgba(9,3,2,.35) 45%,rgba(9,3,2,0) 75%)}' +
  '[data-fire] .bj-fire-glow{position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(70% 55% at 50% 100%,rgba(255,120,20,.35),transparent 70%);animation:bjGlow 1.7s ease-in-out infinite alternate}' +
  '@keyframes bjGlow{from{opacity:.6}to{opacity:1}}' +
  '[data-fire] .mYVXT{position:relative;z-index:2}[data-fire] .bj-sparks{z-index:1}' +
  '[data-fire] .bj-flash{position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(circle at 50% 80%,#fff6d0 0,#ffb030 25%,#ff4a00 50%,rgba(120,10,0,0) 80%);opacity:0}' +
  '[data-fire] .bj-sparks{position:absolute;inset:0;z-index:1;pointer-events:none}' +
  '[data-fire] .bj-sparks i{position:absolute;bottom:-10px;width:3px;height:3px;border-radius:50%;background:#ffd27a;box-shadow:0 0 6px 2px #ff7a1a;animation:bjSpark var(--d) linear var(--dl) infinite;opacity:0}' +
  '@keyframes bjSpark{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(var(--x),-110vh);opacity:0}}' +
  /* состояния появления */
  '[data-fire].pre .mYVXT h1,[data-fire].pre .mYVXT h2,[data-fire].pre .mYVXT h3,[data-fire].pre .mYVXT p{opacity:0;transform:scale(2.4) rotate(-4deg);filter:blur(8px)}' +
  '[data-fire].pre img{opacity:0;transform:translateY(60px) scale(.94);filter:brightness(3) sepia(1) saturate(4) hue-rotate(-20deg) blur(6px)}' +
  '[data-fire].pre .bj-fire{opacity:0}' +
  '[data-fire] .mYVXT h1,[data-fire] .mYVXT h2,[data-fire] .mYVXT h3,[data-fire] .mYVXT p{transition:opacity .35s ease,transform .45s cubic-bezier(.2,1.6,.4,1),filter .4s ease}' +
  '[data-fire] img{transition:opacity 1s ease .55s,transform 1.2s cubic-bezier(.2,.8,.2,1) .55s,filter 1.4s ease .55s}' +
  '[data-fire] .bj-fire{transition:opacity .6s ease}' +
  '[data-fire].boom .bj-flash{animation:bjBoom 1.1s ease-out 1}' +
  '@keyframes bjBoom{0%{opacity:0}12%{opacity:1}100%{opacity:0}}' +
  '[data-fire].boom .mYVXT{animation:bjShake .5s .1s 1}' +
  '@keyframes bjShake{0%,100%{transform:none}20%{transform:translate(-6px,3px)}40%{transform:translate(5px,-4px)}60%{transform:translate(-3px,2px)}80%{transform:translate(2px,-1px)}}' +
  '[data-fire] .mYVXT h1 *,[data-fire] .mYVXT h2 *,[data-fire] .mYVXT h3 *{text-shadow:0 0 10px rgba(255,140,0,.9),0 0 26px rgba(255,60,0,.7)!important}' +
  '@media(prefers-reduced-motion:reduce){[data-fire] .bj-sparks,[data-fire] .bj-fire-glow{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function fire(sec){
    var cv = document.createElement('canvas'); cv.className = 'bj-fire'; cv.setAttribute('aria-hidden', 'true');
    var glow = document.createElement('div'); glow.className = 'bj-fire-glow';
    var fl = document.createElement('div'); fl.className = 'bj-flash';
    var sp = document.createElement('div'); sp.className = 'bj-sparks';
    sec.insertBefore(sp, sec.firstChild); sec.insertBefore(glow, sec.firstChild); sec.insertBefore(cv, sec.firstChild); sec.appendChild(fl);
    if (!still) for (var k = 0; k < 26; k++) { var e = document.createElement('i'); e.style.left = (Math.random() * 100) + '%';
      e.style.setProperty('--d', (3 + Math.random() * 4) + 's'); e.style.setProperty('--dl', (-Math.random() * 6) + 's'); e.style.setProperty('--x', (Math.random() * 120 - 60) + 'px'); sp.appendChild(e); }
    /* классический «огонь DOOM» в низком разрешении, растянутый на секцию */
    var W = 120, H = 80, cx = cv.getContext('2d'); cv.width = W; cv.height = H;
    var px = new Uint8Array(W * H), img = cx.createImageData(W, H), pal = [];
    for (var i = 0; i < 37; i++) { var t = i / 36; pal.push([Math.min(255, 30 + t * 420) | 0, Math.max(0, Math.min(255, (t - .38) * 380)) | 0, Math.max(0, Math.min(255, (t - .86) * 900)) | 0, Math.min(255, t * 900) | 0]); }
    var src = 36, vis = false, raf = 0, last = 0;
    function seed(v){ for (var x = 0; x < W; x++) px[(H - 1) * W + x] = v; }
    seed(src);
    function step(){
      for (var x = 0; x < W; x++) for (var y = 1; y < H; y++) { var i = y * W + x, p = px[i];
        if (!p) { px[i - W] = 0; continue; } var r = Math.random() * 3.3 | 0, d = i - r + 1; px[d - W] = Math.max(0, p - (r & 1) - (Math.random() < .22 ? 1 : 0)); }
      var d = img.data; for (var q = 0; q < px.length; q++) { var c = pal[px[q]]; d[q * 4] = c[0]; d[q * 4 + 1] = c[1]; d[q * 4 + 2] = c[2]; d[q * 4 + 3] = c[3]; }
      cx.putImageData(img, 0, 0);
    }
    function loop(ts){ if (!vis) return; raf = requestAnimationFrame(loop); if (ts - last < 45) return; last = ts; step(); }
    for (var w = 0; w < 90; w++) step();
    if (still) { return; }
    sec.classList.add('pre');
    var done = false;
    new IntersectionObserver(function(es){ vis = es[0].isIntersecting; if (vis) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
      if (!done && es[0].intersectionRatio > .3) { done = true; sec.classList.remove('pre'); sec.classList.add('boom'); setTimeout(function(){ sec.classList.remove('boom'); }, 1300); } } }, {threshold: [0, .3, .6]}).observe(sec);
    setTimeout(function(){ if (!done) { var r = sec.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { done = true; sec.classList.remove('pre'); } } }, 4000);
  }
  function run(){ [].slice.call(document.querySelectorAll('[data-fire]')).forEach(fire); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
