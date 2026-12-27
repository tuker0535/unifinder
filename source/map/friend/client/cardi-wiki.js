/* Cardi's look in Wikipedia and Wikidata. It needs no key and no server: both answer a browser directly.

   It writes nothing of its own. It finds the article of the university and gives back, whichever comes first:
     1. a line of the facts box of the article (who runs it, motto, mascot, colours, founder…), when that is what was asked
     2. the best known people who studied there, from Wikidata
     3. the sentences of the article that speak of what was asked
   and when nothing there answers the question it says so (code 'empty'). A sentence about something else is worse than none.

   Used by the page (app.js, crdNet) and by the server (srv/cardi-web.js in the branch main), so it touches neither `window` nor `process`.
   Checks: design/harness/checks/wiki.js, with pages kept on disk. */

const norm = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const list = s => new Set(norm(s).split(' '));

/* words that say nothing about the subject of the question */
const SMALL = list(`a an the and or but if of in on at to for from by with without about into over than then there here this that these those it its is are was were be been do does did done have has had
  can could will would should may might must i me my we our you your they them their he she his her who whom whos what whats which when where why how much many any some no not yes please tell show say explain know find get give let
  want need like does kind type sort exactly really also just only more most very so too as up out off vs s t
  un una unos unas el la los las lo y o u e pero si de del al a en con sin sobre para por segun entre que cual cuales quien quienes cuando donde como cuanto cuanta cuantos cuantas es son era fue ser estar esta estan este esto esa ese
  eso hay tiene tienen tener ha han he me mi mis te tu tus se su sus nos nuestro puede puedo pueden quiero saber dime di cuentame explica explicame muy mas menos tambien solo ya no ni algun alguna algo clase`);
/* words that every article about a university has */
const UNIS = list('university universities uni unis college colleges school schools campus universidad universidades facultad facultades carrera carreras student students estudiante estudiantes alumno alumnos study studying studied estudiar estudio studies');
/* words that ask for the article as a whole: its first lines answer them */
const GENERAL = list('known famous fame about info information summary description special best good overview reputation prestigious conocida conocido conoce famosa famoso informacion resumen especial mejor buena bueno importante prestigio prestigiosa');
/* words that colour a question and are not its subject: "join", "big", "nice". On their own they find nothing */
const SOFT = list(`join joining go going went come work works working help helps offer offers provide provides accept accepts allow allowed allows required ask asks start starts begin open opens close closes live living use uses used look looks
  feel feels happen happens call called named name names people person year years day days time times week month new old today now currently first last high low place places thing things part parts main important popular common different
  possible able available number amount average total big bigger biggest large small little nice hard easy bad great cool fun interesting real true own other another every each all both long short free inside near far away take takes taking make makes
  see seen visit play plays playing meet pay pays there sell buy build built run runs next world country city town still ever never always often usually lot lots tell sure official prize prizes award awards winner winners premio premios
  entrar entro unirme unir apuntar apuntarme apuntarse grande grandes pequeno trabajar trabajan ayuda ayudan ofrece ofrecen acepta aceptan permite permiten necesito vivir usar usan gente persona personas ano anos dia dias semana mes nuevo
  nueva antiguo antigua hoy ahora primero primera ultimo ultima lugar cosa cosas parte principal popular comun diferente posible numero total bonito bonita dificil facil malo mala gran real otro otra cada todo todos toda todas largo gratis
  dentro cerca lejos ver visitar jugar conocer pagar mundo pais ciudad pueblo siempre nunca oficial llama llaman nombre hacer hace hacen`);
/* and these are in every article: a sentence with "professors" in it is almost never the answer to "what are the professors like?" */
const WEAK = list(`class classes lesson lessons lecture lectures professor professors teacher teachers teaching staff building buildings room rooms department departments research course courses subject subjects food price prices cost costs money fees
  question questions answer answers problem problems reason reasons level quality environment atmosphere life living experience experiences opinion opinions review reviews opportunity opportunities job jobs career careers company companies program programs programme programmes programa programas future graduate
  graduates graduation member members group groups clase clases profesor profesores profesora profesorado edificio edificios aula aulas departamento investigacion curso cursos asignatura asignaturas comida precio precios coste dinero pregunta preguntas
  problema problemas razon razones nivel calidad ambiente vida experiencia experiencias opinion opiniones trabajo trabajos empleo salida salidas empresa empresas futuro graduado graduados`);
/* they ask for an opinion, or for a yes or no that depends on the student. An encyclopedia has none */
const LIKE = /^(?:(?:and|so|but|y|e|pero) )?(?:what (?:is|are|s) .* like\b.*|how (?:is|are|good|hard|difficult|easy|friendly|safe|nice)\b.*|what (?:do|does) .* (?:think|feel|say) .*|como (?:es|son|esta|estan) .*|que tal .*|(?:can|could|should|will|would) i .*|(?:puedo|podre|deberia|debo) .*)$/;
/* the same thing under another name, for the words of a question */
const SAME = { exam: ['exam', 'exams', 'examination', 'examinations', 'test', 'tests'], test: ['exam', 'exams', 'examination', 'examinations', 'test', 'tests'], examen: ['examen', 'examenes', 'prueba', 'pruebas'], prueba: ['examen', 'examenes', 'prueba', 'pruebas'], gym: ['gym', 'gymnasium', 'gymnasiums', 'fitness'], gimnasio: ['gimnasio', 'gimnasios'], pool: ['pool', 'pools', 'aquatic', 'aquatics', 'natatorium'], piscina: ['piscina', 'piscinas'], football: ['football'], soccer: ['soccer'], dorm: ['dorm', 'dorms', 'dormitory', 'dormitories', 'residence', 'residential', 'housing'], dorms: ['dorm', 'dorms', 'dormitory', 'dormitories', 'residential', 'housing'], library: ['library', 'libraries'], biblioteca: ['biblioteca', 'bibliotecas'], newspaper: ['newspaper', 'newspapers'], hospital: ['hospital', 'hospitals'], tradition: ['tradition', 'traditions'], traditions: ['tradition', 'traditions'], rival: ['rival', 'rivals', 'rivalry', 'rivalries'], rivals: ['rival', 'rivals', 'rivalry', 'rivalries'] };
/* without a university only pages about studying are read out: this is an app for school students */
const STUDY = /\b(universit\w+|colleges?|schools?|students?|pupils?|degrees?|educati\w+|exams?|examinations?|academic\w*|admissions?|scholarships?|tuition|diploma|curriculum|proficiency|residence permit|universidad\w*|universitari\w+|estudiantes?|alumn\w+|educa\w+|examen|examenes|academic\w+|becas?|bachillerat\w+|titulacion\w*|etudiant\w*|enseignement|ecoles?|studier\w+|hochschul\w+|studenti|istruzione|ensino|estudant\w+)\b/;
const stem = w => (w.length > 5 ? w.replace(/(ing|ed|es|s|os|as|o|a|e)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w).slice(0, 9);

/* What can be asked of an article. on: how it is asked. box: the names the facts box gives it, with what we call them. head: the sections that tell it.
   word: what a sentence must hold when the question names one of these */
const ROLES = { president: ['President', 'Presidencia'], presidente: ['President', 'Presidencia'], chancellor: ['Chancellor', 'Canciller'], canciller: ['Chancellor', 'Canciller'], vice_chancellor: ['Vice-chancellor', 'Vicecanciller'], rector: ['Rector', 'Rectorado'], rectora: ['Rector', 'Rectorado'], principal: ['Principal', 'Dirección'], director: ['Director', 'Dirección'], head: ['Head', 'Dirección'], dean: ['Dean', 'Decanato'], superintendent: ['Superintendent', 'Dirección'], provost: ['Provost', 'Provost'] };
const ASK = [
  { id: 'alumni', on: /\b(alumni|alumnus|alumna|(?:famous|known|important|notable) (?:\w+ ){0,2}?(?:people|persons?|students?|graduates?)|celebrit\w+|(?:who|people|persons?|presidents?|actors?|writers?|singers?) (?:\w+ ){0,3}?(?:studied|went|graduated|attended)|(?:quien(?:es)?|gente|personas?|famos[oa]s) (?:\w+ ){0,3}?(?:estudi\w+|fueron|se graduaron)|(?:personas?|gente|personajes?|alumn[oa]s?|estudiantes) (?:famos|conocid|ilustre)\w+|antiguos alumnos|exalumn[oa]s)\b/, head: /^((notable )?(alumni|people|former students)|antiguos alumnos|alumnos|alumnado|egresados|personas|personajes)\b/ },
  { id: 'president', on: /\b(president|rector|chancellor|principal|dean|headmaster|boss|presidente|presidenta|rectora|decano|decana|directora?|who runs|who leads|quien (?:dirige|manda|lleva))\b/, roles: ['president', 'presidente', 'rector', 'rectora', 'principal', 'chancellor', 'canciller', 'vice_chancellor', 'director', 'head', 'dean', 'superintendent', 'provost'] },
  { id: 'mascot', on: /\bmascot\w*\b/, box: ['mascot', 'mascota', 'mascots'], say: ['Mascot', 'Mascota'], word: /\bmascot/ },
  { id: 'motto', on: /\b(motto|lema)\b/, box: ['motto', 'lema'], more: ['motto_eng', 'mottoeng', 'lemaesp'], say: ['Motto', 'Lema'], word: /\b(motto|lema)\b/ },
  { id: 'colours', on: /\b(colou?rs?|colores|color)\b/, box: ['colors', 'colours', 'colores', 'colores_academicos'], say: ['Colours', 'Colores'], word: /\bcolou?r|\bcolor/ },
  { id: 'founder', on: /\b(who (?:\w+ )?(?:founded|created|started)|founders?|quien (?:\w+ )?(?:fundo|creo)|fundador\w*)\b/, box: ['founder', 'founders', 'fundador', 'fundadores'], say: ['Founded by', 'Fundada por'], word: /\bfound(?:ed|er)|\bfund(?:ad|o\b)/ },
  { id: 'religion', on: /\b(religio\w+|religion|catholic|christian|jewish|muslim|islamic|catolica|cristiana|musulmana|judia)\b/, box: ['religious_affiliation', 'religious_affiliations', 'affiliation_religious'], say: ['Religious affiliation', 'Vínculo religioso'] },
  { id: 'money', on: /\b(endowment|how rich|richest)\b/, box: ['endowment'], say: ['Endowment (the money it has saved and invested)', 'Fondo propio (el dinero que tiene ahorrado e invertido)'] },
  { id: 'staff', on: /\bhow many (?:professors?|teachers?|academics?|lecturers?)\b|\bcuant[oa]s (?:profesor\w*|docentes)\b/, box: ['academic_staff', 'faculty', 'profesores', 'academicos'], say: ['Teachers and researchers', 'Profesores e investigadores'] },
  { id: 'team', on: /\b(team (?:name|called)|nickname|name of (?:the|its|their) (?:\w+ )?teams?|apodo|como se llama (?:el|su) equipo)\b/, box: ['sports_nickname', 'nickname', 'athletics_nickname', 'apodo'], say: ['Name of its teams', 'Nombre de sus equipos'] },
  { id: 'newspaper', on: /\b(newspapers?|student paper|magazine|periodico|revista)\b/, free: /newspaper|periodico/, say: ['Student newspaper', 'Periódico de los estudiantes'], word: /\b(newspaper|magazine|periodico|revista)/ },
  { id: 'clubs', on: /\b(clubs?|societ(?:y|ies)|student (?:unions?|associations?|council|government|groups?|organi[sz]ations?)|fraternit\w+|sororit\w+|greek life|clubes|asociacion\w*|fraternidad\w*|hermandad\w*)\b/, keep: /^(unions?|council|government|fraternit\w+|sororit\w+)$/, head: /^(clubs\b.*|societies\b.*|student (?:clubs|societies|organi[sz]ations|groups|associations|unions?)\b.*|.*\bstudent (?:organi[sz]ations|societies|clubs|associations|unions?|groups)|asociaciones.*|asociacionismo|organizaciones estudiantiles.*)$/, word: /\b(clubs|student (?:societies|organi[sz]ations|groups|associations|clubs)|clubs and societies|fraternities|sororities|clubes|asociaciones (?:de estudiantes|estudiantiles|universitarias)|hermandades)\b/ },
  { id: 'sports', on: /\b(sports?|athletics|deportes?|equipos?|teams?)\b/, head: /^(sports?\b.*|athletics\b.*|student athletics|varsity.*|deportes?\b.*|atletismo)$/, word: /\b(sports?|athletic|teams?|deport|equipos?)/ },
  { id: 'traditions', must: 1, on: /\b(traditions?|tradicion\w*|customs?|costumbres?)\b/, head: /^(.*\btraditions?\b.*|tradiciones.*)$/, word: /\b(tradition|tradicion)/ },
  { id: 'dress', must: 1, on: /\b(dress code|uniforms?|gowns?|academic dress|wear|vestimenta|uniformes?|vestir|togas?)\b/, head: /^(academic (?:dress|regalia)|dress|uniforms?|uniformes?)$/, word: /\b(academic dress|academic regalia|sub fusc|dress code|traje academico|vestimenta academica)\b/ },
  { id: 'entry', must: 1, keep: /^(interviews?|entrevistas?|exams?|tests?|examinations?|examen|examenes|pruebas?)$/, on: /\b(entrance|admissions?|entry|interviews?|examen(?:es)? de (?:entrada|ingreso|admision|acceso)|pruebas? (?:de )?(?:acceso|admision|ingreso|entrada)|entrevistas?)\b/, word: /\b(entrance exam|admissions? (?:tests?|exam)|aptitude test|entrance test|interview|examen|prueba|entrevista)/ },
  { id: 'exchange', must: 1, on: /\b(exchange|study abroad|intercambios?|erasmus)\b/, head: /^(.*\b(?:exchange|study abroad)\b.*|international (?:partnerships|cooperation|relations|exchange)|intercambios?.*|relaciones internacionales.*)$/, word: /\b(exchange (?:program|student|agreement|partner)|student exchange|study abroad|erasmus|intercambio)/ },
  { id: 'known', on: /\b(known for|famous for|well known|why (?:is|are) .*(?:famous|popular)|conocid[oa]s? por|famos[oa]s? por|por que (?:es|son) .*(?:famos|conocid))/ },
];

/* pages whose name nobody types: a student says "the IMAT", the encyclopedia has its full name. null: its page is about something else, or it has none */
const PAGE = { imat: ['International Medical Admissions Test'], bmat: ['BioMedical Admissions Test'], ucat: ['University Clinical Aptitude Test'], lnat: ['National Admissions Test for Law'], tmua: ['Test of Mathematics for University Admission'], testdaf: ['TestDaF'], dsh: ['Deutsche Sprachprüfung für den Hochschulzugang'], cuet: ['Common University Entrance Test'], neet: ['National Eligibility cum Entrance Test (Undergraduate)'], jee: ['Joint Entrance Examination'], enem: ['Exame Nacional do Ensino Médio'], csat: ['College Scholastic Ability Test'], suneung: ['College Scholastic Ability Test'], gre: ['Graduate Record Examinations'], gmat: ['Graduate Management Admission Test'], mcat: ['Medical College Admission Test'], lsat: ['Law School Admission Test'], sat: ['SAT'], act: ['ACT (test)'], delf: ['Diplôme d\'études en langue française'], dalf: ['Diplôme approfondi de langue française'], dele: ['Diplomas de Español como Lengua Extranjera'], jlpt: ['Japanese-Language Proficiency Test'], hsk: ['Hanyu Shuiping Kaoshi'], topik: ['Test of Proficiency in Korean'], goethe: ['Goethe-Zertifikat'], duolingo: ['Duolingo English Test'], pearson: ['Pearson Language Tests'], pte: ['Pearson Test of English'], mir: null, pir: null, ebau: null, evau: null, pau: null, selectividad: null, tolc: null, celi: null, cils: null, esat: null, erasmus: ['Erasmus Programme'], gaokao: ['Gaokao'], abitur: ['Abitur'], matura: ['Matura'], ib: ['International Baccalaureate'], ucas: ['UCAS'], ects: ['European Credit Transfer and Accumulation System'] };

const fail = code => Object.assign(new Error(code === 'busy' ? 'Wikipedia does not answer now' : 'nothing on Wikipedia'), { code });
const words = (t, n) => { const w = String(t).split(/\s+/).filter(Boolean); return w.length <= n ? w.join(' ') : w.slice(0, n).join(' ').replace(/[,;:]$/, '') + '…'; };
/* "Pasta (UK: , US: ; Italian: [ˈpasta])": what is left of the sounds of a name */
const tidy = t => String(t).replace(/\s*\((?:[^()]*(?:\bUK:|\bUS:|\bpronounced\b|\bIPA\b|ⓘ|\[[^\]]*\]|\/[^/()]+\/)[^()]*)\)/g, '').replace(/\(\s*[;,]\s*/g, '(').replace(/\(\s*\)/g, '').replace(/ {2,}/g, ' ').replace(/ ([,.;])/g, '$1');

/* ---------- the facts box ---------- */
/** the box at the top of an article, from its source: {field: source of the value}, names in small letters with _ and without accents; null when it has none */
export function box(source) {
  const s = String(source).replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/gi, '').replace(/<ref[\s\S]*?<\/ref>/gi, ''), m = /\{\{\s*(?:infobox|ficha)[^|{}]*/i.exec(s); if (!m) return null;
  const parts = []; let now = '', deep = 1, link = 0;
  for (let i = m.index + m[0].length; i < s.length && deep > 0; i++) {
    const two = s.slice(i, i + 2);
    if (two === '{{' || two === '}}') { deep += two === '{{' ? 1 : -1; if (deep) now += two; i++; } else if (two === '[[' || two === ']]') { link += two === '[[' ? 1 : -1; now += two; i++; } else if (s[i] === '|' && deep === 1 && link <= 0) { parts.push(now); now = ''; } else now += s[i];
  }
  parts.push(now); const o = {};
  for (const p of parts) { const e = p.indexOf('='); if (e < 0) continue; const k = norm(p.slice(0, e).replace(/_/g, ' ')).replace(/ /g, '_'), v = p.slice(e + 1).trim(); if (k && v && !(k in o)) o[k] = v; }
  return o;
}
/** the source of a value as text, "a; b" for a list; '' when it holds something that only Wikipedia can work out */
export function plain(value) {
  let s = String(value), odd = false;
  for (let n = 0; n < 8 && /\{\{/.test(s); n++) s = s.replace(/\{\{([^{}]*)\}\}/g, (_, x) => {
    const a = x.split(/\|(?![^[]*\]\])/).map(y => y.trim()), name = a[0].toLowerCase().replace(/[ _]+/g, ' '), p = a.slice(1).map(y => y.replace(/^\d+ *= */, '')).filter(y => y && !/^[a-z][\w -]* *=/i.test(y));
    if (/^(lang|langx|native phrase|native name|transl|transliteration)$/.test(name) || /^lang-/.test(name)) return p[p.length - 1] || '';
    if (/^(nowrap|nobr|small|smaller|sm|big|nobold|noitalic|avoid wrap|longitem|abbr|abbreviation|nts|formatnum|ill|interlanguage link|enlace interlingüístico|sortname)$/.test(name)) return p[0] || '';
    if (/^(ubl|ublist|unbulleted ?list|plain ?list|flat ?list|h ?list|bulleted list|indented plainlist|desplegable|lista desplegable|unbulleted)$/.test(name)) return p.join('; ');
    if (/^(us\$|usd|gbp|£|euro|€|cad|a\$|aud|inr|cny|jpy|¥)$/.test(name)) return ({ usd: 'US$', 'us$': 'US$', gbp: '£', euro: '€', cad: 'CA$', 'a$': 'A$', aud: 'A$', inr: '₹', cny: 'CN¥', jpy: '¥' }[name] || a[0]) + (p[0] || '');
    if (/^(br|spaces|spaced ndash|snd|ndash|·|•|dot|bull|middot|break|clear)$/.test(name)) return ' ';
    if (/^(increase|decrease|steady|gain|loss|profit|cite\b.*|cita\b.*|cn|citation needed|cr|efn|refn|sfn.*|r|flag ?icon|flag|bandera|college color boxes|colou?r ?box|cuadro color|colorbox|colou?r ?sample|legend|update.*|when|dn|clarify.*|better source.*|start date.*|coord|map draw|clickable button.*|!)$/.test(name)) return '';
    odd = true; return '';
  });
  if (odd) return '';
  s = s.replace(/\[\[(?:File|Image|Archivo|Imagen):[^\]]*\]\]/gi, '');
  for (let n = 0; n < 3; n++) s = s.replace(/\[\[(?:[^[\]|]*\|)?([^[\]|]*)\]\]/g, '$1');
  return s.replace(/\[https?:\S+\s*([^\]]*)\]/g, '$1').replace(/'{2,}/g, '').replace(/<br\s*\/?>|\n\s*\*+/gi, '; ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&ndash;/g, '–').replace(/&amp;/g, '&')
    .replace(/[[\]{}]/g, '').replace(/^\s*\*+\s*/, '').replace(/\s+/g, ' ').replace(/\s*;(?:\s*;)*\s*/g, '; ').replace(/;\s*\(/g, ' (').replace(/^[;,\s]+|[;,\s]+$/g, '').trim();
}
/* "American software activist, short story writer and programmer, founder of…": the first part of a long description */
const short = t => { const d = t.replace(/\s*\([^)]*\)/g, '').trim(), a = d.split(/[,;] /)[0]; return d.split(' ').length <= 8 ? d : a.split(' ').length > 1 && a.split(' ').length <= 12 ? a : words(d, 10); };
const same = (a, b) => a && b && norm(a) === norm(b);

/* ---------- the sentences ---------- */
const PAST = /\b(histor\w+|founding|foundation|origins?|early|century|war|was|were|did|founded|happened|used to|fue|fueron|era|guerra|origen|siglo|paso|fundacion)\b/;
const HEAD = /^=+\s*(.*?)\s*=+$/, END = /^(see also|references|notes|external links|further reading|bibliography|sources|citations|vease tambien|referencias|notas|enlaces externos|bibliografia)$/;
/** the article as sentences: {t: text, w: its words, h: the title over it, old: is it in the part about its history, first: is it the first one there}, null between paragraphs. Lists and titles are left out */
function sentences(text) {
  const S = []; let h = '', first = true, old = false;
  for (const line of tidy(text).split('\n').map(x => x.trim())) {
    const m = HEAD.exec(line); if (m) { h = norm(m[1]); first = true; if (/^==[^=]/.test(line)) old = PAST.test(h); if (END.test(h)) break; S.push(null); continue; }
    if (line.length < 60 || !/[.!?]["”»)]*$/.test(line)) { S.push(null); continue; }
    for (const p of line.match(/[^.!?]+(?:[.!?](?!["”»)]*\s+["“«(]?[\p{Lu}\p{N}]|["”»)]*\s*$)[^.!?]*)*[.!?]*["”»)]*\s*/gu) || [line]) {
      const t = p.trim(); if (!t) continue; const last = S[S.length - 1];
      if (last && (/\b(?:St|Dr|Mr|Mrs|Ms|Prof|Sr|Jr|vs|No|approx|lit|ca|c|U\.S|e\.g|i\.e|[A-Z])\.$/.test(last.t))) { last.t += ' ' + t; norm(t).split(' ').forEach(w => last.w.add(stem(w))); continue; } // "St. John", "U.S. News": the same sentence
      S.push({ t, w: new Set(norm(t).split(' ').map(stem)), h, old, first }); first = false;
    }
    S.push(null);
  }
  return S;
}
/* "He also…", "However, this…": it cannot stand alone */
const HANGS = /^(?:he|she|they|it|his|her|their|its|this|these|those|such|however|but|also|in addition|additionally|moreover|furthermore|another|other|others|both|el tambien|ella|ellos|este|esta|estos|estas|dicha|dicho|ademas|sin embargo|tambien|asimismo|otro|otra|otros|otras)\b/;
/* crimes, trials and disasters are only read out to somebody who asks for them */
const DARK = /\b(?:rap(?:e|ed|es|ist)|gang|sexual\w*|harass\w*|assault\w*|murder\w*|kill\w*|shootings?|gunman|massacre|suicid\w*|lawsuits?|sued|suing|alleg\w+|accus\w+|abus\w+|scandal\w*|convict\w+|arrest\w*|terroris\w+|genocid\w+|slave\w*|hazing|misconduct|victims?|died|dead|deaths?|violaci\w+|acoso|asesin\w+|mat(?:o|aron|anza)|demanda judicial|denunci\w+|escandalo\w*|muert\w+|murio|victimas?|terroris\w+|esclav\w+|suicid\w+)\b/;
/** from sentence i on, until there is enough to read, with the one before when it needs it. '' when it does not stand alone */
function read(S, i, max = 70, dark = false) {
  let a = i; while (S[a - 1] && HANGS.test(norm(S[a].t)) && i - a < 2) a--;
  if (HANGS.test(norm(S[a].t)) && !S[a].first && !/^(?:it|its|this university|this college)\b/.test(norm(S[a].t))) return '';
  const len = t => t.split(/\s+/).length; let out = S[a].t; for (let j = a + 1; S[j] && (j <= i || len(out) < 28 && len(out) + len(S[j].t) <= max && (dark || !DARK.test(norm(S[j].t)))); j++) out += ' ' + S[j].t;
  return /[:,;]$/.test(out) ? '' : words(out, max + 25);
}
/* "Is there a church at Yale?": the sentence must say that there is one, not only hold the word */
const HAS = /\b(?:has|have|includes?|including|operates?|houses?|hosts?|home to|maintains?|offers?|owns?|runs?|contains?|located|situated|opened|built|largest|oldest|known|students?|campus|tiene|cuenta con|incluye|alberga|dispone|ofrece|gestiona|ubicad\w+|situad\w+|inaugur\w+|construi\w+|estudiantes)\b/;
/* "over 260 societies": a number (not a year) a few words before what is counted */
const number = (x, want) => { const w = norm(x.t).split(' '); return w.some((v, i) => /^\d+$/.test(v) && !/^(?:1[0-9]|20)\d\d$/.test(v) && w.slice(i + 1, i + 7).some(y => !want.length || want.some(W => W.includes(stem(y))))); };
/** the one to three sentences that speak of these words (all of them, in the sentence or in the title over it); '' when none does */
export function passage(text, ws, { head, word, must, max = 70, dark = false, past = false, count = false, on, box } = {}) {
  const S = sentences(text), all = S.filter(Boolean), want = [...new Set(ws)].map(w => (SAME[w] || [w]).map(stem)); if (!all.length) return '';
  const has = (x, W) => W.some(w => x.w.has(w)), over = (x, W) => { const H = x.h.split(' ').map(stem); return W.some(w => H.includes(w)); };
  let best = -1, top = -9;
  S.forEach((x, i) => {
    if (!x) return; const under = !!head && head.test(x.h), names = word ? word.test(norm(x.t)) : false;
    if (want.length ? !want.every(W => has(x, W) || over(x, W) && x.first) : !(under && x.first) && !names) return;
    if (must && !under && !names || !on && !HAS.test(norm(x.t)) || x.old && !past && !box || count && !number(x, want) || !dark && DARK.test(norm(x.t))) return;
    // the first sentence under a title that says it, then a sentence that says it, the more of it the better; among equals, the first
    const v = 1 + (under && x.first ? 3 : under ? 1 : 0) + (names ? 1 : 0) + want.filter(W => over(x, W)).length + want.filter(W => has(x, W)).length - i / S.length / 2 - (x.t.length > 420 ? 1 : 0) - (HANGS.test(norm(x.t)) ? 1.5 : 0);
    if (v > top) { const t = read(S, i, max, dark); if (t && (dark || !DARK.test(norm(t)))) { top = v; best = i; } }
  });
  return best < 0 ? '' : read(S, best, max, dark);
}

/** the first lines of an article: whole sentences, as many as fit */
function lead(text, max = 60) {
  const S = sentences(text).filter(Boolean), len = t => t.split(/\s+/).length; if (!S.length) return words(tidy(text).replace(/\s+/g, ' ').trim(), max);
  let out = S[0].t; for (let j = 1; j < 4 && S[j] && len(out) + len(S[j].t) <= max; j++) out += ' ' + S[j].t; return words(out, max + 25);
}

/* ---------- asking ---------- */
/* best known first: in how many languages somebody has a page. Only when Wikidata says where it has it from, and nobody who is known for a crime */
const PEOPLE = (q, L) => `SELECT ?p ?n ?l ?d ?o ?e WHERE{{SELECT DISTINCT ?p ?n WHERE{{?p p:P69 ?t.?t ps:P69 wd:${q};prov:wasDerivedFrom ?r}UNION{?s wdt:P361 wd:${q}.?p p:P69 ?t.?t ps:P69 ?s;prov:wasDerivedFrom ?r}?p wikibase:sitelinks ?n;wdt:P31 wd:Q5 .FILTER(?n>9)MINUS{?p wdt:P102 wd:Q7320}MINUS{?p wdt:P106 ?o.VALUES ?o{wd:Q484188 wd:Q488111 wd:Q1397808}}MINUS{?p wdt:P1399 []}}ORDER BY DESC(?n)LIMIT 25}BIND(EXISTS{?p wdt:P106 wd:Q82955}AS ?o)OPTIONAL{?p schema:description ?e.FILTER(LANG(?e)="en")}SERVICE wikibase:label{bd:serviceParam wikibase:language "${L},mul,en".?p rdfs:label ?l.?p schema:description ?d}}ORDER BY DESC(?n)`;
/* Wikidata has them there, and they never went to a class */
const NEVER = { Q41506: ['Q317521'], Q926068: ['Q214800'], Q319078: ['Q17293'] };
const CRIME = /terror|hijack|qaeda|sex offender|criminal|murder|nazi|war crim|fraud|militant|gangster|drug (?:lord|traffick)|jihad|assassin|convicted|disgraced/i;
const LANGS = /^(en|es|fr|de|it|pt|nl|pl|ca|ru|uk|ja|zh|ko|ar|tr|sv|cs|ro|hu|el|id|vi|hi)$/;

/** the words of the question that are its subject, without the name, the town and the country of the university */
export function subject(question, uni = {}) {
  const d = list([uni.name, uni.city, uni.country].filter(Boolean).join(' '));
  return [...new Set(norm(question).split(' ').filter(w => w && !SMALL.has(w) && !(uni.name && (d.has(w) || UNIS.has(w)))))];
}

/** {question, uni: {name, city, country}, lang, about} → {text, sources}. about: the id of one of ASK, when the caller knows it. Throws code 'empty' or 'busy' */
export async function askWikipedia({ question, uni = {}, lang = 'en', about = '' }, { fetchImpl = fetch, signal, headers } = {}) {
  const L = LANGS.test(lang) ? lang : 'en', es = lang === 'es', T = (a, b) => (es ? b : a);
  const get = async url => {
    for (let n = 0; ; n++) {
      let r; try { r = await fetchImpl(url, { headers, signal }); } catch (e) { if (signal && signal.aborted) throw e; throw fail('busy'); }
      if (r.ok) return r.json();
      if (r.status !== 429 && r.status < 500) throw fail('empty');
      if (n > 1) throw fail('busy');
      await new Promise(f => setTimeout(f, Math.min(4000, 1000 * +(r.headers.get('retry-after') || 0) || 800 * (n + 1)))); // it asks for a pause
    }
  };
  // origin=* is how a browser asks; a server may say it too
  const wiki = async (l, p) => (await get(`https://${l}.wikipedia.org/w/api.php?` + new URLSearchParams({ origin: '*', action: 'query', format: 'json', formatversion: '2', redirects: '1', ...p }))).query?.pages || [];
  const real = p => !p.missing && !p.invalid && !(p.pageprops && 'disambiguation' in p.pageprops), url = (l, t) => `https://${l}.wikipedia.org/wiki/` + encodeURIComponent(t.replace(/ /g, '_'));
  const text = async (l, title, o = {}) => (await wiki(l, { titles: title, prop: 'extracts', explaintext: '1', exlimit: '1', ...o }))[0]?.extract || '';
  const out = (t, l, title) => ({ text: T('From Wikipedia: ', l === 'en' && es && !/^[^:]{3,60}: \*\*/.test(t) ? 'Según Wikipedia (en inglés): ' : 'Según Wikipedia: ') + t, sources: [{ title: `${title} · Wikipedia`, url: url(l, title) }] });

  /* what is X? No university: only when the name is the name of a page, and the page is about studying */
  const define = async () => {
    const N = norm(question), m = /^(?:(?:and|y) )?(?:what (?:is|are|s) |whats |what does |que (?:es|son|significa) |was ist |c est quoi |qu est ce que (?:c est )?|cos e |o que e )(?:the |an? |el |la |los |las |un |una |mean )?(.+?)(?: mean| exam| test| like)?$/.exec(N), key = N.split(' ').find(w => w in PAGE);
    if (key && !PAGE[key] || !key && !m) throw fail('empty');
    const W = question.replace(/[¿?¡!.,;:"“”«»]+/g, ' ').trim().split(/\s+/), n = m ? m[1].split(' ') : [], at = W.findIndex((_, i) => n.length && n.every((w, j) => norm(W[i + j] || '') === w));
    const asked = key ? [[...PAGE[key]]] : [[at < 0 ? m[1] : W.slice(at, at + n.length).join(' '), L], [at < 0 ? m[1] : W.slice(at, at + n.length).join(' '), 'en']];
    for (const [name, l0 = 'en'] of asked) {
      const p = (await wiki(l0, { titles: name.replace(/^\p{Ll}/u, c => c.toUpperCase()), prop: 'pageprops|langlinks', ppprop: 'disambiguation', lllang: L, lllimit: '1' }))[0]; if (!p || !real(p)) continue;
      const own = l0 !== L && p.langlinks && p.langlinks[0], pick = own ? [L, own.title] : [l0, p.title], t = lead(await text(...pick, { exintro: '1' }));
      if (t && STUDY.test(norm(t))) return out(t, ...pick);
      if (l0 === 'en' && L === 'en') break;
    }
    throw fail('empty');
  };
  if (!uni.name) return define();

  /* the article. By its name, then by a search with the town; it must speak of that town or that country */
  const more = { prop: 'info|pageprops|langlinks|revisions', ppprop: 'disambiguation|wikibase_item', lllang: L === 'en' ? 'es' : L, lllimit: '20', rvprop: 'content', rvslots: 'main', rvsection: '0' };
  const N = new Set(norm(uni.name).split(' ').map(stem)), CT = norm(uni.city || ''), CO = norm(uni.country || ''), src = p => p.revisions?.[0]?.slots?.main?.content || '';
  const near = p => { const t = ' ' + norm(src(p)) + ' '; return !CT && !CO ? 1 : (CT && t.includes(' ' + CT + ' ') ? 2 : 0) + (CO && (t.includes(' ' + CO + ' ') || CO === 'united states' && /\b(?:u s|usa|american)\b/.test(t) || CO === 'united kingdom' && /\b(?:uk|england|scotland|wales|northern ireland)\b/.test(t)) ? 1 : 0); };
  const titled = p => { const w = norm(p.title.replace(/\(.*?\)/g, '')).split(' ').filter(w => !SMALL.has(w) && !UNIS.has(w)).map(stem); return w.length ? w.some(x => N.has(x)) : true; };
  let p = (await wiki('en', { titles: uni.name, ...more })).filter(real)[0]; if (p && near(p) < 1) p = null;
  if (!p) p = (await wiki('en', { generator: 'search', gsrsearch: `${uni.name} ${uni.city || ''}`.trim(), gsrlimit: '4', ...more })).filter(x => real(x) && titled(x) && near(x) > 0 && (/\{\{\s*infobox[ _]*(?:universit|college|school|academic|faculty)/i.test(src(x)) || /\b(?:universi\w+|colleges?|schools?|institut\w*|academy|polytechnic\w*|politecnic\w*|conservato\w+|hochschule)\b/.test(norm(x.title)))).sort((a, b) => near(b) - near(a) || (a.index || 0) - (b.index || 0))[0];
  // it can still be about something else: "What is the MCAT?" beside a university
  if (!p) return define();
  const mine = L !== 'en' && p.langlinks && p.langlinks[0] ? p.langlinks[0].title : '', A = mine ? [[L, mine], ['en', p.title]] : [['en', p.title]];
  // "UNAM", "UCL": the initials of its name, as it is written here or at the start of its article
  const caps = new Set((question.match(/\b\p{Lu}{2,7}\b/gu) || []).filter(w => src(p).slice(0, 9000).includes(w)).map(norm)), ws = subject(question, uni).filter(w => !caps.has(w)), ask = ASK.find(a => a.id === about) || (about ? null : ASK.find(a => a.on.test(norm(question)))), core = ws.filter(w => !SOFT.has(w) && !GENERAL.has(w));
  // "What is the MCAT?" beside a university
  if (!ask && norm(question).split(' ').some(w => w in PAGE && !caps.has(w))) return define();

  if (ask && ask.id === 'alumni') {
    const q = p.pageprops?.wikibase_item; let R = [];
    if (/^Q\d+$/.test(q || '')) try { R = (await get('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(PEOPLE(q, L)))).results.bindings; } catch (e) { if (signal && signal.aborted) throw e; }
    // one politician while there are five others: a list of presidents says little to somebody who wants to study art
    const all = R.filter(b => b.l && !/^Q\d+$/.test(b.l.value) && !CRIME.test(b.e ? b.e.value : '') && !(NEVER[q] || []).some(x => b.p.value.endsWith('/' + x))), pol = all.filter(b => b.o && b.o.value === 'true'), few = all.filter(b => !pol.includes(b)).slice(0, 6), take = new Set([...pol.slice(0, Math.max(1, 6 - few.length)), ...few]);
    const P = all.filter(b => take.has(b)).slice(0, 6).map(b => `**${b.l.value}**` + (b.d ? ` (${short(b.d.value)})` : ''));
    if (P.length > 1) return { text: T(`Some well-known people who studied at ${p.title}: `, `Algunas personas conocidas que estudiaron en ${mine || p.title}: `) + P.join(', ') + '.', sources: [{ title: `${mine || p.title} · Wikidata`, url: 'https://www.wikidata.org/wiki/' + q }] };
  }
  if (ask && (ask.box || ask.roles || ask.free)) {
    const line = (k, v) => `${k}: **${v}**.`, say = b => {
      if (!b) return ''; const val = k => (b[k] ? words(plain(b[k]), 30) : '');
      if (ask.roles) { const seen = [], out = []; for (const k of ask.roles) { const v = val(k); if (!v || out.length > 1 || /^[\d\W]*$/.test(v) || seen.some(x => same(x, v))) continue; seen.push(v); out.push([k, line(k === 'head' && b.head_label && plain(b.head_label) || ROLES[k][es ? 1 : 0], v)]); }
        const both = out.some(x => x[0] === 'chancellor') && out.some(x => x[0] === 'vice_chancellor') && CO !== 'united states'; // in most countries that use the word, the chancellor is a post of honour
        return out.length ? out.map(x => x[1]).join(' ') + (both ? T(' The vice-chancellor is the one who runs it: chancellor is a post of honour.', ' Quien la dirige es el vicecanciller: el de canciller es un cargo de honor.') : '') : ''; }
      if (ask.free) { for (const k in b) { const m = /^(?:free_)?label(\d*)$|^free_label(\d*)$/.exec(k); if (m && ask.free.test(norm(plain(b[k])))) { const v = val('free' + (m[1] || m[2] || '')); if (v) return line(ask.say[es ? 1 : 0], v); } } return ''; }
      const v = ask.box.map(val).find(Boolean); if (!v) return ''; const m = (ask.more || []).map(val).find(Boolean);
      return line(ask.say[es ? 1 : 0], v) + (m && !same(m, v) ? T(' In English: ', ' En español: ') + `“${m.replace(/^["“”']+|["“”']+$/g, '')}”.` : ''); };
    const E = box(src(p)), own = mine ? box(src((await wiki(L, { titles: mine, prop: 'revisions', rvprop: 'content', rvslots: 'main', rvsection: '0' }))[0] || {})) : null;
    const t1 = say(own); if (t1) return out(t1, L, mine); const t2 = say(E); if (t2) return out(ask.id === 'motto' && es ? t2.replace('En español', 'En inglés') : t2, 'en', p.title);
  }
  const Q = norm(question), general = ask ? ask.id === 'known' : !core.length && (!ws.length || ws.some(w => GENERAL.has(w))) && !LIKE.test(Q);
  if (ask && (ask.id === 'alumni' || (ask.box || ask.roles) && !ask.word)) throw fail('empty'); // a line of the box or nothing
  if (!ask && !general && (LIKE.test(Q) || !core.some(w => !WEAK.has(w)))) throw fail('empty');
  // a word that the kind of question already explains ("clubs", "dress code") need not be in the sentence; one that says more ("football") must
  const told = new Set(ask ? (ask.on.exec(Q) || [''])[0].split(' ') : []), extra = ask ? core.filter(w => ask.keep && ask.keep.test(w) || !told.has(w) && !ask.on.test(w) && !WEAK.has(w)) : core;
  for (const [l, title] of A) {
    const t = general ? lead(await text(l, title, { exintro: '1' })) : passage(await text(l, title, { exsectionformat: 'wiki' }), extra, { ...ask, dark: DARK.test(Q), past: PAST.test(Q), count: /^(?:\w+ )?(?:how many|cuant[oa]s)\b/.test(Q) });
    if (t) return out(t, l, title);
  }
  throw fail('empty');
}
