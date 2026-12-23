/* Енный фронт: увеличение фотографий на страницах миссий */
(function(){
  var r=document.getElementById('bj-doc');if(!r)return;
  var d=document.createElement('dialog'),i=document.createElement('img'),x=document.createElement('button'),from=null,busy=false;
  d.className='zm';d.tabIndex=-1;d.setAttribute('aria-label','Фотография');x.type='button';x.textContent='×';x.setAttribute('aria-label','Закрыть фото');
  d.appendChild(i);d.appendChild(x);r.appendChild(d);
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  function fit(){
    if(!i.naturalWidth)return;
    var k=Math.min(innerWidth*.96/i.naturalWidth,(innerHeight-140)/i.naturalHeight,3);
    i.style.width=i.naturalWidth*k+'px';i.style.height=i.naturalHeight*k+'px';
  }
  function fly(open,done){
    var end=false;function fin(){if(end)return;end=true;done()}
    if(calm||!i.animate||!i.naturalWidth)return fin();
    var a=from.getBoundingClientRect(),b=i.getBoundingClientRect(),t='translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+a.width/b.width+','+a.height/b.height+')';
    var k=[{transform:t,opacity:.4},{opacity:1,offset:.35},{transform:'none',opacity:1}];if(!open)k=[{transform:'none',opacity:1},{opacity:1,offset:.65},{transform:t,opacity:.4}];
    i.animate(k,{duration:open?380:280,easing:open?'cubic-bezier(.2,.75,.25,1)':'ease-in'}).onfinish=fin;setTimeout(fin,open?500:300);
  }
  function free(){busy=false}
  function close(){if(busy||!d.open)return;busy=true;fly(false,function(){d.close();document.documentElement.style.overflow='';from.focus({preventScroll:true});free()})}
  i.addEventListener('load',fit);addEventListener('resize',fit);
  r.addEventListener('click',function(e){
    if(e.target.closest('dialog'))return close();
    var b=e.target.closest('.ph');if(!b||busy)return;
    var m=b.querySelector('img');from=b;i.alt=m.alt;i.src=m.src;document.documentElement.style.overflow='hidden';d.showModal();fit();busy=true;fly(true,free);
  });
  d.addEventListener('cancel',function(e){e.preventDefault();close()});
})();
