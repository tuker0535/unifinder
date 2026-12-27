// node tests/ask.test.mjs  (plain node, no browser)
// Sentences typed in the search boxes, and what they must mean: a chance question, a comparison, or a search with its filters and order.
import{createRequire}from'module';const require=createRequire(import.meta.url);const{A,W,X,store}=require('./load.cjs');
const D=X.D,K=n=>D.K.indexOf(n),SUB=k=>W.SUB.findIndex(s=>s[0]==k),MAJ=s=>X.SLUG.indexOf(s),N=u=>u&&u.n;
const home=h=>{W.HOMES.set(h)},MADRID={n:'Madrid',e:1,s:'',la:40.41,lo:-3.7,w:'',c:'Spain'},AUSTIN={n:'Austin',e:'us',s:'Texas',la:30.27,lo:-97.74,w:'',c:'Texas'};
const chance=(u)=>a=>a.t=='chance'&&N(a.u)==u||'got '+a.t+' '+N(a.u);
const vs=(...L)=>a=>a.t=='compare'&&a.us.length==L.length&&L.every((n,i)=>N(a.us[i])==n)||'got '+a.t+' '+(a.us||[]).map(N).join(' | ');
const has=(o)=>a=>{if(a.t!='search')return'got '+a.t+' '+N(a.u);const w=a.w,bad=[];for(const[k,v]of Object.entries(o)){const x=k=='sort'?a.sort:k=='left'?a.r.left:k=='at'?(w.at&&w.at.n):w[k];if(JSON.stringify(x)!==JSON.stringify(v))bad.push(k+'='+JSON.stringify(x)+' want '+JSON.stringify(v))}return!bad.length||bad.join(', ')};
const T=[
// chance questions: one university
['can I get into TUM',chance('Technical University of Munich')],
['chances at Stanford',chance('Stanford University')],
['What are my chances of getting into Harvard?',chance('Harvard University')],
['how hard is it to get into MIT',chance('Massachusetts Institute of Technology')],
['acceptance rate of Bocconi',chance('Università Bocconi')],
['Could I get in to KU Leuven',chance('KU Leuven')],
['can i get into stanford with a 1450 SAT and a 3.9 GPA',a=>chance('Stanford University')(a)===true&&a.score&&a.score.sat==1450&&a.score.gpa==3.9||'score '+JSON.stringify(a.score)],
['chances at UCLA with ACT 31',a=>chance('University of California, Los Angeles')(a)===true&&a.score&&a.score.act==31||'score '+JSON.stringify(a.score)],
['TUM chances',chance('Technical University of Munich')],
['puedo entrar en la Complutense',chance('Complutense University of Madrid')],
['can I get into the University of Amsterdam for psychology',a=>chance('University of Amsterdam')(a)===true&&a.w.sub.includes(SUB('psychology'))||'subject '+JSON.stringify(a.w&&a.w.sub)],
['is Yale hard to get into',chance('Yale University')],
["what's the acceptance rate at NYU",chance('New York University')],
['can I get into LMU',chance('Ludwig Maximilian University of Munich')],
['can I get into Polimi?',chance('Politecnico di Milano')],
['will I get accepted to Georgia Tech',chance('Georgia Institute of Technology-Main Campus')],
// comparisons
['TUM vs KIT',vs('Technical University of Munich','Karlsruhe Institute of Technology')],
['compare Bocconi and Politecnico di Milano',vs('Università Bocconi','Politecnico di Milano')],
['Harvard or Yale',vs('Harvard University','Yale University')],
['MIT vs Stanford vs Caltech',vs('Massachusetts Institute of Technology','Stanford University','California Institute of Technology')],
['difference between TU Delft and KU Leuven',vs('Delft University of Technology','KU Leuven')],
['compare UCLA, NYU and USC',vs('University of California, Los Angeles','New York University','University of Southern California')],
['Sorbonne versus Sciences Po',vs('Sorbonne Université','Paris Institute of political studies')],
['TUM vs KIT for mechanical engineering',a=>vs('Technical University of Munich','Karlsruhe Institute of Technology')(a)===true&&a.w.sub.includes(SUB('mechanical'))||'w '+JSON.stringify(a.w&&a.w.sub)],
// not comparisons: places and languages joined by "or"
['Spain or Portugal',has({k:[K('Spain'),K('Portugal')]})],
['English or Spanish',has({lang:['English','Spanish']})],
// searches, with the order that was asked for
['cheapest computer science in Spain',has({sort:'cost',sub:[SUB('cs')],k:[K('Spain')],max:null})],
['engineering in English in Germany',has({maj:[MAJ('engineering')],lang:['English'],k:[K('Germany')]})],
['small town by the sea, medicine',has({city:'small',sea:1,sub:[SUB('medicine')]})],
['easiest to get into nursing in Texas',has({sort:'acc',sub:[SUB('nursing')],st:['Texas'],easy:0})],
['biggest universities in Italy',has({sort:'st',k:[K('Italy')]})],
['best computer science in Germany',has({sort:'fit',sub:[SUB('cs')],k:[K('Germany')],top:0})],
['cheap law in Poland',has({sort:'',max:12000,sub:[SUB('law')],k:[K('Poland')]})],
['medicine under 10k',has({max:10000,sub:[SUB('medicine')]})],
['psychology in Madrid in Spanish under €8000',has({sub:[SUB('psychology')],at:'Madrid',lang:['Spanish'],max:8000})],
['big city, business, no tuition',has({city:'big',sub:[SUB('biz')],fee:0})],
['computer science in California',has({sub:[SUB('cs')],st:['California']})],
['lowest tuition engineering in France',has({sort:'fee',maj:[MAJ('engineering')],k:[K('France')]})],
['best paid graduates, business in New York',has({sort:'pay',sub:[SUB('biz')]})],
['what is the cheapest university in Germany',has({sort:'cost',k:[K('Germany')],left:[]})],
['universities by the beach in Portugal',has({sea:1,k:[K('Portugal')]})],
['architecture in Barcelona under 900 a month',has({sub:[SUB('architecture')],at:'Barcelona',max:9000})],
['AI in the Netherlands in English',has({sub:[SUB('ai')],k:[K('Netherlands')],lang:['English']})],
['show me engineering schools in Ohio',has({maj:[MAJ('engineering')],st:['Ohio'],left:[]})],
['most cited research in physics',has({sort:'ci',sub:[SUB('physics')]})],
// names alone keep opening the university
['Harvard',a=>a.t=='uni'&&N(a.u)=='Harvard University'||'got '+a.t],
['TU Delft',a=>a.t=='uni'&&N(a.u)=='Delft University of Technology'||'got '+a.t],
// words we do not know never break it
['mountains and dragons',a=>a.t=='search'&&!a.r.any||'got '+a.t+' any '+a.r.any],
['',a=>a.t=='none'||'got '+a.t],
['????',a=>a.t=='none'||a.t=='search'||'got '+a.t],
['can I get into Hogwarts',a=>a.t!='chance'||'got chance '+N(a.u)],
['compare apples and oranges',a=>a.t!='compare'||'got compare'],
];
let good=0,bad=0;const fail=[];for(const[s,f]of T){let r;try{r=f(A.read(s))}catch(e){r='threw '+e.message}if(r===true)good++;else{bad++;fail.push('FAIL  '+JSON.stringify(s)+'  '+r)}}
// with a home: money in dollars for a student who lives in the US, and "closest" sorts by distance from home
home(AUSTIN);{const a=A.read('nursing near Austin under $15,000');const r=has({sub:[SUB('nursing')],at:'Austin',max:13274})(a);r===true?good++:(bad++,fail.push('FAIL  nursing near Austin under $15,000  '+r));const t=W.chips(a.w).map(c=>c.l).join(' | ');/Up to \$15,000/.test(t)?good++:(bad++,fail.push('FAIL  dollar chip  '+t))}
{const a=A.read('medicine under 10k');const r=has({max:8850})(a);r===true?good++:(bad++,fail.push('FAIL  US student: under 10k = dollars  '+r))}
{const a=A.read('can I get into UVA');a.t=='chance'&&N(a.u)=='University of Virginia-Main Campus'?good++:(bad++,fail.push('FAIL  UVA for a US student  '+N(a.u)))}
home(MADRID);{const a=A.read('closest medicine to me');const r=has({sort:'near',sub:[SUB('medicine')]})(a);r===true?good++:(bad++,fail.push('FAIL  closest  '+r))}
{const a=A.read('can I get into UvA');a.t=='chance'&&N(a.u)=='University of Amsterdam'?good++:(bad++,fail.push('FAIL  UvA for a Madrid student  '+N(a.u)))}
home(null);
// every short name we added points at a real university
for(const[k,n]of Object.entries(A.ALIAS))X.U.some(u=>u.n==n||u.o==n)?good++:(bad++,fail.push('FAIL  alias '+k+' -> '+n+' is not a university'));
// the order really orders: cheapest first is cheapest first
{const a=A.read('cheapest computer science in Spain'),L=W.match(a.w).all,t=A.top(L,a.w,a.sort,5).map(u=>W.total(u).mid);t.every((v,i)=>!i||t[i-1]<=v)&&t.length==5?good++:(bad++,fail.push('FAIL  cheapest first  '+t))}
{const a=A.read('easiest to get into nursing in Texas'),t=A.top(W.match(a.w).all,a.w,a.sort,5).map(u=>u.acc);t.every((v,i)=>v!=null&&(!i||t[i-1]>=v))?good++:(bad++,fail.push('FAIL  easiest first  '+t))}
// personal chances: a score above the average moves the label up, far below moves it down; no average, no change
{const S=X.U.find(u=>u.n=='Auburn University'),avg=W.avgSat(S),base=W.chance(S,W.blank(),null);const up=W.chance(S,W.blank(),{sat:avg+60}),dn=W.chance(S,W.blank(),{sat:avg-120}),gpa=W.chance(S,W.blank(),{sat:avg+60,gpa:2.6}),act=W.chance(S,W.blank(),{act:33});
 const ok=avg&&base.k==1&&up.k==2&&dn.k==0&&gpa.k==1&&up.me&&/above its average/.test(up.t)&&act.me&&/from your ACT 33/.test(act.t);ok?good++:(bad++,fail.push('FAIL  personal chance '+JSON.stringify({avg,base,up,dn,gpa,act})))}
{const S=X.U.find(u=>u.n=='Stanford University'),c=W.chance(S,W.blank(),{sat:1600});c.k<=1?good++:(bad++,fail.push('FAIL  Stanford stays a reach '+JSON.stringify(c)))}
{const E=X.U.find(u=>u.n=='Technical University of Munich'),c=W.chance(E,W.blank(),{sat:1600}),b=W.chance(E,W.blank(),null);c.l==b.l&&!c.me?good++:(bad++,fail.push('FAIL  EU keeps its rules '+JSON.stringify(c)))}
console.log(fail.join('\n'));console.log(T.length+' sentences; '+good+' good, '+bad+' bad');process.exit(bad?1:0);
