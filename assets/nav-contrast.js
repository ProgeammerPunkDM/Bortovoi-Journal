/* Меню навигации темнеет, когда под ним светлый фон (белый и близкие к нему оттенки).
   Работает на страницах Google Sites (nav.plFg0c), на главной и на «Законченных историях» (.nav). */
(function(){
  if (window.__bjNavContrast) return; window.__bjNavContrast = true;
  var THRESHOLD = 0.5;    // относительная яркость 0..1, выше — фон считается светлым
  var root = document.documentElement;
  var st = document.createElement('style');
  st.textContent =
    'nav.plFg0c a.bj-on-light,nav.plFg0c a.bj-on-light *,.nav ul a.bj-on-light{color:#111!important;text-shadow:none!important}' +
    'nav.plFg0c a.bj-on-light:hover,.nav ul a.bj-on-light:hover{background:rgba(0,0,0,.08)!important}' +
    '#s9iPrd.bj-on-light,.nav .burger.bj-on-light{color:#111!important;filter:none!important}' +
    'html.bj-hit *{pointer-events:auto!important}' +
    'nav.plFg0c a,#s9iPrd,.nav ul a,.nav .burger{transition:color .25s,text-shadow .25s,background-color .25s}';
  document.head.appendChild(st);

  function nav(){ return document.querySelector('nav.plFg0c') || document.querySelector('.nav'); }
  function header(){ var n = nav(); return (n && n.closest('header')) || n; }
  function parse(c){ var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null;
    var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat); return {r:p[0], g:p[1], b:p[2], a: p.length > 3 ? p[3] : 1}; }
  function lum(c){ function f(v){ v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
    return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); }
  var imgs = {};
  function imageLum(el, cs, x, y){
    var m = /url\(["']?([^"')]+)["']?\)/.exec(cs.backgroundImage); if (!m) return null;
    var url = new URL(m[1], location.href).href, e = imgs[url];
    if (!e) { e = imgs[url] = {ok: false}; var im = new Image();
      im.onload = function(){ try { var w = 96, h = Math.max(1, Math.round(96 * im.naturalHeight / im.naturalWidth)), cv = document.createElement('canvas');
        cv.width = w; cv.height = h; var cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, w, h);
        e.d = cx.getImageData(0, 0, w, h).data; e.w = w; e.h = h; e.iw = im.naturalWidth; e.ih = im.naturalHeight; e.ok = true; schedule(); } catch (err) {} };
      im.src = url; return null; }
    if (!e.ok) return null;
    var r = el.getBoundingClientRect(), s = cs.backgroundSize, sc;
    if (s === 'contain') sc = Math.min(r.width / e.iw, r.height / e.ih); else sc = Math.max(r.width / e.iw, r.height / e.ih);
    var dw = e.iw * sc, dh = e.ih * sc, ox = r.left + (r.width - dw) / 2, oy = r.top + (r.height - dh) / 2;
    var bp = cs.backgroundPosition.split(' '); if (bp[1] === '100%' || bp[1] === 'bottom') oy = r.top + r.height - dh; if (bp[1] === '0%' || bp[1] === 'top') oy = r.top;
    var u = (x - ox) / dw, v = (y - oy) / dh; if (u < 0 || u > 1 || v < 0 || v > 1) return null;
    var px = Math.floor(u * e.w), py = Math.floor(v * e.h), t = 0, n = 0;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -2; dx <= 2; dx++) { var qx = px + dx, qy = py + dy; if (qx < 0 || qy < 0 || qx >= e.w || qy >= e.h) continue;
      var i = (qy * e.w + qx) * 4; t += lum({r: e.d[i], g: e.d[i + 1], b: e.d[i + 2]}); n++; }
    return n ? t / n : null;
  }
  function gradLum(bi){   // только сплошные градиенты; узоры с прозрачными участками (звёзды, блики) пропускаем
    if (/transparent/.test(bi)) return null; var cs = bi.match(/rgba?\([^)]+\)/g); if (!cs) return null; var t = 0, n = 0;
    for (var i = 0; i < cs.length; i++) { var c = parse(cs[i]); if (!c || c.a < .9) return null; t += lum(c); n++; } return n ? t / n : null; }
  function bgAt(x, y, list){
    var hd = header();
    for (var k = 0; k < list.length; k++) {
      var el = list[k]; if (hd && hd.contains(el) && el !== document.body) continue;
      if (el.closest('button,[role=button]')) continue;
      if (el.closest('[data-nav-skip]')) continue;   // мелкие украшения с прозрачным фоном
      var sp = el.closest('[data-nav-split]');       // блок: сверху тёмный, ниже указанной доли высоты светлый (берег моря)
      if (sp) { var sr = sp.getBoundingClientRect(); return (y - sr.top) / sr.height > +sp.dataset.navSplit ? .8 : .1; }
      var es = getComputedStyle(el); if (es.visibility === 'hidden' || +es.opacity < .05) continue;
      if (el.tagName === 'IMG' || el.tagName === 'VIDEO' || el.tagName === 'CANVAS') return .3;   // фото — считаем тёмным
      var cs = es, pre = getComputedStyle(el, '::before');
      if (pre.content && pre.content !== 'none' && parseFloat(pre.width) >= el.clientWidth * .9 && parseFloat(pre.height) >= el.clientHeight * .9) { var pc = parse(pre.backgroundColor); if (pc && pc.a * (+pre.opacity) > .5) return lum(pc); }
      var c = parse(cs.backgroundColor), bi = cs.backgroundImage || 'none', photo = /url\((?!["']?data:)/.test(bi);
      if (photo) { var l = imageLum(el, cs, x, y); if (l !== null) return l; if (!(c && c.a > .5)) return .3; }
      if (c && c.a > .5) return lum(c);   // сплошной цвет (узоры и градиенты поверх него не считаем)
      if (bi !== 'none') { var g = gradLum(bi); if (g !== null) return g; }
    }
    var b = parse(getComputedStyle(document.body).backgroundColor); return b && b.a > .5 ? lum(b) : 1;
  }
  function check(){
    pending = false; var n = nav(); if (!n) return;
    var pts = [].slice.call(n.querySelectorAll('a')).concat([].slice.call(document.querySelectorAll('#s9iPrd,.nav .burger')));
    var todo = [];
    pts.forEach(function(a){
      var r = a.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < 0 || r.top > 120) return;
      if (a.classList.contains('bj-nav-cur')) return;
      if (a.tagName === 'A' && !a.classList.contains('bj-on-light')) { var bg = parse(getComputedStyle(a).backgroundColor); if (bg && bg.a > .5) { todo.push({a: a, cur: true}); return; } }   // активный пункт с собственной подложкой не трогаем
      todo.push({a: a, x: r.left + r.width / 2, y: r.top + r.height / 2});
    });
    // класс bj-hit пересчитывает стили всей страницы, поэтому включаем его один раз на все кнопки
    root.classList.add('bj-hit');
    todo.forEach(function(o){ if (!o.cur) o.list = document.elementsFromPoint(o.x, o.y); });
    root.classList.remove('bj-hit');
    todo.forEach(function(o){ if (!o.cur) o.light = bgAt(o.x, o.y, o.list) > THRESHOLD; });
    todo.forEach(function(o){ if (o.cur) o.a.classList.add('bj-nav-cur'); else o.a.classList.toggle('bj-on-light', o.light); });
  }
  // не чаще раза в 150 мс; последняя проверка всегда выполняется после остановки прокрутки
  var pending = false, lastRun = 0;
  function schedule(){ if (pending) return; pending = true;
    setTimeout(function(){ requestAnimationFrame(function(){ lastRun = Date.now(); check(); }); }, Math.max(0, 150 - (Date.now() - lastRun))); }
  addEventListener('scroll', schedule, {passive: true}); addEventListener('resize', schedule); addEventListener('load', schedule);
  document.addEventListener('click', function(){ setTimeout(schedule, 60); setTimeout(schedule, 500); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule); else schedule();
})();
/* поиск игр в меню */
(function(){ if (window.__bjSearchLoad) return; window.__bjSearchLoad = true;
  var me = [].slice.call(document.scripts).filter(function(s){ return /assets\/nav-contrast\.js/.test(s.src); })[0];
  if (!me) return; var s = document.createElement('script'); s.src = me.src.replace(/nav-contrast\.js(\?.*)?$/, 'search.js'); document.head.appendChild(s); })();
/* цвет панели браузера на телефоне */
(function(){ if (window.__bjThemeLoad) return; window.__bjThemeLoad = true;
  var me = [].slice.call(document.scripts).filter(function(s){ return /assets\/nav-contrast\.js/.test(s.src); })[0];
  if (!me) return; var s = document.createElement('script'); s.src = me.src.replace(/nav-contrast\.js(\?.*)?$/, 'theme-color.js'); document.head.appendChild(s); })();
