import fs from 'fs';const C='US PR GU VI AS MP AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');
const jobs=[];const all=new Map();
async function get(c,p,k=0){const r=await fetch(`https://api.ror.org/v2/organizations?filter=country.country_code:${c},types:education&page=${p}`).catch(()=>null);if(!r||!r.ok){if(k>6){console.log('fail',c,p,r?.status);return null}await new Promise(x=>setTimeout(x,3000*(k+1)));return get(c,p,k+1)}return r.json()}
const add=(c,j)=>{for(const o of j?.items||[]){const g=o.locations?.[0]?.geonames_details||{};all.set(o.id,{id:o.id,c,st:o.status,est:o.established,dom:o.domains||[],names:o.names.map(n=>n.value),en:(o.names.find(n=>n.types.includes('ror_display'))||o.names[0]).value,web:(o.links.find(l=>l.type=='website')||{}).value,city:g.name,lat:g.lat,lng:g.lng,ext:(o.external_ids||[]).map(e=>[e.type,e.preferred||e.all?.[0]])})}};
for(const c of C){const j=await get(c,1);add(c,j);const n=Math.ceil((j?.number_of_results||0)/20);for(let p=2;p<=n;p++)jobs.push([c,p])}
console.log('pages',jobs.length);let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<jobs.length){const [c,p]=jobs[i++];add(c,await get(c,p))}}));
fs.writeFileSync('../raw/ror.json',JSON.stringify([...all.values()]));console.log('ror',all.size);
