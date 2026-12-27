// Works out which universities fit a wish, with the same code as the other pages, away from the map so that it never stops
const st={},no=()=>null,doc={getElementById:no,querySelector:no,querySelectorAll:()=>[],addEventListener(){},createElement:()=>({style:{},setAttribute(){},append(){}})};
self.window=self;self.document=doc;self.matchMedia=()=>({matches:false});self.localStorage={getItem:k=>st[k]??null,setItem:(k,v)=>{st[k]=String(v)},removeItem:k=>{delete st[k]}};self.sessionStorage={getItem:no,setItem(){},removeItem(){}};
let engine;onmessage=e=>{const{home,files,query,drop}=e.data;if(!engine){if(home)st['uf-home']=home;importScripts(...files);engine=self.WISH}const W=engine;
 const w=W.read(new URLSearchParams(query));let q=w;if(drop)q=W.drop(W.copy(w),drop.k,drop.v);const any=W.any(q),R=any?W.match(q):{all:[]};postMessage({any,ids:R.all.map(u=>u.id),query:W.write(q).toString(),chips:W.chips(q).map(c=>({k:c.k,v:c.v,l:c.l}))})};
