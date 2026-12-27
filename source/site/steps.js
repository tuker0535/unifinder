// What to do to get into a university, country by country, from the official application pages in facts/guide.json.
// who: '' everybody, f: school finished in another country, o: school finished in this country, n: from outside the EU, e: from the EU or this country
// d: a date, or days before the last day (-60), 'open' (the day the portal opens), 'after' (after getting in), null (no date)
// one: 1 when one application covers every university of the country, so the step is shown once
window.STEPS={
Austria:{send:['Apply on its own website','There is no central portal. Many universities have an online form, and some set earlier dates for students from other countries.'],steps:[
 {k:'docs',w:'f',t:'Have your school papers legalised',x:'Austria asks for legalised copies of papers from other countries, and they may need a translation.',d:-60},
 {k:'exam',t:'Check if your degree has an entrance exam',x:'Medicine, psychology, architecture and some others choose by an exam, with earlier dates.',d:-150}]},
Belgium:{send:['Ask for its date and apply on its website','There is no national portal. Each university sets its own dates.'],steps:[
 {k:'exam',t:'Check if your degree has an entrance exam',x:'Medicine and some other degrees in Belgium have one.',d:null}]},
Bulgaria:{one:1,send:['Apply on Study in Bulgaria','One online form for up to 5 universities. Pay the fee, then post certified paper copies.'],steps:[
 {k:'docs',t:'Get your papers together',x:'Your diploma, your school grades, a health certificate and a language certificate. The decision is made on papers only.',d:-30}]},
Croatia:{one:1,send:['Apply on Postani student','Rank up to 10 degrees. Some also ask for tests or a B2 level in Croatian.'],steps:[
 {k:'open',t:'Make your account on Postani student',x:'It opens on 1 February 2027.',d:'open'},
 {k:'docs',w:'f',t:'Send the papers from your school',x:'Papers from a school outside Croatia are due on 1 July.',d:'2027-07-01'}]},
Cyprus:{send:['Apply to the university','Each university sets its own dates. From outside the EU you need an entry permit before you travel.'],steps:[
 {k:'exam',w:'o',t:'Take the Pancyprian Examinations',x:'Students from schools in Cyprus are chosen by them.',d:null}]},
Czechia:{send:['Apply on its own website','Each application costs up to about 1,000 Czech crowns. Most close between February and April.'],steps:[
 {k:'docs',w:'f',t:'Have your diploma recognised',x:'Diplomas from other countries usually need recognition in Czechia.',d:-60},
 {k:'exam',t:'Check how it chooses',x:'Some degrees have an exam, an interview or a portfolio. Others decide on your papers only.',d:null}]},
Denmark:{one:1,send:['Apply on Optagelse.dk','Rank up to eight degrees. It closes at 12:00 Danish time.'],steps:[
 {k:'exam',t:'Check if your degree has an admission test',x:'Some degrees use their own tests and interviews.',d:-60}]},
Estonia:{one:1,send:['Apply on DreamApply','One account for several universities. Each one charges 0 to 120 euros. Then post certified copies to your first choice.'],en:'Usually IELTS 6 or TOEFL 72.'},
Finland:{one:1,send:['Apply on Studyinfo.fi','Up to six degrees in one application. From outside the EU there is a 100 euro fee.'],steps:[
 {k:'open',t:'Make your account on Studyinfo.fi',x:'It opens on 7 January 2027. The dates are for degrees in English.',d:'open'}]},
France:{one:1,send:['Put your choices on Parcoursup','Up to 10 choices by 11 March. The rest of your file by 1 April 2027.'],non:['Apply through Campus France','From outside the EU you use Études en France, with an interview at Campus France.'],steps:[
 {k:'open',w:'e',t:'Make your account on Parcoursup',x:'It opens on 18 January 2027.',d:'open'},
 {k:'file',w:'e',t:'Finish your file on Parcoursup',x:'Everything that your choices ask for.',d:'2027-04-01'}]},
Germany:{send:['Apply on its website, uni-assist or Hochschulstart','Degrees with limited places use Hochschulstart (the national portal), with up to 12 choices. Many universities set earlier dates for students from abroad.'],steps:[
 {k:'aps',w:'n',from:['India','China','Vietnam'],t:'Get your APS certificate',x:'Students from India, China and Vietnam need it first: the German embassy checks school papers. It takes weeks.',d:-120,u:'https://www.aps-india.de/'},{k:'kolleg',w:'n',t:'Check if you need a foundation year',x:'Many school diplomas from outside the EU are not enough on their own: then you do a year at a Studienkolleg and its exam first. The DAAD admission database tells you.',d:-150,u:'https://www.daad.de/en/studying-in-germany/requirements/admission-database/'},{k:'docs',w:'f',t:'Check that your school certificate counts in Germany',x:'It has to be recognised for German universities. uni-assist (the office that checks school papers from abroad) does it for many of them, with a fee for each application.',d:-75,u:'https://www.uni-assist.de/en/'}]},
Greece:{one:1,send:['Fill in the form of the Ministry of Education','It is open for one week in July (2 to 9 July in 2026). Then send the signed papers by courier.'],steps:[
 {k:'docs',w:'f',t:'Get an equivalence certificate for your diploma',x:'With your grade on the Greek scale from 0 to 20.',d:-45},
 {k:'exam',w:'o',t:'Take the Panhellenic exams',x:'Students from Greek schools are chosen by them.',d:null}]},
Hungary:{one:1,send:['Apply on E-felvételi','Six choices, three of them free. From another country you usually apply to the university itself, with its own date.']},
Ireland:{one:1,send:['Apply on the CAO','Up to 10 courses at each level. It closes at 17:00. Late applications until 1 May 2027.'],steps:[
 {k:'early',t:'Register with the CAO before 20 January',x:'The fee is lower until then.',d:'2027-01-20'}]},
Italy:{send:['Apply to the university','Each university sets its own dates, mostly between July and September.'],steps:[
 {k:'pre',w:'n',t:'Pre-enrol on Universitaly',x:'From outside the EU you pre-enrol there, then ask for the visa.',d:null,u:'https://www.universitaly.it/'},
 {k:'exam',t:'Check whether your degree has a test',x:'Open degrees have none. Medicine and other degrees with limited places use national tests.',d:null}]},
Latvia:{send:['Apply on its own website','With scans of your papers and a fee. From outside the EU you also need an invitation number and a visa.']},
Lithuania:{one:1,send:['Apply on LAMA BPO','The main round closes at 14:00. From outside the EU you apply to the university itself.'],steps:[
 {k:'open',w:'e',t:'Make your account on LAMA BPO',x:'It opens on 1 June 2027.',d:'open'}]},
Luxembourg:{send:['Apply to the University of Luxembourg','One online application for each degree, 100 euros each. Each degree has its own date.']},
Malta:{send:['Apply to the University of Malta','Medicine and dental courses close earlier: 15 January 2027 with papers from abroad.']},
Netherlands:{one:1,send:['Apply on Studielink','Then follow the university’s own steps. Some ask students who need a visa to apply by 1 April.'],steps:[
 {k:'fix',t:'Degrees with limited places close',x:'Only if yours is one of them (numerus fixus). You can apply for two of them at most.',d:'2027-01-15'}]},
Poland:{send:['Apply on its own website','Some degrees add an exam, a portfolio or a language certificate.']},
Portugal:{one:1,send:['Apply on DGES','This is the first phase. From another country you apply to each university as an international student, with its own dates.'],steps:[
 {k:'exam',w:'o',t:'Take the national exams your degree asks for',x:'Places are given by grade.',d:null}]},
Romania:{send:['Apply to the faculty','Each faculty sets its own calendar. Large universities have a round in July and another in September.']},
Slovakia:{send:['Apply to the faculty','Online or on paper. Most close between February and May.'],steps:[
 {k:'exam',t:'Get ready for the entrance exam',x:'Most faculties have their own exam or rules. Places are limited.',d:null}]},
Slovenia:{one:1,send:['Apply on eVŠ','One application with up to three degrees, in order. Degrees with an aptitude test close in March.']},
Spain:{send:['Pre-register for the region','Each region has its own pre-registration. The date is for students from other countries at public universities.'],steps:[
 {k:'acc',w:'f',t:'Get your UNEDasiss accreditation',x:'For a school diploma from another country: UNEDasiss turns it into a Spanish mark. Ask for it about 6 weeks before the last day.',d:-42,u:'https://unedasiss.uned.es'},
 {k:'exam',t:'Plan your entrance exam',x:'The PAU (Spain’s university entrance exam), or the PCE with UNEDasiss for a diploma from another country. Popular degrees have a cut-off mark.',d:-60}]},
Sweden:{one:1,send:['Apply on University Admissions','Rank your degrees in one application.'],steps:[
 {k:'docs',t:'Send your papers',x:'They are due on 1 February 2027.',d:'2027-02-01'}]}
};
