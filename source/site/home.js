// Home. Everything on it is already in the page (made by home.mjs), so it opens at once and needs no data.
(()=>{
const $=i=>document.getElementById(i);
try{const b=$('n'),n=JSON.parse(localStorage.getItem('uf-saved-2')||'[]').length;if(b)b.textContent=n||''}catch{}

// the countries: a part of the world, or a name in English or in the visitor's own language
{const ul=$('ct'),L=[...ul.children],more=$('cm'),q=$('cq'),no=$('cn'),plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let part='',names=null;
 const all=()=>names=names||L.map(l=>{const c=l.dataset.c.toUpperCase(),o=[l.querySelector('b').textContent,c=='US'?'USA':'',c=='GB'?'UK England Scotland Wales':''];if(c.length==2)for(const g of new Set(['es','fr','de','it','pt',navigator.language||'en']))try{o.push(new Intl.DisplayNames([g],{type:'region'}).of(c))}catch{}return o.filter(Boolean).map(plain)});
 const draw=()=>{const t=plain(q.value.trim()),N=t?all():null;let n=0;L.forEach((l,i)=>{const ok=t?N[i].some(x=>x.startsWith(t)||x.includes(' '+t)):!part||l.dataset.r==part;l.classList.toggle('no',!ok);n+=ok});if(t||part)ul.classList.add('all');more.hidden=ul.classList.contains('all');no.hidden=n>0;no.textContent=n?'':`No country is called “${q.value.trim()}”.`;for(const b of $('pts').children)b.setAttribute('aria-pressed',!t&&b.dataset.p==part)};
 q.oninput=draw;q.onkeydown=e=>{if(e.key=='Enter'){const f=q.value.trim()&&ul.querySelector('li:not(.no) a');if(f)location.href=f.href}else if(e.key=='Escape'&&q.value){q.value='';draw()}};
 $('pts').onclick=e=>{const b=e.target.closest('button');if(!b)return;part=b.dataset.p;q.value='';if(!part)ul.classList.remove('all');draw()};more.onclick=()=>{ul.classList.add('all');more.hidden=true;L[innerWidth>760?20:12].firstChild.focus({preventScroll:true})}}

// a student from the United States sees dollars here too, as on the other pages: the saved home, or else the clock of this device
let us=false;try{const h=JSON.parse(localStorage.getItem('uf-home')||'null');us=h?h.e=='us':'New York,Chicago,Denver,Los Angeles,Phoenix,Detroit,Anchorage,Honolulu,Boise,Indianapolis,Louisville,Juneau'.split(',').includes(Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop().replace(/_/g,' '))}catch{}
if(us)for(const e of $('pr').querySelectorAll('[data-e]'))if(+e.dataset.e)e.textContent='$'+(Math.round(e.dataset.e*1.13/100)*100).toLocaleString('en-US');
})();
