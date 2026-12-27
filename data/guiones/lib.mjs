import fs from 'fs';import {parse} from 'csv-parse/sync';
export const rd=(f,cols)=>parse(fs.readFileSync('../csv/'+f,'utf8'),{columns:h=>h.map(x=>{x=x.replace(/^\uFEFF/,'').replace(/^ï»¿/,'').trim();return !cols||cols.includes(x)?x:false}),relax_quotes:true,trim:true,bom:true});
export const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,' and ').replace(/ß/g,'ss').replace(/ł/g,'l').replace(/ø/g,'o').replace(/[^a-z0-9\u0370-\u03ff\u0400-\u04ff]+/g,' ').replace(/\b(the|of|de|di|la|le|du|des|der|die|das|and|y|e|et|und|in|at)\b/g,' ').replace(/\s+/g,' ').trim();
export const dom=u=>{if(!u)return'';let h=String(u).trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\d?\./,'').split(/[\/?#:\s]/)[0];return h};
export const base=h=>{const p=h.split('.');if(p.length<=2)return h;const l2=p.slice(-2).join('.');return /^(ac|edu|co|com|uni|gov|org|k12|cc)\.[a-z]{2}$/.test(l2)||/^[a-z]{2}\.us$/.test(l2)?p.slice(-3).join('.'):l2};
export const num=v=>{if(v===undefined||v===null||v==='')return null;if(typeof v==='number')return isFinite(v)?v:null;const n=Number(v);return isFinite(n)?n:null};
