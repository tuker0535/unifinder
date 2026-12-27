// How alike is the track to itself N seconds later? Chroma per beat + exact waveform match.
import { execFileSync } from 'node:child_process';
const FF='C:/Users/malhe/AppData/Local/CapCut/Apps/9.4.0.4015/ffmpeg.exe',SR=11025,f=process.argv[2];
const b=execFileSync(FF,['-v','error','-i',f,'-f','f32le','-ac','1','-ar',String(SR),'-'],{maxBuffer:1<<28}),a=new Float32Array(b.buffer,b.byteOffset,b.length/4);
const chroma=t=>{const n=Math.round(SR*.5),s=Math.round((t+.02)*SR),o=new Array(12).fill(0);for(let m=36;m<84;m++){const w=2*Math.PI*440*2**((m-69)/12)/SR;let re=0,im=0;for(let i=0;i<n;i++){const x=(a[s+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/n));re+=x*Math.cos(w*i);im+=x*Math.sin(w*i)}o[m%12]+=Math.hypot(re,im)}const l=Math.hypot(...o)||1;return o.map(v=>v/l)};
const C=[];for(let t=8;t<49;t+=.5)C.push(chroma(t));const N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const sim=(i,j)=>C[i].reduce((s,v,k)=>s+v*C[j][k],0);
for(const lag of[2,4,6,8,10,12,14,16]){let s=0,n=0;for(let i=32;i+lag*2<C.length;i++){s+=sim(i,i+lag*2);n++}console.log('lag',lag,'s  chroma',(s/n).toFixed(3))}
console.log('strongest notes per bar');for(let t=8;t<49;t+=2){const s=new Array(12).fill(0);for(let k=0;k<4;k++)C[(t-8)*2+k]?.forEach((v,i)=>s[i]+=v);console.log(String(t).padStart(3),s.map((v,i)=>[v,N[i]]).sort((x,y)=>y[0]-x[0]).slice(0,4).map(q=>q[1]).join(' '))}
