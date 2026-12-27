// Reads a whole sentence from a search box and says what kind of answer it wants: a question about the chances at one
// university, a comparison of two to four, or a search with the order that was asked for ("cheapest", "easiest to get into").
// Plain JS shared by the home page and Universities, tested in plain node (tests/ask.test.mjs). Nothing typed is sent anywhere.
(()=>{
const{U,US,norm,esc,nf,link,place,svb,vsb,photo,uni:many}=X,W=WISH;
const clean=s=>norm(s).replace(/[’`´]/g,"'").replace(/[?!¿¡"“”]+/g,' ').replace(/\s+/g,' ').trim();
const byName=n=>U.find(u=>u.n==n||u.o==n);
// several share a short name (USC, UAB, LMU): the one in the student's part of the world, then the strongest in research
const best=a=>{const h=W.HOMES.now,r=!h?'':h.e=='us'?'us':h.e===1?'eu':'w',c=h?W.from():'',mine=u=>(U[0]&&X.D.K[u.k]==c?2:0)+(u.r==r&&r!='w'?1:0);return a.slice().sort((x,y)=>(r?mine(y)-mine(x):0)||(y.ci||0)-(x.ci||0)||(y.st||0)-(x.st||0))[0]};
// short names people use that the data does not have
const ALIAS={cmu:'Carnegie Mellon University','carnegie mellon':'Carnegie Mellon University',bu:'Boston University','boston u':'Boston University',bc:'Boston College',jhu:'Johns Hopkins University','johns hopkins':'Johns Hopkins University',caltech:'California Institute of Technology',uchicago:'University of Chicago','u chicago':'University of Chicago',gwu:'George Washington University',ucsb:'University of California, Santa Barbara',michigan:'University of Michigan-Ann Arbor','u michigan':'University of Michigan-Ann Arbor',uva:'University of Amsterdam',
 'tu delft':'Delft University of Technology',delft:'Delft University of Technology',rwth:'Aachen University','rwth aachen':'Aachen University','tu berlin':'Technical University of Berlin','hu berlin':'Humboldt University of Berlin',humboldt:'Humboldt University of Berlin','fu berlin':'Free University of Berlin','tu wien':'Vienna University of Technology','tu vienna':'Vienna University of Technology','ku leuven':'KU Leuven',leuven:'KU Leuven','vu amsterdam':'Vrije Universiteit Amsterdam',vu:'Vrije Universiteit Amsterdam',heidelberg:'Heidelberg University','lmu munich':'Ludwig Maximilian University of Munich',lmu:'Ludwig Maximilian University of Munich',tcd:'Trinity College Dublin','trinity dublin':'Trinity College Dublin','trinity college':'Trinity College Dublin',ucd:'University College Dublin','ie':'IE University',hec:'HEC Paris','hec paris':'HEC Paris',essec:'ESSEC Business School',unibo:'University of Bologna',psl:'PSL Research University',polytechnique:'École polytechnique','ecole polytechnique':'École polytechnique',erasmus:'Erasmus University Rotterdam','erasmus rotterdam':'Erasmus University Rotterdam',uam:'Autonomous University of Madrid',ub:'University of Barcelona',kth:'KTH Royal Institute of Technology',dtu:'Technical University of Denmark'};
const LEAD=/^(?:(?:the|la|el|il|le|lo|los|las|at|to|into|in|of|for|a|an|en|de|del|al)\s+)+/,FILL=/^(?:for|para|with|con|university|universidad|universita|universite|universitat|universiteit|college|of|the|de|di|du|des|der|la|le|uni|y|and|&)$/;
// one university from a few words; strict: a lone city name (Amsterdam) is not taken for its university
function uni(raw,strict){let s=clean(raw).replace(/[.,;:]+$/,'').replace(LEAD,'').trim();if(s.length<2||s.length>90)return null;
 if(s=='uva')return byName(/\bUVA\b/.test(raw)||X.usd&&!/\bUvA\b/.test(raw)?'University of Virginia-Main Campus':'University of Amsterdam');
 const a=ALIAS[s];if(a){const u=byName(a);if(u)return u}
 if(!s.includes(' ')&&s.length<=7){const ab=U.filter(u=>norm(u.ab2||'')==s);if(ab.length)return best(ab)}
 const g=W.guess(s);if(g.u)return g.u;
 if(!s.includes(' ')&&s.length>=3&&s.length<=5){const ini=U.filter(u=>norm((u.n.match(/\p{Lu}/gu)||[]).join(''))==s);if(ini.length)return best(ini)}
 // every word inside one name, as whole words, unless the words are a subject or a place: the strongest of those
 const p=W.parse(s).w;if(s.length<4||W.asks(p)+p.k.length+p.st.length+p.rg.length+p.no.length+(p.reg?1:0)>0)return null;
 const ws=s.split(' ').filter(x=>x.length>1&&!FILL.test(x));if(!ws.length)return null;
 const c=U.filter(u=>{const t=' '+norm(u.n+' '+(u.o||'')).replace(/[^a-z0-9]+/g,' ')+' ';return ws.every(x=>t.includes(' '+x+' '))});if(!c.length||c.length>40)return null;
 const b=best(c);if(strict&&!norm(b.n).replace(/[^a-z0-9]+/g,' ').startsWith(ws[0]))return null;return b}
// a university at the start of some words, with what follows ("TUM for computer science"): the longest start that is one
function head(t,strict){const a=t.split(' ');for(let n=a.length;n>0;n--){const s=a.slice(0,n).join(' ');if(n<a.length&&/^(of|de|di|the|and|y|&|at|in|for|para|with|con)$/.test(a[n-1]))continue;const u=uni(s,strict);if(u)return{u,rest:a.slice(n).join(' ')}}return null}

// the student's scores, when the question has them: "with a 1450 SAT", "ACT 31", "3.8 GPA"
function scores(t){const s={};let r=' '+t+' ';
 r=r.replace(/\b(?:sat\s*(?:score\s*)?(?:of|is|=|:)?\s*(\d{3,4})|(\d{3,4})\s*(?:on\s+(?:the|my)\s+)?(?:in\s+the\s+)?sat(?:\s+score)?)\b/,(m,a,b)=>{const v=+(a||b);if(v>=400&&v<=1600){s.sat=v;return' '}return m});
 r=r.replace(/\b(?:act\s*(?:score\s*)?(?:of|is|=|:)?\s*(\d{1,2})|(\d{1,2})\s*(?:on\s+(?:the|my)\s+)?act(?:\s+score)?)\b/,(m,a,b)=>{const v=+(a||b);if(v>=1&&v<=36){s.act=v;return' '}return m});
 r=r.replace(/(?:\b(?:gpa|grade point average)\s*(?:of|is|=|:)?\s*([0-4](?:[.,]\d{1,2})?)\b|(?:^|\s)([0-4](?:[.,]\d{1,2})?)\s*(?:unweighted\s+|weighted\s+)?gpa\b)/,(m,a,b)=>{const v=parseFloat((a||b).replace(',','.'));if(v>0&&v<=4.5){s.gpa=v;return' '}return m});
 r=r.replace(/\s(?:with|and|y|con|&|having|i have|tengo)(?:\s+(?:a|an|my|un|una|mi))?\s*$/,' ');for(let i=0;i<2;i++)r=r.replace(/\s(?:with|and|y|con|&)(?:\s+(?:a|an|my|un|una|mi))?\s+(?=(?:with|and|y|con|&)\b|$)/,' ');
 return{s:Object.keys(s).length?s:null,rest:r.replace(/\s+/g,' ').trim()}}

// "can I get into TUM", "chances at Stanford", "how hard is it to get into MIT", "acceptance rate of Bocconi"
const IN='(?:in(?:to)?|accepted\\s+(?:to|at|by|in(?:to)?)|admitted\\s+(?:to|at|by|in(?:to)?)|to)';
const CH=[new RegExp('^(?:do\\s+you\\s+think\\s+)?(?:can|could|will|would|should|might|may|do|did)\\s+(?:i|we|my\\s+(?:son|daughter|kid|child))\\s+(?:ever\\s+|still\\s+|really\\s+|even\\s+)?(?:get|be|go|make\\s+it)\\s+'+IN+'\\s+(.+)$'),
 new RegExp('^(?:what\\s+(?:are|is|re|s)\\s+|whats\\s+)?(?:my\\s+|the\\s+|our\\s+)?(?:chances?|odds|possibilit(?:y|ies))\\s+(?:of|to|for|with|at|in(?:to)?)\\s+(?:(?:get(?:ting)?|be(?:ing)?)\\s+'+IN+'\\s+)?(.+)$'),
 new RegExp('^(?:how\\s+)?(?:hard|difficult|easy|tough|competitive|selective)\\s+(?:is\\s+it\\s+)?(?:to\\s+)?(?:get(?:ting)?|be(?:ing)?)\\s+'+IN+'\\s+(.+)$'),
 /^(?:how\s+(?:hard|difficult|easy|selective|competitive)\s+is|is)\s+(.+?)\s+(?:hard|difficult|easy|tough|selective|competitive)(?:\s+to\s+get\s+in(?:to)?)?$/,
 /^(?:what\s+is\s+|whats\s+|what's\s+)?(?:the\s+)?(?:acceptance|admission|admissions|admit)\s+rates?\s+(?:at|of|for|in)\s+(.+)$/,
 /^(.+?)\s+(?:acceptance|admission|admissions|admit)\s+rates?$/,
 /^(?:my\s+)?(?:chances?|odds)\s+(.+)$/,/^(.+?)\s+(?:chances?|odds)$/,
 new RegExp('^(?:get(?:ting)?\\s+'+IN+'|admission\\s+(?:to|at)|admissions?\\s+(?:to|at)|accepted\\s+(?:to|at)|admitted\\s+(?:to|at))\\s+(.+)$'),
 /^(?:puedo|podria|podre|podemos)\s+(?:entrar|ser\s+admitid[oa]|ser\s+aceptad[oa]|acceder)\s+(?:a|en)\s+(.+)$/,/^(?:que\s+)?(?:posibilidades|probabilidades|opciones)\s+(?:tengo\s+|hay\s+)?(?:de\s+(?:entrar|acceder)\s+)?(?:en|a|de)\s+(.+)$/,/^(?:es\s+)?(?:dificil|facil)\s+(?:entrar|acceder)\s+(?:en|a)\s+(.+)$/,/^(?:nota\s+de\s+corte|tasa\s+de\s+admision)\s+(?:de|en|para)\s+(.+)$/];
function chanceQ(t){for(const re of CH){const m=t.match(re);if(!m)continue;const h=head(m[1].trim(),false);if(h){const p=h.rest?W.parse(h.rest):null;return{u:h.u,w:p?p.w:W.blank(),from:p&&p.from}}}return null}

// "TUM vs KIT", "compare Bocconi and Politecnico di Milano", "Harvard or Yale"
const VSP=/^(?:compare|comparing|comparison(?:\s+(?:of|between))?|differences?\s+between|which\s+(?:one\s+)?is\s+better(?:\s+for\s+me)?|what\s+is\s+better|whats\s+better|what's\s+better|which\s+should\s+i\s+(?:choose|pick|go\s+to)|should\s+i\s+(?:choose|pick|go\s+to)|compara(?:r)?|comparacion(?:\s+entre)?|diferencias?\s+entre|cual\s+es\s+mejor)[:,]?\s+(.+)$/,
 VSS=/\s(?:vs\.?|v\.?|versus|against|compared\s+(?:to|with)|contra|frente\s+a)\s/;
function vsQ(t){const m=t.match(VSP),strong=!!m||VSS.test(' '+t+' '),body=m?m[1]:t;if(!strong&&!/\s(?:or|o)\s/.test(t))return null;
 const tryAll=b=>{const out=[];for(const p of b.split(/\s*(?:,|;|\s(?:vs\.?|v\.?|versus|against|compared\s+(?:to|with)|contra|frente\s+a)\s)\s*/).map(s=>s.trim()).filter(Boolean)){const u=uni(p,!strong);if(u){out.push(u);continue}
   const sub=p.split(/\s(?:and|or|y|o|&|with|con|to|e)\s/).map(s=>s.trim()).filter(Boolean);if(sub.length<2)return null;for(const q of sub){const v=uni(q,!strong);if(!v)return null;out.push(v)}}return out};
 let us=tryAll(body),w=W.blank();if(!us){const k=body.match(/^(.*\S)\s+(?:for|in|para|en|to\s+study|para\s+estudiar)\s+(.+)$/);if(k&&W.parse(k[2]).any){us=tryAll(k[1]);w=W.parse(k[2]).w}}
 if(!us)return null;us=[...new Set(us)].slice(0,4);return us.length>=2?{us,w}:null}

// the order that was asked for; the words that asked for it are taken out, so "cheapest" does not also set a budget
const ORDER=[['fee',/\b(?:the\s+)?(?:lowest|cheapest|smallest)\s+(?:tuition|fees?)\b|\b(?:tuition|fees?)\s+(?:lowest|cheapest)\s+first\b|\bmatricula\s+mas\s+barata\b/],
 ['cost',/\b(?:the\s+)?(?:cheapest(?:\s+ones?)?|least\s+expensive|most\s+affordable|lowest\s+(?:cost|price)s?|cheap(?:est)?\s+first|mas\s+barat[ao]s?)\b/],
 ['acc',/\b(?:the\s+)?(?:easiest(?:\s+ones?)?(?:\s+to\s+get\s+in(?:to)?)?|least\s+selective|highest\s+acceptance(?:\s+rates?)?|mas\s+facil(?:es)?(?:\s+de\s+entrar)?)\b/],
 ['st',/\b(?:the\s+)?(?:biggest|largest|most\s+students|mas\s+grandes?)\b/],
 ['near',/\b(?:the\s+)?(?:closest|nearest|mas\s+cercan[ao]s?)(?:\s+(?:ones?|to\s+(?:me|home|my\s+home|where\s+i\s+live)))?\b/],
 ['pay',/\b(?:best|highest)[\s-]paid(?:\s+(?:graduates|jobs))?\b|\bhighest\s+(?:salar(?:y|ies)|pay)\b|\bbest\s+salar(?:y|ies)\b|\bmejor\s+pagad[ao]s?\b/],
 ['ci',/\b(?:most\s+cited|best\s+research|most\s+research|mas\s+investigacion)\b/],
 ['fit',/\b(?:the\s+)?(?:best|strongest|mejor(?:es)?)(?:\s+ones?)?\b/]];
const QW=/\b(?:what'?s|whats|what\s+(?:is|are)|which(?:\s+(?:is|are|one|ones))?|where(?:\s+(?:is|are|can\s+i))?|show\s+me|give\s+me|find\s+me|list(?:\s+of)?|tell\s+me|are\s+there(?:\s+any)?|is\s+there(?:\s+an?)?|i'?m\s+looking\s+for|looking\s+for|options?\s+for|cual(?:es)?\s+(?:es|son))\b/g;
function order(t){for(const[k,re]of ORDER)if(re.test(t))return[k,t.replace(re,' ').replace(/\s+/g,' ').trim()];return['',t]}

// the whole sentence
function read(text){const raw=String(text||''),t=clean(raw);if(t.length<2)return{t:'none'};
 const sc=scores(t);if(sc.s&&!sc.rest)return{t:'none',score:sc.s};
 const c=chanceQ(sc.rest);if(c)return{t:'chance',u:c.u,w:c.w,from:c.from||null,score:sc.s};
 const v=vsQ(sc.rest);if(v)return{t:'compare',us:v.us,w:v.w};
 const[sort,rest]=order(sc.rest.replace(QW,' ').replace(/\s+/g,' ').trim());const g=W.guess(rest||'');
 if(g.u&&!sort)return{t:'uni',u:g.u,g};
 return{t:'search',g,r:g.r,w:g.r.w,sort,from:g.r.from||null,score:sc.s}}

// orders, as the Universities page and the map name them
const cost=u=>W.total(u)?.mid??1e9,fee=u=>W.price(u)?.mid??1e9;
const SORT={fit:['strongest first',null],cost:['cheapest first',(a,b)=>cost(a)-cost(b)],fee:['lowest tuition first',(a,b)=>fee(a)-fee(b)],acc:['easiest to get into first',(a,b)=>(b.acc??-1)-(a.acc??-1)],st:['largest first',(a,b)=>(b.st||0)-(a.st||0)],near:['closest first',(a,b)=>(W.HOMES.km(a)??1e9)-(W.HOMES.km(b)??1e9)],pay:['best paid graduates first',(a,b)=>(b.pay||0)-(a.pay||0)],ci:['most cited research first',(a,b)=>(b.ci||0)-(a.ci||0)]};
// the first few of a list in that order, strongest first among equals, and what each one shows
function top(L,w,sort,n=3){const m=new Map(L.map(u=>[u,W.force(u,w)]));let a=L.slice().sort((x,y)=>m.get(y)-m.get(x));const s=SORT[sort];if(s&&s[1]){if(sort=='near'&&!W.HOMES.now&&!w.at)return a.slice(0,n);a=a.filter(u=>sort=='acc'?u.acc!=null:sort=='pay'?u.pay:sort=='cost'?W.total(u):sort=='fee'?W.price(u):true);a.sort(s[1])}return a.slice(0,n)}
// European prices are the usual ones of each country, so many cost the same: say so instead of making a first and a second out of nothing
function tie(L,sort){const c=sort=='cost'?cost:sort=='fee'?fee:null;if(!c)return'';const a=L.map(c),m=Math.min(...a),n=m<1e9?a.filter(x=>x==m).length:0;return n<2?'':`${n==a.length?n==2?'Both':'All of them':nf.format(n)+' of them'} ${sort=='fee'?'ask for the same tuition':'cost about the same'}, so the strongest ${n==a.length?'':'of those '}come first.`}
const fact=(u,sort)=>sort=='acc'&&u.acc!=null?W.accepts(u):sort=='st'&&u.st?nf.format(u.st)+' students':sort=='pay'&&u.pay?'Graduates earn '+W.aboutPay(u.pay)+' a year':sort=='fee'?'Tuition '+(W.cash(W.price(u))||'not published'):sort=='near'&&W.HOMES.km(u)!=null?X.far(W.HOMES.km(u))+' from '+W.HOMES.at():W.year(u);

// the answer to "can I get in": one card, the same on every page
function card(u,o={}){const w=o.w||W.blank(),c=W.chance(u,w,o.score||undefined),a=W.apply(u),p=photo(u,500),sat=W.avgSat(u),mine=W.SCORE.now;
 const fx=[u.acc!=null&&!c.t.includes(u.acc+'%')?['Get in',u.acc+'% of those who apply']:null,['Costs you',W.year(u)],['Apply',a.say],u.k==US&&sat?['Average SAT of those who get in',nf.format(sat)]:null].filter(Boolean);
 const add=u.k==US&&u.acc!=null&&sat&&!c.me?`<p class="anote">Want a personal answer? <a href="find.html?step=test&amp;back=1">Add your SAT or ACT</a>, and we compare it with this average.</p>`:'';
 return`<div class="ans" role="region" aria-label="Your chances at ${esc(u.n)}">${p?`<a class="aph" href="${link(u)}" tabindex="-1" aria-hidden="true"><img src="${esc(p.src)}" alt="" onerror="this.remove()"></a>`:''}<div class="abd"><h3><a href="${link(u)}">${esc(u.n)}</a></h3><p class="apl">${esc(place(u))}</p>
<p class="acn"><span class="cn k${c.k}">${c.l}</span><span>${esc(c.t)}</span></p><dl class="afx">${fx.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${add}
<div class="aact"><a class="btn" href="${link(u)}">See university</a>${vsb(u)}${svb(u)}</div></div></div>`}
// "TUM vs KIT": what will be compared, and the button that opens it
const pair=us=>`<div class="ans vs2"><p class="avs">Compare ${W.one(us.map(u=>'<b>'+esc(u.n)+'</b>'),'and')} side by side: what each costs you, your chances, what you study and student life.</p><div class="aact"><a class="btn" href="${X.vs.url(...us)}">Compare them side by side</a></div></div>`;

window.ASK={read,uni,scores,order,top,tie,fact,card,pair,SORT,ALIAS};
})();
