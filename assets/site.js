
/* Замена скриптов Google Sites: верхнее меню, «More», выпадающие списки, мобильное меню */
(function(){
  // кнопки Google, которые без Google не работают (поиск, «Site actions»)
  var st = document.createElement('style');
  st.textContent = '[aria-label="Open search bar"],[aria-label="Site actions"]{display:none!important}' +
    /* меню навигации — единый шрифт Calibri (Carlito — его бесплатный двойник для телефонов) */
    'nav a,nav a *{font-family:Calibri,Carlito,"Segoe UI",Arial,sans-serif!important;font-weight:400!important}' +
    'nav.plFg0c a{text-shadow:0 1px 3px rgba(0,0,0,.45)}nav.plFg0c a.aJHbb{text-shadow:none}' +
    /* одинаковая полоса прокрутки на всех страницах — чтобы меню не сдвигалось */
    '::-webkit-scrollbar{height:16px;overflow:visible;width:16px} ::-webkit-scrollbar-button{height:0;width:0} ::-webkit-scrollbar-track{background-clip:padding-box;border:solid transparent;border-width:0 0 0 4px} ::-webkit-scrollbar-track:hover{background-color:rgba(0,0,0,0.05);box-shadow:inset 1px 0 0 rgba(0,0,0,.1)} ::-webkit-scrollbar-thumb{background-color:rgba(0,0,0,0.2);background-clip:padding-box;border:solid transparent;border-width:1px 1px 1px 6px;min-height:28px;padding:100px 0 0;box-shadow:inset 1px 1px 0 rgba(0,0,0,.1),inset 0 -1px 0 rgba(0,0,0,.07)} ::-webkit-scrollbar-thumb:hover{background-color:rgba(0,0,0,0.4);box-shadow:inset 1px 1px 1px rgba(0,0,0,.25)} ::-webkit-scrollbar-corner{background:transparent}';
  var fl = document.createElement('link'); fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Carlito:wght@400;700&display=block';
  document.head.appendChild(fl);
  document.head.appendChild(st);
  // стрелка «Scroll down» в шапке
  var sd = document.querySelector('[aria-label="Scroll down"]');
  if (sd) sd.addEventListener('click', function(){
    var hdr = document.querySelector('header'); var sec = hdr && hdr.nextElementSibling;
    window.scrollTo({top: sec ? sec.getBoundingClientRect().top + window.scrollY : window.innerHeight, behavior: 'smooth'});
  });
  // --- встроенные файлы с Google Диска ---
  document.querySelectorAll('iframe[data-src]').forEach(function(f){
    if (!f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
  });

  // --- сворачиваемый текст ---
  document.querySelectorAll('.qUO6Ue').forEach(function(box){
    box.querySelectorAll('[role="button"][aria-expanded]').forEach(function(btn){
      if (btn.closest('.qUO6Ue') !== box) return;
      btn.addEventListener('click', function(e){ e.stopPropagation(); box.classList.toggle('vhaaFf'); });
    });
  });

  // --- карусели изображений ---
  document.querySelectorAll('.mr3rhf').forEach(function(c){
    var slides = c.querySelectorAll('.nQBJnb'), caps = c.querySelectorAll('.dVFkob'), dots = c.querySelectorAll('.ZbQFKd');
    var holder = c.querySelector('.Ah1ayc'); if (holder) holder.classList.add('HSOwmd');
    var cur = 0, n = slides.length; if (!n) return;
    function show(i){
      cur = (i + n) % n;
      slides.forEach(function(s, k){ s.style.display = k === cur ? '' : 'none'; s.style.zIndex = ''; });
      caps.forEach(function(s, k){ s.style.display = k === cur ? '' : 'none'; });
      dots.forEach(function(s, k){ s.classList.toggle('CbiMKe', k === cur); });
    }
    show(0);
    var prev = c.querySelector('[aria-label="Previous"]'), next = c.querySelector('[aria-label="Next"]');
    if (prev) prev.addEventListener('click', function(e){ e.stopPropagation(); show(cur - 1); });
    if (next) next.addEventListener('click', function(e){ e.stopPropagation(); show(cur + 1); });
    dots.forEach(function(d, k){ d.style.cursor = 'pointer'; d.addEventListener('click', function(){ show(k); }); });
    var x0 = null;
    c.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive: true});
    c.addEventListener('touchend', function(e){ if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    if (c.getAttribute('data-autostart') === 'true' && n > 1)
      setInterval(function(){ show(cur + 1); }, Math.max(3000, +c.getAttribute('data-transitionspeed') || 5000));
  });

  // --- выпадающие подменю (и в верхнем меню, и в мобильном) ---
  function closeAll(except){
    document.querySelectorAll('.oGuwee[role="group"]').forEach(function(g){
      if (g !== except && !(except && g.contains(except)) && !g.closest('nav.JzO0Vc')) {
        g.style.display = 'none';
        var a = g.parentNode.querySelector('[aria-haspopup="true"]');
        if (a) a.setAttribute('aria-expanded','false');
      }
    });
  }
  document.querySelectorAll('nav [aria-haspopup="true"]').forEach(function(a){
    var li = a.closest('li'); if(!li) return;
    var grp = li.querySelector(':scope > [role="group"]'); if(!grp) return;
    function toggle(e){ e.preventDefault(); e.stopPropagation();
      var open = grp.style.display !== 'none';
      if (!open) closeAll(grp);
      grp.style.display = open ? 'none' : 'block';
      a.setAttribute('aria-expanded', open ? 'false' : 'true'); }
    a.style.cursor = 'pointer';
    a.addEventListener('click', toggle);
    var btn = a.parentNode.querySelector('[role="presentation"]');
    if (btn) btn.addEventListener('click', toggle);
  });
  document.addEventListener('click', function(){ closeAll(null); });

  // --- верхнее меню: показать и убрать лишнее в «More» ---
  var nav = document.querySelector('nav.plFg0c');
  if (nav) {
    var ul = nav.querySelector(':scope > ul');
    var items = [].slice.call(ul.children).filter(function(li){ return !li.hasAttribute('more-menu-item'); });
    var more = ul.querySelector(':scope > li[more-menu-item]');
    var moreItems = more ? [].slice.call(more.querySelectorAll('li[in-more-item]')) : [];
    function layout(){
      items.forEach(function(li){ li.style.display = ''; });
      moreItems.forEach(function(li){ li.style.display = 'none'; });
      if (more) more.style.display = 'none';
      if (ul.scrollWidth <= nav.clientWidth + 1 || !more) return;
      more.style.display = '';
      for (var i = items.length - 1; i >= 0 && ul.scrollWidth > nav.clientWidth + 1; i--) {
        items[i].style.display = 'none';
        if (moreItems[i]) moreItems[i].style.display = '';
      }
    }
    layout();
    nav.style.visibility = 'visible';
    window.addEventListener('resize', layout);
    if (document.fonts) document.fonts.ready.then(layout);
  }

  // --- мобильное меню ---
  var burger = document.getElementById('s9iPrd');
  var drawer = document.getElementById('yuynLe');
  if (burger && drawer) {
    // панель светлая на всех страницах: пункты и крестик всегда тёмные, что бы ни задала страница
    var mst = document.createElement('style');
    mst.textContent = '#yuynLe a:not([aria-current]),#yuynLe a:not([aria-current]) *{color:#1f1f1f!important;text-shadow:none!important}' +
      '#s9iPrd[aria-expanded="true"],#s9iPrd[aria-expanded="true"] svg{color:#1f1f1f!important;fill:#1f1f1f!important;filter:none!important}';
    document.head.appendChild(mst);
    var wrap = document.querySelector('.fktJzd');
    burger.classList.remove('oNsfjf'); burger.classList.add('Mz8gvb','YSH9J');
    drawer.style.display = 'none';
    var backdrop = document.createElement('div');
    function setOpen(open){
      drawer.style.display = open ? '' : 'none';
      drawer.classList.toggle('jsnVQ', open);
      if (wrap) wrap.classList.toggle('WwqPKb', open);
      burger.classList.toggle('oNsfjf', open);
      burger.classList.toggle('Mz8gvb', !open); burger.classList.toggle('YSH9J', !open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { backdrop.className = 'pw1uU';
        backdrop.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.4);z-index:9997';
        drawer.style.zIndex = 9998; burger.style.zIndex = 9999;
        burger.parentNode.insertBefore(backdrop, burger); }
      else if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    }
    burger.addEventListener('click', function(e){ e.stopPropagation(); setOpen(drawer.style.display === 'none'); });
    backdrop.addEventListener('click', function(){ setOpen(false); });
  }
})();
/* меню темнеет над светлым фоном */
(function(){ var me = document.currentScript || [].slice.call(document.scripts).filter(function(s){ return /assets\/site\.js/.test(s.src); })[0];
  if (!me) return; var s = document.createElement('script'); s.src = me.src.replace(/site\.js(\?.*)?$/, 'nav-contrast.js'); document.head.appendChild(s); })();
