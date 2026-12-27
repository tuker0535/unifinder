// node deploy.mjs  ->  builds the site and puts ONLY its pages and assets/ online (https://unifinder-web.pages.dev, Cloudflare Pages project "unifinder-web")
// pages.dev on purpose: the owner's network blocks workers.dev addresses during LaLiga matches
// Sign-in: the wrangler login already on this PC. Nothing else of the folder is uploaded.
import fs from 'fs';import{spawnSync}from'child_process';import{fileURLToPath}from'url';
const P=f=>fileURLToPath(new URL(f,import.meta.url)),dist=P('./dist');
let r=spawnSync(process.execPath,[P('./build-site.mjs')],{stdio:'inherit'});if(r.status)process.exit(r.status);
fs.rmSync(dist,{recursive:true,force:true});fs.mkdirSync(dist+'/assets',{recursive:true});
for(const f of['index','find','map','universities','university','list','costs','sources','compare'])fs.copyFileSync(P(`../${f}.html`),`${dist}/${f}.html`);
for(const f of fs.readdirSync(P('../assets')))if(/\.(js|css|svg)$/.test(f))fs.copyFileSync(P('../assets/'+f),`${dist}/assets/${f}`);
for(const f of['w','map'])if(fs.existsSync(P('../assets/'+f)))fs.cpSync(P('../assets/'+f),`${dist}/assets/${f}`,{recursive:true}); // the details of the world's universities, and the map page
// a test address: search engines are told not to list it. Files under assets/ carry a version in their link, so they can be kept
fs.writeFileSync(dist+'/_headers','/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n');
if(process.argv.includes('--dry'))process.exit();
r=spawnSync(process.execPath,['C:/Users/malhe/Downloads/parallel-states/node_modules/wrangler/bin/wrangler.js','pages','deploy','dist','--project-name','unifinder-web','--branch','main','--commit-dirty=true'],{stdio:'inherit',cwd:P('./')});process.exit(r.status??1);
