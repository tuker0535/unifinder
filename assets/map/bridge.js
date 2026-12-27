// The map page is a friend's page (map/friend). This file runs before it and ties it to the rest of UniFinder:
// the same saved list, the same home country, the links from the other pages, and the universities the map did not have.
window.UF_HOSTED=true;
window.UFB=(()=>{
const LS=(k,d=null)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const Q=new URLSearchParams(location.search),KEY='uf-saved-2',N0=37162,PER=1024;
let J=null,ID=[],ROW=new Map(),PH=new Map();
// the other pages; what the student was looking for goes along
const GO={search:'universities.html',foryou:'find.html',careers:'find.html',compare:'compare.html',account:'list.html',costs:'costs.html',adm:'find.html',family:'list.html',sources:'sources.html'};
const page=(p,rows)=>{if(p=='compare'){const L=(rows||[]).map(k=>ID[k]).filter(Boolean);if(L.length)put('uf-vs',L.slice(0,4));location.href='compare.html'+(L.length?'?ids='+L.map(encodeURIComponent).join(','):'');return}location.href=GO[p]||'index.html'};
// Cardi never leaves the page in the middle of an answer: it answers here and puts the link under it. It goes at once only when asked to open a page
const LBL={compare:['Compare them side by side','Compararlas lado a lado'],foryou:['Open Help me choose','Abrir Help me choose'],costs:['Open Costs','Abrir Costs'],careers:['Open Help me choose','Abrir Help me choose'],account:['Open My list','Abrir My list']};
const cardi=p=>{const m=[...msgs.querySelectorAll('.me')].pop(),q=m?m.textContent:'';if(p==='map'||!LBL[p]||!q||/^\W*(?:please |por favor )?(?:open|go to|take me|abre|abrir|abreme|ll[eé]vame|ve a|ir a)\b/i.test(q)){showPage(p);return}
 const box=msgs,n=box.querySelectorAll('.mg').length,put=(i=0)=>{const g=box.querySelectorAll('.mg');if(g.length<=n&&i<40){setTimeout(put,150,i+1);return}if([...box.querySelectorAll('.me')].pop()!==m)return;const L=p=='compare'?NR.t.map(k=>ID[k]).filter(Boolean):[];if(p=='compare'&&L.length<2)return;const a=document.createElement('a');a.className='mg uf-go';a.href=p=='compare'?'compare.html?ids='+L.map(encodeURIComponent).join(','):GO[p];a.textContent=LBL[p][isES(q)?1:0];g[g.length-1].after(a);box.scrollTop=box.scrollHeight};setTimeout(put,150)};
const url=k=>'university.html?id='+encodeURIComponent(ID[k]||'W-'+k);
try{localStorage.setItem('ufmap-ob','1')}catch{}
const more=fetch('assets/map/data/more.json?v='+(window.UFV['data/more.json']||'')).then(r=>r.ok?r.json():null).catch(()=>null);
// the rows of the friend's list, then the ones only UniFinder has
function core(c,j){for(let k=0;k<c.U.length;k++)ID[k]='W-'+k;if(j&&j.v==1&&j.n0==c.U.length){J=j;let k=0;j.own[0].forEach((d,i)=>{k+=d;ID[k]=j.own[1][i]});for(const x of j.show)c.HID.delete(x);for(const x of j.hide)c.HID.add(x);
  const n=j.n0+j.u.length,ty=new Uint8Array(n);ty.set(c.ty);j.u.forEach((r,i)=>{const k=j.n0+i,[nm,city,cc,la,lo,cit,web,own,lang,t,l,a,est]=r;c.U[k]=[nm,city,cc,la,lo,0,cit,web];if(own){c.U[k][8]=own;c.U[k][9]=lang||''}ty[k]=t;c.h[k]=0;ID[k]=j.id[i];price(c.tu.D,k,l,a,est)});c.ty=ty;for(const i of j.apx)c.APX.add(j.n0+i);
  for(const[k,l,a]of j.pr)price(c.tu.D,k,l,a,0);const mv=new Map(j.moved);for(const[a,b]of c.CP)if(mv.has(b))c.CP.set(a,mv.get(b))}
 ID.forEach((id,k)=>ROW.set(id,k));return c}
const price=(D,k,l,a,est)=>{if(l==null&&a==null)return;D[k]={cur:'USD',icur:'',y:'2025',flat:1,part:0,est,loc:0,eu:0,reg:0,fee:0,L:[['A year',l??a,a??l,-1]]}};
// saved: the same list as on the other pages, up to eight
const saved=()=>LS(KEY,[]).map(x=>ROW.get(x)).filter(k=>k!=null),save=L=>{const has=new Set(LS(KEY,[])),out=L.map(k=>ID[k]);while(L.length>8){L.shift();out.shift()}const lost=[...has].filter(x=>!ROW.has(x));put(KEY,[...lost,...out].slice(-8));badge()},badge=()=>{const b=document.getElementById('n');if(b)b.textContent=LS(KEY,[]).length||''};
// where the student lives, chosen on any page: {n country, e what counts as home prices, la, lo, w, c}
const home=C=>{const h=LS('uf-home');if(!h)return'';const n=String(h.e=='us'?'United States':h.c&&h.c!=h.n?h.c:h.n).replace(/^The /,'');return Object.keys(C).find(k=>C[k][0]==n||C[k][0]=='The '+n)||''};
const EEA='AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO'.split(' ');
const setHome=(cc,C,U)=>{if(!cc||!C[cc]){try{localStorage.removeItem('uf-home')}catch{}return}const now=LS('uf-home');if(now&&home(C)==cc)return;let la=0,lo=0,n=0;for(const u of U)if(u[2]==cc&&u[3]!=null){la+=u[3];lo+=u[4];n++}put('uf-home',{n:C[cc][0],e:cc=='US'?'us':EEA.includes(cc)?1:0,s:'',la:n?+(la/n).toFixed(3):0,lo:n?+(lo/n).toFixed(3):0,w:'',c:C[cc][0]})};
// what the other pages ask for. A country, a place or a university are shown at once; any other wish is worked out by the site's own code, in the background
let quiet=1,wk=null,wq='',wc=[],busy=0;const V=f=>f+'?v='+(window.UFW&&UFW[f]||''),WISHES=['study','major','state','region','not','in','max','fee','size','deg','lang','type','sea','easy','top','pay','abroad','city','home'];
const word=n=>n==1?'university':'universities';
function ask(query,drop){busy=1;if(!wk){wk=new Worker(V('assets/map/wish-worker.js'));wk.onmessage=e=>{busy=0;const d=e.data;wq=d.any?d.query:'';wc=d.any?d.chips:[];try{sessionStorage.setItem('uf-back',wq);wq?localStorage.setItem('uf-wish',wq):localStorage.removeItem('uf-wish')}catch{}
  S.shl=d.any?d.ids.map(x=>ROW.get(x)).filter(k=>k!=null&&!HID.has(k)).join(',')||'-1':null;address();S.shown=50;if(S.focus==null)update(true);if(d.any&&!S.country&&S.focus==null)fly()};wk.onerror=()=>{busy=0;toast('What you asked for did not load. Search here instead')}}
 wk.postMessage({home:localStorage.getItem('uf-home'),files:(window.UFWF||[]).map(f=>new URL(f,location.href).href),query,drop})}
// the map moves to where the universities are
function fly(n=0){if(!map||!map.getSource||!map.getSource('unis')){if(n<60)setTimeout(fly,250,n+1);return}const L=CUR.map(x=>U[x[0]]).filter(u=>u[3]!=null);if(!L.length||L.length>6000)return;const a=L.map(u=>u[4]).sort((x,y)=>x-y),b=L.map(u=>u[3]).sort((x,y)=>x-y),q=(v,t)=>v[Math.min(v.length-1,Math.floor(v.length*t))],t=L.length>40?.02:0;if(q(a,1-t)-q(a,t)>170)return;map.fitBounds([[q(a,t),q(b,t)],[q(a,.999-t),q(b,.999-t)]],{padding:padF(),duration:900,maxZoom:11})}
const address=()=>{try{history.replaceState(history.state,'',location.pathname+(wq?'?'+wq:'')+location.hash)}catch{}};
// before the first list: who lives where, and the university of a link
function begin(){PF.home=home(C)||PF.home;const k=ROW.get(Q.get('u'));if(k!=null&&!HID.has(k)){Q.delete('u');try{history.replaceState(null,'',location.pathname+'#u='+k.toString(36))}catch{}}S.saved=saved();badge();const h=home(C);if(h){PF.home=h;delete PF.hg}quiet=0}
function start(){S.saved=saved();const only=Q.get('country'),wish=WISHES.some(k=>Q.has(k))||only&&only.includes(','),t=Q.get('q'),at=(Q.get('at')||'').split(',').map(Number),so={cost:'tuition',near:'dist',acc:'accept'}[Q.get('sort')];try{const x=sessionStorage.getItem('uf-tip');if(x){sessionStorage.removeItem('uf-tip');setTimeout(()=>toast(x),900)}}catch{}
 if(only&&!only.includes(',')){const c=ccOf(only);if(c)S.country=c}
 if(at.length==2&&at.every(isFinite)){S.center={lat:at[0],lon:at[1],label:Q.get('near')||'this point'};S.radius=Math.max(5,Math.min(500,+Q.get('r')||50));S.sort='dist'}
 if(so&&(so!='dist'||S.center))S.sort=so;
 if(wish){const p=new URLSearchParams(Q);for(const k of['u','q','sort','view','at','r','near'])p.delete(k);if(S.country)p.delete('country');S.shl='';ask(p.toString())}
 else if(t){S.q=t;document.querySelectorAll('[data-q]').forEach(i=>i.value=t);
  // the names in other languages come later: the list is made again once they are here, also when nothing fits
  const again=n=>{if(S.q!==t)return;if(n<80&&(typeof PQ=='undefined'||!PQ||NAV.namOn&&NAV.namOn())){setTimeout(again,150,n+1);return}update(true)};setTimeout(again,300,0)}}
const ccOf=n=>Object.keys(C).find(k=>C[k][0]==n||C[k][0]=='The '+n)||({'Czechia':'CZ','Turkey':'TR'})[n]||'';
// each part of the wish has its own cross
const chips=X=>wc.length?wc.map((c,i)=>`<button class="chip" data-ufw="${i}" aria-label="Remove filter: ${esc(c.l)}">${esc(c.l)}${X}</button>`).join(''):'';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ufw]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const c=wc[+b.dataset.ufw];if(c&&!busy)ask(wq,{k:c.k,v:c.v})},true);
// the home country chosen on the map counts on every page
const live=cc=>{if(!quiet)setHome(cc,C,U)};
const media=(k,part)=>{const p=J&&J.ph&&J.ph[k-N0];if(part==='know')return{logo:false,n:p?1:0};if(part==='logo'||!p)return Promise.resolve(null);const f=encodeURIComponent(p[0]).replace(/'/g,'%27'),w=x=>`https://upload.wikimedia.org/wikipedia/commons/thumb/${p[3][0]}/${p[3]}/${f}/${x}px-${f}`;return Promise.resolve({logo:'',photos:[{src:w(960),t:w(500),a:p[1]||'',l:p[2]||'',s:'https://commons.wikimedia.org/wiki/File:'+f}]})};
return{begin,start,chips,live,media,fly,Q,more,core,page,cardi,url,saved,save,badge,home,setHome,row:id=>ROW.get(id),id:k=>ID[k],get J(){return J},LS,put,N0}})();
