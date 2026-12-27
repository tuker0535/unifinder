// Tempo, beat phase and loudness per beat of a track. node analyze.mjs audio/music-a.mp3
import { execFileSync } from 'node:child_process';
const FF='C:/Users/malhe/AppData/Local/CapCut/Apps/9.4.0.4015/ffmpeg.exe',SR=22050,H=110,FR=SR/H,f=process.argv[2];
const dec=af=>{const b=execFileSync(FF,['-v','error','-i',f,'-af',af,'-f','f32le','-ac','1','-ar',String(SR),'-'],{maxBuffer:1<<28});return new Float32Array(b.buffer,b.byteOffset,b.length/4)};
const env=a=>{const n=Math.floor(a.length/H),e=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=0;j<H;j++)s+=a[i*H+j]**2;e[i]=Math.sqrt(s/H)}return e};
const flux=e=>{const o=new Float32Array(e.length);for(let i=2;i<e.length;i++)o[i]=Math.max(0,e[i]-e[i-2]);return o};
const full=env(dec('anull')),lo=env(dec('lowpass=f=110,lowpass=f=110')),hi=env(dec('highpass=f=2500'));const fx=flux(full),fl=flux(lo),fh=flux(hi);const D=full.length/FR;
const all=fx.map((v,i)=>v+2*fl[i]+fh[i]);let best=[0];for(let bpm=116;bpm<=124;bpm+=.05){const p=60/bpm;for(let ph=0;ph<p;ph+=.01){let s=0;for(let t=12+ph;t<42;t+=p/2)s+=Math.max(all[Math.round(t*FR)]||0,all[Math.round(t*FR)+1]||0);const c=s/(30/(p/2));if(c>best[0])best=[c,bpm,(12+ph)%p]}}
console.log('duration',D.toFixed(2),'bpm',best[1].toFixed(2),'phase',best[2].toFixed(3));
const at=(e,a,b)=>{let s=0,n=0;for(let i=Math.round(a*FR);i<b*FR&&i<e.length;i++){s+=e[i]**2;n++}return n?20*Math.log10(Math.sqrt(s/n)+1e-6):-99};
for(let t=0;t<D;t+=2)console.log(t.toFixed(0).padStart(3),'full',at(full,t,t+2).toFixed(1),'low',at(lo,t,t+2).toFixed(1),'high',at(hi,t,t+2).toFixed(1),' beats',[0,1,2,3].map(b=>at(full,t+b/2,t+b/2+.5).toFixed(0)).join(' '));
const big=[...fx].map((v,i)=>[v,i/FR]).sort((a,b)=>b[0]-a[0]);const pk=[];for(const[v,t]of big){if(pk.every(q=>Math.abs(q[1]-t)>.4))pk.push([v,t]);if(pk.length>15)break}console.log('strongest',pk.map(p=>p[1].toFixed(2)+':'+p[0].toFixed(2)).join('  '));
const lk=[...fl].map((v,i)=>[v,i/FR]).filter(a=>a[0]>.06);console.log('first kicks',lk.slice(0,14).map(a=>a[1].toFixed(2)).join(' '));
