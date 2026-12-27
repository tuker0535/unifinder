import fs from 'fs';import {grad} from './grad.mjs';import {soft} from './soft.mjs';import {word,tr,B,N,BL,W} from './logo.mjs';
const OUT=process.argv[2]||'out';fs.mkdirSync(OUT,{recursive:true});const f=n=>+n.toFixed(2);
const wd=word();wd.out.forEach(q=>{q.d=soft(q.d,3.5)});
const base={R:148,ring:44,hw:58,len:100,fl:13,tilt:-12,a:200,b:75,th:10,bw:108,slit:12,gap:14,cord:12,ox:40,hang:66,tw:36,tn:20,thh:56,btn:15,rb:10,c1:10,c2:16};
const m=grad(base),ms=grad({...base,ring:52,hw:74,len:78,slit:20,gap:24,th:2,a:206,b:84,cord:22,hang:70,tw:46,tn:34,thh:70,btn:0,ox:34,plain:1});
const P=(d,c,id)=>`<path id="${id}" d="${d}" fill="${c}" fill-rule="evenodd"/>`;
// c = [lens, hat, cord]
export const mk=(M,k,x,y,[c1,c2,c3],id='Mark')=>{const t=d=>tr(d,k,x,y),tile=c1==W;if(M==ms)return `<g id="${id}">${P(t(M.lens),c1,"Magnifying glass")}<g id="Graduation cap">${P(t(M.base),c2,"Cap")}${P(t(M.cordHang),c3,"Cord")}${P(t(M.tuft),c3,"Tassel")}${P(t(M.board),c2,"Board")}</g></g>`;return `<g id="${id}">${P(t(M.lens),c1,'Magnifying glass')}<g id="Graduation cap">${P(t(M.base),c2,'Cap')}${P(t(M.board),c2,'Board')}${tile?P(t(M.cordTop),c3,'Cord')+P(t(M.cordHang),c2,'Cord end'):P(t(M.cord),c3,'Cord')}${P(t(M.button),c3,'Button')}${P(t(M.tuft),tile?c2:c3,'Tassel')}</g></g>`};
const b=m.box,K=272/(b[3]-b[1]),cy=146-b[3]*K,G=40,X0=-b[0]*K,wx=X0+b[2]*K+G-8,LW=wx+wd.w,top=b[1]*K+cy,bot=b[3]*K+cy,LH=bot-top; // the lens is exactly as tall as the capitals
const lock=(k,x,y,c,c1,c2)=>{const oy=y-top*k,l=(a,q)=>a.map(z=>P(tr(z.d,k,x+wx*k,oy),q,z.c)).join('');return `<g id="UniFinder">${mk(m,K*k,x+X0*k,oy+cy*k,c)}<g id="Uni">${l(wd.out.slice(0,3),c1)}</g><g id="Finder">${l(wd.out.slice(3),c2)}</g></g>`};
const svg=(w,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${f(w)}" height="${f(h)}" viewBox="0 0 ${f(w)} ${f(h)}" fill="none">${s}</svg>`;
const rect=(x,y,w,h,c,r=0)=>`<rect id="Background" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const fit=(M,s,x,y,c,id)=>{const q=M.box,k=s/Math.max(q[2]-q[0],q[3]-q[1]);return mk(M,k,x+(s-(q[2]-q[0])*k)/2-q[0]*k,y+(s-(q[3]-q[1])*k)/2-q[1]*k,c,id)};
const D=[BL,W,BL],L=[B,N,B],T=[W,W,B];const S=(n,x)=>fs.writeFileSync(`${OUT}/${n}.svg`,x);
S('logo-for-dark',svg(LW,LH,lock(1,0,0,D,W,BL)));S('logo-for-white',svg(LW,LH,lock(1,0,0,L,N,B)));
S('mark',svg(b[2]-b[0],b[3]-b[1],mk(m,1,-b[0],-b[1],L)));const s=ms.box;S('mark-small',svg(s[2]-s[0],s[3]-s[1],mk(ms,1,-s[0],-s[1],L)));
const icon=(x,y,z,r)=>`<g id="App icon">${rect(x,y,z,z,B,r)}${fit(m,z*.7,x+z*.15,y+z*.145,T)}</g>`;S('app-icon',svg(1024,1024,icon(0,0,1024,230)));
const k1=1.16,k2=.58,cyl=(h,k)=>(h-LH*k)/2-4*k;
const body=`<g id="Logo on navy">${rect(0,0,1600,620,N)}${lock(k1,(1600-LW*k1)/2,cyl(620,k1),D,W,BL)}</g><g id="Logo on white">${rect(0,620,800,580,W)}${lock(k2,(800-LW*k2)/2,620+cyl(580,k2),L,N,B)}</g><g id="App icon on light blue">${rect(800,620,400,580,'#EAF0FF')}${icon(900,810,200,45)}</g><g id="Small sizes">${rect(1200,620,400,580,W)}${[[96,1258,m],[48,1386,m],[28,1466,ms],[18,1526,ms]].map(([w,x,M])=>fit(M,w,x,910-w/2,L,`Mark ${w}px`)).join('')}</g>`;
S('board',svg(1600,1200,body));fs.writeFileSync('final.html',`<meta charset=utf8><body style="margin:0">${svg(1600,1200,body)}`);
fs.writeFileSync('fzoom.html',`<meta charset=utf8><body style="margin:20px;background:#fff">${svg(LW,LH,lock(1,0,0,L,N,B)).replace('<svg','<svg style="width:1500px;height:auto"')}<br>${svg(b[2]-b[0],b[3]-b[1],mk(m,1,-b[0],-b[1],L)).replace('<svg','<svg style="height:560px;width:auto;margin:30px 60px 0 0"')}${svg(s[2]-s[0],s[3]-s[1],mk(ms,1,-s[0],-s[1],L)).replace('<svg','<svg style="height:300px;width:auto"')}`);
