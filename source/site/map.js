// The map page: say what you want, see which universities have it and why, on real streets. The logo's glass is the search distance.
(()=>{
const{D,U,US,$,esc,nf,uni,place,link,km,far,svb,finder,photo}=X,W=WISH,{HOMES}=W,P=PICK;
const box=$('map'),panel=$('panel'),rows=$('rows'),mp=$('mp'),phone=matchMedia('(max-width:760px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,RD=Math.PI/180,STEP=[5,10,20,30,50,75,100,150,200,300,500];
const Q=new URLSearchParams(location.search);if(Q.has('ask')){location.replace('find.html');return}let fo=null,fm=null,w=W.read(Q),S={sort:Q.get('sort')||'',only:null},R={all:U,near:[],by:0,n:0},L=[],map=null,live=false,lim=30,pop=null;const one=X.byId(Q.get('u'));
if(w.at)w.at.r=STEP.find(s=>s>=w.at.r)||500;

// finding -----------------------------------------------------------------------------------------------------------------
const wished=()=>W.any(w),peek=()=>$('grab').offsetHeight+$('head').offsetHeight+4;
const seen=()=>{const h=box.clientHeight-(phone.matches?peek():0),c=[[0,0],[box.clientWidth,0],[0,h],[box.clientWidth,h]].map(p=>map.unproject(p)),a=c.map(p=>p.lng),b=c.map(p=>p.lat);return[Math.min(...a),Math.min(...b),Math.max(...a),Math.max(...b)]};
const cost=u=>W.total(u)?.mid??1e9;
const SORT={fit:['Strongest first',null],res:['Strongest research first',null],cost:['Cheapest first',(a,b)=>cost(a)-cost(b)],near:['Closest first',(a,b)=>a.d-b.d],st:['Largest first',(a,b)=>(b.st||0)-(a.st||0)],acc:['Easiest to get into first',(a,b)=>(b.acc??-1)-(a.acc??-1)],pay:['Best paid graduates first',(a,b)=>(b.pay||0)-(a.pay||0)],ci:['Most cited research first',(a,b)=>(b.ci||0)-(a.ci||0)]};
function order(){const here=w.at||HOMES.now,sb=w.sub.length+w.maj.length,can=Object.keys(SORT).filter(k=>k!='res'&&(k!='near'||here)&&(k!='ci'||sb)),s=can.includes(S.sort)?S.sort:w.at&&!W.asks(w)?'near':'fit',so=$('so');if(so.dataset.k!=can.join()+sb){so.dataset.k=can.join()+sb;so.innerHTML=can.map(k=>`<option value="${k}">${k=='near'&&!w.at?'Closest to home first':SORT[k=='fit'&&!sb?'res':k][0]}`).join('')}so.value=s;
 if(here)for(const u of U)u.d=u.la==null?1e9:km(here.la,here.lo,u.la,u.lo);return a=>{const m=new Map(a.map(u=>[u,W.force(u,w)])),b=a.slice().sort((x,y)=>m.get(y)-m.get(x));return s=='fit'?b:b.sort(SORT[s][1])}}
// look again: fit moves the map to what was found
function run(o={}){name1();S.only=null;const was=R.all;R=W.match(w);if(!wished())R={all:U,near:[],by:0,n:0};lim=30;bar();list();if(live){dots();if(o.fade!==false)fade(was)}slide();move();if(o.fit)go()}
function list(){const go=order();let a=R.all;if(!wished()&&live){const b=seen();a=U.filter(u=>u.la!=null&&u.lo>=b[0]&&u.lo<=b[2]&&u.la>=b[1]&&u.la<=b[3])}L=S.only?[S.only]:go(a);R.nl=go(R.near);R.top=wished()&&!S.only?L.slice(0,10):[];
 const n=L.length,m=R.near.length,all=R.n>1;$('lh').textContent=S.only?'1 university':!wished()?uni(n):n?uni(n)+(n==1?' fits':' fit'):all?'None has everything':'No university found';const of='out of '+nf.format(U.length);
 $('ls').textContent=S.only?'We do not know its exact place, so it has no dot on the map':!wished()?'on this part of the map':n&&all?of+(m?`. ${nf.format(m)} more ${m==1?'misses':'miss'} ${R.by==1?'one thing, in grey':'two things, in grey'}`:''):n?of:m?`These ${nf.format(m)} are the closest: they miss ${R.by==1?'one thing':'two things'}.`:'';
 {const p=W.write(w);$('five').href='find.html'+(p.size?'?'+p:'')}$('rad').hidden=!w.at;if(w.at)$('rl').textContent=`Within ${w.at.r} km${W.HOMES.kind()=='us'||US==(X.near(w.at.la,w.at.lo)||{}).k?` (${Math.round(w.at.r*.621)} miles)`:''} of ${w.at.n||(X.near(w.at.la,w.at.lo)||{}).c||'this point'}`;
 $('pf').innerHTML=P.homeLine('A year with rent and food, for a student from')+(L.slice(0,60).some(u=>u.k!=US)?'. In Europe, the usual price of the country':'');{const p=W.write(w);$('all').href='universities.html'+(p.size?'?'+p:'')}less();draw();address();size()}
// few or none: which wish costs the most
function less(){const c=W.chips(w),b=$('less');if(S.only||R.all.length>3||c.length<2){b.hidden=true;return}const a=c.map(x=>[x,W.match(W.drop(W.copy(w),x.k,x.v)).all.length]).filter(x=>x[1]>R.all.length).sort((x,y)=>y[1]-x[1]).slice(0,4);b.hidden=!a.length;b.innerHTML=`<p>${R.all.length?'Only a few. ':''}Take one off to see more:</p><div class="ops">${a.map(([x,n])=>`<button type="button" class="op" data-cx="${x.k}" data-cv="${esc(x.v??'')}"><span>${esc(x.l)}</span><b class="num">${nf.format(n)}</b></button>`).join('')}</div>`}
const item=(u,i)=>{const n=R.top.includes(u)?i+1:0;return`<li data-i="${u.i}"><a class="th" href="${to(u)}" tabindex="-1" aria-hidden="true" data-th="${u.i}">${pic(u)}${n?`<span class="nr num">${n}</span>`:''}</a><div class="nm"><a href="${to(u)}">${esc(u.n)}</a><small>${esc(place(u))}${w.at||HOMES.now&&S.sort=='near'?' · '+far(u.d)+(w.at?'':' from '+HOMES.at()):''}${W.total(u)?'':'<br>Price not published'}</small><ul class="why">${wished()?P.reasons(u,w,['max','pub'],R.all.includes(u)?1:2):''}</ul></div>${price(u)}<div class="acts">${svb(u).replace('<button','<button title="Save"')}${X.vsb(u).replace('<button','<button title="Compare"')}</div></li>`};
// one short number per row, one under the other, so that prices can be compared down the list
const price=u=>{const t=W.total(u);return`<p class="cost num">${t?`<b>${W.about(t.lo)}${t.hi?'+':''}</b><small>a year</small>`:''}</p>`};
const to=u=>link(u),pic=u=>{const f=photo(u,250);return f?`<img src="${esc(f.src)}" alt="" loading="lazy" onerror="this.remove()">`:''};
function draw(){const a=L.slice(0,lim),left=Math.max(0,lim-L.length),b=R.nl&&!S.only&&L.length<=lim?R.nl.slice(0,L.length?Math.max(10,left):left):[];rows.innerHTML=a.map((u,i)=>item(u,i)).join('')+(b.length?(L.length?`<li class="sep">${R.by==1?'Almost: one thing is missing':'Almost: two things are missing'}<span>Perhaps you can live with it.</span></li>`:'')+b.map(u=>item(u,0)).join(''):'')||(a.length?'':`<li class="none">${w.at?'Make the circle bigger with the slider'+(W.chips(w).length>1?', or take off one of your wishes.':', or press somewhere else on the map.'):wished()?'Take off one of your wishes to see more.':'Zoom out to see more.'}</li>`);const rest=L.length+(R.nl&&!S.only?R.nl.length:0)-a.length-b.length,m=$('more');m.hidden=rest<=0;m.textContent='Show more'}
function bar(){$('ch').innerHTML=P.bar(w);$('me').hidden=!navigator.geolocation;$('q').placeholder='Type a subject, a place or a name';$('area').setAttribute('aria-pressed',!!w.at)}
const tell=t=>{$('miss').hidden=!t;$('miss').textContent=t||''},where=()=>{if(w.home&&!HOMES.now){tell('We do not know where you live yet. ');$('miss').insertAdjacentHTML('beforeend','<button type="button" class="hb">Say where I live</button>')}};
// a circle that was put by hand is named after the town next to it
const name1=()=>{if(w.at&&!w.at.n){const c=X.near(w.at.la,w.at.lo);w.at.n=c&&km(w.at.la,w.at.lo,c.la,c.lo)<=60?'a point near '+c.c:'this point'}};
let ut=0,moved=false;function address(){clearTimeout(ut);ut=setTimeout(()=>{const p=W.write(w);if(fo)p.set('u',fo.id);else if(!w.at&&!wished()&&moved&&map){const c=map.getCenter();p.set('view',c.lat.toFixed(3)+','+c.lng.toFixed(3)+','+map.getZoom().toFixed(1))}const s=p.toString();history.replaceState(null,'',s?'?'+s:location.pathname);try{sessionStorage.setItem('uf-back',s);if(wished())localStorage.setItem('uf-wish',s);else localStorage.removeItem('uf-wish')}catch{}},200)}

// the glass ---------------------------------------------------------------------------------------------------------------
const g=document.createElement('div');g.id='lens';g.innerHTML='<svg aria-hidden="true"></svg><svg><path class="hit" tabindex="0" role="application" aria-label="Magnifying glass. Drag it, or move it with the arrow keys."/></svg>';box.append(g);
const art=g.children[0],hit=g.querySelector('.hit');let lastR=0;
const off=(la,lo,d,b)=>{const a=d/6371,p=la*RD,q=Math.asin(Math.sin(p)*Math.cos(a)+Math.cos(p)*Math.sin(a)*Math.cos(b));return[lo+Math.atan2(Math.sin(b)*Math.sin(a)*Math.cos(p),Math.cos(a)-Math.sin(p)*Math.sin(q))/RD,q/RD]};
function put(){if(!map)return;const a=w.at;g.style.display=a&&map.getPitch()<1?'':'none';if(!a||map.getPitch()>=1)return;const q=b=>map.project(off(a.la,a.lo,a.r,b*RD)),n=q(0),s=q(180),e=q(90),o=q(270),x=(e.x+o.x)/2,y=(n.y+s.y)/2,r=(s.y-n.y+e.x-o.x)/4;g.style.transform=`translate(${x}px,${y}px)`;
 if(Math.abs(r-lastR)>.3){lastR=r;const k=Math.min(phone.matches?.36:.44,Math.max(.1,r/123)),d=GLASS.draw(r/k);art.innerHTML=`<g transform="scale(${k})">${d.svg}</g>`;hit.setAttribute('d',d.lens);hit.setAttribute('transform',`scale(${k})`)}}
function veil(){if(!live)return;const a=w.at,c=[];if(a)for(let i=0;i<=96;i++)c.push(off(a.la,a.lo,a.r,-i*3.75*RD));map.getSource('veil').setData({type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:a?[[[-180,-85],[180,-85],[180,85],[-180,85],[-180,-85]],c]:[]}})}
const move=()=>{put();veil()},slide=()=>{if(!w.at)return;const i=STEP.indexOf(w.at.r);$('r').value=i;$('r').style.setProperty('--v',i/10*100+'%')};
let lt=0;const soon=f=>{if(!lt)lt=setTimeout(()=>{lt=0;(f||again)()},70)},again=()=>{name1();R=W.match(w);bar();list();dots()};
let dr=null;hit.onpointerdown=e=>{const c=map.project([w.at.lo,w.at.la]);dr={x:c.x-e.clientX,y:c.y-e.clientY};hit.setPointerCapture(e.pointerId);g.classList.add('drag');e.preventDefault();shut()};
const at=(la,lo)=>{w.at={la:Math.max(-70,Math.min(75,la)),lo,r:w.at?w.at.r:100,n:''};move()};
hit.onpointermove=e=>{if(!dr)return;const c=map.unproject([e.clientX+dr.x,e.clientY+dr.y]);at(c.lat,c.lng);soon()};hit.onpointerup=hit.onpointercancel=()=>{if(dr)again();dr=null;g.classList.remove('drag')};
hit.onkeydown=e=>{const d={ArrowUp:0,ArrowRight:90,ArrowDown:180,ArrowLeft:270}[e.key];if(d==null)return;e.preventDefault();const p=off(w.at.la,w.at.lo,w.at.r/(e.shiftKey?2:8),d*RD);at(p[1],p[0]);soon()};
$('r').oninput=e=>{w.at.r=STEP[e.target.value];slide();move();soon()};$('r').onchange=()=>{if(w.at)go()};
const around=(la,lo,n,r=50)=>{if(n=='you'&&w.home=='near')w.home='';w.at={la,lo,r,n};shut();run({fit:1})};$('me').onclick=()=>{tell('Finding where you are…');navigator.geolocation.getCurrentPosition(p=>{tell('');around(p.coords.latitude,p.coords.longitude,'you')},()=>{tell('Location is switched off in this browser. Type your city instead.');$('q').focus()},{timeout:9000,maximumAge:3e5})};
$('area').onclick=()=>{shut();if(w.at){w.at=null;run();return}if(!map)return;const c=map.unproject([box.clientWidth/2,(box.clientHeight-under())/2]),z=map.getZoom();{const r=z>9?30:z>7?100:z>5?200:300,h=HOMES.now||HOMES.guess,any=(la,lo)=>U.some(u=>u.la!=null&&km(la,lo,u.la,u.lo)<=r);/* never an empty circle to begin with: where the student lives, or the closest town with a university */if(any(c.lat,c.lng))around(c.lat,c.lng,'',r);else if(h&&any(h.la,h.lo))around(h.la,h.lo,HOMES.now?h.w||h.n:'',r);else{const n=X.near(c.lat,c.lng);around(n.la,n.lo,n.c,r)}}};

// the map -----------------------------------------------------------------------------------------------------------------
const{wide,fc}=PINS,BOX=wide(U);
const under=()=>phone.matches?peek():0,pad=()=>phone.matches?{top:130+(w.at?64:0),bottom:under()+(w.at?76:24),left:20,right:20}:{top:w.at?110:80,bottom:w.at?110:70,left:40,right:w.at?70:40};
function fit(b,now){if(!map)return;if(fo)flat();map.fitBounds(b,{padding:pad(),duration:calm||now?0:900,maxZoom:11.5,pitch:0,bearing:0,essential:true})}
// one university up close: the map tilts, its buildings stand up and the others step aside
const DOTS=['near','gone','dots','hot','hot2','top','names','names2'];
function look(u,o={}){if(!map||u.la==null)return;fo=u;$('fl').hidden=false;document.querySelector('.jump').classList.add('close');$('flt').textContent=wished()?'Back to '+(R.all.length>1?'all '+nf.format(R.all.length):'your search'):'Back to the whole map';if(live)for(const l of DOTS)map.setLayoutProperty(l,'visibility','none');
 if(fm)fm.remove();const e=document.createElement('div');e.className='flp';e.innerHTML='<b>'+X.esc(u.n)+'</b>';fm=new maplibregl.Marker({element:e}).setLngLat([u.lo,u.la]).addTo(map);shut();CAMPUS.fly(map,u,{offset:phone.matches?[0,-under()/2]:[-170,60],under:'veil',...o});map.once('moveend',()=>{if(fo==u){card(u);address()}})}
function flat(){if(!fo)return;fo=null;if(fm){fm.remove();fm=null}$('fl').hidden=true;document.querySelector('.jump').classList.remove('close');if(live){CAMPUS.clear(map);for(const l of DOTS)map.setLayoutProperty(l,'visibility','visible')}address()}
$('flat').onclick=()=>{shut();flat();if(wished())go();else map.easeTo({pitch:0,bearing:0,zoom:Math.min(map.getZoom(),11),duration:calm?0:900})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-look]');if(b)look(U[b.dataset.look])});
function go(now){if(w.at){const a=w.at,q=b=>off(a.la,a.lo,a.r,b*RD);return fit([[q(270)[0],q(180)[1]],[q(90)[0],q(0)[1]]],now)}
 const a=(R.all.length?R.all:R.near).filter(u=>u.la!=null);fit(!wished()||!a.length?BOX:wide(a,R.top),now)}
const pts=a=>PINS.pts(a,wished()?R.all.length||1:0);
function dots(){if(!live)return;const a=S.only?[]:R.all;map.getSource('near').setData(fc(S.only?[]:pts(R.near)));map.getSource('u').setData(fc(pts(a)));map.getSource('top').setData(fc(PINS.nums(R.top||[])))}
// dots that no longer fit fade away
let ft=0;function fade(was){if(calm)return;const on=new Set([...R.all,...R.near]),a=was.filter(u=>!on.has(u));clearTimeout(ft);map.getSource('gone').setData(fc(pts(a)));map.setPaintProperty('gone','circle-opacity-transition',{duration:0});map.setPaintProperty('gone','circle-opacity',.8);if(!a.length)return;ft=setTimeout(()=>{map.setPaintProperty('gone','circle-opacity-transition',{duration:650});map.setPaintProperty('gone','circle-opacity',0);ft=setTimeout(()=>map.getSource('gone').setData(fc([])),750)},60)}
const shut=()=>{if(!fo)hot(-1);if(pop){pop.remove();pop=null}$('card').hidden=true;hot(-1)},hot=i=>{if(live)for(const l of['hot','hot2'])map.setFilter(l,['==',['get','i'],i])};
function card(u){shut();if(!map||u.la==null)return;const h=PINS.card(u,w,fo==u);
 if(phone.matches){$('card').innerHTML='<button class="x" aria-label="Close">'+X.I.x+'</button>'+h;$('card').hidden=false;hot(u.i);const y=map.project([u.lo,u.la]).y,top=$('card').offsetTop;if(!map.isMoving()&&(y>top-40||y<140))map.panBy([0,y-(130+top)/2],{duration:calm?0:350});return}pop=new maplibregl.Popup({maxWidth:'340px',offset:fo==u?40:14,anchor:fo==u?'left':undefined,focusAfterOpen:false}).setLngLat([u.lo,u.la]).setHTML(h).addTo(map);if(fo!=u)PINS.room(map,pop,box)}
$('card').onclick=e=>{if(e.target.closest('.x'))shut()};
const lost=()=>{if(!map)box.insertAdjacentHTML('beforeend','<p id="off">The map needs the internet. The list still works.</p>')};
async function start(){if(!window.maplibregl)return lost();const st=await GLASS.style();if(!st)return lost();
 map=new maplibregl.Map({container:box,style:st,bounds:BOX,fitBoundsOptions:{padding:30},minZoom:.5,maxZoom:17,renderWorldCopies:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,attributionControl:false,fadeDuration:150});window.MAP=map;map.touchZoomRotate.disableRotation();map.keyboard.disableRotation();
 map.addControl(new maplibregl.AttributionControl({compact:true}),'bottom-right');map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');box.append(g);size();const v=(Q.get('view')||'').split(',').map(Number);if(one&&one.la!=null){moved=true;if(wished()&&(R.all.includes(one)||R.near.includes(one)))go(true);else map.jumpTo({center:[one.lo,one.la],zoom:5})}else if(v.length==3&&v.every(isFinite)&&!wished()){moved=true;map.jumpTo({center:[v[1],v[0]],zoom:v[2]})}else go(true);put();
 map.on('move',put);map.on('moveend',()=>{if(live&&!wished()&&!fo){moved=true;if(!S.only)soon(list)}});if(phone.matches)map.once('load',()=>box.querySelector('.maplibregl-compact-show')?.classList.remove('maplibregl-compact-show'));
 map.on('load',()=>{const first=map.getStyle().layers.find(l=>l.type=='symbol').id,{rad,line,step:z,COL:col}=PINS;
  for(const s of['u','near','gone','top','veil'])map.addSource(s,{type:'geojson',data:fc([])});const C=(id,source,paint,x={})=>map.addLayer({id,type:'circle',source,paint,...x},first);
  C('near','near',{'circle-radius':rad(.8),'circle-color':'#8A96B8','circle-opacity':.5,'circle-stroke-color':'#46527A','circle-stroke-opacity':.35,'circle-stroke-width':.6});C('gone','gone',{'circle-radius':rad(1),'circle-color':'#7D8DB8','circle-opacity':0});C('dots','u',{'circle-radius':rad(1),'circle-color':col,'circle-opacity':.92,...line},{layout:{'circle-sort-key':['-',0,['get','z']]}});
  for(const[id,s]of[['hot','u'],['hot2','near']])C(id,s,{'circle-radius':['interpolate',['linear'],['zoom'],2,z(6,.006),4,z(7,.014),7,z(9,.03),11,z(12,.05),15,z(16,.07)],'circle-opacity':0,'circle-stroke-color':'#0A1A3F','circle-stroke-width':3.5},{filter:['==',['get','i'],-1]});
  PINS.names(map,'names2','near','#616C90',first);PINS.names(map,'names','u','#0A1A3F',first);
  map.addLayer({id:'veil',type:'fill',source:'veil',paint:{'fill-color':'#E9EFFF','fill-opacity':.7,'fill-antialias':false}},first);
  PINS.numbers(map);
  live=true;veil();dots();list();document.documentElement.dataset.map='ready';if(one&&one.la!=null)setTimeout(()=>look(one),calm?0:450)});
 map.on('zoomend',()=>{if(fo&&!map.isMoving()&&map.getZoom()<12.4){flat();map.easeTo({pitch:0,bearing:0,duration:calm?0:600})}});
 const find=e=>PINS.under(map,e.point,phone.matches?16:7,['top','dots','near']);
 map.on('click',e=>{if(!live||fo&&!e.originalEvent.target.closest('.maplibregl-canvas'))return;if(fo){const f=map.queryRenderedFeatures(e.point,{layers:['campus']});if(f.length)card(fo);return}const u=find(e);if(u)card(u);else if(!$('card').hidden||pop)shut();else if(w.at){at(e.lngLat.lat,e.lngLat.lng);again()}});
 map.on('mousemove',e=>{if(!live||phone.matches||fo)return;const u=find(e);map.getCanvas().style.cursor=u?'pointer':'';hot(u?u.i:-1)});map.on('mouseout',()=>hot(-1))}

// searching ---------------------------------------------------------------------------------------------------------------
function show(u){tell('');if(u.la==null){shut();w=W.blank();run();S.only=u;list();return}if(wished()&&!R.all.includes(u)&&!R.near.includes(u)){w=W.blank();run({fade:false})}if(map)look(u)}
function use(r){if(r.from)HOMES.set(r.from);w=W.join(w,r.w);$('q').value='';tell(W.hint?W.hint({tips:[],...r}):'');shut();run({fit:1});$('list').scrollTop=0;where()}
// what could not be turned into a search
function lostIn(t,r){if(r.lost&&!r.away){location.href='find.html';return}tell(W.hint(r)&&(r.away||r.tips.length)?W.hint(r):`We did not understand “${t}”. Try a subject, a place, a budget or the name of a university.`)}
const fd=finder($('q'),e=>{if(e.t=='w')return use(e.r);$('q').value='';if(e.t=='u')return show(e.u);const r={w:W.blank(),left:[]};if(e.t=='k')r.w.k=[e.k];else if(e.la!=null)r.w.at={la:e.la,lo:e.lo,r:50,n:e.l};use(r)},null,s=>P.row(s,w));
$('f').onsubmit=e=>{e.preventDefault();const t=$('q').value.trim(),c=fd.chosen();if(c)return fd.take(c);if(!t)return;fd.hide();$('q').blur();const s=W.guess(t);if(s.u){$('q').value='';show(s.u)}else if(s.r.any)use(s.r);else lostIn(t,s.r)};
const pickd=n=>{w=n;tell('');shut();run({fit:1});if(w.home&&!HOMES.now&&!document.querySelector('dialog[open]'))where()};mp.addEventListener('click',e=>{const x=e.target.closest('[data-cx]'),c=e.target.closest('[data-fg]'),z=e.target.closest('[data-fx]');if(z)pickd(P.wipe(w,z.dataset.fx));else if(x){pickd(W.drop(w,x.dataset.cx,x.dataset.cv===''?null:x.dataset.cv))}else if(c)P.open(w,null,n=>pickd(n),c.dataset.fg)});
HOMES.on.push(()=>{if($('miss').querySelector('.hb'))tell('');run({fade:false})});
$('so').onchange=e=>{S.sort=e.target.value;lim=30;list();dots();$('list').scrollTop=0};$('more').onclick=()=>{lim+=30;draw()};
rows.addEventListener('pointerover',e=>{const l=e.target.closest('li[data-i]');hot(l?+l.dataset.i:-1)});rows.addEventListener('pointerleave',()=>hot(-1));rows.addEventListener('click',e=>{const l=e.target.closest('li[data-i]');if(l&&!e.target.closest('a,button')&&!String(getSelection()))l.querySelector('.nm>a').click()});rows.addEventListener('focusin',e=>{const l=e.target.closest('li[data-i]');if(l)hot(+l.dataset.i)});


// phones: the list is a sheet that opens with a tap or a pull -------------------------------------------------------------
const grab=$('grab'),tog=$('tog');function sheet(o){tog.textContent=o?'Map':'List';tog.setAttribute('aria-expanded',o);panel.classList.toggle('open',o);grab.setAttribute('aria-expanded',o);grab.setAttribute('aria-label',o?'Show the map':'Show the list')}
let sd=null;const down=e=>{if(!phone.matches||e.target.closest('button:not(.grab)'))return;sd={y:e.clientY,o:panel.classList.contains('open'),m:0};e.currentTarget.setPointerCapture(e.pointerId)},mv=e=>{if(!sd)return;const d=e.clientY-sd.y;if(Math.abs(d)>5)sd.m=1;if(!sd.m)return;panel.classList.add('move');const full=panel.offsetHeight-peek();panel.style.transform=`translateY(${Math.max(0,Math.min(full,(sd.o?0:full)+d))}px)`},up=e=>{if(!sd)return;const d=e.clientY-sd.y,s=sd;sd=null;panel.classList.remove('move');panel.style.transform='';if(e.type=='pointercancel')return sheet(s.o);if(!s.m)return sheet(!s.o);sheet(Math.abs(d)>50?d<0:s.o)};
for(const el of[grab,$('tl').firstElementChild]){el.onpointerdown=down;el.onpointermove=mv;el.onpointerup=el.onpointercancel=up}tog.onclick=()=>sheet(!panel.classList.contains('open'));grab.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();sheet(!panel.classList.contains('open'))}};
function size(){const h=peek();document.body.style.setProperty('--peek',phone.matches?h+'px':'0px');}
new ResizeObserver(()=>{size();lastR=0;put()}).observe($('head'));phone.addEventListener('change',()=>{sheet(false);size()});

// arriving ----------------------------------------------------------------------------------------------------------------
if(Q.get('q')&&!wished()&&!one){const s=W.guess(Q.get('q'));if(s.r.any){w=s.r.w;tell(W.hint(s.r))}else lostIn(Q.get('q'),s.r)}else try{tell(sessionStorage.getItem('uf-tip'));sessionStorage.removeItem('uf-tip')}catch{}
run({fade:false});if(one&&one.la==null){S.only=one;list()}size();start();where();
addEventListener('load',()=>setTimeout(()=>{const s=document.createElement('script');s.src=document.querySelector('link[data-more]').href;s.onload=()=>rows.querySelectorAll('[data-th]').forEach(e=>{if(!e.querySelector('img'))e.insertAdjacentHTML('afterbegin',pic(U[e.dataset.th]))});document.head.append(s)},600));
})();
