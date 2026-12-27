// node tests/live-same.mjs  ->  after deploy.mjs: waits until every live file is the one in dist/ (the network serves old copies for some seconds)
import fs from 'fs';import{createHash}from'crypto';import{fileURLToPath}from'url';
const B=process.argv[2]||'https://unifinder-web.pages.dev/',D=fileURLToPath(new URL('../dist/',import.meta.url)),h=b=>createHash('sha1').update(b).digest('hex');
const L=[...fs.readdirSync(D).filter(f=>f.endsWith('.html')),...fs.readdirSync(D+'assets',{recursive:true}).map(f=>'assets/'+f.replace(/\\/g,'/')).filter(f=>fs.statSync(D+f).isFile())];
const one=async f=>{try{const r=await fetch(B+(f=='index.html'?'':f.replace(/\.html$/,'').split('/').map(encodeURIComponent).join('/'))+'?t='+Date.now());return h(Buffer.from(await r.arrayBuffer()))==h(fs.readFileSync(D+f))?null:f}catch{return f}};
// 32 at a time. The first round reads everything; after that only what was different, and the pages and scripts, until they are right three times in a row
const look=async l=>{const q=[...l],bad=[];await Promise.all(Array.from({length:32},async()=>{while(q.length){const x=await one(q.shift());if(x)bad.push(x)}}));return bad};
const TOP=L.filter(f=>f.split('/').length<3);let bad=await look(L),good=bad.length?0:1;for(let i=0;i<20&&good<3;i++){await new Promise(r=>setTimeout(r,2000));bad=await look([...new Set([...TOP,...bad])]);good=bad.length?0:good+1}
console.log(L.length+' files, '+bad.length+' different '+bad.join(' '));process.exit(good<3?1:0);
