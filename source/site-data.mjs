// The site's data files: node site-data.mjs  (run data.mjs first)  ->  ../assets/data.js, match.js, more.js, land.js, geo.js
// facts/ holds what was collected on 2026-12-20: built.json (the big table), place, photo, subjects, us, topics, guide, world
import fs from 'fs';import{S}from'./facts/subjects.mjs';import{GUIDE,FEES}from'./facts/fixes.mjs';import{RG,SAYS}from'./facts/regions.mjs';
const J=f=>JSON.parse(fs.readFileSync(f)),U=f=>new URL(f,import.meta.url),A=f=>J(U('./facts/'+f+'.json')),d=J(U('./data.json')),rows=A('built').rows,F=[4,9,7,2,6,3,10,8,5,1]; // fields in the order of d.S
if(rows.length!=d.u.length)throw Error('the two files do not match');fs.mkdirSync(U('../assets/'),{recursive:true});
let geo=0,fld=0;const u=d.u.map((a,i)=>{const r=rows[i],f=F.map(k=>r['f'+k]||0),has=F.some(k=>r['f'+k]>0);if(r.lat!=null)geo++;if(has)fld++;const x=FEES(r);if(x){a=a.slice();a[8]=x.mt;a[9]=x.m3;a[10]=x.m4}return[...a,r.id,r.lat==null?null:+r.lat.toFixed(4),r.lon==null?null:+r.lon.toFixed(4),has?f:0,r.ygr||0]});
const put=(f,n,o)=>{const s=`window.${n}=`+JSON.stringify(o).replace(/</g,'\\u003c');fs.writeFileSync(U('../assets/'+f),s);console.log(f,(s.length/1024).toFixed(0)+' KB')};
put('data.js','UF',{K:d.K,S:d.S,M:d.M,u,cost:d.cost.map(c=>d.K[c[0]]=='Germany'?[c[0],c[1],0]:c)});put('land.js','UFLAND',{hu:d.hu,he:d.he,land:d.land});put('geo.js','UFGEO',{he:d.he,nb:d.land.nb,c:J(U('./geo.json')),hu:d.hu,s:J(U('./states.json')),l:J(U('./labels.json'))});

// the region of each university. The few without one get the region of the closest one in the same country
const CC=[...new Set(rows.map(r=>r.cc))],kOf=Object.fromEntries(rows.map((r,i)=>[r.cc,d.u[i][4]])),REG=[],regAt={};for(const c of Object.keys(RG))for(const[n,a]of Object.entries(RG[c])){if(/,|:/.test(n))throw Error('name '+n);const i=REG.push([kOf[c],n,(SAYS[c]||{})[n]??null])-1;for(const x of a)regAt[c+'|'+x]=i}
const reg=rows.map(r=>r.cc=='US'||!RG[r.cc]?-1:regAt[r.cc+'|'+r.estado]??null);rows.forEach((r,i)=>{if(reg[i]!==null)return;const same=rows.findIndex((q,j)=>q.cc==r.cc&&q.ciudad&&q.ciudad==r.ciudad&&reg[j]>=0);if(same>=0){reg[i]=reg[same];return}if(/Paris/.test(r.nombre)){reg[i]=regAt['FR|Ile-de-France'];return}let b=-1,m=1e9;if(r.lat!=null)rows.forEach((q,j)=>{if(q.cc!=r.cc||q.lat==null||!(reg[j]>=0))return;const x=(q.lat-r.lat)**2+((q.lon-r.lon)*Math.cos(r.lat*Math.PI/180))**2;if(x<m){m=x;b=reg[j]}});reg[i]=b});console.log('regions',REG.length,'universities in one',reg.filter(x=>x>=0).length);

// match.js: what the wishes are checked against. One short list per university, in the same order as data.js
const VET=S.findIndex(s=>s[0]=='medicine');
const place=A('place'),sub=A('subj'),us=A('us'),photo=A('photo'),topics=A('topics'),guide=A('guide'),world=A('world'),pc=v=>v==null?0:Math.round(v*100);
const deg=A('deg'),BIG=[],ix=(L,v)=>{let i=L.indexOf(v);if(i<0)i=L.push(v)-1;return i},BE=e=>/Hainaut|Liège|Luxembourg|Namur|Wallon/.test(e)?2:/Brux/.test(e)?3:1;for(const k in GUIDE)Object.assign(guide[k],GUIDE[k]);
// strength in research: mostly the h-index on a log scale (2,221 is the highest), and how often its recent papers are cited
const Q=r=>{const h=r.h||0;return Math.round(100*(.75*(h<50?h/500:.1+.9*Math.log(h/50)/Math.log(2221/50))+.25*Math.min(1,(r.cit2||0)/9)))};
const n={real:0,eng:0,sea:0,sub:0,acc:0,liv:0,pay:0,photo:0,city:0,price:0};
const m=rows.map((r,ri)=>{const p=place[r.id],x=us[r.id]||{},s=r.cc=='US'?sub.us[r.id.replace(/^US-/,'')]:sub.eu[r.id];if(s&&r.cc!='US'&&s[VET]>=20&&/veterin|tierärzt|vétérin/i.test(r.nombre+r.ingles))delete s[VET];if(s&&/Albrecht/.test(r.nombre))delete s[S.findIndex(x=>x[0]=='law')];if(s&&/conservation/i.test(r.nombre+r.ingles)&&!/musi/i.test(r.nombre+r.ingles))delete s[S.findIndex(x=>x[0]=='music')];if(p)n.sea++;if(s)n.sub++;if(x.acc!=null)n.acc++;if(x.liv!=null)n.liv++;if(x.pay!=null)n.pay++;if(r.mt!=null||r.m1!=null)n.price++;const g=deg[r.id],gs=g&&Object.keys(g.s).length;if(gs||s&&r.cc=='US')n.real++;if(g&&g.en!=null)n.eng++;
 return[p?p.sea==null?-1:Math.round(p.sea*10)/10:null,p?Math.round(p.pop/1000):null,p&&p.big?ix(BIG,p.big):-1,s?Object.entries(s).flatMap(([a,b])=>[+a,b]):0,x.acc==null?g&&g.acc!=null?g.acc:null:pc(x.acc),x.liv??null,r.mt==null&&r.m1!=null?r.m1:null,x.pay??null,x.fin==null?null:pc(x.fin),r.cc=='BE'?BE(r.estado||''):0,Q(r),gs||g&&g.g?[g.u||'p',Object.entries(g.s).flatMap(([a,b])=>[+a,b]),g.g||0]:0,g&&g.en!=null?g.en:null,r.cc!='US'&&r.hosp=='Sí'?1:0,reg[ri]]});
put('match.js','UFM',{sub:S.map(s=>s.slice(0,3)),big:BIG,reg:REG,m,guide,world});

// more.js: the rest, for the page of one university and the photos
const T=[],LI=[];const more=rows.map(r=>{const x=us[r.id]||{},p=photo[r.id],t=(topics[r.id]||[]).slice(0,5).map(a=>ix(T,a));if(p)p.k?n.city++:n.photo++;return[x.sat??null,x.debt??null,x.net??null,x.apply||0,p?[p.f,p.a||'',ix(LI,p.l||''),p.m,...(p.k?[p.s?1:p.k]:[])]:0,t.length?t:0]});
put('more.js','UFX',{topics:T,lic:LI,m:more});
fs.writeFileSync(U('./facts/counts.json'),JSON.stringify({all:rows.length,geo,fld,...n}));console.log('with a position',geo,'with graduates by field',fld,n);
