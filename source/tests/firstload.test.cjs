// node tests/firstload.test.cjs  (plain node; run node build-site.mjs first)
// What the home page makes the browser download before its first screen can draw: the scripts and styles in index.html itself.
// Files loaded later by the page (data-late, data-more) are listed apart. Sizes raw and gzip, as a server sends them.
const fs=require('fs'),path=require('path'),zlib=require('zlib'),R=path.join(__dirname,'..','..')+path.sep;
const page=process.argv[2]||'index.html',h=fs.readFileSync(R+page,'utf8'),size=f=>{const b=fs.readFileSync(R+'assets/'+f);return[b.length,zlib.gzipSync(b).length]};
const first=[...h.matchAll(/<(?:script[^>]*src|link[^>]*rel="stylesheet"[^>]*href)="assets\/([\w.-]+)\?/g)].map(m=>m[1]),later=[...h.matchAll(/<link[^>]*data-(?:late|more)[^>]*href="assets\/([\w.-]+)\?/g)].map(m=>m[1]);
const kb=n=>Math.round(n/1024)+' KB',sum=a=>a.reduce((s,f)=>{const[r,g]=size(f);return[s[0]+r,s[1]+g]},[0,0]);
const a=sum(first),b=sum(later);console.log(page+' before the first screen: '+first.join(', '));console.log('  '+kb(a[0])+' raw, '+kb(a[1])+' gzip');console.log('later: '+(later.join(', ')||'nothing'));console.log('  '+kb(b[0])+' raw, '+kb(b[1])+' gzip');
const limit=+(process.argv[3]||0);if(limit&&a[1]/1024>limit){console.log('FAIL: more than '+limit+' KB gzip before the first screen');process.exit(1)}
