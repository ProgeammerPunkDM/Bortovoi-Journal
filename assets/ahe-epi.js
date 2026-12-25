/* Отель Ахеронт: эпилоги персонажей — листы, которые листаются.
   <script src=".../assets/ahe-epi.js" data-groups="id,id|id|..." data-after="id секции ЭПИЛОГ" data-bg="url картинки листа" defer></script> */
(function(){
  var me = document.currentScript || document.querySelector('script[src*="ahe-epi.js"]');
  if (!me) return;
  function sec(id){ return document.querySelector('section[id="' + id + '"]'); }
  var groups = me.getAttribute('data-groups').split('|').map(function(g){ return g.split(',').map(sec).filter(Boolean); }).filter(function(g){ return g.length; });
  var after = sec(me.getAttribute('data-after'));
  if (!groups.length || !after) return;
  var bg = me.getAttribute('data-bg') || '';
  var dark = (me.getAttribute('data-dark') || '').split(',').filter(Boolean).map(sec);

  var st = document.createElement('style');
  st.textContent =
    '#ahe-ep{position:relative;margin:0;padding:34px 14px 46px;background:#0f0d0a;font-family:Oswald,Arial,sans-serif}' +
    '#ahe-ep>*{max-width:1060px;margin-left:auto;margin-right:auto}' +
    '#ahe-ep .tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 18px}' +
    '#ahe-ep .tabs button{all:unset;cursor:pointer;padding:8px 16px;min-height:28px;border:1px solid rgba(201,170,110,.55);color:#e9dcc0;font:400 16px Oswald,Arial,sans-serif;letter-spacing:.05em;text-transform:uppercase;border-radius:2px;transition:background .2s,color .2s}' +
    '#ahe-ep .tabs button[aria-selected=true]{background:#c9aa6e;color:#1a140c}' +
    '#ahe-ep .tabs button:focus-visible,#ahe-ep .nav button:focus-visible{outline:2px solid #f0d9a5;outline-offset:3px}' +
    '#ahe-ep .stage{position:relative;perspective:1800px}' +
    '#ahe-ep .sheet{display:none;position:relative;padding:30px clamp(16px,4vw,46px) 40px;color:#1d1810;' +
      'background:#eadfc6 ' + (bg ? 'url(' + bg + ') center/cover' : '') + ';box-shadow:0 18px 40px rgba(0,0,0,.65),0 0 0 1px rgba(80,60,30,.3);transform-origin:left center}' +
    '#ahe-ep .sheet.on{display:block}' +
    '#ahe-ep .sheet.in-next{animation:aheInN .6s cubic-bezier(.2,.7,.2,1)}' +
    '#ahe-ep .sheet.in-prev{animation:aheInP .6s cubic-bezier(.2,.7,.2,1)}' +
    '@keyframes aheInN{from{opacity:0;transform:rotateY(-24deg) translateX(40px)}to{opacity:1;transform:none}}' +
    '@keyframes aheInP{from{opacity:0;transform:rotateY(24deg) translateX(-40px)}to{opacity:1;transform:none}}' +
    '#ahe-ep .sheet section,#ahe-ep .sheet section .IFuOkc,#ahe-ep .sheet .mYVXT{background:transparent!important;min-height:0!important}' +
    '#ahe-ep .sheet section:before,#ahe-ep .sheet section:after{display:none!important}' +
    '#ahe-ep .sheet .mYVXT{padding-top:0!important;padding-bottom:0!important}' +
    '#ahe-ep .sheet .tyJCtd,#ahe-ep .sheet .tyJCtd *{color:#1d1810!important}' +
    '#ahe-ep .sheet img{box-shadow:0 4px 14px rgba(40,25,5,.45)}' +
    '#ahe-ep .ahe-nm,#ahe-ep .ahe-nm *{font-size:32px!important;line-height:1.3!important;text-decoration:underline!important;text-decoration-thickness:1px!important;text-underline-offset:7px!important}' +
    '#ahe-ep .nav{display:flex;justify-content:space-between;align-items:center;margin-top:18px}' +
    '#ahe-ep .nav button{all:unset;cursor:pointer;padding:10px 18px;color:#e9dcc0;border:1px solid rgba(201,170,110,.55);font:400 16px Oswald,Arial,sans-serif;letter-spacing:.04em;border-radius:2px}' +
    '#ahe-ep .nav button[disabled]{opacity:.3;cursor:default}' +
    '.ahe-spacer{display:none!important}' +
    '#ahe-ep .sheet.ahe-dark{box-shadow:0 18px 40px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.08)}' +
    '#ahe-ep .sheet.ahe-dark .tyJCtd,#ahe-ep .sheet.ahe-dark .tyJCtd *{color:#ebe6dc!important}' +
    '@media (prefers-reduced-motion:reduce){#ahe-ep .sheet.in-next,#ahe-ep .sheet.in-prev{animation:none}}';
  document.head.appendChild(st);

  var box = document.createElement('div'); box.id = 'ahe-ep';
  box.innerHTML = '<div class="tabs" role="tablist" aria-label="Эпилоги персонажей"></div><div class="stage"></div>' +
    '<div class="nav"><button type="button" class="pv">‹ Предыдущий лист</button><button type="button" class="nx">Следующий лист ›</button></div>';
  after.parentNode.insertBefore(box, after.nextSibling);
  var tabs = box.querySelector('.tabs'), stage = box.querySelector('.stage');
  var pv = box.querySelector('.pv'), nx = box.querySelector('.nx'), sheets = [], cur = 0;

  // всё, что лежало между эпилогами (пустые разделители), прячем
  var first = groups[0][0], lastG = groups[groups.length - 1], last = lastG[lastG.length - 1];
  var inGroups = [].concat.apply([], groups);
  for (var n = first; n && n !== last; n = n.nextElementSibling) if (n.tagName === 'SECTION' && inGroups.indexOf(n) < 0) n.classList.add('ahe-spacer');

  groups.forEach(function(g, i){
    var sh = document.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role', 'tabpanel');
    g.forEach(function(s){ sh.appendChild(s); });
    var hd = [].filter.call(g[0].querySelectorAll('h1,h2,h3,h4,p'), function(e){ return e.textContent.trim(); })[0];
    // «1. Ангелина» → «Ангелина»: номер убираем, имя крупнее и с подчёркиванием
    var name = 'Лист';
    if (hd) {
      var pre = (/^[\s\u00a0]*\d+\.[\s\u00a0]*/.exec(hd.textContent) || [''])[0].length, w = document.createTreeWalker(hd, NodeFilter.SHOW_TEXT), tn;
      while (pre > 0 && (tn = w.nextNode())) { var cut = Math.min(pre, tn.data.length); tn.data = tn.data.slice(cut); pre -= cut; }
      hd.classList.add('ahe-nm'); name = hd.textContent.trim().split(/[\s\u00a0,.]+/)[0];
    }
    if (g.some(function(x){ return dark.indexOf(x) > -1; })) { sh.classList.add('ahe-dark');
      /* тёмно-серый лист с той же текстурой: обесцветить и затемнить */
      sh.style.background = 'linear-gradient(#5d5d60,#5d5d60),linear-gradient(#808080,#808080),#3a3a3c' + (bg ? ' url(' + bg + ') center/cover' : '');
      sh.style.backgroundBlendMode = 'multiply,saturation,normal'; }
    stage.appendChild(sh); sheets.push(sh);
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = name;
    b.addEventListener('click', function(){ show(i); });
    tabs.appendChild(b);
  });
  function show(i, noAnim){
    if (i < 0 || i >= sheets.length) return;
    var dir = i > cur ? 'in-next' : 'in-prev';
    sheets.forEach(function(s, k){ s.classList.toggle('on', k === i); s.classList.remove('in-next', 'in-prev'); });
    if (!noAnim && i !== cur) { void sheets[i].offsetWidth; sheets[i].classList.add(dir); }
    [].forEach.call(tabs.children, function(b, k){ b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    var moved = i !== cur; cur = i;
    pv.disabled = i === 0; nx.disabled = i === sheets.length - 1;
    if (moved && !noAnim) { var r = box.getBoundingClientRect(); if (r.top < 0) box.scrollIntoView({behavior: 'smooth', block: 'start'}); }
  }
  pv.addEventListener('click', function(){ show(cur - 1); });
  nx.addEventListener('click', function(){ show(cur + 1); });
  var x0 = null, y0 = null;
  stage.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive: true});
  stage.addEventListener('touchend', function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(cur + (dx < 0 ? 1 : -1)); }, {passive: true});
  show(0, true);
})();
