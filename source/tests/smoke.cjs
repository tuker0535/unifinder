// node tests/smoke.cjs [index|find|universities|university|compare|list] [width]
// Runs a page's own scripts in plain node with a fake page (no browser on the server), to catch mistakes in the code:
// a name that does not exist, a wrong call. It does not show how the page looks: tests/test.cjs does that, with Edge.
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..','..')+path.sep;
function boot(page='index',WIDTH=1440,QS='',ST={}){
const noop=()=>{},els=new Map(),errors=[],nav={href:null,replaced:null};
const ctx2d=new Proxy({},{get:(t,k)=>k=='measureText'?s=>({width:String(s).length*7}):k in t?t[k]:noop,set:(t,k,v)=>(t[k]=v,true)});
function El(id,tag='div'){const e={id,tagName:tag.toUpperCase(),style:{cssText:'',setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}},dataset:{},children:[],value:'',textContent:'',innerHTML:'',hidden:false,checked:false,disabled:false,href:'',src:'',
 clientWidth:id=='area'?(WIDTH>940?683:WIDTH-40):WIDTH,clientHeight:id=='area'?(WIDTH>940?575:WIDTH-40):600,offsetWidth:300,offsetHeight:48,scrollWidth:WIDTH,
 classList:{toggle:noop,add:noop,remove:noop,contains:()=>false},getContext:()=>ctx2d,getBoundingClientRect:()=>({left:0,top:0,right:WIDTH,bottom:600,width:WIDTH,height:600,x:0,y:0}),
 setAttribute(k,v){e['@'+k]=v},getAttribute(k){return e['@'+k]??null},removeAttribute(k){delete e['@'+k]},hasAttribute(k){return('@'+k)in e},_l:{},addEventListener(t,f){(e._l[t]=e._l[t]||[]).push(f)},removeEventListener:noop,
 closest:s=>El('closest:'+s),querySelector:s=>/^#[\w-]+$/.test(s)?get(s.slice(1)):El('q-'+s),querySelectorAll:()=>[],append:noop,appendChild:noop,prepend:noop,remove:noop,insertAdjacentHTML:noop,focus:noop,blur:noop,select:noop,click:noop,scrollIntoView:noop,
 setPointerCapture:noop,requestSubmit:noop,showModal:noop,close:noop,animate:()=>({finished:Promise.resolve(),cancel:noop}),scrollTo:noop,scrollBy:noop,contains:()=>false,matches:()=>false,cloneNode(){return El(id)},
 get firstChild(){return null},get firstElementChild(){return El(id+'>first')},get lastElementChild(){return El(id+'>last')},get parentNode(){return El('parent')},get nextElementSibling(){return null},get options(){return[]}};return e}
const get=id=>{if(!els.has(id))els.set(id,El(id,id=='base'||id=='glass'||id=='cv'?'canvas':'div'));return els.get(id)};
const st=ST;const late=[...fs.readFileSync(R+'source/site/'+page+'.html','utf8').matchAll(/<link data-late href="(assets\/[\w.-]+)"/g)].map(m=>({href:m[1]}));
const win={console,Intl,Date,Math,JSON,URLSearchParams,Map,Set,Promise,Array,Object,String,Number,Boolean,RegExp,Error,Symbol,parseInt,parseFloat,isFinite,isNaN,encodeURIComponent,decodeURIComponent,structuredClone,
 innerWidth:WIDTH,innerHeight:900,devicePixelRatio:1,scrollY:0,setTimeout:(f,t)=>setTimeout(()=>{try{f()}catch(e){errors.push('timer: '+e.stack.split('\n').slice(0,3).join(' | '))}},Math.min(t||0,50)),clearTimeout,setInterval:()=>0,clearInterval:noop,
 requestAnimationFrame:f=>setTimeout(()=>{try{f(performance.now()+1e4)}catch(e){errors.push('frame: '+e.stack.split('\n').slice(0,3).join(' | '))}},5),cancelAnimationFrame:noop,performance,
 localStorage:{getItem:k=>st[k]??null,setItem:(k,v)=>st[k]=String(v),removeItem:k=>delete st[k]},sessionStorage:{getItem:()=>null,setItem:noop,removeItem:noop},
 matchMedia:q=>({matches:/max-width:(\d+)/.test(q)?WIDTH<=+q.match(/max-width:(\d+)/)[1]:false,addEventListener:noop,addListener:noop}),addEventListener:noop,removeEventListener:noop,scrollTo:noop,scrollBy:noop,
 location:{get href(){return nav.href||'http://x/'+page+'.html'+QS},set href(v){nav.href=v},search:QS,pathname:'/'+page+'.html',hash:'',replace:v=>{nav.href=v},assign:v=>{nav.href=v}},history:{replaceState:(a,b,u)=>{nav.replaced=u},pushState:(a,b,u)=>{nav.replaced=u},back:noop},navigator:{language:'en-US',clipboard:{writeText:()=>Promise.resolve()},share:null},
 Path2D:function(){},ResizeObserver:function(){return{observe:noop,disconnect:noop}},IntersectionObserver:function(){return{observe:noop,disconnect:noop}},MutationObserver:function(){return{observe:noop}},
 Blob:function(){},URL:{createObjectURL:()=>'',revokeObjectURL:noop},CSS:{escape:s=>s},getComputedStyle:()=>({}),fetch:()=>Promise.reject(new Error('no network')),atob,btoa,
 document:{getElementById:get,querySelector:s=>s=='link[data-more]'?{href:'assets/more.js'}:get('qs:'+s),querySelectorAll:s=>s=='link[data-late]'?late:[],addEventListener:noop,createElement:t=>El('new-'+t,t),body:El('body'),documentElement:El('html'),head:El('head'),fonts:{ready:Promise.resolve()},title:'',activeElement:null}};
win.window=win;win.self=win;win.globalThis=win;const ctx=vm.createContext(win);
const run=f=>{const p=fs.existsSync(R+'assets/'+f)?R+'assets/'+f:R+'source/site/'+f;vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:f})};
let queue=Promise.resolve();win.document.head.append=s=>{const m=String(s.src||'').match(/assets\/([\w.-]+)/);queue=queue.then(()=>new Promise(r=>setTimeout(r,5))).then(()=>{if(!m){s.onerror&&s.onerror();return}try{run(m[1]);files.push(m[1])}catch(e){errors.push(m[1]+': '+e.message)}s.onload&&s.onload()})};
const html=fs.readFileSync(R+'source/site/'+page+'.html','utf8'),own=[...html.matchAll(/<script[^>]*src="assets\/([\w.-]+)"/g)].map(m=>m[1]);
const files=[...(page=='index'?[]:['data.js','site.js']),...own];
for(const f of files){const p=fs.existsSync(R+'assets/'+f)?R+'assets/'+f:R+'source/site/'+f;/* the built files: run node build-site.mjs first */try{vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:f})}catch(e){errors.push(f+': '+e.stack.split('\n').slice(0,4).join(' | '))}}
// fire an event on an element: its on... handler and its listeners. The event can be prevented, and has a target
const fire=(id,type,o={})=>{const e=get(id),ev={type,target:e,preventDefault:noop,stopPropagation:noop,key:'',shiftKey:false,...o};try{if(e['on'+type])e['on'+type](ev);for(const f of e._l[type]||[])f(ev)}catch(x){errors.push(id+' '+type+': '+x.stack.split('\n').slice(0,3).join(' | '))}};
const type=(id,text)=>{get(id).value=text;fire(id,'input')};
return{win,get,errors,fire,type,nav,files}}
module.exports={boot};
if(require.main===module){const[page='index',w='1440',qs='']=process.argv.slice(2),b=boot(page,+w,qs);setTimeout(()=>{console.log(page,w,qs,'scripts:',b.files.join(' '));console.log(b.errors.length?'ERRORS\n'+b.errors.join('\n'):'no errors');process.exit(b.errors.length?1:0)},600)}
