import fs from 'fs';const EU='AT BE BG HR CY CZ DK EE FI FR DE GR EL HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');
const f=JSON.parse(fs.readFileSync('../raw/eter_fields.json'));const ids=f.map(x=>x.fieldId).filter(x=>!/(FLAG|NOTE|REMARK|SPSS|STATA)/i.test(x));console.log('fields',ids.length);
const years=[2019,2020,2021,2022,2023,2024,2025];const out=[];
await Promise.all(years.map(async y=>{const t0=Date.now();const r=await fetch('https://eter-project.com/api/4.0/HEIs/query',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({filter:{'BAS.REFYEAR.v':{$in:[y]},'BAS.COUNTRY.v':{$in:EU}},fieldIds:ids,searchTerms:[]})});const t=await r.text();let j;try{j=JSON.parse(t)}catch{console.log(y,r.status,t.slice(0,200));return}
for(const x of j){const o={};for(const k in x)if(x[k]&&x[k].v!==undefined&&x[k].v!==null)o[k]=x[k].v;out.push(o)}const c={};for(const x of j){const k=x['BAS.COUNTRY']?.v;c[k]=(c[k]||0)+1}console.log(y,j.length,(t.length/1e6).toFixed(1)+'MB',Date.now()-t0+'ms',JSON.stringify(c))}));
fs.writeFileSync('../raw/eter.json',JSON.stringify(out));console.log(out.length);
