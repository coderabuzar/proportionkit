
(function(){var t=localStorage.getItem('pk-theme');if(t)document.documentElement.dataset.theme=t;
document.addEventListener('DOMContentLoaded',function(){
 var nav=document.querySelector('nav');
 if(nav&&!document.querySelector('.theme-btn')){var b=document.createElement('button');b.className='theme-btn';b.type='button';b.textContent=document.documentElement.dataset.theme==='dark'?'☀ Light':'☾ Dark';b.setAttribute('aria-label','Toggle dark mode');b.onclick=function(){var d=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=d?'':'dark';localStorage.setItem('pk-theme',d?'':'dark');b.textContent=d?'☾ Dark':'☀ Light'};nav.appendChild(b)}
 // breadcrumbs on tool/guide pages
 var main=document.querySelector('main'),h1=document.querySelector('h1');
 if(main&&h1&&location.pathname!=='/'&&location.pathname!=='/index.html'){var c=document.createElement('p');c.className='crumbs';c.innerHTML='<a href="/">Home</a> &nbsp;/&nbsp; '+h1.textContent;main.insertBefore(c,main.firstChild)}
 // copy/share on results
 document.querySelectorAll('.result').forEach(function(r){
  new MutationObserver(function(){if(r.style.display==='none'||r.querySelector('.result-tools'))return;
   var bar=document.createElement('div');bar.className='result-tools';
   var cp=document.createElement('button');cp.type='button';cp.textContent='Copy result';
   cp.onclick=function(){var txt=r.innerText.replace(/Copy result|Share/g,'').trim();(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){cp.textContent='Copied ✓';setTimeout(function(){cp.textContent='Copy result'},1600)}).catch(function(){cp.textContent='Select + copy'})};
   var sh=document.createElement('button');sh.type='button';sh.textContent='Share';
   sh.onclick=function(){var data={title:document.title,text:r.innerText.replace(/Copy result|Share/g,'').trim(),url:location.href};if(navigator.share)navigator.share(data).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(data.text+' '+data.url).then(function(){sh.textContent='Link copied ✓';setTimeout(function(){sh.textContent='Share'},1600)})};
   bar.appendChild(cp);bar.appendChild(sh);r.appendChild(bar)}).observe(r,{attributes:true,childList:true,subtree:true})});
 // directory search (homepage)
 var s=document.getElementById('tool-search');
 if(s){var cards=[].slice.call(document.querySelectorAll('.cards .card')),cnt=document.getElementById('search-count');
  s.addEventListener('input',function(){var q=s.value.trim().toLowerCase(),n=0;cards.forEach(function(c){var hit=!q||c.textContent.toLowerCase().indexOf(q)>-1;c.style.display=hit?'':'none';if(hit)n++});if(cnt)cnt.textContent=q?(n+' of '+cards.length+' tools'):(cards.length+' free tools')})}
});})();
