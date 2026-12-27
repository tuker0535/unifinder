// What a year costs this student in each country: tuition plus rent and food, against what they can spend.
(()=>{
const{D,U,US,$,nf}=X,W=WISH,P=PICK,{HOMES}=W,KB=['#1F5BFF','#9DBBFF'],to=(k,m)=>'universities.html?country='+encodeURIComponent(k)+(m?'&max='+m:'');
const STEP=P.STEP;let R=[],b=STEP.indexOf(12000);try{const s=+localStorage.getItem('uf-budget');if(STEP.includes(s))b=STEP.indexOf(s)}catch{}
// Europe: the usual price of public universities. United States: the one in the middle of the public universities with full degrees
// the rest of the world: the public one in the middle, too
function prices(){const by=D.K.map(()=>[]);for(const u of U)if(W.total(u))by[u.k].push(u);R=D.K.map((k,i)=>{const o=by[i].filter(u=>i>US||!u.wd),a=o.filter(u=>u.pu==1&&(i!=US||!W.LEVEL[2](u))),c=a.length?a:o,s=c.map(u=>[W.total(u),u]).sort((x,y)=>x[0].lo-y[0].lo);if(!s.length)return null;const m=i>=US?s[s.length>>1][0]:(()=>{const n={};for(const[t]of s)n[t.lo]=(n[t.lo]||0)+1;const v=+Object.entries(n).sort((x,y)=>y[1]-x[1])[0][0];return s.find(x=>x[0].lo==v)[0]})();return{k,i,t:m.lo,hi:m.hi,m:m.mid,all:m,p:m.p,l:m.l.mid}}).filter(Boolean).sort((x,y)=>x.t-y.t||(x.hi||0)-(y.hi||0))}
function draw(){const m=STEP[b],ok=R.filter(r=>r.t<=m).length,n=U.filter(u=>{const t=W.total(u);return t&&t.lo<=m}).length,mx=Math.max(...R.map(r=>r.hi||r.t));$('hl').innerHTML=P.homeLine('For a student from');$('bv').textContent=W.eu(m);$('b').value=b;$('b').closest('.rg').style.setProperty('--v',b/(STEP.length-1)*100+'%');$('hs').innerHTML=P.bars(U,STEP,b);$('b').setAttribute('aria-valuetext',W.eu(m)+' a year');
 $('bt').innerHTML=`That is enough in <b class="num">${ok} of the ${R.length}</b> countries with a known price, for <b class="num">${nf.format(n)}</b> universities.`;$('see').textContent='See these universities';$('see').href='universities.html?max='+m;
 $('upk').hidden=!R.some(r=>r.hi);
 $('cl').innerHTML=R.map(r=>`<li${r.t>m?' class="off"':''}><a href="${to(r.k,r.t<=m?m:0)}"><span>${r.k}<small>${r.p.lo||r.hi?'Tuition '+W.cash(r.p,'€0'):'No tuition fee'}</small></span><span class="br" style="width:${(r.hi||r.t)/mx*100}%">${r.p.lo?`<i style="--f:${r.p.lo};--k:${KB[0]}"></i>`:''}<i style="--f:${r.l};--k:${KB[1]}"></i>${r.hi?`<i class="up" style="--f:${r.hi-r.t}"></i>`:''}</span><b class="num">${W.span(r.all)}</b></a></li>`).join('')}
$('b').max=STEP.length-1;
$('b').oninput=e=>{b=+e.target.value;try{localStorage.setItem('uf-budget',STEP[b])}catch{}draw()};
const go=()=>{prices();draw()};HOMES.on.push(go);go();
})();
