// the logo's magnifying glass at any size, and the map's colours
window.GLASS=(()=>{// Magnifying glass wearing a real graduation cap: board, cap part, button, cord and tassel. Round lens, soft corners.
const f=n=>+n.toFixed(2),k=Math.SQRT1_2;
const cor=(A,P,B,r)=>{const U=Q=>{const l=Math.hypot(Q[0]-P[0],Q[1]-P[1]);return[(Q[0]-P[0])/l,(Q[1]-P[1])/l]},ua=U(A),ub=U(B),an=Math.acos(ua[0]*ub[0]+ua[1]*ub[1]),d=r/Math.tan(an/2),z=(P[0]-A[0])*(B[1]-P[1])-(P[1]-A[1])*(B[0]-P[0]);const bi=[ua[0]+ub[0],ua[1]+ub[1]],bl=Math.hypot(...bi),e=r/Math.sin(an/2);return{o:[P[0]+bi[0]/bl*e,P[1]+bi[1]/bl*e],p:[P[0]+ua[0]*d,P[1]+ua[1]*d],r,w:z>0?1:0,q:[P[0]+ub[0]*d,P[1]+ub[1]*d]}};
function grad(o={}){const c={R:132,ring:38,tilt:-10,hw:52,len:92,fl:12,a:188,b:72,gap:14,slit:11,th:30,bw:110,c1:9,c2:14,rb:9,side:-1,cord:10,ox:42,hang:74,tw:30,tn:17,thh:50,btn:13,glint:0,...o};
 const{R,ring,hw,len,fl,a,b,gap,slit,th,bw,rb}=c,t=c.tilt*Math.PI/180,rot=P=>[P[0]*Math.cos(t)-P[1]*Math.sin(t),P[0]*Math.sin(t)+P[1]*Math.cos(t)],s=P=>f(P[0])+' '+f(P[1]),q=P=>s(rot(P));
 const hh=hw/2,h45=P=>s([P[0]*k-P[1]*k,P[0]*k+P[1]*k]),cx=Math.sqrt((R+fl)**2-(hh+fl)**2),cy=hh+fl,tc=R/(R+fl),end=R+len,r=R-ring;
 let lens=`M${h45([cx*tc,-cy*tc])}A${fl} ${fl} 0 0 0 ${h45([cx,-hh])}L${h45([end,-hh])}A${hh} ${hh} 0 0 1 ${h45([end,hh])}L${h45([cx,hh])}A${fl} ${fl} 0 0 0 ${h45([cx*tc,cy*tc])}A${R} ${R} 0 1 1 ${h45([cx*tc,-cy*tc])}ZM${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`;
 const Rc=R+gap,L=Math.hypot(a,b),sv=slit*L/a,yc=-(Rc+th+sv+b);
 const top=[0,yc-b],ri=[a,yc],bo=[0,yc+b],le=[-a,yc];const C=(x,first)=>(first?'M':'L')+q(x.p)+`A${f(x.r)} ${f(x.r)} 0 0 ${x.w} ${q(x.q)}`;
 const bx=[cor(le,top,ri,c.c2),cor(top,ri,bo,c.c1),cor(ri,bo,le,c.c2),cor(bo,le,top,c.c1)];const board=bx.map((x,i)=>C(x,!i)).join('')+'Z';
 const v=x=>yc+b+sv-b*Math.abs(x)/a,bc=[bw-rb,-Math.sqrt((Rc+rb)**2-(bw-rb)**2)],bt=[bc[0]*Rc/(Rc+rb),bc[1]*Rc/(Rc+rb)];
 const base=C(cor([-bw,0],[-bw,v(bw)],[0,v(0)],7),1)+C(cor([-bw,v(bw)],[0,v(0)],[bw,v(bw)],c.c2+slit))+C(cor([0,v(0)],[bw,v(bw)],[bw,0],7))+`L${q([bw,bc[1]])}A${rb} ${rb} 0 0 1 ${q(bt)}A${Rc} ${Rc} 0 0 0 ${q([-bt[0],bt[1]])}A${rb} ${rb} 0 0 1 ${q([-bw,bc[1]])}Z`;
 // cord: from the button to the edge of the board, then straight down
 const C0=rot([0,yc]),ex=a-c.ox,E=rot([c.side*ex,yc+b*(1-ex/a)*.35]),D=[E[0],E[1]+c.hang],w=c.cord/2,rf=15;
 const x=cor(C0,E,D,rf),u1=[(E[0]-C0[0]),(E[1]-C0[1])],l1=Math.hypot(...u1);u1[0]/=l1;u1[1]/=l1;const n1=[-u1[1],u1[0]],sg=x.w?1:-1; // n1 points to the inner side for sg=1
 const P=(Q,n,d)=>[Q[0]+n[0]*d,Q[1]+n[1]*d],n2=[-1,0];
 const cord=`M${s(P(C0,n1,-w))}L${s(P(x.p,n1,-w))}A${f(rf+sg*w)} ${f(rf+sg*w)} 0 0 ${x.w} ${s(P(x.q,n2,-w))}L${s(P([D[0],D[1]+8],n2,-w))}L${s(P([D[0],D[1]+8],n2,w))}L${s(P(x.q,n2,w))}A${f(rf-sg*w)} ${f(rf-sg*w)} 0 0 ${1-x.w} ${s(P(x.p,n1,w))}L${s(P(C0,n1,w))}Z`;
 const cordTop=`M${s(P(C0,n1,-w))}L${s(P(E,n1,-w))}L${s(P(E,n1,w))}L${s(P(C0,n1,w))}Z`,cordHang=`M${f(E[0]-w)} ${f(E[1])}H${f(E[0]+w)}V${f(D[1]+8)}H${f(E[0]-w)}Z`;
 const bb=c.btn,bk=bb*.62;const button=`M${s([C0[0]-bb,C0[1]])}A${bb} ${f(bk)} 0 1 1 ${s([C0[0]+bb,C0[1]])}A${bb} ${f(bk)} 0 1 1 ${s([C0[0]-bb,C0[1]])}Z`;
 const T=[[D[0]-c.tn/2,D[1]],[D[0]+c.tn/2,D[1]],[D[0]+c.tw/2,D[1]+c.thh],[D[0]-c.tw/2,D[1]+c.thh]],Tt=[cor(T[3],T[0],T[1],6),cor(T[0],T[1],T[2],6),cor(T[1],T[2],T[3],6),cor(T[2],T[3],T[0],6)];const tuft=Tt.map((z,i)=>(i?'L':'M')+s(z.p)+`A6 6 0 0 ${z.w} ${s(z.q)}`).join('')+'Z';
 const g=r-17,glint=c.glint?`M${s([-g*Math.cos(.35),-g*Math.sin(.35)])}A${g} ${g} 0 0 1 ${s([-g*Math.cos(1.15),-g*Math.sin(1.15)])}`:null;
 const pts=bx.flatMap(z=>{const O=rot(z.o);return[[O[0]-z.r,O[1]-z.r],[O[0]+z.r,O[1]]]}),X=f(end*k+hh);
 return{lens,board,base,cord,cordTop,cordHang,button,tuft,glint,E,box:[Math.min(-R,D[0]-c.tw/2,...pts.map(z=>z[0]))-1,Math.min(...pts.map(z=>z[1]))-1,Math.max(X,...pts.map(z=>z[0]))+1,X]}}

const O={"R":148,"ring":25,"hw":46,"len":104,"fl":13,"tilt":-14,"a":124,"b":47,"th":6,"bw":66,"slit":8,"gap":9,"cord":8,"ox":24,"hang":40,"tw":25,"tn":14,"thh":40,"btn":10,"rb":7,"c1":8,"c2":11},p=(d,f)=>'<path fill="'+f+'" d="'+d+'"/>',paint=(g,A,B)=>p(g.lens,A)+p(g.base,A)+p(g.cordHang,A)+p(g.tuft,A)+p(g.board,A)+p(g.cordTop,B)+p(g.button,B);
// r: inner radius in drawing units. The ring and handle keep their thickness, the cap grows a little.
function draw(r){const q=Math.max(1,Math.min(1.7,(r/123)**.4)),g=grad({...O,R:r+O.ring,a:O.a*q,b:O.b*q,bw:O.bw*q,hang:O.hang*q,th:O.th*q}),all=g.lens+g.base+g.cordHang+g.tuft+g.board;return{lens:g.lens+g.base+g.board,svg:'<path d="'+all+'" fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round"/>'+paint(g,'#1F5BFF','#fff')}}
function pin(){const e=document.createElement('div');e.style.cssText='width:24px;height:24px;border-radius:50%;background:#1F5BFF;border:5px solid #fff;box-shadow:0 0 0 2px #0A1A3F,0 6px 14px rgba(10,26,63,.4);box-sizing:border-box';return e}
const C={background:'#F3F6FF',park:'#CFECD3',water:'#BFDBFF',landcover_wood:'#D6EDD6',landuse_residential:'#E5EAFA',building:'#DCE3F6',road_area_pier:'#F3F6FF'};
async function style(){let s;try{const r=await fetch('https://tiles.openfreemap.org/styles/positron');if(!r.ok)return null;s=await r.json()}catch{return null}
 if(s.sources.ne2_shaded){delete s.sources.ne2_shaded;s.layers=s.layers.filter(l=>l.source!='ne2_shaded')}
 for(const l of s.layers){const p=l.paint||(l.paint={}),id=l.id;if(C[id])p[l.type=='background'?'background-color':'fill-color']=C[id];if(id=='building')p['fill-outline-color']='#C6D1EE';if(id=='waterway')p['line-color']='#A9CCFA';
  if(/^(highway|tunnel)/.test(id)&&l.type=='line')p['line-color']=/casing/.test(id)?'#CDD8F2':/subtle/.test(id)?'#D3DCF3':/minor|path/.test(id)?'#DFE6F7':'#fff';if(/^boundary/.test(id))p['line-color']='#8FA3D8';
  if(/^label|^water_name|^airport/.test(id)){l.layout['text-field']=['coalesce',['get','name_en'],['get','name']];p['text-color']=/water/.test(id)?'#3D6BB8':/country|capital/.test(id)?'#0A1A3F':'#46527A';p['text-halo-color']='rgba(255,255,255,.85)'}}return s}
return{draw,pin,style}})();