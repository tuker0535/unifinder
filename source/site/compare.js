// Compare: up to four universities, each in its own column, a question per row. The six most useful questions stand on the first screen, all
// the others below by subject, numbers with a bar and words as words. Nothing is folded. Filled from the address (?ids=), from Compare buttons (X.vs), or from My list.
(()=>{
const{D,U,US,$,esc,nf,place,byId,link,far,svb,photo,mpb,finder}=X,W=WISH,P=PICK,{HOMES}=W,MAX=4;
let wish='';try{wish=localStorage.getItem('uf-wish')||''}catch{}const w=W.read(new URLSearchParams(wish));
const qs=new URLSearchParams(location.search),M=u=>UFX.m[u.i]||[];
let S=(qs.get('ids')!=null?qs.get('ids').split(','):X.vs.get()).map(byId).filter(Boolean);if(!S.length&&qs.get('ids')==null)S=X.saved.slice(0,3);S=[...new Set(S)].slice(0,MAX);
let only=false,first=true;
const{short,duel}=X,GR=['Money','Getting in','Studying there','The students','Where it is'];
const sub=()=>W.learns(w)?W.low(w.sub.length?W.SUB[w.sub[0]][1]:D.S[w.maj[0]]):'';
const PLUS='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>',CROSS='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>';
const lv=u=>{const l=W.living(u);return l?l.mid:null},cap=s=>s?s[0].toUpperCase()+s.slice(1):s,size=v=>v>=1000?'Big city':v>=100?'Medium city':'Small town',big=v=>v>=1e6?(v/1e6).toFixed(1)+' million':nf.format(v),pc=v=>v+'%';
const DAY=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',timeZone:'UTC'}),left=u=>{const a=W.apply(u);return a.d?a.past?0:Math.max(0,Math.round((Date.parse(a.d)-Date.parse(W.today()))/864e5)):null};
const acc=u=>u.acc??(W.chance(u,w).k==2?100:null),lang=u=>u.lang&&u.lang.length?W.one(u.lang.concat(u.en>0&&!u.lang.includes('English')?['English']:[]),'and'):'';

// every number: l its name, v the number (null = not published), t how it is written, f the whole sentence, of the end of its scale, b which end is best.
// win says it in the sentence at the top, k is the word beside the best one. The first six that at least two of them publish are on the first
// screen (p says in which order), the rest goes below, in the groups of g
function numbers(){const s=sub(),me=W.SCORE.now;return[
 {p:1,g:0,l:'A year for you',n:'with rent and food',v:u=>W.total(u)?.lo,hi:u=>W.total(u)?.hi,t:u=>{const t=W.total(u);return W.about(t.lo)+(t.hi?'+':'')},f:u=>W.year(u),b:'low',k:'Cheapest',win:'the cheapest for you'},
 {p:2,g:1,l:'Your chances',n:'how many get in',of:100,v:acc,q:u=>{const c=W.chance(u,w).k;return acc(u)==null?null:me?c*1000+acc(u):acc(u)},t:u=>u.acc!=null?pc(u.acc):'Takes most',f:u=>{const c=W.chance(u,w);return`${c.l}. ${c.t}`},b:'high',k:'Easiest',win:'the easiest to get into'},
 s?{p:3,g:2,l:'Strong in '+s,n:'out of 10',of:10,v:u=>W.force(u,w)*10,t:u=>(W.force(u,w)*10).toFixed(1),f:u=>(W.why(u,w)[0]?.t||'')+'. The score counts graduates and how often the research is cited',b:'high',k:'Strongest',win:'the strongest in '+s}:null,
 {p:s?0:3,g:2,l:'Research',n:'how often others cite it',v:u=>u.ci||null,t:u=>big(u.ci),b:'high',k:'Most cited',win:s?'':'the most cited in research'},
 {p:4,g:1,l:'Apply by',n:'the bar is the time left',v:left,t:u=>{const a=W.apply(u);return a.past?'Closed':(a.sure||a.us?'':'Around ')+DAY.format(new Date(a.d))},f:u=>W.apply(u).say,no:'Its own date'},
 HOMES.now?{p:5,g:4,l:'How far from home',v:u=>HOMES.km(u),t:u=>HOMES.km(u)<3?'In your town':far(HOMES.km(u)),f:u=>far(HOMES.km(u))+' from '+HOMES.at(),b:'low',k:'Closest',win:'the closest to home'}:null,
 {p:6,g:2,l:'Pay after ten years',n:'a year',v:u=>u.pay,t:u=>W.aboutPay(u.pay),f:u=>W.aboutPay(u.pay)+' a year, ten years after starting',b:'high',k:'Best paid'},
 {p:7,g:2,l:'Finish their degree',n:'of 100 who start',of:100,v:u=>u.fin,t:u=>pc(u.fin),b:'high',k:'Most finish'},
 {p:8,g:3,l:'Students from abroad',of:100,v:u=>u.ab,t:u=>pc(u.ab)},
 {p:9,g:3,l:'How many students',v:u=>u.st,t:u=>nf.format(u.st)},
 {g:0,l:'Tuition',n:'a year',v:u=>W.price(u)?.lo,hi:u=>W.price(u)?.hi,t:u=>{const p=W.price(u);return p.lo?W.about(p.lo)+(p.hi?'+':''):p.hi?'From nothing':'No fee'},f:u=>W.cash(W.price(u)),b:'low'},
 {g:0,l:'Rent, food and the rest',n:'a year',v:lv,t:u=>W.about(lv(u)),b:'low'},
 {g:0,l:'After grants',n:'paid by US students',v:u=>M(u)[2],t:u=>W.about(M(u)[2]),b:'low'},
 {g:2,l:'Average SAT',n:'of those who get in',of:1600,v:u=>M(u)[0],t:u=>nf.format(M(u)[0])},
 {g:2,l:'Students for each teacher',v:u=>u.ra==null?null:+u.ra,t:u=>(+u.ra).toFixed(1),b:'low'},
 {g:2,l:'Debt when they graduate',v:u=>M(u)[1],t:u=>W.aboutPay(M(u)[1]),b:'low'},
 {g:3,l:'Women among students',of:100,v:u=>u.wo,t:u=>pc(u.wo)},
 {g:4,l:'People nearby',n:'within '+W.K15(),v:u=>u.pop?u.pop:null,t:u=>W.ppl(u.pop).replace(' people',''),f:u=>`${size(u.pop)}, ${W.ppl(u.pop)} within ${W.K15()}`,b:w.city=='big'?'high':w.city=='small'?'low':null},
 {g:4,l:'To the sea',v:u=>u.sea==null?null:u.sea<0?220:u.sea,t:u=>u.sea<0?`Over ${X.usd?'120 miles':'200 km'}`:u.sea<1?'Right there':far(u.sea),b:w.sea?'low':null}].filter(Boolean)}
// g: 0 money, 1 getting in, 2 studying, 3 students, 4 where it is
// the answers that are words
const words=()=>[
 {g:2,l:'Teaches in',v:u=>u.lang&&u.lang.length?u.lang.join(', '):null,t:u=>esc(u.lang.join(', ')),f:u=>u.en>0&&!u.lang.includes('English')?`${nf.format(u.en)} ${u.en==1?'degree':'degrees'} in English`:''},
 {g:1,l:'Your chances, in words',v:u=>W.chance(u,w).l,t:u=>{const c=W.chance(u,w);return`<span class="cn k${c.k}">${c.l}</span>`},f:u=>W.chance(u,w).t},
 {g:1,l:'Last day to apply',v:u=>W.apply(u).d||null,t:u=>{const a=W.apply(u);return a.past?'Closed for this year':a.sure||a.us?W.day(a.d):'Around '+W.day(a.d).replace(/ 20\d\d$/,'')},f:u=>{const a=W.apply(u);return a.past||a.sure?'':a.us?'When many close. Check its own':'Last year’s date'},no:'Sets its own date'},
 {g:1,l:'Where you apply',v:u=>W.apply(u).portal||null,t:u=>esc(cap(W.apply(u).portal))},
 {g:2,l:'Most graduate in',v:u=>u.su>=0?u.su:null,t:u=>D.S[u.su]},
 {g:2,l:'Highest degree',v:u=>u.mx??null,t:u=>D.M[u.mx]},
 {g:0,so:1,l:'Public or private',v:u=>u.pu==1?'Public':u.pu==0?'Private':null,t:u=>u.pu==1?'Public':'Private'},
 {g:4,so:1,l:'Founded',v:u=>u.fo||null,t:u=>u.fo},
 {g:4,l:'City',v:u=>place(u),t:u=>esc(place(u)),f:u=>u.pop?size(u.pop):''}];

// who is at the best end: one of them, or several when they tie
function best(r){if(!r.b||S.length<2)return null;const v=S.map(u=>{const x=(r.q||r.v)(u);return x==null?null:+x}),n=v.filter(x=>x!=null&&!isNaN(x));if(n.length<2||new Set(n).size<2)return null;const b=r.b=='low'?Math.min(...n):Math.max(...n);return v.map(x=>x===b)}
function chart(r,small){const b=best(r),R=S.map((u,i)=>{const v=r.v(u)??null,no=v==null;return{u,v,hi:!no&&r.hi?r.hi(u):null,t:no?r.no||'Not published':r.t(u),f:!no&&r.f?r.f(u):'',best:!!b&&b[i]}});return duel(r.l,r.n,R,{of:r.of,win:r.k,cls:(small?' sm':'')+(R.every(x=>x.v!=null)&&new Set(R.map(x=>x.t)).size==1?' same':'')})}
const cell=(r,u)=>{if(r.v(u)==null)return`<div class="vc no"><i class="vn">${esc(u.n)}</i><span>${r.no||'Not published'}</span></div>`;const f=r.f?r.f(u):'';return`<div class="vc"><i class="vn">${esc(u.n)}</i><span>${r.t(u)}</span>${f?`<small>${esc(f)}</small>`:''}</div>`};
function line(r){const n=S.length,same=new Set(S.map(u=>r.v(u)==null?'':r.t(u)+(r.f?r.f(u):''))).size==1&&r.v(S[0])!=null;return`<div class="vr wd${r.so?' so':''}${same?' same':''}"><div class="vl">${esc(r.l)}${r.n?`<small>${esc(r.n)}</small>`:''}</div>${same?cell(r,S[0]).replace(/<div class="vc"><i class="vn">.*?<\/i>/,`<div class="vc all"><i>${n==2?'Both':'All '+(n==3?'three':'four')}</i>`):S.map(u=>cell(r,u)).join('')}</div>`}

function draw(){const n=S.length,box=$('cmp');X.vs.set(S.map(u=>u.id));history.replaceState(null,'','compare.html'+(n?'?ids='+S.map(u=>encodeURIComponent(u.id)).join(','):''));
 $('hl').innerHTML=n>1?P.homeLine('Prices are for a student from'):n?'':'Pick two or more and see them side by side. You can also press Compare on any university.';
 $('share').hidden=$('keep').hidden=n<2;box.classList.toggle('many',n>1);box.classList.toggle('one',n==1);box.classList.toggle('n3',n==3);box.classList.toggle('n4',n>3);box.style.setProperty('--n',n||1);{const a=$('addb'),t=document.querySelector('.tl'),up=n>1;a.hidden=n>=MAX;if(up!=(a.parentNode==t))up?t.prepend(a):$('hw').after(a)}
 $('keep').textContent=S.every(u=>X.saved.includes(u))?'See what to do for these':`Save ${n==2?'both':'these '+n} and see what to do`;$('q').placeholder=n>1?'Add another':'Type a university';sugs();
 $('hd').innerHTML=S.map(u=>{const p=photo(u,500),l=lang(u);return`<div class="hc"><a class="pic" href="${link(u)}" tabindex="-1" aria-hidden="true">${p?`<img src="${esc(p.src)}" alt="" onerror="this.remove()">`:''}</a><div><h2><a href="${link(u)}">${esc(u.n)}</a></h2><p>${esc(u.c||D.K[u.k])}${l&&n<4?', in '+esc(l):''}</p></div><button type="button" class="rmb" data-rm="${u.i}" aria-label="Take ${esc(u.n)} out" title="Take out">${CROSS}</button></div>`}).join('');
 if(n<2){for(const i of['say','six','acts','rest'])$(i).innerHTML='';return}
 // the first six questions they can be compared on; then the other numbers. What only one of them publishes goes to the table
 const all=numbers(),has=r=>S.filter(u=>r.v(u)!=null).length,six=all.filter(r=>r.p&&(has(r)>1||r.p<5)).sort((a,b)=>a.p-b.p).slice(0,6),rest=all.filter(r=>!six.includes(r)),solo=rest.filter(r=>has(r)==1),none=rest.filter(r=>!has(r)).length;
 $('six').innerHTML=six.map(r=>chart(r)).join('');$('six').classList.toggle('now',first);first=false;
 $('acts').innerHTML='<span></span>'+S.map(u=>`<div class="uact">${svb(u)}${mpb(u)}</div>`).join('');
 const W2=words().filter(r=>has(r)),nums=rest.filter(r=>has(r)>1);
 $('rest').innerHTML=`<div class="mh"><h2>Everything else</h2><button type="button" class="qb" id="only" aria-pressed="${only}">Only the differences</button></div>${GR.map((t,g)=>{const h=nums.filter(r=>r.g==g).map(r=>chart(r,1)).join('')+W2.filter(r=>r.g==g).map(line).join('')+solo.filter(r=>r.g==g).map(r=>line({...r,f:null,so:1})).join('');return h?`<section class="vg"><h3>${t}</h3>${h}</section>`:''}).join('')}${none?`<p class="note" style="margin-top:16px">Left out: ${none} ${none==1?'number':'numbers'} that none of them publish.</p>`:''}`;$('rest').classList.toggle('only',only);
 // the short answer, in words: who is the strongest, the cheapest and the easiest to get into. Equal ones are named together
 const say=[],key=all.filter(r=>r.win&&r.p&&r.p<4).sort((a,b)=>b.win.startsWith('the strongest')-a.win.startsWith('the strongest')),name=u=>'<b>'+esc(u.n.length>34?short(u):u.n)+'</b>',got=[];
 for(const r of key){const b=best(r);if(!b)continue;const L=S.filter((u,i)=>b[i]);let t=r.win;if(r.win=='the easiest to get into'&&S.some(u=>r.v(u)==null))t+=' of those that publish it';if(r.win=='the cheapest for you'){const lo=W.total(L[0])?.lo,o=S.filter(x=>!L.includes(x)).map(x=>W.total(x)?.lo).filter(x=>x!=null);if(lo!=null&&o.length){const d=Math.min(...o)-lo;if(d>=300)t+=`, ${W.about(d)} a year less than ${n-L.length==1?'the other':'the next one'}`}}got.push([L,t])}
 // one university that wins twice in a row is not named twice
 for(let i=0;i<got.length;i++){const[L,t]=got[i],b=i>0&&got[i-1][0].map(u=>u.i).join()==L.map(u=>u.i).join();say.push(b?(L.length>1?'They are':'It is')+' also '+t+'.':W.one(L.map(name),'and')+(L.length>1?' are ':' is ')+t+'.')}
 if(!say.length)say.push('They are close on price, chances and strength.');$('say').innerHTML=say.join(' ')}

// suggestions: saved ones first, then ones like the first; with nothing known, the most cited one of several countries
function sugs(){const have=new Set(S),out=[],add=(u,why)=>{if(u&&!have.has(u)&&!out.some(x=>x[0]==u))out.push([u,why])};
 for(const u of X.saved)add(u,'In your list');
 const a=S[0],q=W.learns(w)?w:(()=>{const b=W.blank();if(a&&a.su>=0)b.maj=[a.su];return b})();
 if(W.learns(q)){const pool=W.learns(w)?W.match(w).all:U,L=pool.filter(v=>!have.has(v)&&W.sized(v)&&(!a||v.wd||a.wd||v.mx==a.mx)).map(v=>[W.force(v,q),v]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);
  if(a){add(L.find(v=>v.k==a.k),'Strong, also in '+W.the(D.K[a.k]));const o=L.find(v=>v.k!=a.k);if(o)add(o,'Strong, in '+W.the(D.K[o.k]));const t=W.total(a);if(t){const c=L.find(v=>{const x=W.total(v);return x&&!x.hi&&x.lo<=t.lo*.75});if(c)add(c,W.about(t.lo-W.total(c).lo)+' less a year')}
   const k=new Set([a,...out.map(x=>x[0])].map(u=>u.k));for(const v of L){if(out.length>=6)break;if(!k.has(v.k)){k.add(v.k);add(v,'Strong, in '+W.the(D.K[v.k]))}}}
  else L.slice(0,6).forEach(v=>add(v,'From your answers'))}
 if(S.length<2&&out.length<6){const k=new Set([...S,...out.map(x=>x[0])].map(u=>u.k));for(const v of U.slice().sort((x,y)=>(y.ci||0)-(x.ci||0))){if(out.length>=6)break;if(!k.has(v.k)){k.add(v.k);add(v,place(v))}}}
 const many=S.length>1,b=$('sgs');b.className=many?'sgs':'pk1';
 b.innerHTML=S.length>=MAX?'':out.slice(0,many?4:6).map(([u,why])=>{if(many)return`<button type="button" class="op" data-add="${u.i}" title="${esc(why)}">${PLUS}<span>${esc(u.n)}</span></button>`;const p=photo(u,330);return`<button type="button" data-add="${u.i}"><i>${p?`<img src="${esc(p.src)}" alt="" onerror="this.remove()">`:''}</i><b>${esc(u.n)}</b><small>${esc(why)}</small></button>`}).join('');if(!many)X.det(out.slice(0,6).map(x=>x[0])).then(n=>n&&S.length<2&&sugs())}

const take=u=>{if(u&&!S.includes(u)&&S.length<MAX){S.push(u);first=S.length==2;draw();X.det(S).then(n=>n&&draw())}};
const fd=finder($('q'),e=>{$('q').value='';$('addb').classList.remove('typing');if(e.u)take(e.u)},['u']);$('f').onsubmit=e=>{e.preventDefault();const b=fd.best();if(b)fd.take(b)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),r=e.target.closest('[data-rm]'),o=e.target.closest('#only');if(a){$('q').blur();take(U[a.dataset.add])}if(r){S=S.filter(u=>u!==U[r.dataset.rm]);tell();draw()}if(o){only=!only;o.setAttribute('aria-pressed',only);$('rest').classList.toggle('only',only)}});
// a bar says its whole sentence: under the mouse, or when it is pressed
const tip=$('tip');function tell(b,x,y){tip.hidden=!b;if(!b)return;tip.innerHTML=`<b>${esc(U[b.dataset.i].n)}</b>${esc(b.dataset.f)}`;const r=tip.getBoundingClientRect(),h=y-r.height-14;tip.style.transform=`translate(${Math.max(8,Math.min(innerWidth-r.width-8,x-r.width/2))}px,${h<8?y+20:h}px)`}
for(const v of['pointermove','click'])$('cmp').addEventListener(v,e=>{const b=e.target.closest('.vc[data-f]');if(v=='click'||e.pointerType=='mouse')tell(b,e.clientX,e.clientY)});$('cmp').addEventListener('pointerleave',()=>tell());addEventListener('scroll',()=>tell(),{passive:true});
// the ideas open with the empty box and close when something is typed; pressing one must not close them first
$('q').addEventListener('input',()=>$('addb').classList.toggle('typing',!!$('q').value));$('sgs').addEventListener('pointerdown',e=>e.preventDefault());
$('share').onclick=async()=>{const b=$('share'),l=location.href;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)return await navigator.share({title:'Compare: '+S.map(short).join(', '),url:l});await navigator.clipboard.writeText(l);b.textContent='Link copied'}catch(e){if(e.name=='AbortError')return;prompt('Copy this link:',l)}setTimeout(()=>b.textContent='Share',2200)};
// a comparison ends in a plan: keep them all, and see the steps and dates for each
$('keep').onclick=()=>{for(const u of S.slice())if(!X.saved.includes(u))X.save(u);location.href='list.html?see=do'};
const all=()=>{draw();X.det(S).then(n=>n&&draw())};all();HOMES.on.push(draw);X.on.push(()=>sugs());
})();
