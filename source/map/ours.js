// The map itself is UniFinder's own: its colours, its dots, the names, the magnifying glass and the quick moves (the same as beside
// the matches, site/pins.js). The panel, the filters and the buttons around it are the friend's page. bridge.js runs before this file.
// Without the internet there are no streets: then style() gives back the page's own map (OURS.on stays false).
window.OURS=(()=>{
const RD=Math.PI/180,COL='#1F5BFF',INK='#0A1A3F',z=(a,b)=>['+',a,['*',['get','z'],b]],ZL=(...a)=>['interpolate',['linear'],['zoom'],...a],EMP={type:'FeatureCollection',features:[]};
let B=null,Z='',on=false;
const wait=(p,ms)=>Promise.race([Promise.resolve(p).catch(()=>null),new Promise(r=>setTimeout(r,ms,null))]);
const size=fetch('assets/map/data/size.json?v='+(window.UFV['data/size.json']||'')).then(r=>r.json()).then(j=>{Z=j}).catch(()=>{});
const ready=wait(window.GLASS?GLASS.style():null,6000).then(s=>{B=s});

// one dot for each university: the size goes with its students. Fewer on the map, bigger dots
const zOf=k=>(parseInt(Z[k]||'2',36)||0)*9;
// several on exactly the same spot (often only the town is known): a few steps apart, so that each can be pressed
let spots=null;const spot=()=>{if(spots)return spots;spots=new Map();const G=new Map();for(let k=0;k<U.length;k++){const u=U[k];if(!u||u[3]==null||HID.has(k))continue;const q=Math.round(u[3]*5e3)*4e6+Math.round(u[4]*5e3),g=G.get(q);g?g.push(k):G.set(q,[k])}
 for(const g of G.values())if(g.length>1)g.sort((a,b)=>RK[a]-RK[b]).forEach((k,i)=>{if(!i)return;const d=62*Math.sqrt(i),a=i*2.39996,la=U[g[0]][3],lo=U[g[0]][4];spots.set(k,[lo+d*Math.cos(a)/(111320*Math.cos(la*RD)),la+d*Math.sin(a)/110570])});return spots};
const at=k=>spot().get(k)||[U[k][4],U[k][3]];
const geo=()=>{const n=CUR.length,few=n===UV()?0:n<80?110:n<500?60:15,F=[];spot();for(const[k]of CUR)if(U[k][3]!=null)F.push({type:'Feature',id:k,properties:{k,n:U[k][0],t:tierOf(k),z:Math.min(320,zOf(k)+few),o:RK[k]},geometry:{type:'Point',coordinates:at(k)}});F.sort((a,b)=>b.properties.z-a.properties.z);return{type:'FeatureCollection',features:F}};
const hov=k=>({type:'Feature',properties:{k,t:tierOf(k),z:Math.min(320,zOf(k)+(CUR.length<80?110:CUR.length<500?60:15))},geometry:{type:'Point',coordinates:at(k)}});

function style(s){if(!B||!s.sources.omt)return s;on=true;const own=B.layers.map(l=>l.source?{...l,source:'omt'}:l),y=own.findIndex(l=>l.type=='symbol'),of=id=>s.layers.find(l=>l.id==id),src={...s.sources,veil:{type:'geojson',data:EMP}};for(const n of['own','names','nb','nbc'])delete src[n];
 const none=id=>({...of(id),paint:{...of(id).paint,[id=='lens-fill'?'fill-opacity':'line-opacity']:0}});
 return{...s,sprite:B.sprite,glyphs:B.glyphs,sources:src,layers:[...own.slice(0,y),{...of('land'),paint:{'fill-color':'#fff','fill-opacity':0}},{...of('land-hi'),paint:{'fill-color':COL,'fill-opacity':.09}},...['cty-dim','cty-fill','cty-glow','cty-line'].map(of),
  {id:'uni-dot',type:'circle',source:'unis',paint:{'circle-radius':ZL(2,z(1.35,.007),4,z(2.3,.014),7,z(3.4,.03),11,z(6.5,.05),15,z(10,.07)),'circle-color':COL,'circle-opacity':.92,'circle-stroke-color':'#fff','circle-stroke-opacity':.8,'circle-stroke-width':ZL(3,.4,7,1)}},
  {id:'uni',type:'symbol',source:'unis',minzoom:7,layout:{'text-field':['get','n'],'text-font':['Noto Sans Regular'],'text-size':ZL(7,12,12,14),'text-variable-anchor':['left','right','top','bottom'],'text-radial-offset':ZL(7,.9,13,1.4),'text-justify':'auto','text-max-width':9,'symbol-sort-key':['get','o']},paint:{'text-color':INK,'text-halo-color':'rgba(255,255,255,.92)','text-halo-width':1.7}},
  {id:'veil',type:'fill',source:'veil',paint:{'fill-color':'#E9EFFF','fill-opacity':.7,'fill-antialias':false}},...own.slice(y),...['lens-fill','lens-glow','lens-ring','lens-handle'].map(none),
  {id:'uni-hov',type:'circle',source:'hovu',paint:{'circle-radius':ZL(2,z(6,.006),4,z(7,.014),7,z(9,.03),11,z(12,.05),15,z(16,.07)),'circle-opacity':0,'circle-stroke-color':INK,'circle-stroke-width':3.5}},of('sel')]}}

// the logo's magnifying glass: its ring is the search distance. The ring moves it, the handle makes it bigger or smaller
const off=(la,lo,d,b)=>{const a=d/6371,p=la*RD,q=Math.asin(Math.sin(p)*Math.cos(a)+Math.cos(p)*Math.sin(a)*Math.cos(b));return[lo+Math.atan2(Math.sin(b)*Math.sin(a)*Math.cos(p),Math.cos(a)-Math.sin(p)*Math.sin(q))/RD,q/RD]};
let g=null,art,hit,lastR=0,R=0,raf=0,key='';
function put(){if(!g)return;const c=S.center,show=c&&S.focus==null&&map.getPitch()<1;g.style.display=show?'':'none';if(!show)return;const q=b=>map.project(off(c.lat,c.lon,S.radius,b*RD)),n=q(0),s=q(180),e=q(90),o=q(270);R=(s.y-n.y+e.x-o.x)/4;g.style.transform=`translate(${(e.x+o.x)/2}px,${(n.y+s.y)/2}px)`;
 if(Math.abs(R-lastR)>.3){lastR=R;const k=Math.min(mob()?.36:.44,Math.max(.1,R/123)),d=GLASS.draw(R/k);art.innerHTML=`<g transform="scale(${k})">${d.svg}</g>`;hit.setAttribute('d',d.lens);hit.setAttribute('transform',`scale(${k})`)}}
function veil(){const c=S.focus==null&&S.center,k=c?[c.lat,c.lon,S.radius].join():'';if(k==key||!map.getSource('veil'))return;key=k;const p=[];if(c)for(let i=0;i<=96;i++)p.push(off(c.lat,c.lon,S.radius,-i*3.75*RD));map.getSource('veil').setData(c?{type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[[[-180,-85],[180,-85],[180,85],[-180,85],[-180,-85]],p]}}:EMP)}
// called each time the page works out its circle
const soon=()=>{if(on&&!raf)raf=requestAnimationFrame(()=>{raf=0;if(!g)return;put();veil()})};
const town=(la,lo)=>{let b=null,m=60;for(const u of U)if(u&&u[3]!=null&&u[1]&&Math.abs(u[3]-la)<.6){const d=km(la,lo,u[3],u[4]);if(d<m){m=d;b=u}}return b?'a point near '+b[1]:'this point'};
let lt=0;const later=()=>{if(!lt)lt=setTimeout(()=>{lt=0;live(false)},90)};
function start(){if(!on||g)return;g=document.createElement('div');g.id='lens';g.innerHTML='<svg aria-hidden="true"></svg><svg><path class="hit" tabindex="0" role="application" aria-label="Magnifying glass. Drag it, or move it with the arrow keys."/></svg>';art=g.children[0];hit=g.querySelector('.hit');map.getCanvasContainer().append(g);map.on('move',put);map.on('moveend',soon);
 const go=(la,lo)=>{S.center={...S.center,lat:Math.max(-70,Math.min(75,la)),lon:lo,label:'this point'};map.getSource('lens').setData(lensData());put();veil()},end=()=>{clearTimeout(lt);lt=0;S.center.label=town(S.center.lat,S.center.lon);update(false)};let d=null;
 for(const t of['mousedown','touchstart','click','dblclick'])hit.addEventListener(t,e=>e.stopPropagation(),{passive:true});
 hit.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const b=map.getContainer().getBoundingClientRect(),c=map.project([S.center.lon,S.center.lat]),x=e.clientX-b.left-c.x,y=e.clientY-b.top-c.y,l=Math.hypot(x,y);d={b,x,y,l,r:S.radius,big:l>R*1.12&&x>0&&y>0};hit.setPointerCapture(e.pointerId);g.classList.add('drag')};
 hit.onpointermove=e=>{if(!d)return;const x=e.clientX-d.b.left,y=e.clientY-d.b.top;if(d.big){const c=map.project([S.center.lon,S.center.lat]),r=Math.max(5,Math.min(500,Math.round(d.r*Math.hypot(x-c.x,y-c.y)/d.l/5)*5));if(r!==S.radius)navRad(r,false);return}const p=map.unproject([x-d.x,y-d.y]);go(p.lat,p.lng);later()};
 hit.onpointerup=hit.onpointercancel=()=>{if(!d)return;const b=d.big;d=null;g.classList.remove('drag');b?navRad(S.radius,true):end()};
 hit.onkeydown=e=>{const a={ArrowUp:0,ArrowRight:90,ArrowDown:180,ArrowLeft:270}[e.key];if(a==null)return;e.preventDefault();e.stopPropagation();const p=off(S.center.lat,S.center.lon,S.radius/(e.shiftKey?2:8),a*RD);go(p[1],p[0]);clearTimeout(lt);lt=setTimeout(end,350)};soon()}
// to a country or a place in less than a second, straight there
const go=(center,zoom)=>map.flyTo({center,zoom,duration:900});
// around the glass there is room for its cap, under the search box, and for the handle
const room=p=>{if(!on)return p;const h=map.getContainer().clientHeight,k=Math.min(1,h/613);return{...p,top:p.top+Math.round((mob()?84:78)*k),bottom:p.bottom+Math.round((mob()?26:58)*k)}};
// long jobs in small pieces: a few thousandths of a second at a time, and less while the map moves
const steps=A=>{let g=null,i=0;const go=()=>{const t=performance.now(),mv=map&&map.isMoving&&map.isMoving(),max=mv?2:7;do{if(!g){if(i>=A.length)return;g=A[i++]();if(!g||!g.next){g=null;continue}}if(g.next().done)g=null}while(performance.now()-t<max);setTimeout(go,mv?24:10)};setTimeout(go,250)};
// the cards of the list that are out of sight are left alone when something changes elsewhere on the page. Their real height is measured first
const calm=el=>{el.classList.remove('cv');clearTimeout(el._cv);el._cv=setTimeout(()=>requestAnimationFrame(()=>el.classList.add('cv')),60)};
return{size,ready,room,steps,calm,geo,hov,at,style,start,soon,go,get on(){return on},get mine(){return!!B&&!!window.__rich}}})();
