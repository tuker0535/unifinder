// The guide of each new country: how to apply, what it takes and the language, from country-facts.json (the friends' lists).
// Where nobody published something for the whole country, the site says that each university decides, and links to its own website
import fs from 'fs';
const F=JSON.parse(fs.readFileSync(new URL('./country-facts.json',import.meta.url)));
export function guides(NEW,R,UF){const o={};for(const c of NEW){const cc=UF.C[UF.K.indexOf(c)].toUpperCase(),f=F[cc]||{},l=R.filter(r=>r.country==c),ex=(f.ex||[]).map(([n,x])=>x&&x!=n?`${n} (${x})`:n);
 const cnt={};for(const r of l)for(const x of r.lang)cnt[x]=(cnt[x]||0)+1;const lang=f.lang||Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]);
 o[c]={p:'each university',pu:null,how:f.how||'Apply straight to the university, on its own website. We found no single website for the whole country.',need:'A school diploma that lets you enter university at home, and your grades.'+(ex.length?' The exams used there: '+ex.join(', ')+'.':' Each university says if it has its own exam.'),note:'Each university sets its own dates. If you come from another country, ask how long the visa and the papers take.',open:null,eu:null,non:null,now:0,ds:f.src&&f.src[0]?f.src[0][1]:null,lang,en:f.en??(lang.includes('English')?2:0),ent:null,liv:null,livs:null,visa:null,work:null,w:1}}return o}
