// What the map page and the map beside the matches share: the same dots, the same numbers, the same card.
window.PINS=(()=>{
const{U,D,esc,nf,place,link,svb,photo}=X,W=WISH,P=PICK,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fc=f=>({type:'FeatureCollection',features:f}),z=(a,b)=>['+',a,['*',['get','z'],b]],COL='#1F5BFF';
const rad=k=>['interpolate',['linear'],['zoom'],2,z(1.35*k,.007),4,z(2.3*k,.014),7,z(3.4*k,.03),11,z(6.5*k,.05),15,z(10*k,.07)],line={'circle-stroke-color':'#fff','circle-stroke-opacity':.8,'circle-stroke-width':['interpolate',['linear'],['zoom'],3,.4,7,1]};
// where these universities are, without a small group far away from the rest (islands across an ocean), and always the first ones
// of the list. No region is written down here, so it goes on working when more countries come
const wide=(L,top=[])=>{const a=L.filter(u=>u.la!=null),q=k=>{const v=a.map(u=>u[k]).sort((x,y)=>x-y),n=v.length;let i=n>500?Math.round(n*.005):0,j=n-1-i;for(let m=1;m<n*.08;m++){if(v[m]-v[m-1]>15)i=m;if(v[n-m]-v[n-1-m]>15)j=n-1-m}const t=top.filter(u=>u.la!=null).map(u=>u[k]);return[Math.min(v[i],...t),Math.max(v[j],...t)]},x=q('lo'),y=q('la');return[[x[0],y[0]],[x[1],y[1]]]};
// many dots are small, a few are big
const pts=(a,few)=>{const bo=!few?0:few<80?110:few<500?60:15;return a.filter(u=>u.la!=null).map(u=>({type:'Feature',id:u.i,geometry:{type:'Point',coordinates:[u.lo,u.la]},properties:{i:u.i,n:u.n,z:Math.min(320,Math.sqrt(u.st||0)+bo),o:-(u.ci||0)/1e4}}))};
const nums=L=>L.map((u,i)=>u.la==null?null:{type:'Feature',geometry:{type:'Point',coordinates:[u.lo,u.la]},properties:{i:u.i,t:String(i+1),s:i}}).filter(Boolean);
const names=(map,id,source,color,first)=>map.addLayer({id,type:'symbol',source,minzoom:7,layout:{'text-field':['get','n'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],7,12,12,14],'text-variable-anchor':['left','right','top','bottom'],'text-radial-offset':['interpolate',['linear'],['zoom'],7,.9,13,1.4],'text-justify':'auto','text-max-width':9,'symbol-sort-key':['get','o']},paint:{'text-color':color,'text-halo-color':'rgba(255,255,255,.92)','text-halo-width':1.7}},first);
// a numbered pin is one picture, circle and number together: where two overlap, the better one lies whole on top of the other
const badge=n=>{const k=3,s=36*k,c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.arc(s/2,s/2,s/2-k/2,0,7);g.fill();g.fillStyle=COL;g.beginPath();g.arc(s/2,s/2,s/2-3*k,0,7);g.fill();g.fillStyle='#fff';g.font=`700 ${(n>9?16:18)*k}px Figtree,"Segoe UI",sans-serif`;g.textAlign='center';const m=g.measureText(n);g.fillText(n,s/2,s/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);return g.getImageData(0,0,s,s)};
const numbers=map=>{for(let n=1;n<11;n++)map.addImage('n'+n,badge(n),{pixelRatio:3});map.addLayer({id:'top',type:'symbol',source:'top',layout:{'icon-image':['concat','n',['get','t']],'icon-size':['interpolate',['linear'],['zoom'],2,.64,6,.8,12,1],'icon-allow-overlap':true,'icon-padding':0,'symbol-sort-key':['-',0,['get','s']]}})};
// a card that opens near the edge: the map moves until all of it can be seen
const room=(map,pop,box)=>{const r=pop.getElement().getBoundingClientRect(),b=box.getBoundingClientRect(),m=12,x=r.left<b.left+m?r.left-b.left-m:r.right>b.right-m?r.right-b.right+m:0,y=r.top<b.top+m?r.top-b.top-m:r.bottom>b.bottom-m?r.bottom-b.bottom+m:0;if((x||y)&&!map.isMoving())map.panBy([x,y],{duration:calm?0:350})};
// the university under the pointer: a numbered one before a plain dot, a match before one in grey
const under=(map,p,t,layers)=>{let b=null,m=1e9;for(const f of map.queryRenderedFeatures([[p.x-t,p.y-t],[p.x+t,p.y+t]],{layers})){const u=U[f.properties.i],q=map.project([u.lo,u.la]),d=Math.hypot(q.x-p.x,q.y-p.y)+(f.layer.id=='near'?5:f.layer.id=='top'?-5:0);if(d<m){m=d;b=u}}return b};
const card=(u,w,close)=>{const f=photo(u,330);return`<div class="pop">${f?`<div class="pw"><img class="ph" src="${esc(f.src)}" alt="" onerror="this.parentNode.remove()">${f.city?`<span class="ct">${esc(f.city)}</span>`:''}</div>`:''}<div class="bd"><h3>${esc(u.n)}</h3><p class="pl">${esc(place(u))}</p><p class="cost num">${W.year(u)}</p><ul class="why">${P.reasons(u,w,['max'])||`<li><span>${u.st==null?'':nf.format(u.st)+' students. '}${u.su>=0?'Most graduate in '+D.S[u.su].toLowerCase()+'.':''}</span></li>`}</ul><div class="do"><a class="btn" href="${link(u)}">See university</a>${svb(u)}</div>${close?'':`<button class="btn lite look" data-look="${u.i}">See the streets around it</button>`}</div></div>`};

// the map beside a list ---------------------------------------------------------------------------------------------------
// the map library is only fetched when there is something to show; the page's links to it carry its checksum
let got=null;const lib=()=>got||(got=new Promise(ok=>{const s=document.querySelector('template[data-map]');if(window.maplibregl)return ok(true);if(!s||!s.content)return ok(false);let n=0;for(const t of s.content.children){const e=document.createElement(t.localName);for(const a of t.attributes)e.setAttribute(a.name,a.value);e.onload=()=>{if(++n==s.content.children.length)ok(!!window.maplibregl)};e.onerror=()=>{got=null;ok(false)};document.head.append(e)}}));
const HIDE=['dots','hot','top','names'];
function beside(box,o){let map=null,live=false,all=[],top=[],w=null,pop=null,near=null,mark=null,first=true;
 const shut=()=>{if(pop){pop.remove();pop=null}},hot=i=>{if(live&&!near)map.setFilter('hot',['==',['get','i'],i])};
 const pad=()=>{const h=box.clientHeight,k=box.clientWidth;return h<330?{top:26,bottom:52,left:34,right:34}:{top:84,bottom:64,left:Math.min(70,k*.12),right:Math.min(80,k*.14)}};
 const fit=now=>{if(top.some(u=>u.la!=null))map.fitBounds(wide(all,top),{padding:pad(),maxZoom:11.5,pitch:0,bearing:0,duration:calm||now?0:900,essential:true})};
 const paint=()=>{if(!live)return;map.getSource('u').setData(fc(pts(all,all.length)));map.getSource('top').setData(fc(nums(top)))};
 const show=u=>{shut();pop=new maplibregl.Popup({maxWidth:'300px',offset:near==u?40:16,anchor:near==u?'left':undefined,focusAfterOpen:false}).setLngLat([u.lo,u.la]).setHTML(card(u,w,near==u)).addTo(map);if(near!=u)room(map,pop,box)};
 // one of them from the air, and the way back to all
 const back=()=>{if(!near)return;near=null;if(mark){mark.remove();mark=null}shut();CAMPUS.clear(map);for(const l of HIDE)map.setLayoutProperty(l,'visibility','visible');o.near(null)};
 const look=u=>{if(!live||u.la==null)return false;shut();near=u;for(const l of HIDE)map.setLayoutProperty(l,'visibility','none');if(mark)mark.remove();const e=document.createElement('div');e.className='flp';e.innerHTML='<b>'+X.esc(u.n)+'</b>';mark=new maplibregl.Marker({element:e}).setLngLat([u.lo,u.la]).addTo(map);o.near(u);CAMPUS.fly(map,u,{offset:[0,40]});return true};
 async function start(){if(!await lib())return o.lost();const s=await GLASS.style();if(!s)return o.lost();if(map)return;
  map=new maplibregl.Map({container:box,style:s,bounds:wide(all,top),fitBoundsOptions:{padding:pad(),maxZoom:11.5},minZoom:-1,maxZoom:17,renderWorldCopies:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,attributionControl:false,fadeDuration:150});window.MAP=map;map.touchZoomRotate.disableRotation();map.keyboard.disableRotation();
  map.addControl(new maplibregl.AttributionControl({compact:true}),'bottom-right');map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
  map.on('load',()=>{const f=map.getStyle().layers.find(l=>l.type=='symbol').id;for(const s of['u','top'])map.addSource(s,{type:'geojson',data:fc([])});
   map.addLayer({id:'dots',type:'circle',source:'u',layout:{'circle-sort-key':['-',0,['get','z']]},paint:{'circle-radius':rad(1),'circle-color':COL,'circle-opacity':.92,...line}},f);names(map,'names','u','#0A1A3F',f);
   numbers(map);map.addLayer({id:'hot',type:'circle',source:'u',filter:['==',['get','i'],-1],paint:{'circle-radius':['interpolate',['linear'],['zoom'],2,13,6,16,12,20],'circle-opacity':0,'circle-stroke-color':'#0A1A3F','circle-stroke-width':3.5}});
   live=true;paint();box.querySelector('.maplibregl-compact-show')?.classList.remove('maplibregl-compact-show');document.documentElement.dataset.map='ready'});
  const at=e=>under(map,e.point,7,['top','dots']);map.on('click',e=>{if(!live)return;if(near)return map.queryRenderedFeatures(e.point,{layers:['campus']}).length?show(near):0;const u=at(e);u?show(u):shut()});
  map.on('mousemove',e=>{if(!live||near)return;const u=at(e);map.getCanvas().style.cursor=u?'pointer':'';hot(u?u.i:-1)});map.on('mouseout',()=>hot(-1));
  map.on('zoomend',()=>{if(near&&!map.isMoving()&&map.getZoom()<12.4){back();map.easeTo({pitch:0,bearing:0,duration:calm?0:600})}})}
 return{set(a,t,wish){const same=a.length==all.length&&t.length==top.length&&t.every(u=>top.includes(u));all=a;top=t;w=wish;if(!map){if(first){first=false;start()}else if(!got)start();return}shut();back();paint();if(!same)fit()},hot,look,back(){back();fit()}}}
return{fc,rad,line,step:z,wide,pts,nums,names,numbers,under,card,room,lib,beside,COL}})();
