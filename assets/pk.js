/* ProportionKit v4 — circled controls, stamp/count-up results, directory search. */
(function(){
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('DOMContentLoaded',function(){
 // stagger contents-index rows on opening
 document.querySelectorAll('.cards .card').forEach(function(c,i){c.style.animationDelay=Math.min(i*35,700)+'ms'});
 // circled controls (built in place of dropdowns): click sets hidden input value
 document.querySelectorAll('.circled').forEach(function(g){
  var target=document.getElementById(g.getAttribute('data-for'));
  g.querySelectorAll('button').forEach(function(b){
   b.addEventListener('click',function(){
    g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    if(target){target.value=b.getAttribute('data-value');
     target.dispatchEvent(new Event('change',{bubbles:true}));
     target.dispatchEvent(new Event('input',{bubbles:true}));}
   });});
 });
 // breadcrumbs where missing
 var main=document.querySelector('main'),h1=document.querySelector('h1');
 if(main&&h1&&location.pathname!=='/'&&location.pathname!=='/index.html'&&!document.querySelector('.crumb')){
  var c=document.createElement('p');c.className='crumb';
  c.innerHTML='<a href="/">Home</a> &rsaquo; '+h1.textContent;main.insertBefore(c,main.firstChild);}
 // result animation: steps write in, answer stamps, numeric count-up, copy/share
 document.querySelectorAll('.result').forEach(function(r){
  var busy=false,obs;
  obs=new MutationObserver(function(){
   if(busy||r.style.display==='none'||!r.textContent.trim())return;
   busy=true;obs.disconnect();
   var steps=r.querySelector('.steps');
   if(steps&&!steps.querySelector('.line')){
    var lines=steps.textContent.split('\n').filter(function(s){return s.trim()});
    steps.innerHTML=lines.map(function(s,i){
     return '<span class="line" style="animation-delay:'+(i*160)+'ms">'+s.replace(/</g,'&lt;')+'</span>'}).join('');
   }
   var b=r.querySelector('b');
   if(b){
    var m=b.textContent.match(/=\s*(-?\d[\d,]*\.?\d*)\s*$/);if(m)m=[m[1]];
    if(m&&!reduced){
     var end=parseFloat(m[0].replace(/,/g,'')),dec=(m[0].split('.')[1]||'').length,orig=b.textContent,t0=null;
     if(isFinite(end)&&Math.abs(end)>0){
      var tick=function(t){if(!t0)t0=t;var p=Math.min((t-t0)/550,1);
       b.textContent=orig.replace(m[0],(end*(1-Math.pow(1-p,3))).toFixed(dec));
       if(p<1)requestAnimationFrame(tick);else b.textContent=orig;};
      requestAnimationFrame(tick);
     }
    }
    r.classList.remove('stamped');void r.offsetWidth;r.classList.add('stamped');
   }
   if(!r.querySelector('.result-tools')){
    var bar=document.createElement('div');bar.className='result-tools';
    var cp=document.createElement('button');cp.type='button';cp.textContent='copy the working';
    cp.onclick=function(){var txt=r.innerText.replace(/copy the working|copied ✓|share|link copied ✓/gi,'').trim();
     (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject())
     .then(function(){cp.textContent='copied ✓';setTimeout(function(){cp.textContent='copy the working'},1600)})
     .catch(function(){cp.textContent='select + copy'});};
    var sh=document.createElement('button');sh.type='button';sh.textContent='share';
    sh.onclick=function(){var data={title:document.title,url:location.href};
     if(navigator.share)navigator.share(data).catch(function(){});
     else if(navigator.clipboard)navigator.clipboard.writeText(location.href)
      .then(function(){sh.textContent='link copied ✓';setTimeout(function(){sh.textContent='share'},1600)});};
    bar.appendChild(cp);bar.appendChild(sh);r.appendChild(bar);
   }
   setTimeout(function(){busy=false;obs.observe(r,{attributes:true,childList:true,subtree:true})},700);
  });
  obs.observe(r,{attributes:true,childList:true,subtree:true});
 });
 // directory search (homepage contents)
 var s=document.getElementById('tool-search');
 if(s){var cards=[].slice.call(document.querySelectorAll('.cards .card')),cnt=document.getElementById('search-count');
  s.addEventListener('input',function(){var q=s.value.trim().toLowerCase(),n=0;
   cards.forEach(function(c){var hit=!q||c.textContent.toLowerCase().indexOf(q)>-1;
    c.style.display=hit?'':'none';if(hit)n++});
   if(cnt)cnt.textContent=q?(n+' of '+cards.length+' tools'):(cards.length+' free tools');});}
});
})();
