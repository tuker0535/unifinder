// node check.mjs out/video-4k.mp4  -> frames that jump away from both neighbours (flashes), and the biggest single steps
import { execFileSync } from 'node:child_process';
const FF='C:/Users/malhe/AppData/Local/CapCut/Apps/9.4.0.4015/ffmpeg.exe',w=192,h=108,n=w*h*3,b=execFileSync(FF,['-v','error','-i',process.argv[2],'-vf',`scale=${w}:${h}:flags=area`,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:1<<30}),F=b.length/n;
const d=(i,j)=>{let s=0;for(let k=0;k<n;k++)s+=Math.abs(b[i*n+k]-b[j*n+k]);return s/n};const D=[0];for(let i=1;i<F;i++)D.push(d(i,i-1));
console.log('frames',F,'seconds',(F/60).toFixed(2));const fl=[];for(let i=1;i<F-1;i++){const s=d(i-1,i+1);if(D[i]>1&&D[i+1]>1&&s<.35*Math.min(D[i],D[i+1]))fl.push((i/60).toFixed(2))}console.log('flashes',fl.length,fl.slice(0,20).join(' '));
const lone=[];for(let i=3;i<F-3;i++){const m=Math.max(D[i-1],D[i-2],D[i+1],D[i+2]);if(D[i]>1.5&&D[i]>2.5*m)lone.push([(i/60).toFixed(2),D[i].toFixed(1),m.toFixed(1)].join(':'))}console.log('single steps (time:step:neighbours)',lone.join('  ')||'none');
let run=0,best=[];for(let i=1;i<F;i++){if(D[i]<.004)run++;else{if(run>50)best.push(`${((i-run)/60).toFixed(1)}-${(i/60).toFixed(1)}`);run=0}}if(run>50)best.push(`${((F-run)/60).toFixed(1)}-end`);console.log('still stretches over 0.8 s',best.join('  ')||'none');
