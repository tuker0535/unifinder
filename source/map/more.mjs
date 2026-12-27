// node map/more.mjs  ->  map/more.json + map/data/*.json
// The friend's map knows 33,759 universities. This adds the ones only UniFinder has (its own and those of the other friend),
// takes out the doubles, and says which row of the map is which university of the site. Run it after world-data.mjs.
import fs from 'fs';import{createRequire}from'module';import{createHash}from'crypto';const md5=s=>createHash('md5').update(s).digest('hex');
const H=f=>new URL(f,import.meta.url),J=f=>JSON.parse(fs.readFileSync(f,'utf8')),O=new URL('in/',import.meta.url),F=f=>J(H('friend/data/'+f+'.json'));
const{X,W}=createRequire(import.meta.url)('../tests/load.cjs'),U=X.U,K=X.D.K,FX=1.13;
const A=J(new URL('A.json',O)),m=J(new URL('match3.json',O)).mine,drop=J(new URL('drop.json',O)),N=J(new URL('namesA.json',O)),rows=J(H('../facts/world-rows.json')),N0=A.length;
const cc=Object.fromEntries(Object.entries(N).map(([k,v])=>[v[0],k])),byId=new Map(U.map(u=>[u.id,u])),raw=new Map(rows.map(r=>[r.id,r]));
const CC={},ccOf=u=>{const r=raw.get(u.id);return r?r.cc:CC[u.k]??=(()=>{const i=m.findIndex((k,i)=>k>=0&&U[i].k==u.k);return i>=0?A[m[i]].cc:cc[K[u.k]]})()};
// 1. rows of the map that are one of the site's first universities
const own=[];m.forEach((k,i)=>{if(k>=0)own.push([k,U[i].id])});own.sort((a,b)=>a[0]-b[0]);
const show=own.filter(([k])=>A[k].hid).map(x=>x[0]),hide=drop;
// 2. the ones the map does not have
const more=[...U.slice(0,m.length).filter((u,i)=>m[i]<0),...rows.filter(r=>r.id[0]=='B').map(r=>byId.get(r.id))];
const bad=more.filter(u=>!u);if(bad.length)throw new Error('without a row on the site: '+bad.length);
const S36={biz:2,finance:2,accounting:2,marketing:2,law:4,medicine:1,nursing:8,dentistry:9,pharmacy:10,physiotherapy:16,mechanical:3,electrical:3,civil:3,chemeng:3,aerospace:3,biomedical:3,industrial:3,energy:3,architecture:6,design:7,art:25,music:24,film:26,history:21,languages:22,literature:22,philosophy:23,theatre:27,cs:0,ai:0,cyber:0,games:0,psychology:5,economics:13,politics:14,sociology:32,journalism:12,geography:33,tourism:29,sport:28,aviation:35,farming:31,forestry:31,vet:17,biology:15,marine:15,chemistry:20,physics:19,maths:18,environment:30,geology:33,astronomy:19,teaching:11};
const SX=W.SUB.map(s=>S36[s[0]]??-1),LG={English:'en',Spanish:'es',French:'fr',German:'de',Italian:'it',Portuguese:'pt'};
const live=A.filter(r=>!r.hid),grid=new Map(),cell=(a,b)=>Math.floor(a)+','+Math.floor(b);for(const r of live){const g=cell(r.la,r.lo);(grid.get(g)||grid.set(g,[]).get(g)).push(r)}
const near=(la,lo,c)=>{let b=null,d=1e9;for(let z=0;z<4&&!b;z++)for(let i=-z-1;i<=z+1;i++)for(let j=-z-1;j<=z+1;j++)for(const r of grid.get(cell(la+i,lo+j))||[]){if(r.cc!=c)continue;const e=X.km(la,lo,r.la,r.lo);if(e<d){d=e;b=r}}return b&&{r:b,d}};
const T=new Map();for(const r of live)if(r.c)T.set(r.cc+'|'+X.norm(r.c),r);
// four whose town is not on the map: the middle of the town, marked as an approximate place
const TOWN={"Ecole Industrielle et Commerciale d'Ecaussinnes":{la:50.5656,lo:4.1667},'Institut supérieur européen de gestion Marketing':{la:48.8566,lo:2.3522},'Parsons Paris':{la:48.8566,lo:2.3522},'ESI Business School':{la:48.8397,lo:2.2399}};
const out=[],apx=[],usd=v=>v==null?null:Math.round(v*FX/10)*10;let noPlace=[],noC=new Set();
const s1=Array.from({length:8},()=>[]),s2=[],pick=[];
more.forEach((u,i)=>{const r=raw.get(u.id),c=ccOf(u);if(!N[c])noC.add(c+' '+K[u.k]);let la=u.la,lo=u.lo;if(la==null){const t=T.get(c+'|'+X.norm(u.c||''))||TOWN[u.n];if(t){la=t.la;lo=t.lo;apx.push(i)}else noPlace.push(u.n+' | '+u.c+' | '+K[u.k])}
 const us=u.k==X.US,l=r?r.tl:us?usd(u.mt??u.m3):usd(u.mt??u.m1),a=r?r.ta:us?usd(u.m3??u.mt):usd(u.m3),web=u.w?u.w.replace(/^https?:\/\//,'').replace(/\/$/,''):r&&r.w?String(r.w).replace(/^https?:\/\//,'').replace(/\/$/,''):'';
 const est=r?(r.own?0:1):us?0:1,o=u.o||(r&&r.o)||'',lang=(u.lang||r&&r.lang||[])[0];
 out.push([u.n,u.c||'',c,la==null?null:+la.toFixed(5),lo==null?null:+lo.toFixed(5),u.ci||0,web,o,o?LG[lang]||'':'',u.pu===1?1:u.pu===0?2:0,l,a,l!=null||a!=null?est:0,u.st||0]);pick.push({la,lo,c});
 const v=new Array(36).fill(0),put=(s,x)=>{const q=SX[s];if(q>=0&&v[q]<x)v[q]=x};if(r){for(const s of r.sR||[])put(s,2);for(const s of r.sT||[])put(s,9);for(const s of r.sN||[])if(SX[s]>=0)v[SX[s]]=4}else for(let z=0;z<(u.sb||[]).length;z+=2)put(u.sb[z],9);
 for(let z=0;z<8;z++)s1[z].push(v[z]);s2.push(v.slice(8).join(''))});
// 3. the real prices of the American ones where the map only had the usual price of the country
// a campus whose main university is one of the doubles belongs to the one that stays
const gone=new Set(hide),kids=new Set(A.filter(r=>r.par!=null&&gone.has(r.par)).map(r=>r.par)),stay=new Map(J(new URL('drop2.json',O))),moved=[...kids].map(k=>{const i=stay.get(k);return[k,m[i]>=0?m[i]:N0+more.indexOf(U[i])]});
const pr=[];m.forEach((k,i)=>{const u=U[i];if(k<0||u.k!=X.US||A[k].op)return;const l=usd(u.mt??u.m3),a=usd(u.m3??u.mt);if(l!=null)pr.push([k,l,a])});
// a photo of its own, where there is one
const PM=JSON.parse(fs.readFileSync(H('../../assets/more.js'),'utf8').replace(/^window\.UFX=/,'').replace(/;?\s*$/,'')),ph=more.map(u=>{const r=raw.get(u.id);if(r)return r.ph&&r.ph[0]?[r.ph[0].replace(/ /g,'_'),r.ph[1]||'',r.ph[2]||'',md5(r.ph[0].replace(/ /g,'_')).slice(0,2)]:0;const p=PM.m[u.i]&&PM.m[u.i][4];return p&&!p[4]?[p[0].replace(/ /g,'_'),p[1]||'',PM.lic[p[2]]||'',p[3]]:0});
fs.writeFileSync(H('more.json'),JSON.stringify({v:1,n0:N0,own:[own.map((x,i)=>x[0]-(i?own[i-1][0]:0)),own.map(x=>x[1])],id:more.map(u=>u.id),show,hide,apx,moved,pr,ph,u:out}));
// 4. the files with one place per row get the new rows too
fs.mkdirSync(H('data/'),{recursive:true});const put=(f,j)=>fs.writeFileSync(H('data/'+f+'.json'),JSON.stringify(j)),n=N0+more.length,pad=(s,c)=>s+c.repeat(more.length);
{const j=F('subjects');j.n=n;j.c=j.c.map((s,i)=>s+s1[i].join(''));if(typeof j.o=='string'&&j.o.length==N0)j.o=pad(j.o,'0');put('subjects',j)}
{const j=F('subjects2');j.n=n;j.b+=s2.join('');put('subjects2',j)}
{const j=F('around');j.n=n;for(const k of['bars','stops','rail','stud'])j[k]=pad(j[k],' ');put('around',j)}
{const j=F('regions'),P={'~':1,'}':1,'|':1},at=[];let i=0;for(let k=0;k<N0;k++){let s=j.s[i++];if(P[s])s+=j.s[i++];at[k]=s}let got=0;for(const p of pick){const q=p.la==null?null:near(p.la,p.lo,p.c),s=q&&q.d<12?at[q.r.k]:' ';if(s!=' ')got++;j.s+=s}j.n=n;put('regions',j);console.log('region of the closest one',got)}
{const j=F('tz');const count={},let_={};A.forEach(r=>{const x=j.x[r.cc],i=count[r.cc]=(count[r.cc]??-1)+1;if(x)let_[r.k]=x[1][i]});const miss=new Set();for(const p of pick){const x=j.x[p.c];if(x){const q=p.la==null?null:near(p.la,p.lo,p.c);x[1]+=q?let_[q.r.k]:x[1][0]}else if(j.c[p.c]==null)miss.add(p.c)}j.n=n;put('tz',j);console.log('countries without a time zone',[...miss])}
console.log({rows:n,visible:live.length+show.length-hide.length+more.length,site:U.length,own:own.length,show:show.length,hide:hide.length,moved:moved.length,lost:moved.filter(x=>x[1]<0).map(x=>A[x[0]].n),more:more.length,apx:apx.length,noPlace,noC:[...noC],prices:pr.length,priced:out.filter(o=>o[10]!=null||o[11]!=null).length,photos:ph.filter(Boolean).length,type0:out.filter(o=>!o[9]).length});
