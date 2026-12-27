// rounds the outer (ink-convex) corners of a path's first contour by r. Commands: M L H V A Z, absolute.
const f=n=>+n.toFixed(2);
export function soft(d,r){const parts=d.split(/(?=M)/).map(x=>x.trim());const T=parts[0].match(/[MLHVAZ]|-?[\d.]+/g);let i=0,c='',p=[0,0],st;const S=[];
 while(i<T.length){if(/[A-Z]/.test(T[i]))c=T[i++];const n=()=>+T[i++];if(c=='Z'){if(Math.hypot(p[0]-st[0],p[1]-st[1])>.05)S.push({a:p,b:st});p=st;continue}
  if(c=='M'){p=st=[n(),n()];continue}let q;if(c=='L')q=[n(),n()];if(c=='H')q=[n(),p[1]];if(c=='V')q=[p[0],n()];if(c=='A'){const rx=n(),ry=n();n();const l=n(),w=n();q=[n(),n()];S.push({a:p,b:q,rx,ry,l,w});p=q;continue}if(Math.hypot(p[0]-q[0],p[1]-q[1])>.05)S.push({a:p,b:q});p=q}
 for(const s of S)if(s.rx){// centre of the ellipse arc, worked out on the unit circle
  const A=[s.a[0]/s.rx,s.a[1]/s.ry],B=[s.b[0]/s.rx,s.b[1]/s.ry],m=[(A[0]+B[0])/2,(A[1]+B[1])/2],dx=B[0]-A[0],dy=B[1]-A[1],q=Math.hypot(dx,dy),h=Math.sqrt(Math.max(0,1-q*q/4)),g=(s.l!=s.w)?1:-1;const C=[m[0]-g*h*dy/q,m[1]+g*h*dx/q];s.t0=Math.atan2(A[1]-C[1],A[0]-C[0]);s.t1=Math.atan2(B[1]-C[1],B[0]-C[0]);s.C=C}
 const pt=(s,t)=>[(s.C[0]+Math.cos(t))*s.rx,(s.C[1]+Math.sin(t))*s.ry],dir=(s,end)=>{if(!s.rx){const l=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]);return[(s.b[0]-s.a[0])/l,(s.b[1]-s.a[1])/l]}const t=end?s.t1:s.t0,g=s.w?1:-1,v=[-Math.sin(t)*s.rx*g,Math.cos(t)*s.ry*g],l=Math.hypot(...v);return[v[0]/l,v[1]/l]};
 let area=0;for(const s of S){const ps=[s.a];if(s.rx){let a=s.t0,b=s.t1;if(s.w&&b<a)b+=2*Math.PI;if(!s.w&&b>a)b-=2*Math.PI;for(let z=1;z<20;z++)ps.push(pt(s,a+(b-a)*z/20))}ps.push(s.b);for(let z=1;z<ps.length;z++)area+=ps[z-1][0]*ps[z][1]-ps[z][0]*ps[z-1][1]}
 const o=Math.sign(area),N=S.length,cut=S.map(()=>({}));
 for(let z=0;z<N;z++){const A=S[z],B=S[(z+1)%N],u=dir(A,1),v=dir(B,0),x=u[0]*v[1]-u[1]*v[0],ang=Math.atan2(x,u[0]*v[0]+u[1]*v[1]);if(Math.abs(ang)<.3||Math.sign(x)!=o)continue;const t=r*Math.tan(Math.abs(ang)/2);
  const back=(s,end)=>{if(!s.rx){const w=dir(s);return end?[s.b[0]-w[0]*t,s.b[1]-w[1]*t]:[s.a[0]+w[0]*t,s.a[1]+w[1]*t]}const g=s.w?1:-1,T0=end?s.t1:s.t0,sp=Math.hypot(Math.sin(T0)*s.rx,Math.cos(T0)*s.ry);return pt(s,T0+(end?-1:1)*g*t/sp)};cut[z].e=back(A,1);cut[(z+1)%N].s=back(B,0);cut[z].r=x>0?1:0}
 let D='';for(let z=0;z<N;z++){const s=S[z],a=cut[z].s||s.a,b=cut[z].e||s.b;if(!z)D='M'+f(a[0])+' '+f(a[1]);D+=s.rx?`A${f(s.rx)} ${f(s.ry)} 0 ${s.l} ${s.w} ${f(b[0])} ${f(b[1])}`:`L${f(b[0])} ${f(b[1])}`;if(cut[z].e){const n=cut[(z+1)%N].s;D+=`A${r} ${r} 0 0 ${cut[z].r} ${f(n[0])} ${f(n[1])}`}}
 return[D+'Z',...parts.slice(1)].join('')}
