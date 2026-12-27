// Reads plain words, in English or Spanish, and turns them into wishes. It runs in the page: nothing that is typed is sent anywhere.
(()=>{
const{D,U,US,norm,look}=X,{SUB,STATES,WORLD,ALIAS,HOMES,blank,any,mid}=WISH;
const LEX=new Map(),put=(s,a)=>{for(const x of s.split('|'))LEX.set(x,a)},C=n=>D.K.indexOf(n);

// subjects and the words people use for them
for(const l of`biz|business|business administration|business management|management|administracion|administracion de empresas|ade|empresa|empresas|negocios|bba
finance|finances|banking|finanzas|banca
accounting|accountancy|accountant|contabilidad
marketing|advertising|publicidad
law|lawyer|legal|criminal justice|derecho|abogado|abogada|abogacia
medicine|medical|medical school|med school|doctor|medicina|medico|medica
nursing|nurse|enfermeria|enfermero|enfermera
dentistry|dental|dentist|odontologia|dentista
pharmacy|pharmacist|farmacia|farmaceutico
physiotherapy|physical therapy|physio|physiotherapist|fisioterapia|fisio
nutrition|dietetics|dietitian|nutricion|dietetica
publichealth|public health|salud publica
mechanical|mechanical engineering|automotive|cars|coches|ingenieria mecanica|mecanica
electrical|electrical engineering|electronics|electronic engineering|telecommunications|ingenieria electrica|electronica|telecomunicaciones
civil|civil engineering|ingenieria civil|construction|construccion
chemeng|chemical engineering|ingenieria quimica
aerospace|aerospace engineering|aeronautics|aeronautical engineering|space engineering|ingenieria aeroespacial|aeronautica|aeroespacial|rockets
biomedical|biomedical engineering|bioengineering|ingenieria biomedica|biomedicina|biomedica
industrial|industrial engineering|logistics|ingenieria industrial|logistica
energy|energy engineering|renewable energy|renewables|nuclear|energias renovables|energia
architecture|architect|arquitectura|arquitecto|arquitecta|urban planning|urbanismo
design|graphic design|fashion|fashion design|interior design|product design|diseno|diseno grafico|diseno de moda|moda
art|fine art|fine arts|painting|bellas artes|arte|pintura|illustration|drawing|dibujo
music|musician|musica|conservatory|conservatorio|singing
film|film and media|cinema|filmmaking|media|animation|cine|audiovisual|comunicacion audiovisual|television|photography|fotografia
history|archaeology|historia|arqueologia
languages|linguistics|translation|foreign languages|filologia|idiomas|traduccion|modern languages
literature|creative writing|writing|literatura|english literature
philosophy|filosofia|ethics
theatre|theater|drama|acting|dance|dancing|teatro|danza|arte dramatico|actor|actress|baile
cs|computer science|programming|coding|software|software engineering|developer|informatica|ingenieria informatica|programacion|computer engineering|web development
ai|artificial intelligence|machine learning|data science|data|robotics|inteligencia artificial|ciencia de datos|robotica|big data
cyber|cybersecurity|cyber security|ciberseguridad|hacking
games|game design|video games|videogames|game development|videojuegos|gaming|web design
psychology|psychologist|psicologia|psicologo|psicologa
economics|economy|economia|economist
politics|political science|international relations|politica|politicas|ciencias politicas|relaciones internacionales|diplomacy
sociology|social work|sociologia|trabajo social|anthropology|criminology|criminologia|antropologia
journalism|journalist|communication|communications|periodismo|periodista|comunicacion
geography|geografia
tourism|hospitality|hotel management|hotels|turismo|hosteleria|culinary|cooking|gastronomia|cocina
sport|sports|sports science|sport science|fitness|deporte|deportes|educacion fisica|inef|cafyd
aviation|pilot|flying|aviacion|piloto
farming|agriculture|agronomy|wine|agricultura|agronomia|enologia
vet|veterinary|veterinary medicine|veterinarian|animals|veterinaria|veterinario|animales
forestry|wildlife|forest|forestal
biology|biotechnology|genetics|life sciences|biologia|biotecnologia|genetica|neuroscience
marine|marine biology|marine science|oceanography|biologia marina|oceanografia|ciencias del mar|dolphins|whales
chemistry|quimica|chemist
physics|fisica|physicist
maths|math|mathematics|statistics|matematicas|estadistica|mates
environment|environmental science|environmental sciences|environmental|sustainability|ecology|climate change|ciencias ambientales|medio ambiente|ecologia|sostenibilidad
geology|geologia|earth science|earth sciences|volcanoes
astronomy|astrophysics|space|astronomia|astrofisica
teaching|teacher|education degree|magisterio|profesor|profesora|maestro|maestra|primary education|educacion infantil|educacion primaria|pedagogy`.split('\n')){const[k,...a]=l.split('|'),i=SUB.findIndex(s=>s[0]==k);if(i<0)throw Error('no subject '+k);put([SUB[i][1],k,...a].map(norm).join('|'),{sub:i})}
[['business and law',0],['health|healthcare|health sciences|salud|ciencias de la salud|sanidad|health and medicine',1],['engineering|engineer|ingenieria|ingeniero|ingeniera|stem',2],['arts|creative|creativity|creativo|creativa|humanities|humanidades|artes|arts and humanities',3],['computing|technology|tech|it degree|tecnologia|computers|ordenadores',4],['social sciences|social science|ciencias sociales',5],['services|servicios',6],['agriculture and vets',7],['science|sciences|ciencias|ciencia|science and maths|natural sciences',8],['education|educacion',9]].forEach(([s,i])=>put(s,{maj:i}));

// places
D.K.forEach((k,i)=>put(norm(k),{k:i}));for(const[a,n]of Object.entries(ALIAS))if(C(n)>=0)put(a,{k:C(n)});
put('uni|any university',{skip:1});put('united states|usa|us|u.s|america|the states|estados unidos|eeuu|eua|ee uu|united states of america',{reg:'us'});put('european union|eu|ue|union europea',{reg:'eu'});
for(const[r,s]of Object.entries({e:'europe|europa|european|europeo|europea',as:'asia|asian|asiatico|asiatica',af:'africa|african|africano|africana',la:'latin america|south america|central america|latinoamerica|america latina|sudamerica|suramerica|america del sur|latam|caribbean|caribe',na:'north america|norteamerica|america del norte',oc:'oceania|pacific islands'}))put(s,{reg:r});
put('american|americano|americana',{reg:'us'});for(const[c,s]of Object.entries({'United Kingdom':'british|scottish|welsh|britanico|britanica|great britain|gran bretana|gb|escocia|gales',Canada:'canadian|canadiense',Australia:'australian|australiano|australiana','New Zealand':'nueva zelanda|kiwi',Switzerland:'swiss|suizo',Ireland:'irish|irlandes',Mexico:'mexican|mexicano|mexicana',Brazil:'brazilian|brasileno',Argentina:'argentinian|argentine|argentino|argentina',Colombia:'colombian|colombiano',Chile:'chilean|chileno',Peru:'peruvian|peruano',India:'indian|indio',China:'pekin','Hong Kong':'hongkong','South Korea':'korea|corea|corea del sur','United Arab Emirates':'emirates|emiratos arabes unidos|emiratos arabes|emiratos','South Africa':'south african|sudafrica','Saudi Arabia':'arabia saudi|arabia saudita',Egypt:'egyptian',Morocco:'moroccan|marroqui',Singapore:'singapur',Taiwan:'taiwanese',Israel:'israeli',Russia:'rusia','Ivory Coast':'costa de marfil|cote d ivoire','Dominican Republic':'republica dominicana',Panama:'panamanian',Thailand:'tailandia',Malaysia:'malasia',Philippines:'filipino',Lebanon:'libano',Jordan:'jordania',Kenya:'kenia',Tunisia:'tunez',Iceland:'islandia'}))if(C(c)>=0)put(s,{k:C(c)});
for(const s of STATES)put(s.q,{st:[s.n]});
WISH.RG.forEach(([k,n,x],i)=>{if(x==null)return;const own=norm(n).replace(/ ?\(.*/,'').replace(/[^a-z0-9 ]+/g,' ').trim();for(const a of[own,...x.split('|').map(norm)])if(a&&!LEX.has(a)&&!/^(madrid|murcia|prague|north|south|west|centre)$/.test(a))put(a,{rg:i})});
for(const[s,a]of[['scandinavia|nordics|nordic countries|escandinavia|nordic|scandinavian',['Denmark','Sweden','Finland','Norway','Iceland']],['baltics|baltic|balticos',['Estonia','Latvia','Lithuania']],['benelux',['Belgium','Netherlands','Luxembourg']],['mediterranean|mediterraneo|southern europe|sur de europa|south of europe',['Spain','Italy','Greece','Malta','Cyprus','Croatia','Portugal','France']],['eastern europe|europa del este|east europe',['Poland','Czechia','Slovakia','Hungary','Romania','Bulgaria']],['iberia|peninsula iberica',['Spain','Portugal']],['middle east|oriente medio|gulf countries',['United Arab Emirates','Saudi Arabia','Qatar','Kuwait','Bahrain','Oman','Jordan','Lebanon','Israel','Turkey']],['southeast asia|south east asia|sudeste asiatico',['Singapore','Malaysia','Thailand','Vietnam','Indonesia','Philippines']],['balkans|balcanes',['Serbia','Croatia','Bosnia and Herzegovina','Montenegro','North Macedonia','Albania','Kosovo','Slovenia','Bulgaria','Greece']]])put(s,{ks:a.map(C).filter(i=>i>=0)});
for(const[s,a]of[['west coast|costa oeste',['California','Oregon','Washington']],['new england|nueva inglaterra',['Maine','New Hampshire','Vermont','Massachusetts','Rhode Island','Connecticut']],['east coast|costa este',['Maine','New Hampshire','Massachusetts','Rhode Island','Connecticut','New York','New Jersey','Delaware','Maryland','Virginia','North Carolina','South Carolina','Georgia','Florida']]])put(s,{st:a});
const LN={spanish:'Spanish',espanol:'Spanish',castellano:'Spanish',english:'English',ingles:'English',french:'French',frances:'French',german:'German',aleman:'German',italian:'Italian',italiano:'Italian',portuguese:'Portuguese',portugues:'Portuguese',dutch:'Dutch',holandes:'Dutch',polish:'Polish',polaco:'Polish',swedish:'Swedish',sueco:'Swedish',danish:'Danish',danes:'Danish',finnish:'Finnish',finlandes:'Finnish',greek:'Greek',griego:'Greek',romanian:'Romanian',rumano:'Romanian',hungarian:'Hungarian',hungaro:'Hungarian',czech:'Czech',checo:'Czech',bulgarian:'Bulgarian',croatian:'Croatian',slovak:'Slovak',slovene:'Slovene',slovenian:'Slovene',lithuanian:'Lithuanian',latvian:'Latvian',estonian:'Estonian',japones:'Japanese',chino:'Chinese',mandarin:'Chinese',coreano:'Korean',ruso:'Russian',arabe:'Arabic',turco:'Turkish',ucraniano:'Ukrainian',noruego:'Norwegian',hebreo:'Hebrew',farsi:'Persian',persa:'Persian',indonesio:'Indonesian',malayo:'Malay',tailandes:'Thai',vietnamita:'Vietnamese',bulgaro:'Bulgarian',croata:'Croatian',serbio:'Serbian'},NAT={Japanese:'Japan',Chinese:'China',Korean:'South Korea',Russian:'Russia',Turkish:'Turkey',Ukrainian:'Ukraine',Norwegian:'Norway',Indonesian:'Indonesia',Thai:'Thailand',Vietnamese:'Vietnam',Serbian:'Serbia',Icelandic:'Iceland',Spanish:'Spain',French:'France',German:'Germany',Italian:'Italy',Portuguese:'Portugal',Dutch:'Netherlands',Polish:'Poland',Swedish:'Sweden',Danish:'Denmark',Finnish:'Finland',Greek:'Greece',Romanian:'Romania',Hungarian:'Hungary',Czech:'Czechia',Bulgarian:'Bulgaria',Croatian:'Croatia',Slovak:'Slovakia',Slovene:'Slovenia',Lithuanian:'Lithuania',Latvian:'Latvia',Estonian:'Estonia'};
for(const l of WISH.LANGS)if(!LN[norm(l)]&&!LEX.has(norm(l)))LN[norm(l)]=l;for(const[a,l]of Object.entries(LN))LEX.set(a,{lang:l});

// everything else
for(const[o,s]of[
[{max:12000},'cheap|affordable|low cost|inexpensive|not expensive|budget|barato|barata|baratas|baratos|economico|economica|asequible|not too expensive|not so expensive|cheapest|poco dinero|no money|little money|low budget|que no sea caro|no muy caro|no muy cara'],
[{fee:0},'free|no tuition|tuition free|no fees|no fee|free tuition|without tuition|no tuition fee|no tuition fees|gratis|gratuita|gratuito|gratuitas|sin matricula|free education|for free'],
[{sea:1},'by the sea|near the sea|close to the sea|by the beach|near the beach|near a beach|close to the beach|with beach|with a beach|on the beach|on the coast|by the coast|sea|beach|beaches|coast|coastal|ocean|seaside|by the ocean|near the ocean|playa|playas|mar|costa|cerca del mar|cerca de la playa|junto al mar|con playa|con mar|oceano|surf|surfing'],
[{city:'big'},'big city|large city|city|huge city|major city|metropolis|capital|capital city|ciudad grande|gran ciudad|ciudad|big cities|nightlife|fiesta|party|parties'],
[{city:'mid'},'medium city|mid size city|mid sized city|medium sized city|ciudad mediana|not too big city'],
[{city:'small'},'small town|small city|quiet|quiet town|quiet place|village|town|countryside|rural|pueblo|ciudad pequena|tranquilo|tranquila|calm|nature|naturaleza|campo'],
[{home:'near'},'near home|close to home|near me|near my home|close to my home|not far from home|cerca de casa|cerca de mi casa|near my house|stay home|near my family|cerca de mi'],
[{home:'far'},'far from home|far away|away from home|lejos de casa|lejos|far from my parents|far'],
[{pub:'1'},'public|public university|publica|publico|publicas|state university'],[{pub:'0'},'private|private university|privada|privado|privadas'],
[{size:'s'},'small university|small college|universidad pequena|small campus|small classes|small class|clases pequenas'],[{size:'l'},'large university|big university|big campus|large campus|universidad grande|huge campus'],
[{easy:1},'easy to get into|easy to get in|easy admission|easy entry|high acceptance|high acceptance rate|low grades|bad grades|not selective|facil de entrar|nota baja|notas bajas|malas notas|easy'],
[{top:1},'top|best|good|prestigious|famous|elite|ranked|top ranked|well known|great|mejor|mejores|top university|prestigio|prestigiosa|famosa|buena|buenas|research'],
[{pay:1},'well paid|good salary|high salary|good pay|high pay|earn a lot|make money|rich|buen sueldo|bien pagado|good job|good jobs|jobs|sueldo|salary'],
[{abroad:1},'international|many international students|international students|students from abroad|multicultural|internacional|estudiantes internacionales|extranjeros|diverse'],
[{deg:'b'},'bachelor|bachelors|bachelor s|bachelor degree|bachelors degree|undergraduate|degree|grado|carrera|licenciatura|undergrad'],[{deg:'m'},'master|masters|master s|master degree|masters degree|postgraduate|graduate school|posgrado|mba|msc'],[{deg:'d'},'phd|doctorate|doctorado|doctoral'],[{deg:'2'},'community college|associate degree|two year degree|2 year degree|2 year college|two year college|junior college']])put(s,{set:o});
const STOP=new Set(`a an the i im i'm am is are be of and or to for with that this in on at near by from it me my want wanna would like love need looking look search find finding study studying learn learning become work working live living place places somewhere something where which what how can could should will university universities uni unis college colleges school schools campus degrees course courses programme programmes program programs subject major year years student students close around very really quite not too more most less some any all have has but also as so just please maybe ideally preferably if possible weather climate country countries area areas region taught teach teaches speaking speak speaks language money price prices cost costs tuition fee fees rent food included per month don't know do does no other than then when while both between world anywhere everywhere someone people lots lot there here their they going go get into out about away nice every been was were we our you your one everything except outside under idea sure thing things also type kind same something's it's without dont full still apply option options only
yo quiero quisiera me gustaria busco buscar estudiar estudio estudios universidad universidades una un uno el la los las de del en con sin para por y o que sea sean cerca donde pais paises lugar sitio mi mis al lo es esta este muy mas menos algo ano anos mes matricula euros euro eur dollars dollar usd coste precio hablo aprender ser trabajar vivir hacer tambien pero si ni gusta gustan encanta cosas algun alguna se no`.split(/\s+/));

// cities that have a university
let CT=null;const cities=()=>CT||(CT=(()=>{const m=new Map(),r=new Map();for(const u of U){if(!u.c||u.la==null)continue;const q=norm(u.c).replace(/[^a-z0-9 ]+/g,' ').trim();if(!m.has(q))m.set(q,new Map());const a=m.get(q),k=u.k+'|'+(u.s||'');if(!a.has(k))a.set(k,{n:u.c,k:u.k,s:u.s||'',st:0,p:[]});const o=a.get(k);o.st+=Math.max(u.st||0,(u.q||0)*3e4);o.p.push(u)}for(const[q,a]of m)r.set(q,[...a.values()].sort((x,y)=>y.st-x.st).map(o=>({n:o.n,k:o.k,s:o.s,g:o.p[0].g,c:o.p.length,st:o.st,la:mid(o.p,u=>u.la),lo:mid(o.p,u=>u.lo)})));return r})());
const ES={bolonia:'bologna',turin:'turin',genova:'genoa',pisa:'pisa',munich:'munich',estrasburgo:'strasbourg',tolosa:'toulouse',lovaina:'leuven',gante:'ghent',cracow:'krakow',breslavia:'wroclaw','la haya':'the hague','filadelfia':'philadelphia','nueva orleans':'new orleans',lieja:'liege',friburgo:'freiburg',francfort:'frankfurt',leipzig:'leipzig',salonica:'thessaloniki',gotemburgo:'gothenburg',liubliana:'ljubljana',sevilla:'seville',lisboa:'lisbon',roma:'rome',milano:'milan',florencia:'florence',venecia:'venice',napoles:'naples',colonia:'cologne',viena:'vienna',praga:'prague',varsovia:'warsaw',cracovia:'krakow',bruselas:'brussels',amberes:'antwerp',copenhague:'copenhagen',estocolmo:'stockholm',atenas:'athens',burdeos:'bordeaux',marsella:'marseille','nueva york':'new york',nyc:'new york','new york city':'new york',oporto:'porto',niza:'nice',hamburgo:'hamburg',bucarest:'bucharest',londres:'london',edimburgo:'edinburgh',ginebra:'geneva',basilea:'basel',berna:'bern',estambul:'istanbul',tokio:'tokyo',pekin:'beijing',seul:'seoul',moscu:'moscow',kiev:'kyiv',belgrado:'belgrade','el cairo':'cairo','ciudad de mexico':'mexico city',cdmx:'mexico city',bombay:'mumbai',calcuta:'kolkata','ciudad del cabo':'cape town',johannesburgo:'johannesburg',singapur:'singapore','san francisco bay':'san francisco',la:'los angeles'};
// a town with a name that several countries have: the one in a country that was typed too, else the one where the student lives, else the biggest
let IN=new Set();const town=s=>{const L=cities().get(ES[s]||s);if(!L)return;const h=HOMES.now?C(HOMES.now.c||HOMES.now.n):-1;return L.find(o=>IN.has(o.k))||L.find(o=>o.k==h&&o.st>L[0].st*.1)||L[0]};
const PRE=new Set('in near around at to of en cerca junto a'.split(' ')),RARE=new Set('nice reading mobile orange normal union liberty commerce independence moscow hope best paradise friendship bath cork split trier data warm springs media essen florence aurora hamilton cambridge riverside richmond la salt milagro paraiso david moreno batman union progress mission natal'.split(' '));
// one letter wrong, missing, extra or swapped
const typo=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]==b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)==y.slice(1)||x.slice(1)==y||x==y.slice(1)||x[0]==y[1]&&x[1]==y[0]&&x.slice(2)==y.slice(2)};
const NOT=/^(not|no|except|outside|without|excepto|menos|sin|fuera)$/,LINK=/^(in|the|of|de|en|los|las|from)$/;

const TIPS=[[/\b(scholarships?|full ride|grants?|financial aid|becas?|stipend|free money)\b/,'Scholarships are asked for at each university. Save the ones you like, and your list has the step.'],[/\berasmus\b/,'Erasmus is for a term or a year abroad once you study at a European university, so you ask for it there. Here you find the university you start in.'],[/\b(dorms?|student housing|residencia|residencias|accommodation|on campus housing)\b/,'We do not know which ones have rooms. The yearly price already counts rent.'],[/\b(online|distance learning|a distancia|remote)\b/,'We do not know which degrees can be done online.']],LOST=/\b(no idea|not sure|i ?do ?n.?t know|dont know|dunno|idk|undecided|help me choose|help me decide|no lo se|no se que|ni idea|no tengo ni idea|no estoy segur[oa]|anything)\b/;
function parse(text){if(/\bL\.?A\b/.test(text)&&/[a-z]/.test(text))text=text.replace(/\bL\.?A\b\.?/,' in Los Angeles ');const w=blank(),left=[],tips=[],n0=' '+norm(text).replace(/[’`´]/g,"'")+' ';let lost=LOST.test(n0);for(const[x,t]of TIPS)if(x.test(n0))tips.push(t);let from=null,reach=0,here1=null,t=' '+norm(text).replace(/[’`´]/g,"'").replace(/\b(i'm|im)\b/g,'i am').replace(/\b(full ride|financial aid|free money|student housing|on campus housing|distance learning|a distancia|scholarships?|grants?|becas?|stipend|erasmus|dorms?|residencias?|accommodation|online|remote|no idea|ni idea|not sure|undecided|help me choose|help me decide|dunno|idk)\b/g,' , ').replace(/[;:!?¿¡()"]/g,' , ')+' ';
 // money: "under €10k a year", "10.000 euros", "$900 a month", "tuition below 2000"
 t=t.replace(/((?:tuition|fees?|matricula)[a-z ]{0,14})?\b(under|below|less than|max(?:imum)?(?: of)?|up to|budget(?: of| is)?|only|around|about|menos de|hasta|maximo(?: de)?|por debajo de|presupuesto(?: de)?|unos|no more than|at most)?\s*([€$£])?\s*(\d[\d.,]*)\s*(k\b|mil\b|thousand\b)?\s*(€|\$|£|euros?\b|eur\b|dollars?\b|dolares\b|usd\b|pounds?\b|libras\b)?(?:\s*(?:a|per|al|por|\/|each|de)\s*(year|month|ano|mes))?(?:\s*(?:for|in|de|on)?\s*(tuition|fees?|matricula))?/g,(m,f1,pre,c1,n,x,c2,per,f2,at,all)=>{if(!(f1||f2||pre||c1||c2||per||x)||/^\s*(km|kilom|mile|milla)/.test(all.slice(at+m.length)))return m;
  let v=parseFloat(n.replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.'));if(x)v*=1000;const c=c1||c2||'';if(!(v>=50)&&!(v==0&&c))return m;if(/month|mes/.test(per||''))v*=10;v=Math.round(v/50)*50;if(/\$|dol|usd/.test(c)||!c&&X.usd)v=Math.round(v/1.13);if(/£|pound|libra/.test(c))v=Math.round(v/.86);if(f1||f2||v==0)w.fee=v;else w.max=v;return' , '});
 t=t.replace(/(?:within|less than|under|a menos de|max)?\s*(\d{1,4})\s*(km|kilometers?|kilometres?|kilometros?|miles?|millas?)\b\s*(of|from|around|de)?/g,(m,n,x)=>{reach=Math.round(n*(/mi/.test(x)?1.609:1));return' near '});
 // where the student lives
 t=t.replace(/(?:i am from|i come from|i live in|soy de|vivo en|vengo de|coming from|student from)\s+(?:the )?([a-z' -]+)/g,(m,r)=>{const a=r.trim().split(/\s+/);for(let n=Math.min(4,a.length);n>0;n--){const q=a.slice(0,n).join(' '),al=ALIAS[q]&&norm(ALIAS[q]),h=WORLD.find(h=>h.q==(al||q))||STATES.find(h=>h.q==q),c=h?null:town(q);if(!h&&!c)continue;from=h?HOMES.pick(h):{n:c.n,e:WISH.EEA[c.k],s:c.s,la:c.la,lo:c.lo,c:c.s||D.K[c.k]};return' , '+a.slice(n).join(' ')+' '}return m});
 const T=t.replace(/[^a-z0-9.', ]+/g,' ').replace(/[.](\s|$)/g,' , ').replace(/,/g,' , ').split(/\s+/).filter(Boolean),add=(L,v)=>L.includes(v)||L.push(v),wide=c=>c.k==US?add(w.st,c.s):c.g>=0?add(w.rg,c.g):add(w.k,c.k), // two cities, or a city and a region far from it: look in the region of each one
 here=(IN.clear(),T.some((x,i)=>{const a=LEX.get(T[i]+' '+T[i+1])||LEX.get(x);return a&&(a.st||a.reg=='us')}));
 const apply=(a,i,n)=>{const p=T[i-1]||'',neg=(()=>{let j=i-1;while(j>i-4&&LINK.test(T[j]||''))j--;return NOT.test(T[j]||'')})();
  if(a.skip)return;if((a.sub!=null||a.maj!=null)&&neg){tips.push(`We cannot leave out ${a.sub!=null?WISH.low(SUB[a.sub][1]):WISH.low(D.S[a.maj])}: nobody publishes what is inside each degree.`);return}if(a.sub!=null)add(w.sub,a.sub);else if(a.maj!=null)add(w.maj,a.maj);else if(a.k!=null)add(neg?w.no:w.k,a.k);else if(a.ks)a.ks.forEach(k=>add(neg?w.no:w.k,k));else if(a.rg!=null)add(w.rg,a.rg);else if(a.st)a.st.forEach(s=>add(w.st,s));
  else if(a.reg){if(neg){if(a.reg=='us')add(w.no,US);else w.reg='-'+a.reg}else if(!w.reg||w.reg[0]=='-')w.reg=a.reg;else if(!w.reg.split('.').includes(a.reg))w.reg+='.'+a.reg}
  else if(a.lang){if(neg){if(a.lang!='English')add(w.lang,'English')}else if(/^(universit|colleg|cit|school|coast)/.test(T[i+n]||'')&&NAT[a.lang])add(w.k,C(NAT[a.lang]));else if(/^(study|learn|studying|learning|estudiar|aprender)$/.test(p)&&a.lang!='English')add(w.sub,SUB.findIndex(s=>s[0]=='languages'));else add(w.lang,a.lang)}
  else for(const[k,v]of Object.entries(a.set))if(!((k=='max'||k=='fee')&&w[k]!=null||k=='city'&&n==1&&w.city))w[k]=v};
 for(let i=0;i<T.length;i++)for(let n=1;n<5;n++){const a=LEX.get(T.slice(i,i+n).join(' '));if(a&&!NOT.test(T[i-1]||'')){if(a.k!=null)IN.add(a.k);if(a.reg=='us')IN.add(US);if(a.ks)a.ks.forEach(k=>IN.add(k))}}
 for(let i=0;i<T.length;){if(T[i]==','){i++;continue}let ok=0;
  for(let n=Math.min(5,T.length-i);n>0&&!ok;n--){const q=T.slice(i,i+n);if(q.includes(','))continue;const s=q.join(' '),p=T[i-1]||'',pre=PRE.has(p)||/^(the|de)$/.test(p)&&PRE.has(T[i-2]||'');let a=LEX.get(s)||(s.endsWith('s')&&s.length>4?LEX.get(s.slice(0,-1)):null);if(a&&n==1&&STOP.has(s)&&!a.set)a=null;const c=a&&!(a.st&&pre&&town(s)&&s=='new york')?null:town(s);
   if(c&&!(n==1&&STOP.has(s)&&!(pre&&s=='nice'))&&(pre&&(s!='la'||p=='in')||(!RARE.has(s)||IN.has(c.k)&&n0.trim().split(' ').length<4)&&s.length>3&&(c.c>2&&(c.c>4||c.st>3000)||c.st>12000))){if(c.k==US&&w.st.length&&!w.st.includes(c.s)&&!here1){}else if(here1&&here1.n!=c.n){wide(here1);wide(c);w.at=null}else{here1=c;w.at={la:c.la,lo:c.lo,r:reach||50,n:c.n}}ok=n}else if(a){apply(a,i,n);ok=n}}
  if(!ok){const x=T[i];ok=1;if(!STOP.has(x)&&x.length>1&&!/^[\d.]+$/.test(x)){let b=null;if(x.length>5)for(const[q,a]of LEX)if(q.length>5&&!q.includes(' ')&&typo(x,q)){b=a;break}if(b)apply(b,i,1);else left.push(x)}}i+=ok}
 const h=from||HOMES.now;if(reach&&!w.at&&h)w.at={la:h.la,lo:h.lo,r:reach,n:h.w||h.n};
 // "not far from home (Lisbon)": the place is where they live
 if(w.home=='near'&&w.at&&here1&&!from&&!reach){from={n:here1.n,e:WISH.EEA[here1.k],s:here1.s,la:here1.la,lo:here1.lo,c:here1.s||D.K[here1.k]};w.at=null}
 if(w.at&&here1&&here1.k==US&&!w.k.length&&!w.rg.length&&w.st.length&&!w.st.includes(here1.s))w.at=null;
 if(w.at&&here1&&w.k.length+w.st.length+w.rg.length&&!U.some(u=>WISH.inside(u,w))){wide(here1);w.at=null}
 // a wide field is not needed next to one of its own subjects, and a region not next to its own country
 if(w.sub.length)w.maj=w.maj.filter(m=>!w.sub.some(i=>SUB[i][2]==m));if(w.reg&&w.reg[0]!='-'&&(w.k.some(k=>WISH.inReg(k,w.reg))||w.st.length&&WISH.inReg(US,w.reg)||w.rg.some(g=>WISH.inReg(WISH.RG[g][0],w.reg))||w.at&&here1&&WISH.inReg(here1.k,w.reg)))w.reg='';
 // a town and its own country say the same
 if(w.at&&here1&&w.k.length==1&&w.k[0]==here1.k)w.k=[];
 if(w.reg=='us'){w.reg='';add(w.k,US)}
 return{w,left,from,tips,lost:lost&&!learns2(w),any:any(w)||!!from}}

const learns2=w=>w.sub.length+w.maj.length>0;
// a university whose name was typed with a small mistake: every long word has to be close to one of its words
let NW=null;const miss=q=>{if(!NW)NW=U.map(u=>[u,new Set((norm(u.n)+' '+(u.o?norm(u.o):'')).split(/[^a-z]+/).filter(x=>x.length>4))]);const a=q.split(/[^a-z]+/).filter(x=>x.length>4&&!/^(university|college|universidad)$/.test(x));if(!a.length)return null;let b=null;for(const[u,s]of NW){let t=0;if(a.every(x=>{if(s.has(x))return true;for(const y of s)if(x[0]==y[0]&&typo(x,y)||x.length>6&&typo(x,y)){t=1;return true}return false})&&t&&(!b||(u.q||0)>(b.q||0)))b=u}return b&&(b.q||0)>.2?b:null};
const NICK={'uc berkeley':'University of California, Berkeley',berkeley:'University of California, Berkeley',cal:'University of California, Berkeley','sciences po':'Paris Institute of political studies','sciences po paris':'Paris Institute of political studies',ucsd:'University of California, San Diego','uc san diego':'University of California, San Diego','uc davis':'University of California, Davis','uc irvine':'University of California, Irvine',upenn:'University of Pennsylvania',penn:'University of Pennsylvania',wharton:'University of Pennsylvania',umich:'University of Michigan-Ann Arbor','la sorbona':'Sorbonne Université',sorbonne:'Sorbonne Université',polimi:'Politecnico di Milano',bocconi:'Università Bocconi','la sapienza':'Sapienza University of Rome',sapienza:'Sapienza University of Rome',charite:'Charité - Universitätsmedizin Berlin',columbia:'Columbia University in the City of New York','georgia tech':'Georgia Institute of Technology-Main Campus','penn state':'Pennsylvania State University-Main Campus','ohio state':'Ohio State University-Main Campus',complutense:'Complutense University of Madrid',tum:'Technical University of Munich',rwth:'Aachen University','ut austin':'The University of Texas at Austin',uw:'University of Washington-Seattle Campus',ucl:'University College London',lse:'London School of Economics and Political Science',imperial:'Imperial College London',eth:'ETH Zurich','eth zurich':'ETH Zurich',epfl:'École Polytechnique Fédérale de Lausanne',nus:'National University of Singapore',ubc:'University of British Columbia',mcgill:'McGill University',unam:'Universidad Nacional Autónoma de México','tec de monterrey':'Tecnológico de Monterrey','kings college':"King's College London",oxford:'University of Oxford',cambridge:'University of Cambridge','iit bombay':'Indian Institute of Technology Bombay','iit delhi':'Indian Institute of Technology Delhi','iit madras':'Indian Institute of Technology Madras',tsinghua:'Tsinghua University'},nick=q=>{const n=NICK[q.replace(/^(the|la|el) /,'')];return n&&U.find(u=>u.n==n||u.o==n)};
// what the text is: the name of a university, or wishes
const W1=r=>r.any;
const NAMED=/\b(universi\w*|universid\w*|college|institute?o?|school of|academy|hochschule|politec\w*|polytech\w*)\b/;
function guess(text){const q=norm(text).trim(),r=parse(text),l=look(text),u=l.find(e=>e.t=='u');if(!q)return{r};if(q=='erasmus')return{r};{const n=nick(q);if(n)return{u:n,r};if(NAMED.test(q)&&!l.length&&r.left.length&&q.split(' ').length>2){const m=miss(q);if(m)return{u:m,r}}}
 if(u){const exact=u.q==q||u.q2==q||u.q3.includes(q),named=/\b(universi|college|institut|school|academy|hochschule|politec|polytech|tech\b|uni\b|tu\b)/.test(q);if(exact)return{u:u.u,r};if(named){const a=U.filter(v=>norm(v.n).replace(/^the /,'').startsWith(q)||v.o&&norm(v.o).startsWith(q)).sort((a,b)=>(b.st||0)-(a.st||0))[0];if(a)return{u:a,r};if(r.left.length&&l.length<5)return{u:u.u,r}}if(!r.any&&l[0].t=='u')return{u:l[0].u,r}}
 if(!r.any&&!r.lost&&r.left.length&&!l.length||r.left.length&&!u&&!W1(r)){const m=miss(q);if(m)return{u:m,r}}if(!r.any&&l[0]&&l[0].la!=null){const e=l[0];r.w.at={la:e.la,lo:e.lo,r:50,n:e.l};r.any=true;r.left=[]}return{r}}
// one line about what could not be used
const hint=r=>[r.w.at&&r.w.at.n=='Cambridge'?r.w.at.lo<-50?'This is Cambridge in Massachusetts. For the one in England, type “Cambridge, UK”.':'This is Cambridge in England. For the one in Massachusetts, type “Cambridge, USA”.':'',...r.tips,r.left.length?`We have nothing on “${r.left.join(' ')}”, so it was left out.`:''].filter(Boolean).join(' ');
Object.assign(WISH,{parse,guess,hint});
})();
