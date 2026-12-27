// Puts the rest of the world into the site's data: node world-data.mjs   (after site-data.mjs)
// facts/world-rows.json (made by world/rows.mjs) -> the "w" part of ../assets/data.js and match.js, and ../assets/w/<n>.json with the details of 200 universities each
// The first 6,772 universities stay as they are and in the same order; the new ones come after them, by country
import fs from 'fs';import{createHash}from'crypto';import{guides}from'./world/guides.mjs';
const U=f=>new URL(f,import.meta.url),read=(f,n)=>{const w={};new Function('window',fs.readFileSync(U('../assets/'+f),'utf8'))(w);return w[n]};
const UF=read('data.js','UF'),FM=read('match.js','UFM'),R=JSON.parse(fs.readFileSync(U('./facts/world-rows.json')));delete UF.w;delete FM.w;UF.K.length=28;UF.cost.length=28;
// whole numbers as letters (91 of them): one letter for the small ones, two or three for the rest. The page undoes it in site.js (X.ints)
const CH=v=>String.fromCharCode(v+35>=92?v+36:v+35);
function enc(L,sg){const V=L.map(v=>sg?v<0?-2*v-1:2*v:v);let best=null;for(let a=0;a<=88;a+=4)for(let b=a;b<=90;b+=3){const B=a+(b-a)*91,C=B+(90-b)*8281;let n=0;for(const v of V)n+=v<a?1:v<B?2:v<C?3:6;if(!best||n<best[0])best=[n,a,b]}const[,a,b]=best,B=a+(b-a)*91,C=B+(90-b)*8281;
 const s=V.map(v=>{if(v<a)return CH(v);if(v<B){v-=a;return CH(a+Math.floor(v/91))+CH(v%91)}if(v<C){v-=B;return CH(b+Math.floor(v/8281))+CH(Math.floor(v%8281/91))+CH(v%91)}v-=C;let t='';for(let i=0;i<5;i++){t=CH(v%91)+t;v=Math.floor(v/91)}return CH(90)+t}).join('');return[a,b,s,sg?1:0]}
const nul=v=>v==null?0:v+1,sig=v=>{if(!v)return 0;const p=10**Math.max(0,Math.floor(Math.log10(v))-2);return Math.round(v/p)*p};
// countries: the 28 first, the new ones from A to Z after them
const C28=['at','be','bg','hr','cy','cz','dk','ee','fi','fr','de','gr','hu','ie','it','lv','lt','lu','mt','nl','pl','pt','ro','sk','si','es','se','us'],code={};R.forEach(r=>{if(r.country!='United States')code[r.country]??=r.cc.toLowerCase()});
const NEW=[...new Set(R.map(r=>r.country))].filter(c=>!UF.K.includes(c)).sort((a,b)=>a.localeCompare(b));UF.K.push(...NEW);UF.C=[...C28,...NEW.map(c=>code[c])];const CO=JSON.parse(fs.readFileSync(U('./world/continents.json')));UF.Z=UF.C.map(c=>CO[c.toUpperCase()]||'');
const ki=Object.fromEntries(UF.K.map((k,i)=>[k,i]));R.sort((a,b)=>ki[a.country]-ki[b.country]||(a.k==null)-(b.k==null)||(a.k??0)-(b.k??0));
const med=a=>{a=a.filter(v=>v!=null).sort((x,y)=>x-y);return a.length?a[a.length>>1]:null};
for(const c of UF.K){const i=ki[c],n=UF.u.filter(u=>u[4]==i).length,l=R.filter(r=>r.country==c);if(i<28)UF.cost[i][1]=n+l.length;else UF.cost.push([i,l.length,med(l.filter(r=>r.pu==1).map(r=>r.tl))??med(l.map(r=>r.tl))])}
const lat=s=>s&&!/[\u0370-\u1dff\u2e80-\uffff]/.test(s);
const runs=[];for(const r of R){const k=ki[r.country],l=runs[runs.length-1];if(l&&l[0]==k)l[1]++;else runs.push([k,1])}
const ct=[],ci=[],la=[],lo=[];{let k=-1,m=null,pa=0,po=0;for(const r of R){if(ki[r.country]!=k){k=ki[r.country];m=new Map()}let x=m.get(r.c);const A=Math.round(r.la*1e3),O=Math.round(r.lo*1e3);if(!x){x={i:m.size+1,A,O};m.set(r.c,x);ct.push(r.c||'');ci.push(0);la.push(A-pa);lo.push(O-po)}else{ci.push(x.i);la.push(A-x.A);lo.push(O-x.O)}pa=A;po=O}}
const D=v=>v==null?null:Math.round(v/10);let pk=0;const kk=[];for(const r of R){if(r.k!=null){kk.push(r.k<pk?r.k*2+1:(r.k-pk)*2);pk=r.k}}
const oi=[],on=[];let po=0;R.forEach((r,i)=>{if(lat(r.o)&&r.o.toLowerCase()!=r.n.toLowerCase()){oi.push(i-po);po=i;on.push(r.o)}});
for(const r of R)if(/[\n\t]/.test(r.n+r.c+(r.o||'')))throw Error('line break '+r.id);
const vhash=o=>createHash('md5').update(JSON.stringify(o)).digest('hex').slice(0,8);
// the details, 200 to a file: own name, web, year, students per teacher, % women, % who finish, research topics, photo, degrees, Wikipedia, city district left out
const N=200,DET=R.map(r=>[lat(r.o)?0:r.o||0,r.w||0,r.fo||0,r.ra||0,r.wo??-1,r.fin??-1,r.tp.length?r.tp:0,r.ph&&r.ph[0]?[...r.ph.map(x=>x||''),createHash('md5').update(r.ph[0].replace(/ /g,'_')).digest('hex').slice(0,2)]:0,r.dg||0,r.wk?r.wk.replace('https://en.wikipedia.org/wiki/',''):0,r.par!=null?1:0]);
const dir=U('../assets/w/');fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});let ds=0;for(let i=0;i*N<R.length;i++){const s=JSON.stringify(DET.slice(i*N,i*N+N));ds+=s.length;fs.writeFileSync(new URL(i+'.json',dir),s)}
UF.w={n:R.length,b:N,v:vhash(DET),k:runs,id:enc(kk),bi:R.filter(r=>r.k==null).map(r=>r.id.slice(2)).join('\n'),ka:enc(runsOf(R.map(r=>r.k==null?1:0))),nm:R.map(r=>r.n).join('\n'),oi:enc(oi),on:on.join('\n'),ct:ct.join('\n'),ci:enc(ci),la:enc(la,1),lo:enc(lo,1),s:[...new Set(R.filter(r=>r.s!=null).map(r=>r.s))],
 pu:R.map(r=>r.pu).join(''),st:enc(R.map(r=>nul(r.st==null?null:r.st))),cit:enc(R.map(r=>sig(r.ci))),tl:enc(R.map(r=>nul(D(r.tl)))),ta:enc(R.map(r=>nul(D(r.ta)))),lv:enc(R.map(r=>nul(D(r.lv)))),ow:R.map(r=>(r.own?1:0)+(r.eu?2:0)).join('')};
UF.w.si=enc(R.filter(r=>r.s!=null).map(r=>UF.w.s.indexOf(r.s)));
function runsOf(L){const o=[];let c=0,n=0;for(const v of L){if(v==c)n++;else{o.push(n);c=v;n=1}}o.push(n);return o}
// what the wishes are checked against
const ix=(L,v)=>{let i=L.indexOf(v);if(i<0)i=L.push(v)-1;return i},BIG=FM.big,LS=[],AW=[''],rgOf=Object.fromEntries(UF.u.map((u,i)=>[u[21],FM.m[i][14]])),sb=a=>a.map(i=>String.fromCharCode(48+i+(48+i>=92?1:0))).join('');
const bigs=[],bm=new Map(BIG.map((b,i)=>[b,i]));for(const r of R)bigs.push(r.big==null?0:(bm.has(r.big)?0:bm.set(r.big,BIG.push(r.big)-1),bm.get(r.big)+1));
FM.w={sea:enc(R.map(r=>nul(r.sea<0?0:Math.round(r.sea*10)+1))),pop:enc(R.map(r=>nul(r.pop))),big:enc(bigs),t:R.map(r=>sb(r.sT)).join(' '),m:R.map(r=>sb(r.sN)).join(' '),r:R.map(r=>sb(r.sR)).join(' '),f:enc(R.map(r=>r.f)),q:enc(R.map(r=>r.q)),acc:enc(R.map(r=>nul(r.acc))),ab:enc(R.map(r=>nul(r.ab))),pay:enc(R.map(r=>nul(r.pay==null?null:Math.round(r.pay/100)))),aw:enc(R.map(r=>r.aw?ix(AW,r.aw):0)),
 L:enc(R.map(r=>ix(LS,r.lang.join('|')+(r.le?'+':'')))),g:enc(R.filter(r=>ki[r.country]<27).map(r=>nul(rgOf[r.nb]>=0?rgOf[r.nb]:null)))};FM.w.ls=LS;FM.w.as=AW;
// the guides of the new countries, and where students can come from (names like ours)
const G=guides(NEW,R,UF);for(const k in FM.guide)if(!UF.K.slice(0,28).includes(k))delete FM.guide[k];Object.assign(FM.guide,G);
const SAME={'Aland Islands':'Åland Islands','Bonaire, Saint Eustatius and Saba ':'Caribbean Netherlands','Cabo Verde':'Cape Verde',Curacao:'Curaçao','Democratic Republic of the Congo':'DR Congo',Macao:'Macau',Reunion:'Réunion','Saint Barthelemy':'Saint Barthélemy','Sao Tome and Principe':'São Tomé and Príncipe','Timor Leste':'Timor-Leste','U.S. Virgin Islands':'United States Virgin Islands',Vatican:'Vatican City','Pitcairn':'Pitcairn Islands'};
FM.world=FM.world.map(x=>[SAME[x[0]]||x[0],...x.slice(1)]).sort((a,b)=>a[0].localeCompare(b[0]));const have=new Set(FM.world.map(x=>x[0].replace(/^The /,'')));console.log('countries without a capital:',NEW.filter(c=>!have.has(c)).join(', ')||'none');
const put=(f,n,o)=>{const s=`window.${n}=`+JSON.stringify(o).replace(/</g,'\\u003c');fs.writeFileSync(U('../assets/'+f),s);console.log(f,(s.length/1024).toFixed(0)+' KB')};put('data.js','UF',UF);put('match.js','UFM',FM);
fs.writeFileSync(U('./facts/world-order.json'),JSON.stringify(R.map(r=>r.id)));
// how many have each fact, for the page with the sources
const k=JSON.parse(fs.readFileSync(U('./facts/counts.json'))),b=k.base||(k.base={...k}),c=f=>R.filter(f).length;delete b.base;
Object.assign(k,{all:b.all+R.length,geo:b.geo+c(r=>r.la!=null),real:b.real+c(r=>r.sT.length||r.f),fld:b.fld,price:b.price+c(r=>r.tl!=null||r.ta!=null),pay:b.pay+c(r=>r.pay!=null),photo:b.photo+c(r=>r.ph),acc:b.acc+c(r=>r.acc!=null),world:R.length});fs.writeFileSync(U('./facts/counts.json'),JSON.stringify(k));
console.log('universities',k.all,'countries',UF.K.length,'details',Math.ceil(R.length/N),'files',(ds/1048576).toFixed(1)+' MB');
