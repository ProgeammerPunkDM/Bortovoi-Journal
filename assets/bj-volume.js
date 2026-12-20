/* Регулятор громкости для <audio>. На iPhone audio.volume не работает,
   поэтому звук идёт через Web Audio (GainNode); подключается при первом касании. */
(function(){
  if (window.BJVol) return;
  var AC = window.AudioContext || window.webkitAudioContext;
  window.BJVol = {
    /* audio — элемент Audio; opts: {value: 0..1, key: 'имя для запоминания', label: 'Громкость'}
       возвращает {el: <label> с ползунком, wire: function() — вызвать в обработчике нажатия перед play()} */
    make: function(audio, opts){
      opts = opts || {};
      var v = opts.value != null ? opts.value : .6, ctx = null, g = null, key = opts.key ? 'bjvol:' + opts.key : null;
      try { var sv = key && localStorage.getItem(key); if (sv != null && sv !== '' && !isNaN(+sv)) v = +sv; } catch(e){}
      function apply(){ if (g) { g.gain.value = v; } else { try { audio.volume = v; } catch(e){} } }
      function wire(){
        if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
        if (!AC) { apply(); return; }
        try { ctx = new AC(); var src = ctx.createMediaElementSource(audio); g = ctx.createGain(); src.connect(g); g.connect(ctx.destination); try { audio.volume = 1; } catch(e){} if (ctx.state === 'suspended') ctx.resume(); }
        catch(e){ ctx = null; g = null; }
        apply();
      }
      var el = document.createElement('label'); el.className = 'bj-vol';
      el.innerHTML = '<span class="bj-vol-ic" aria-hidden="true"></span><input type="range" min="0" max="100" step="1" aria-label="' + (opts.label || 'Громкость') + '">';
      var r = el.querySelector('input'), ic = el.querySelector('.bj-vol-ic');
      function ui(){ r.value = Math.round(v * 100); r.style.setProperty('--p', Math.round(v * 100) + '%'); ic.className = 'bj-vol-ic' + (v === 0 ? ' mute' : v < .5 ? ' low' : ''); }
      r.addEventListener('input', function(){ v = r.value / 100; wire(); apply(); ui(); try { key && localStorage.setItem(key, v); } catch(e){} });
      ['click', 'pointerdown', 'touchstart'].forEach(function(ev){ el.addEventListener(ev, function(e){ e.stopPropagation(); }, {passive: true}); });
      ic.addEventListener('click', function(e){ e.preventDefault(); v = v > 0 ? 0 : .6; wire(); apply(); ui(); });
      apply(); ui();
      return {el: el, wire: wire, get value(){ return v; }};
    }
  };
  var css = '.bj-vol{display:inline-flex;align-items:center;gap:8px;cursor:default;-webkit-tap-highlight-color:transparent}' +
    '.bj-vol-ic{flex:0 0 18px;width:18px;height:18px;cursor:pointer;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat;' +
    '--m:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M3 9v6h4l5 5V4L7 9H3z\'/%3E%3Cpath d=\'M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z\'/%3E%3Cpath d=\'M14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z\'/%3E%3C/svg%3E")}' +
    '.bj-vol-ic.low{--m:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M3 9v6h4l5 5V4L7 9H3z\'/%3E%3Cpath d=\'M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z\'/%3E%3C/svg%3E")}' +
    '.bj-vol-ic.mute{--m:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M3 9v6h4l5 5V4L7 9H3z\'/%3E%3Cpath d=\'M16 9l5 6M21 9l-5 6\' stroke=\'black\' stroke-width=\'2\' stroke-linecap=\'round\'/%3E%3C/svg%3E")}' +
    '.bj-vol input{color:inherit;-webkit-appearance:none;appearance:none;width:110px;height:4px;margin:0;border-radius:2px;background:linear-gradient(90deg,currentColor var(--p,60%),rgba(127,127,127,.35) var(--p,60%));cursor:pointer;outline-offset:4px}' +
    '.bj-vol input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:currentColor;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)}' +
    '.bj-vol input::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:currentColor;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)}';
  var st = document.createElement('style'); st.id = 'bj-vol-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
})();
