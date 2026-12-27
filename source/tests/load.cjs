// Loads the site's own scripts in plain node (no browser), for the tests that run on any computer.
// const {W,X,A,win}=require('./load.cjs')  W = WISH, X = shared helpers, A = ASK (the sentence reader)
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..','..')+path.sep;const st={};
const win={localStorage:{getItem:k=>st[k]??null,setItem:(k,v)=>st[k]=String(v),removeItem:k=>delete st[k]},sessionStorage:{getItem:()=>null,setItem(){}},addEventListener(){},matchMedia:()=>({matches:false}),document:{getElementById:()=>null,addEventListener(){},querySelectorAll:()=>[],querySelector:()=>null,createElement:()=>({style:{},setAttribute(){},append(){}})},console,URLSearchParams,Intl,Date,Math,JSON};win.window=win;win.self=win;const ctx=vm.createContext(win);
const files=['assets/data.js','assets/match.js','assets/more.js','source/site/site.js','source/site/wish.js','source/site/words.js'];
for(const f of [...files,'source/site/ask.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),ctx,{filename:f});
module.exports={W:win.WISH,X:win.X,A:win.ASK,win,R,store:st};
