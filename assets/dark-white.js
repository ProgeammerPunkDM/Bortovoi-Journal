/* «Дно айсберга»: белые секции → чёрные, тёмный текст → светлый, отзывы тёмные */
(function(){
  var st=document.createElement('style');st.id='bj-dno-css';
  st.textContent='.M63kCb{background:#000!important}section.bj-dno,section.bj-dno .IFuOkc{background:#000!important}section.bj-dno:before{background:#000!important}'+
  '#bj-reviews{background:#000!important}#bj-reviews.bjr h2,#bj-reviews.bjr label{color:#fff}#bj-reviews.bjr .lead,#bj-reviews.bjr .empty,#bj-reviews.bjr .rv .dt,#bj-reviews.bjr .stars .val{color:#a9a9a9}'+
  '#bj-reviews.bjr form{background:#111!important;border-color:#333!important}#bj-reviews.bjr .seg label{background:#000;color:#fff;border-color:#444}'+
  '#bj-reviews.bjr input[type=text],#bj-reviews.bjr textarea{background:#000;color:#fff;border-color:#444}#bj-reviews.bjr .stars button{color:#444}'+
  '#bj-reviews.bjr .send{background:#fff;color:#000}#bj-reviews.bjr .rv{background:#111;border-color:#333}#bj-reviews.bjr .rv .who,#bj-reviews.bjr .rv .sn{color:#fff}#bj-reviews.bjr .rv .tx{color:#eee}#bj-reviews.bjr .rv .tag{background:#222;color:#ccc}';
  document.head.appendChild(st);
  function lum(c){var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c);if(!m)return null;if(m[4]!==undefined&&+m[4]<.1)return null;return (.2126*m[1]+.7152*m[2]+.0722*m[3])/255;}
  function run(){
    [].forEach.call(document.querySelectorAll('section.yaqOZd:not(.LB7kq)'),function(s){
      if(s.id==='bj-reviews')return;
      var bg=s.querySelector('.IFuOkc'),cs=getComputedStyle(bg||s),img=cs.backgroundImage;
      var L=lum(cs.backgroundColor),Lb=lum(getComputedStyle(s,':before').backgroundColor);
      var white=(img==='none'||!img)&&((L===null||L>.85)&&(Lb===null||Lb>.85));
      if(!white)return; s.classList.add('bj-dno');
      [].forEach.call(s.querySelectorAll('.tyJCtd, .tyJCtd *'),function(e){var l=lum(getComputedStyle(e).color);if(l!==null&&l<.45)e.style.setProperty('color','#ececec','important');});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
