// node build.mjs  ->  ../index.html (one file, nothing else needed)
import fs from 'fs';import{grad}from'./grad.mjs';
const rd=f=>fs.readFileSync(new URL('./'+f,import.meta.url),'utf8');
const W='#fff',B='#1F5BFF',p=(d,f)=>`<path fill="${f}" d="${d}"/>`,draw=g=>p(g.lens,W)+p(g.base,W)+p(g.cordHang,W)+p(g.tuft,W)+p(g.board,W)+p(g.cordTop,B)+p(g.button,B);
// the working glass on the map: the logo's symbol with a thinner ring and a smaller cap
const o={R:148,ring:25,hw:46,len:104,fl:13,tilt:-14,a:124,b:47,th:6,bw:66,slit:8,gap:9,cord:8,ox:24,hang:40,tw:25,tn:14,thh:40,btn:10,rb:7,c1:8,c2:11};
const RIM={R:o.R,r:o.R-o.ring+.6,svg:draw(grad(o)),sh:'<defs><radialGradient id="rg"><stop offset=".78" stop-color="#061546" stop-opacity=".34"/><stop offset="1" stop-color="#061546" stop-opacity="0"/></radialGradient></defs><circle cx="10" cy="24" r="186" fill="url(#rg)"/>'};
// the logo's symbol as it is, for the footer
const G=grad({R:148,ring:44,hw:58,len:100,fl:13,tilt:-12,a:200,b:75,th:10,bw:108,slit:12,gap:14,cord:12,ox:40,hang:66,tw:36,tn:20,thh:56,btn:15,rb:10,c1:10,c2:16}),b=G.box;
const mark=`<svg aria-hidden="true" viewBox="${b[0]} ${b[1]} ${b[2]-b[0]} ${b[3]-b[1]}">${draw(G)}</svg>`;
const clean=s=>s.replace(/<\?xml[^>]*>/,'').replace(/ id="[^"]*"/g,'').replace(/<title>.*?<\/title>/g,'').trim();
const V={ICON:encodeURIComponent(rd('mark-small.svg')).replace(/'/g,'%27'),LOGO:clean(rd('logo-for-white.svg')).replace(/width="[^"]*" height="[^"]*"/,'aria-hidden="true"'),MARK:mark,DATA:rd('data.json').replace(/</g,'\\u003c'),RIM:JSON.stringify(RIM).replace(/</g,'\\u003c')};
const h=rd('template.html').replace(/%(ICON|LOGO|MARK|DATA|RIM)%/g,(_,k)=>V[k]);
fs.writeFileSync(new URL('../index.html',import.meta.url),h);console.log('index.html',h.length);
