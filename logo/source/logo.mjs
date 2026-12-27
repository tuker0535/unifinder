import fs from 'fs';
export const B='#1F5BFF',N='#0A1A3F',BL='#4C82FF',W='#FFFFFF';
const f=n=>+n.toFixed(2);
// ---------- mark: everything is drawn on one centre (0,0); lens radius 150, building inscribed in radius 112
const R=150,I=112;
const round=(pts,r)=>{let d='';const n=pts.length;for(let i=0;i<n;i++){const p=pts[i],a=pts[(i+n-1)%n],b=pts[(i+1)%n];const u=(q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/L,(q[1]-p[1])/L]};const ua=u(a),ub=u(b);const cos=ua[0]*ub[0]+ua[1]*ub[1],t=r/Math.tan(Math.acos(cos)/2);const s=[p[0]+ua[0]*t,p[1]+ua[1]*t],e=[p[0]+ub[0]*t,p[1]+ub[1]*t];const cr=(p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]);d+=(i?'L':'M')+f(s[0])+' '+f(s[1])+`A${r} ${r} 0 0 ${cr>0?1:0} ${f(e[0])} ${f(e[1])}`}return d+'Z'};
export function mark({gap=0,hw=52,len=118,ry=-46,ap=-104,top=-24,cw=35,step=67}={}){
 const x=Math.sqrt(I*I-ry*ry);const roof=round([[0,ap],[x,ry],[-x,ry]],5);
 const col=(c)=>{const a=c-cw/2,b=c+cw/2,ya=Math.sqrt(I*I-a*a),yb=Math.sqrt(I*I-b*b);return `M${f(a)} ${top}H${f(b)}V${f(yb)}A${I} ${I} 0 0 1 ${f(a)} ${f(ya)}Z`};
 const cols=[-step,0,step].map(col).join('');
 const k=Math.SQRT1_2,h=hw/2;let lens,handle=null;
 const end=R+len; // centre of the round tip
 if(!gap){const a0=Math.asin(h/R);const p=(t)=>[f(R*Math.cos(t)),f(R*Math.sin(t))];const q=Math.PI/4;const p1=p(q-a0),p2=p(q+a0);const t1=[f(end*k+h*k),f(end*k-h*k)],t2=[f(end*k-h*k),f(end*k+h*k)];
  lens=`M${p1.join(' ')}L${t1.join(' ')}A${h} ${h} 0 0 1 ${t2.join(' ')}L${p2.join(' ')}A${R} ${R} 0 1 1 ${p1.join(' ')}Z`;}
 else{lens=`M${R} 0A${R} ${R} 0 1 1 ${-R} 0A${R} ${R} 0 1 1 ${R} 0Z`;const R2=R+gap,a0=Math.asin(h/R2),q=Math.PI/4,p=(t)=>[f(R2*Math.cos(t)),f(R2*Math.sin(t))];const p1=p(q-a0),p2=p(q+a0);const t1=[f(end*k+h*k),f(end*k-h*k)],t2=[f(end*k-h*k),f(end*k+h*k)];handle=`M${p1.join(' ')}L${t1.join(' ')}A${h} ${h} 0 0 1 ${t2.join(' ')}L${p2.join(' ')}A${R2} ${R2} 0 0 0 ${p1.join(' ')}Z`}
 return {lens:lens+(handle||''),uni:roof+cols,box:[-R,-R,f(end*k+h),f(end*k+h)]};
}
// ---------- letters: x-height 100, baseline y=100
const s=23,h=20,C=-40,A=-46;
const G={
U:{w:106,d:(()=>{const w=106,S=25,H=22,r=w/2,cy=102-r;return `M0 ${C}V${cy}A${r} ${r} 0 0 0 ${w} ${cy}V${C}H${w-S}V${cy}A${r-S} ${r-H} 0 0 1 ${S} ${cy}V${C}Z`})()},
F:{w:80,d:`M0 ${C}H80V${C+22}H25V21H72V43H25V100H0Z`},
i:{w:s,d:`M0 0H${s}V100H0Z M${s/2-15} -30A15 15 0 1 1 ${s/2+15} -30A15 15 0 1 1 ${s/2-15} -30Z`},
n:{w:85,d:(()=>{const w=85,x0=7,rx=(w-x0)/2,cx=x0+rx,ry=41,cy=ry-1.5,yi=f(cy-ry*Math.sqrt(1-((s-cx)/rx)**2));const irx=(w-2*s)/2,iry=ry-h+1.5,icy=h-0.0+iry-1.5+0;return `M0 0H${s}V${yi}A${rx} ${ry} 0 0 1 ${w} ${cy}V100H${w-s}V${f(icy)}A${irx} ${f(iry)} 0 0 0 ${s} ${f(icy)}V100H0Z`})()},
d:{w:104,d:(()=>{const w=104,rx=52,ry=51.5,cy=50,x=w-s,dy=ry*Math.sqrt(1-((x-rx)/rx)**2);const irx=rx-s,iry=ry-h;return `M${x} ${A}H${w}V100H${x}V${f(cy+dy)}A${rx} ${ry} 0 1 1 ${x} ${f(cy-dy)}Z M${s} ${cy}A${irx} ${iry} 0 1 0 ${w-s} ${cy}A${irx} ${iry} 0 1 0 ${s} ${cy}Z`})()},
e:{w:104,d:(()=>{const rx=52,ry=51.5,cx=52,cy=50,irx=rx-s,iry=ry-h,b1=40,b2=57,yt=74;const X=(a,b,y)=>a*Math.sqrt(1-((y-cy)/b)**2);const o2=f(cx+X(rx,ry,b2)),i2=f(cx-X(irx,iry,b2)),it=f(cx+X(irx,iry,yt)),ot=f(cx+X(rx,ry,yt)),i1=X(irx,iry,b1);return `M${o2} ${b2}H${i2}A${irx} ${iry} 0 0 0 ${it} ${yt}H${ot}A${rx} ${ry} 0 1 1 ${o2} ${b2}Z M${f(cx-i1)} ${b1}H${f(cx+i1)}A${irx} ${iry} 0 0 0 ${f(cx-i1)} ${b1}Z`})()},
r:{w:57,d:(()=>{const x0=7,rx=39,cx=46,ry=41,cy=39.5,yi=f(cy-ry*Math.sqrt(1-((s-cx)/rx)**2));return `M0 0H${s}V${yi}A${rx} ${ry} 0 0 1 ${cx} -1.5H57V19.5H49A26 24 0 0 0 ${s} 43.5V100H0Z`})()}
};
const K={Un:23,ni:25,iF:27,Fi:13,in:25,nd:17,de:17,er:18};
// moves a path by dx,dy and scales it (absolute commands M L H V A Z only)
export function tr(d,k,dx,dy){const T=d.match(/[MLHVAZ]|-?[\d.]+/g);let o='',c='',i=0;while(i<T.length){if(/[A-Z]/.test(T[i]))c=T[i++];if(c=='Z'){o+='Z';continue}const n=()=>+T[i++];if(c=='M'||c=='L')o+=c+f(n()*k+dx)+' '+f(n()*k+dy);else if(c=='H')o+='H'+f(n()*k+dx);else if(c=='V')o+='V'+f(n()*k+dy);else if(c=='A'){const a=n(),b=n(),r=n(),l=n(),s=n(),x=n(),y=n();o+=`A${f(a*k)} ${f(b*k)} ${r} ${l} ${s} ${f(x*k+dx)} ${f(y*k+dy)}`}}return o}
export function word(t='UniFinder'){let x=0;const out=[];[...t].forEach((c,i)=>{if(i)x+=K[t[i-1]+c]??20;out.push({c,x,d:tr(G[c].d,1,x,0)});x+=G[c].w});return {w:x,out}}
