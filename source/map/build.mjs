// The map page. The panel, the filters and the buttons are the page of a friend of the team (map/friend, untouched) with UniFinder's header,
// font and blue. The map in the middle is UniFinder's own (ours.js). The friend's assistant, Cardi, is left out: the owner does not want it.
// build-site.mjs calls mapPage(); it writes ../assets/map/ and gives back the HTML of map.html. Every change to the friend's code is in this file.
import fs from 'fs';import{createHash}from'crypto';import{createRequire}from'module';
const H=f=>new URL(f,import.meta.url),rd=f=>fs.readFileSync(H(f),'utf8'),ver=s=>createHash('md5').update(s).digest('hex').slice(0,10);
// [old, new]: every old text must be there exactly once, or the build stops
const patch=(f,s,L)=>{for(const[a,b,many]of L){const n=s.split(a).length-1;if(many?!n:n!=1)throw new Error(`${f}: ${n} times: ${a.slice(0,90)}`);s=s.split(a).join(b)}return s};
const own=s=>s.replace(/Unifinder/g,'UniFinder').replace(/((?:local|session)Storage\.(?:get|set|remove)Item\(\s*['"])uf-/g,'$1ufmap-'); // its own memory, apart from the site's
const blue=s=>s.replace(/#0864CD/gi,'#1F5BFF').replace(/#0051AB/gi,'#1749D9').replace(/#053F85/gi,'#0A1A3F').replace(/8,100,205/g,'31,91,255').replace(/(px |'|`)Inter(?=[,'`])/g,'$1Figtree').replace(/\.no-inter/g,'.no-font');
const BASE="const BASE=location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'');",HERE="new URL('assets/map/',location.href.replace(/[#?].*$/,'')).href";
// how big the dot of each university is: the root of its students, in steps of nine, one sign each. Where nobody publishes the students, by how much its research is cited
const sizes=()=>{const{X}=createRequire(import.meta.url)('../tests/load.cjs'),j=JSON.parse(rd('more.json')),ID=[],n=j.n0+j.u.length;for(let k=0;k<j.n0;k++)ID[k]='W-'+k;let k=0;j.own[0].forEach((d,i)=>{k+=d;ID[k]=j.own[1][i]});j.id.forEach((x,i)=>ID[j.n0+i]=x);const by=new Map(X.U.map(u=>[u.id,u])),ci=X.U.map(u=>u.ci||0).sort((a,b)=>b-a),c=[100,1000,5000].map(i=>ci[i]);let s='';for(let i=0;i<n;i++){const u=by.get(ID[i]),v=u?u.ci||0:0;s+=Math.min(35,u&&u.st?Math.round(Math.sqrt(u.st)/9):v>c[0]?25:v>c[1]?17:v>c[2]?10:4).toString(36)}return JSON.stringify(s)};
export function mapPage({title,desc,menu,logo,icon,all,ver:av}){
const out=f=>H('../../assets/map/'+f),V={},put=(f,s)=>{fs.mkdirSync(new URL('./',out(f)),{recursive:true});fs.writeFileSync(out(f),s);V[f]=ver(s)};
const src=rd('friend/index.html'),V0=JSON.parse(src.match(/window\.UFV=(\{.*?\})/)[1]);
// the data: as they are, except the files that also hold the universities the friend did not have
const has=new Set(fs.readdirSync(H('data/')));for(const f of fs.readdirSync(H('friend/data/'))){if(f=='fam'||has.has(f))continue;fs.cpSync(H('friend/data/'+f),out('data/'+f),{recursive:true})}
for(const f of has)put('data/'+f,rd('data/'+f));put('data/more.json',rd('more.json'));
for(const f of['fonts.js','maplibre-gl.css','maplibre-gl-csp.js','maplibre-gl-csp-worker.js'])put(f,rd('friend/'+f));
const n=all.toLocaleString('en-US');
put('app.js',patch('app.js',blue(own(rd('friend/app.js'))),[
 [BASE,'const BASE='+HERE+';'],
 ['const c=ldCore(j);U=c.U;','const c=UFB.core(ldCore(j),await UFB.more);await OURS.size;U=c.U;'],
 // the map itself: see ours.js
 ["const uniGeo0=()=>({type:'FeatureCollection',features:loc3Ring(a01Fan(CUR.map(x=>x[0]).sort((a,b)=>RK[a]-RK[b]).map(k=>({type:'Feature',id:k,properties:{k,n:U[k][0],t:r3Few()?Math.max(2,tierOf(k)):tierOf(k)},geometry:{type:'Point',coordinates:[U[k][4],U[k][3]]}}))))})",'const uniGeo0=()=>OURS.geo()'],
 ['const WG=await WB,WX=','await OURS.ready;const WG=await WB,WX='],
 ['style:{version:8,glyphs:RICH','style:OURS.style({version:8,glyphs:RICH'],
 ["'text-halo-width':2}}]}});map.addControl(new maplibregl.NavigationControl(","'text-halo-width':2}}]})});map.addControl(new maplibregl.NavigationControl("],
 ['data:WG?owNames(WG,WX):EMPTY','data:WG&&!OURS.mine?owNames(WG,WX):EMPTY'],['...(RICH&&WX?{own:{','...(RICH&&WX&&!OURS.mine?{own:{'],
 ["if(RICH&&WX)map.addLayer(owCover(map),'park-np')","if(RICH&&WX&&!OURS.on)map.addLayer(owCover(map),'park-np')"],
 ["map.on('load',()=>{loc3Layer();","map.on('load',()=>{OURS.start();loc3Layer();"],
 ['const lensData=()=>{if(!S.center)','const lensData=()=>{OURS.soon();if(!S.center)'],
 ["setData(u?{type:'Feature',properties:{k,t:cxSet()","setData(u?OURS.on?OURS.hov(+k):{type:'Feature',properties:{k,t:cxSet()"],
 ['HOV(pin?p.k:-1)','HOV(pin||OURS.on?p.k:-1)'],
 ['if(!flyArea(bb))map.fitBounds(bb,{padding:padF(),duration:900})','if(!flyArea(bb))map.fitBounds(bb,{padding:OURS.room(padF()),duration:900})'],
 ['function flyPrep(){if(!map||','function flyPrep(){if(OURS.on||!map||'],
 ["const T=cam.center,ZT=cam.zoom;if(matchMedia(","const T=cam.center,ZT=cam.zoom;if(OURS.on){OURS.go(T,ZT);return}if(matchMedia("],
 ["m.setLayoutProperty('uni','icon-image',chExpr(","if(!OURS.on)m.setLayoutProperty('uni','icon-image',chExpr("],
 // smooth from the first second: what the page works out for all 38,703 is done in small pieces, and in one go only when somebody needs it already
 ["const norm=s=>String(s).normalize('NFKD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/['’]s(?![a-z])/g,'s').replace(/[ßæðøþđıłœ]/g,c=>NLT[c]).replace(/[^a-z0-9\\u0370-\\u1dff\\u2e80-\\ud7ff\\uf900-\\ufaff\\ufe70-\\ufeff\\uff66-\\uffdc]+/g,' ').trim();","const normA=s=>String(s).normalize('NFKD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/['’]s(?![a-z])/g,'s').replace(/[ßæðøþđıłœ]/g,c=>NLT[c]).replace(/[^a-z0-9\\u0370-\\u1dff\\u2e80-\\ud7ff\\uf900-\\ufaff\\ufe70-\\ufeff\\uff66-\\uffdc]+/g,' ').trim();const NRM=new Map(),norm=s=>{s=String(s);let r=NRM.get(s);if(r===undefined){r=/^[\\x20-\\x7e]*$/.test(s)?s.toLowerCase().replace(/'s(?![a-z])/g,'s').replace(/[^a-z0-9]+/g,' ').trim():normA(s);if(NRM.size>12e4)NRM.clear();NRM.set(s,r)}return r};"],
 ["const buildIdx=()=>{const nk={};","const buildIdx=()=>{for(const g=idxG();!g.next().done;);},idxG=function*(){const nk={};"],
 ["IDX=U.map((u,hk)=>{if(HID.has(hk))return{n:'',w:[],a:'',c:[],k:[]};","const kn={},row=(u,hk)=>{if(HID.has(hk))return{n:'',w:[],a:'',c:[],k:[]};"],
 ["k:norm(cn(u[2])).split(' ')}});if(NAV.wasI)NAV.wasI();","k:kn[u[2]]||(kn[u[2]]=norm(cn(u[2])).split(' '))}},X=idxG.X||(idxG.X=[]);for(let i=X.length;i<U.length;i++){X.push(row(U[i],i));if(!(i&63)){yield;i=X.length-1}}if(IDX)return;IDX=X;yield;if(NAV.wasI)NAV.wasI();yield;"],
 ["ldBorders().then(ldCatch);ldIdle(ldIdx,1500)","ldBorders().then(ldCatch);OURS.steps([()=>IDX||idxG(),()=>CITY.length||cityG(),()=>TV||prepG(),()=>FX||fyG()])"],
 ["setTimeout(()=>ldIdle(prep,3000),2500)","0"],
 ["setTimeout(()=>ldIdle(()=>U.length&&fyFX(),8000),1500)","0"],
 ["function prep(){if(!U.length)return;","function*prepG(){yield 1;yield*prepS(1)}function prep(){for(const g=prepS(0);!g.next().done;);}function*prepS(Y){if(!U.length)return;"],
 ["for(let k=0;k<n;k++){const t=tuUSD(k),cc=t.c;","for(let k=0;k<n;k++){if(Y&&!(k&63))yield;const t=tuUSD(k),cc=t.c;"],
 ["rg[k]=c?c[2]:''}BT=bt;","rg[k]=c?c[2]:''}if(Y&&(TV||g!==TVG))return;BT=bt;"],
 ["function fyFX(){prep();","function*fyG(){yield 1;yield*fyS(1)}function fyFX(){prep();if(FX&&FX.n===U.length)return FX;for(const g=fyS(0);!g.next().done;);return FX}function*fyS(Y){prep();const G=TVG;"],
 ["X.crk.set(CRK);for(let k=0;k<n;k++){const u=U[k],a=accept(k);X.tu[k]=tuUSD(k).intl;X.acc[k]=a[0];X.off[k]=a[1]?1:0;X.how[k]=a[4];X.pub[k]=TYP[par(k)];X.life[k]=arLife(k);X.cred[k]=.6+.4*Math.max(0,Math.min(1,(Math.log10((U[par(k)][5]||0)+1)-1.5)/2));X.reg[k]=C[u[2]]?C[u[2]][2]:''}\nreturn FX=X}","X.crk.set(CRK);for(let k=0;k<n;k++){if(Y&&!(k&63))yield;const u=U[k],a=accept(k);X.tu[k]=TV[k];X.acc[k]=a[0];X.off[k]=a[1]?1:0;X.how[k]=a[4];X.pub[k]=TYP[par(k)];X.life[k]=arLife(k);X.cred[k]=.6+.4*Math.max(0,Math.min(1,(Math.log10((U[par(k)][5]||0)+1)-1.5)/2));X.reg[k]=C[u[2]]?C[u[2]][2]:''}\nif(Y&&(FX||G!==TVG))return;FX=X}"],
 ["function r3Cities(cc){const m=","function r3Cities(cc){const g=cityS(cc);let r;while(!(r=g.next()).done);return r.value}function*cityG(){yield 1;const c=yield*cityS();if(!CITY.length)CITY=c}function*cityS(cc){const m="],
 ["return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};U.forEach((u,k)=>{if(!u[1]||cc&&u[2]!==cc||HID.has(k))return;","return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2},put=(u,k)=>{if(!u[1]||cc&&u[2]!==cc||HID.has(k))return;"],
 ["if(g)g.push(u);else L.push([u])});for(const L of m.values()){L.sort((a,b)=>b.length-a.length);","if(g)g.push(u);else L.push([u])};for(let k=0;k<U.length;k++){put(U[k],k);if(!(k&63))yield}let y=0;for(const L of m.values()){if(!(++y&63))yield;L.sort((a,b)=>b.length-a.length);"],
 ["const CB={};const buildCB=g=>{flyGeo(g);for(const f of g.features){","const CBF={},CB=new Proxy({},{get(o,c){const F=CBF[c];if(F){CBF[c]=0;cbOne(o,F)}return o[c]}}),buildCB=g=>{flyGeo(g);for(const f of g.features){const c=f.properties.cc;if(c)(CBF[c]=CBF[c]||[]).push(f)}},cbOne=(CB,F)=>{for(const f of F){"],
 ["unis:{type:'geojson',data:(UGS=uniSig(),uniGeo()),}","unis:{type:'geojson',maxzoom:12,buffer:64,data:(UGS=uniSig(),uniGeo()),}"],
 ["function resAfter(el){if(!el)return;","function resAfter(el){if(!el)return;OURS.calm(el);"],
 // without Cardi: no button on the card of a university, no suggestion, no answer of its own
 ["<button class=\"hp-ch\" data-h=\"chat\" aria-expanded=\"false\"><span class=\"hp-av\">${cardiHead()}</span><span class=\"hp-cht\"><b>Ask Cardi</b><small>About ${esc(ab)}</small></span>${ICO.chev}</button>",''],["<section class=\"hp-chat\" role=\"dialog\" aria-label=\"Cardi, about ${esc(u[0])}\" tabindex=\"-1\" hidden><div class=\"hp-hd\"><span class=\"hp-av\">${cardiHead()}</span><span class=\"hp-cht\"><b>Cardi</b><small>Answers about ${esc(ab)}</small></span><button class=\"hp-cx\" type=\"button\" data-h=\"chatx\" aria-label=\"Close chat\" title=\"Close chat (Esc)\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6L6 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></svg></button></div>\n<div class=\"hp-m\" aria-live=\"polite\"></div><div class=\"hp-q\"></div>\n<form class=\"hp-f\"><input placeholder=\"Ask about this uni or the area\" autocomplete=\"off\" aria-label=\"Ask Cardi a question\"><button aria-label=\"Send\">${SEND}</button></form></section>",'<section class="hp-chat" hidden><div class="hp-m"></div><div class="hp-q"></div><form class="hp-f"><input><button></button></form></section>'],["<button class=\"hp-mini\" data-h=\"max\" aria-label=\"Ask Cardi about ${esc(ab)}\" title=\"Ask Cardi\">${cardiHead()}<i aria-hidden=\"true\">?</i></button>",''],
 ['NAV.askQ=q=>{const n=norm(q);','NAV.askQ=q=>{return 0;const n=norm(q);'],["NAV.askB=(q,c)=>norm(q).length<3?'':","NAV.askB=(q,c)=>true?'':"],
 ['homeInit();rankAll();',"UFB.begin();homeInit();rankAll();"],
 ["t+' · UniFinder':ADT","t+' | UniFinder':ADT"],
 ["S.shl=shlRead().join(',')||S.shl;CUR=results();","S.shl=shlRead().join(',')||S.shl;UFB.start();CUR=results();"],
 ["nf.format(33759)+' universities","nf.format("+all+")+' universities"],['U.length?UV():33759','U.length?UV():'+all],
 ['const showPage=p=>{if(p2Page(p))return;',"const showPage=p=>{if(p!=='map'){UFB.page(p,NR.t);return}if(p2Page(p))return;"],
 ["JSON.stringify({saved:S.saved}))}catch(e){}r2Hearts()","JSON.stringify({saved:S.saved}))}catch(e){}UFB.save(S.saved);r2Hearts()"],
 ["x.push('a shared list')","UFB.chips('')||x.push('a shared list')"],
 ['savePF=()=>{','savePF=()=>{UFB.live(PF.home);'],
 // a small chart over the other sliders of the filters, too: total cost, admission rate and distance
 ["function histTu(){prep();","function histR(w){prep();const h=new Array(HB).fill(0),at=x=>{h[Math.max(0,Math.min(HB-1,Math.floor(x*HB)))]++};if(!TV)return h;if(w==='rad'){const R=S.radius;S.radius=500;try{scan(eff(),'rad',(k,d)=>{if(d!=null)at((d-5)/495)})}finally{S.radius=R}}else scan(eff(),w,w==='bud'?k=>{if(!BN[k])at((BT[k]-5000)/(BUDMAX4-5000))}:k=>{if(AV[k]<=100)at(AV[k]/100)});return h.map(Math.sqrt)}function histTu(){prep();"],
 ["function paintHist(){const bars=document.querySelectorAll('.rng[data-rng=\"tu\"] .rng-hist i');if(!bars.length)return;const h=histTu(),m=","function paintHist(){for(const w of['tu','bud','acc','rad'])paintH(w)}function paintH(w){const bars=document.querySelectorAll('.rng[data-rng=\"'+w+'\"] .rng-hist i');if(!bars.length)return;const h=w==='tu'?histTu():histR(w),m="],
 ["const bu=S.bud,fa=","const bu=skip==='bud'?null:S.bud,fa="],
 ["label:'Distance from '+S.center.label,fmt:v=>v+' km'","label:'Distance from '+S.center.label,fmt:v=>v+' km',hist:histR('rad')"],
 ["label:'Total cost per year',fmt:v=>v>=BUDMAX4?'Any':'Up to '+kUSD(v)","label:'Total cost per year',fmt:v=>v>=BUDMAX4?'Any':'Up to '+kUSD(v),hist:histR('bud')"],
 ["label:'Admission rate',fmt:v=>v+'%'})}<p","label:'Admission rate',fmt:v=>v+'%',hist:histR('acc')})}<p"],
 ["if(S.shl)c.push(`<button class=\"chip\" data-rm=\"shl\" aria-label=\"Remove filter: shared list\">Shared list${X}</button>`);","if(S.shl)c.push(UFB.chips(X)||`<button class=\"chip\" data-rm=\"shl\" aria-label=\"Remove filter: shared list\">Shared list${X}</button>`);"]]));
put('app2.js',patch('app2.js',blue(own(rd('friend/app2.js'))),[
 // the other names and the regions arrive in any order: a list made from words is made again when the last of them is there
 ['namUp.ok=1;if(PQ&&PQ.wait)namRe()','namUp.ok=1;if(PQ&&PQ.wait)namRe();else if(S.q.trim()&&S.focus==null)soft()'],['regIn(d);namRe();','regIn(d);namRe();if(S.q.trim()&&S.focus==null&&namUp.ok)setTimeout(()=>{if(S.q.trim()&&S.focus==null)soft()});'],
 ["function pgSubAsk(s){","function pgSubAsk(s){return'';"],['We have no list of <b>scholarships</b>, but Cardi knows where to ask for them.','We have no list of <b>scholarships</b>.'],
 ["<button type=\"button\" class=\"lnk\" data-cdq=\"${esc(`Where can I study ${q} in Spain?`)}\">Ask Cardi where</button>",''],["${!e&&NAV.askB&&V.includes('en')?","${false?"],["${SAMPLE?', and sent nowhere unless you ask Cardi':''}",''],
 ["${nrCmpBtn(k)}</div></header>`}","${nrCmpBtn(k)}<a class=\"ab uf-pg\" href=\"${UFB.url(k)}\">All about it, on its own page<svg viewBox=\"0 0 10 16\" aria-hidden=\"true\"><path d=\"M2 2l6 6-6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></a></div></header>`}"]]));
put('app3.js',patch('app3.js',blue(own(rd('friend/app3.js'))),[['33,759',n,1],['33.759',n.replace(',','.'),1]]));
put('lib.js',blue(rd('friend/lib.js')));
put('media-hosted.js',patch('media-hosted.js',rd('friend/media-hosted.js'),[["BASE=location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')",'BASE='+HERE],['window.UF_MEDIA_URL=function(k,part){k=+k;','window.UF_MEDIA_URL=function(k,part){k=+k;if(k>=UFB.N0)return UFB.media(k,part);']]));
put('bridge.js',rd('bridge.js'));put('ours.js',rd('ours.js'));put('data/size.json',sizes());put('wish-worker.js',rd('wish-worker.js'));
const UFV={...V0,...V};delete UFV['client/cardi-wiki.js'];fs.rmSync(out('client/'),{recursive:true,force:true});
// the header of the site: its rules from site.css, under names of their own so that they do not touch the map's
const css=rd('../site/site.css').replace(/\/\*[\s\S]*?\*\//g,''),keep=[],name=s=>s.replace(/\.top(?![\w-])/g,'.ufh').replace(/\.logo(?![\w-])/g,'.ufh-logo').replace(/\.menu(?![\w-])/g,'.ufh-menu'),mine=s=>/\.(top|logo|menu)(?![\w-])/.test(s);
{let i=0,m='',buf='';const rule=(sel,body)=>{const L=sel.split(',').map(x=>x.trim()),k=L.filter(mine);let r='';if(sel==':root'){const v=body.split(';').filter(x=>/^\s*--(blue|blue2|ink|ink2|ink3|line|tint|sky|g|bar|top)\s*:/.test(x)).join(';');if(v)r=`.ufh{${v}}`}else if(k.length)r=name(k.join(','))+`{${body}}`;if(r)keep.push(m?m+'{'+r+'}':r)};
 for(;i<css.length;i++){const c=css[i];if(c=='{'){const s=buf.trim();buf='';if(/^@media/.test(s)){m=s}else if(s[0]=='@'){let d=1;for(i++;d;i++)d+=css[i]=='{'?1:css[i]=='}'?-1:0;i--}else{const j=css.indexOf('}',i);rule(s,css.slice(i+1,j));i=j}}else if(c=='}'){m='';buf=''}else buf+=c}}
let st=src.slice(src.indexOf('<style'),src.lastIndexOf('</style>')+8);const a=st.indexOf('>')+1;st=blue(st.slice(a,-8)).replace(/@font-face\{font-family:("UF Wordmark"|Inter|"Inter Fallback R?"?|Nunito)[;,][^}]*\}/g,'').replace(/font-family:Inter,"Inter Fallback","Inter Fallback R",/g,'font-family:Figtree,').replace(/\bInter,/g,'Figtree,');
// a rule that ends in * makes the browser look at every element of the page again after each click. The same rule, by name
{const x='.pg-su:has(.sj-c)>*{';if(st.split(x).length!=2)throw Error('style changed: '+x);st=st.replace(x,'.pg-su:has(.sj-c)>:is(p,.sj-c,.sj-g,.abr-b,.lnk){')}
const WF=['data.js','match.js','site.js','wish.js'].map(f=>`assets/${f}?v=${av(f)}`);
const E=s=>s.replace(/src="(app|lib|media-hosted)\.js[^"]*"/g,(x,f)=>`src="assets/map/${f}.js?v=${UFV[f+'.js']}"`);
// the script in the head: starts the big files at once
let head=src.slice(src.indexOf('<script>window.UFV='),src.indexOf('</script>',src.indexOf('<script>window.UFV='))+9);
head=patch('head',own(head).replace(/window\.UFV=\{.*?\};/,()=>'window.UFV='+JSON.stringify(UFV)+';'),[["fetch('data/first.json'","fetch('assets/map/data/first.json'"],["fetch('data/core.json'","fetch('assets/map/data/core.json'"],['fetch(p+','fetch("assets/map/"+p+'],['UFM','UFMAP',1]]);
let body=src.slice(src.indexOf('<body>')+6,src.lastIndexOf('</body>'));
body=body.replace(/<header class="top">[\s\S]*?<\/header>/,()=>`<header class="ufh"><a class="ufh-logo" href="index.html" aria-label="UniFinder, home">${logo}</a><nav class="ufh-menu" aria-label="Main">${menu}</nav></header><div hidden><svg id="lg"></svg><svg id="gbird"></svg><nav id="nav"></nav><button id="acctb"></button><span id="savedn"></span></div>`).replace(/<link rel="preload" href="fonts[^>]*>/,'').replace(/<link rel="preload" href="app\.js[^"]*" as="script"/,()=>`<link rel="preload" href="assets/map/app.js?v=${UFV['app.js']}" as="script"`);
body=body.replace(/<div class="gd" id="gd"[\s\S]*?<\/form><\/div>/,'<div class="gd" id="gd" hidden><svg id="gbird2"></svg><div id="msgs"></div><div id="qr"></div><form id="gform"><input id="gin"><button></button></form></div>');
for(const[a,b]of[['#A2CDF2','#BFDBFF'],['#EEF0F3','#F3F6FF'],['#A3ACB8','#CBD5EF'],['#2F6CAD','#3D6BB8'],['#5A6370','#0A1A3F'],['#2F3843','#0A1A3F'],['rgba(162,205,242,.7)','rgba(191,219,255,.7)'],['i<J.p.length;i+=4','i<0;i+=4']]){if(!body.includes(a))throw Error('the loading picture has changed: '+a);body=body.replaceAll(a,b)}
body=patch('body',E(blue(body)).replace('F=\'Inter,"Inter Fallback","Inter Fallback R",',"F='Figtree,").replace(/(650|450) 12px Inter/g,'$1 12px Figtree'),[[`<script src="assets/map/lib.js`,`<script>window.UFW=${JSON.stringify({'assets/map/wish-worker.js':UFV['wish-worker.js']})};window.UFWF=${JSON.stringify(WF)}</script><script src="assets/map/bridge.js?v=${UFV['bridge.js']}"></script><script src="assets/glass.js?v=${av('glass.js')}"></script><script src="assets/map/ours.js?v=${UFV['ours.js']}"></script><script src="assets/map/lib.js`]]);
return`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${head}
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#ffffff"><meta name="format-detection" content="telephone=no"><link rel="icon" href="data:image/svg+xml,${icon}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400..800;1,400..800&display=swap">
<link rel="stylesheet" href="assets/map/maplibre-gl.css?v=${UFV['maplibre-gl.css']}">
<style>${st}</style>
<style>${keep.join('\n')}
${rd('extra.css')}</style></head><body>${body}
</body></html>
`}
