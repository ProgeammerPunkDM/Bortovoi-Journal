/* Цвет панели браузера на телефоне = цвет фона страницы под ней (meta theme-color). */
(function(){
  if (window.__bjTheme) return; window.__bjTheme = true;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
  function rgba(c){ var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat); return {r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1}; }
  function hex(o){ return '#' + [o.r, o.g, o.b].map(function(v){ return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
  // первый цвет из градиента
  function gradColor(bg){ var m = bg && /gradient/.test(bg) && bg.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}\b/i); if (!m) return null; if (m[0][0] === '#') { var h = m[0].slice(1); if (h.length === 3) h = h.replace(/./g, '$&$&'); return {r: parseInt(h.slice(0,2),16), g: parseInt(h.slice(2,4),16), b: parseInt(h.slice(4,6),16), a: 1}; } return rgba(m[0]); }
  function own(el){
    var cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || +cs.opacity === 0) return null;
    var c = rgba(cs.backgroundColor); if (c && c.a >= .6) return c;
    var g = gradColor(cs.backgroundImage); if (g && g.a >= .6) return g;
    return null;
  }
  function skip(el){ // меню и кнопки сверху не считаем фоном
    return el.closest && el.closest('#s9iPrd, #yuynLe, .VLoccc, nav, header.BAp7d, #bj-sbtn, #bj-sov, .nav, button');
  }
  function pageBg(){
    var list = ['.M63kCb', 'body', 'html'];
    for (var i = 0; i < list.length; i++) { var el = document.querySelector(list[i]); if (el) { var c = own(el); if (c) return c; } }
    return null;
  }
  var last = '';
  function upd(){
    var c = null, els = document.elementsFromPoint ? document.elementsFromPoint(innerWidth / 2, 2) : [];
    for (var i = 0; i < els.length && !c; i++) {
      var el = els[i]; if (skip(el)) continue;
      c = own(el);
      if (!c) { var bi = getComputedStyle(el).backgroundImage; if ((bi && bi !== 'none' && !/gradient/.test(bi)) || el.tagName === 'IMG' || el.tagName === 'VIDEO' || el.tagName === 'CANVAS') break; } // картинка: берём фон страницы
    }
    c = c || pageBg() || {r: 0, g: 0, b: 0};
    var h = hex(c); if (h !== last) { last = h; meta.setAttribute('content', h); }
  }
  var t = 0; function req(){ if (!t) t = setTimeout(function(){ t = 0; upd(); }, 120); }
  addEventListener('scroll', req, {passive: true}); addEventListener('resize', req); addEventListener('load', function(){ upd(); setTimeout(upd, 800); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', upd); else upd();
})();
