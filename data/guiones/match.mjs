import fs from 'fs';import {rd,norm,dom,base} from './lib.mjs';
const ror=JSON.parse(fs.readFileSync('../raw/ror.json'));const rid=new Map(ror.map(r=>[r.id,r]));
const wi=JSON.parse(fs.readFileSync('../raw/wd_ipeds.json'));const hd=rd('HD2024.csv').filter(r=>r.DEGGRANT=='1'&&r.CYACTIVE=='1'&&!['FM','MH','PW'].includes(r.STABBR));
console.log('US units',hd.length,'sector0',hd.filter(r=>r.SECTOR=='0').map(r=>r.INSTNM).slice(0,12));
const eter=JSON.parse(fs.readFileSync('../raw/eter.json'));const lat=new Map();for(const r of eter){const i=r['BAS.ETERID'];if(!lat.has(i)||lat.get(i)['BAS.REFYEAR']<r['BAS.REFYEAR'])lat.set(i,r)}
const units=[...hd.map(r=>({k:'US:'+r.UNITID,c:'US',names:[r.INSTNM,...(r.IALIAS||'').split('|')].filter(Boolean),web:r.WEBADDR,city:r.CITY,lat:+r.LATITUDE,lng:+r.LONGITUD})),...[...lat.values()].map(r=>({k:'EU:'+r['BAS.ETERID'],c:r['BAS.COUNTRY']=='EL'?'GR':r['BAS.COUNTRY'],names:[r['BAS.INSTNAME'],r['BAS.INSTNAMEENGL']].filter(Boolean),web:r['BAS.WEBSITE'],city:r['GEO.CITY'],lat:+r['GEO.COORDLAT'],lng:+r['GEO.COORDLON'],ror:r['BAS.RORID']}))];
const out=new Map(),used=new Map();const set=(u,id,how)=>{if(!id||out.has(u.k)||used.has(id))return false;out.set(u.k,{ror:id,how});used.set(id,u.k);return true};
const full=x=>x?(x.startsWith('http')?x:'https://ror.org/'+x):null;const terr=new Set(['PR','GU','VI','AS','MP']);const cc=r=>terr.has(r.c)?'US':r.c;
const km=(u,r)=>{if(!u.lat||!r.lat)return null;const t=Math.PI/180,a=Math.sin((u.lat-r.lat)*t/2)**2+Math.cos(u.lat*t)*Math.cos(r.lat*t)*Math.sin((u.lng-r.lng)*t/2)**2;return 12742*Math.asin(Math.sqrt(a))};
const tok=s=>new Set(norm(s).split(' ').filter(x=>x.length>1));const sim=(a,b)=>{const A=tok(a),B=tok(b);if(!A.size||!B.size)return 0;let n=0;for(const x of A)if(B.has(x))n++;return n/Math.max(A.size,B.size)};
const best=(u,r)=>{let m=0;for(const a of u.names)for(const b of r.names)m=Math.max(m,sim(a,b));return m};
for(const u of units)if(u.ror)set(u,full(u.ror),'ETER');
const nm=new Map();for(const r of ror)if(r.st!='inactive')for(const n of r.names){const k=cc(r)+'|'+norm(n);(nm.get(k)||nm.set(k,new Set()).get(k)).add(r)}
const tryName=(u,names)=>{for(const n of names){const s=nm.get(u.c+'|'+norm(n));if(!s)continue;const c=[...s].filter(r=>{const d=km(u,r);return d===null||d<60});if(c.length==1&&set(u,c[0].id,'nombre'))return}};
for(const u of units)if(!out.has(u.k))tryName(u,u.names.slice(0,u.c=='US'?1:2));
const w=new Map();for(const x of wi)if(x.ror)(w.get(x.ipeds)||w.set(x.ipeds,new Set()).get(x.ipeds)).add(full(x.ror));
const wc=[];for(const u of units)if(u.c=='US'&&!out.has(u.k))for(const id of w.get(u.k.slice(3))||[]){const r=rid.get(id);wc.push([r?best(u,r):0.3,u,id])}wc.sort((a,b)=>b[0]-a[0]);for(const [s,u,id] of wc)if(s>=.3)set(u,id,'Wikidata');
for(const u of units)if(!out.has(u.k))tryName(u,u.names);
const dm=new Map();for(const r of ror)if(r.st!='inactive')for(const h of new Set([dom(r.web),...r.dom].filter(Boolean).map(base))){const k=cc(r)+'|'+h;(dm.get(k)||dm.set(k,new Set()).get(k)).add(r)}
const dc=[];for(const u of units)if(!out.has(u.k)&&u.web)for(const r of dm.get(u.c+'|'+base(dom(u.web)))||[])if(!used.has(r.id))dc.push([best(u,r),u,r]);dc.sort((a,b)=>b[0]-a[0]);for(const [s,u,r] of dc)if(s>=.4)set(u,r.id,'web');
const st={};for(const u of units){const k=(u.c=='US'?'US ':'EU ')+(out.get(u.k)?.how||'SIN ROR');st[k]=(st[k]||0)+1}console.log(st);
fs.writeFileSync('../raw/rormap.json',JSON.stringify(Object.fromEntries(out)));
const ms=units.filter(u=>!out.has(u.k)&&u.c=='US');console.log('US sin ROR ej',ms.slice(0,400).filter((_,i)=>i%25==0).map(u=>u.names[0]));
