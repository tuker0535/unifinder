// A university seen from the air: the map's own buildings stand up, and the ones that belong to it turn blue.
window.CAMPUS=(()=>{
const FC=f=>({type:'FeatureCollection',features:f}),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,SRC='openmaptiles';
const ring=(p,r)=>{let i=0,o=false;for(let j=r.length-1;i<r.length;j=i++)if((r[i][1]>p[1])!=(r[j][1]>p[1])&&p[0]<(r[j][0]-r[i][0])*(p[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0])o=!o;return o};
const polys=g=>g.type=='Polygon'?[g.coordinates]:g.type=='MultiPolygon'?g.coordinates:[],has=(g,p)=>polys(g).some(a=>ring(p,a[0])&&!a.slice(1).some(h=>ring(p,h))),mid=a=>{let x=0,y=0;for(const q of a[0]){x+=q[0];y+=q[1]}return[x/a[0].length,y/a[0].length]};
const gap=(p,q)=>Math.hypot((p[0]-q[0])*Math.cos(p[1]*Math.PI/180),p[1]-q[1])*111320,reach=(g,p)=>Math.min(1e9,...polys(g).flatMap(a=>a[0].map(q=>gap(p,q))));
// the layers, once for each map. Nothing stands up until the map is tilted
const BASE3=['!=',['get','hide_3d'],true];
function ready(map,under){if(map.getLayer('b3'))return;const first=under||(map.getStyle().layers.find(l=>l.type=='symbol')||{}).id;map.addSource('campus',{type:'geojson',data:FC([])});map.addSource('ground',{type:'geojson',data:FC([])});
 const h=k=>['interpolate',['linear'],['zoom'],13.4,0,14.6,['*',k,['coalesce',['get','render_height'],7]]];
 map.addLayer({id:'ground',type:'fill',source:'ground',paint:{'fill-color':'#1F5BFF','fill-opacity':.14}},first);
 map.addLayer({id:'b3',type:'fill-extrusion',source:SRC,'source-layer':'building',minzoom:13.4,layout:{visibility:'none'},filter:BASE3,paint:{'fill-extrusion-color':'#E7ECFA','fill-extrusion-height':h(1),'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.94}},first);
 map.addLayer({id:'campus',type:'fill-extrusion',source:'campus',minzoom:13.4,paint:{'fill-extrusion-color':'#2E66FF','fill-extrusion-height':0,'fill-extrusion-base':0,'fill-extrusion-opacity':.96}},first);map.setLight({anchor:'viewport',color:'#fff',intensity:.28,position:[1.3,200,35]})}
let run=0;function clear(map){run++;if(!map.getLayer('b3'))return;map.getSource('campus').setData(FC([]));map.getSource('ground').setData(FC([]));map.setLayoutProperty('b3','visibility','none');map.setFilter('b3',BASE3)}
const stand=map=>{if(map.getLayer('b3'))map.setLayoutProperty('b3','visibility','visible')};
// the ground it stands on, or only its own building when it has no campus
function find(map,u){const p=[u.lo,u.la],q=(sourceLayer,filter)=>{try{return map.querySourceFeatures(SRC,{sourceLayer,filter})}catch{return[]}};
 const words=t=>new Set(X.norm(t||'').split(/[^a-z0-9]+/).filter(x=>x.length>2&&!/^(the|and|der|die|des|del|della|degli|for|of|di|de|fur|und|university|universitat|universidad|universite|universita|universiteit|univerzita|uniwersytet|college|campus|school|institute)$/.test(x))),me=[words(u.n),words(u.o)].filter(w=>w.size);
 // its name on the map, when the point we have is a little off
 let spot=null,top=.5;for(const x of q('poi',['in',['get','class'],['literal',['college','school']]]))for(const t of[x.properties.name,x.properties['name:latin'],x.properties.name_en]){const w=words(t);if(!w.size||x.geometry.type!='Point')continue;const d=gap(p,x.geometry.coordinates);if(d>900)continue;for(const m of me){const n=[...m].filter(k=>w.has(k)).length,v=n/Math.max(m.size,w.size)-d/9000;if(v>top){top=v;spot=x.geometry.coordinates}}}
 const uni=q('landuse',['in',['get','class'],['literal',['university','college']]]);let g=uni.filter(f=>has(f.geometry,p));if(!g.length&&spot)g=uni.filter(f=>has(f.geometry,spot));if(!g.length){let b=null,m=220;for(const f of uni){const d=reach(f.geometry,p);if(d<m){m=d;b=f}}if(b)g=[b]}
 const ids=new Set(g.map(f=>f.id).filter(i=>i!=null));g=uni.filter(f=>g.includes(f)||f.id!=null&&ids.has(f.id));
 const B=[],seen=new Set();for(const f of q('building'))for(const a of polys(f.geometry)){const c=mid(a),k=c.map(v=>v.toFixed(5))+a[0].length;if(seen.has(k)||gap(p,c)>2500)continue;seen.add(k);B.push({a,c,id:f.id,h:f.properties.render_height||7,b:f.properties.render_min_height||0})}
 let own=B.filter(b=>g.some(f=>has(f.geometry,b.c)));if(!own.length){const to=spot||p;let b=null,m=spot?60:35;for(const x of B){const d=ring(to,x.a[0])?0:Math.min(...x.a[0].map(q=>gap(to,q)));if(d<m||d==0){m=d;b=x;if(!d)break}}if(b)own=[b]}
 return{g,own}}
function light(map,u,o={}){const me=++run,go=()=>{if(me!=run||!map.getLayer('campus'))return;const{g,own}=find(map,u);map.getSource('ground').setData(FC(g.map(f=>({type:'Feature',properties:{},geometry:f.geometry}))));const ids=[...new Set(own.map(b=>b.id).filter(i=>i!=null))];map.setFilter('b3',ids.length?['all',BASE3,['!',['in',['id'],['literal',ids]]]]:BASE3);map.getSource('campus').setData(FC(own.map(b=>({type:'Feature',properties:{h:b.h+1.5,b:b.b},geometry:{type:'Polygon',coordinates:b.a}}))));
  const set=k=>map.setPaintProperty('campus','fill-extrusion-height',['+',['get','b'],['*',k,['-',['get','h'],['get','b']]]]);if(calm||document.hidden)return set(1);const t0=performance.now(),f=t=>{if(me!=run)return;const x=Math.min(1,Math.max(0,(t-t0)/900));set(1-(1-x)**3);if(x<1)requestAnimationFrame(f)};requestAnimationFrame(f);
  // when its buildings are off to one side, the camera moves over them
  if(own.length>1&&!o.still){let x=0,y=0,n=0;for(const b of own){x+=b.c[0];y+=b.c[1];n++}const c=[x/n,y/n];if(gap(c,[u.lo,u.la])>90&&gap(c,[u.lo,u.la])<900)map.easeTo({center:c,offset:o.offset||[0,0],duration:calm?0:1100,essential:true})}};
 if(map.loaded()&&!map.isMoving())go();else map.once('idle',go)}
const LOOK={zoom:15.7,pitch:56,bearing:-22};
// fly there: from far away it is one long arc, from next door a short move
function fly(map,u,o={}){ready(map,o.under);run++;map.getSource('campus').setData(FC([]));map.getSource('ground').setData(FC([]));stand(map);const to={center:[u.lo,u.la],...LOOK,offset:o.offset||[0,0],essential:true};if(calm||o.now)map.jumpTo(to);else map.flyTo({...to,duration:o.duration||Math.min(4200,2200+Math.abs(map.getZoom()-LOOK.zoom)*190),curve:1.5});if(calm||o.now)light(map,u,o);else map.once('moveend',()=>light(map,u,o))}
return{ready,fly,light,clear,LOOK}})();
