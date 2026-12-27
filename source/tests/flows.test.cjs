// node tests/flows.test.cjs  (plain node, no browser)
// Types into the real pages' search boxes (fake page from smoke.cjs) and checks what each answer does: the card, the comparison, the order.
const{boot:boot0}=require('./smoke.cjs');const wait=ms=>new Promise(r=>setTimeout(r,ms));// waits until the page's late scripts are in, however busy the computer is
const boot=async(...a)=>{const p=boot0(...a),t=Date.now();while(!(p.win.WISH&&(p.win.ASK||a[0]!='index'))&&Date.now()-t<15000)await wait(20);await wait(30);return p};let good=0,bad=0;const ok=(c,n,x='')=>{c?good++:(bad++,console.log('FAIL',n,String(x).slice(0,300)))};
const US_HOME=JSON.stringify({n:'Austin',e:'us',s:'Texas',la:30.27,lo:-97.74,w:'',c:'Texas'});
(async()=>{
for(const W of[1440,390]){
 // home: opens by itself, without the data
 {const p=boot0('index',W);await wait(150);ok(!p.errors.length&&!p.win.X,W+' home: opens without the data',p.errors.join())}
 // universities: a student from the United States gets the chance with the score and in dollars
 {const p=await boot('universities',W,'',{'uf-home':US_HOME});p.get('q').value='can I get into Auburn University with a 1400 SAT';p.fire('f','submit');await wait(60);const h=p.get('ans').innerHTML;ok(/Your SAT 1,400/.test(h)&&/\$/.test(h),W+' universities: personal chance in dollars',h)}
 // universities: a question answers above the list; a comparison opens; an order sorts
 {const p=await boot('universities',W);p.get('q').value='chances at Stanford';p.fire('f','submit');await wait(50);const h=p.get('ans').innerHTML;ok(p.get('ans').hidden===false&&/Stanford University/.test(h)&&/class="cn k/.test(h),W+' universities: chance card',h);ok(!p.errors.length,W+' universities chance errors',p.errors.join(' | '))}
 {const p=await boot('universities',W);p.get('q').value='compare Bocconi and Politecnico di Milano';p.fire('f','submit');await wait(50);ok(/compare\.html\?ids=/.test(p.nav.href||''),W+' universities: comparison',p.nav.href)}
 {const p=await boot('universities',W);p.get('q').value='easiest to get into nursing in Texas';p.fire('f','submit');await wait(50);ok(/sort=acc/.test(p.nav.replaced||'')&&/study=nursing/.test(p.nav.replaced||'')&&/state=Texas/.test(p.nav.replaced||''),W+' universities: order and filters',p.nav.replaced);ok(!p.errors.length,W+' universities order errors',p.errors.join(' | '))}
 {const p=await boot('universities',W);p.get('q').value='polytechnic';p.fire('f','submit');await wait(50);ok(/q=polytechnic/.test(p.nav.replaced||''),W+' universities: a name part still filters by name',p.nav.replaced)}
}
// Help me choose: the score screen keeps a valid score, refuses an impossible one, and the results say which score they use
{const p=await boot('find',1440,'?step=test');p.get('s-sat').value='1450';p.fire('s-sat','change');await wait(30);const s=JSON.parse(p.win.localStorage.getItem('uf-score')||'null');ok(s&&s.sat==1450,'score saved',JSON.stringify(s));ok(/1,450/.test(p.get('s-l').textContent),'score line',p.get('s-l').textContent);
 p.get('s-sat').value='2400';p.fire('s-sat','change');await wait(30);ok(/between 400 and 1600/.test(p.get('s-er').textContent),'impossible SAT refused',p.get('s-er').textContent);ok(!p.errors.length,'score screen errors',p.errors.join(' | '))}
{const p=await boot('find',1440,'?show=1&study=nursing&state=Texas');await wait(100);ok(/Add your SAT or ACT/.test(p.get('rl').innerHTML),'results offer the score',p.get('rl').innerHTML.slice(0,200))}
{const p=await boot('find',1440,'?show=1&study=nursing&state=Texas',{'uf-score':'{"sat":1300}'});await wait(100);const h=p.get('rl').innerHTML;ok(/use your SAT 1,300/.test(h),'results use the score',h.slice(0,300));ok(/Your SAT 1,300 is/.test(h),'labels say how',h.slice(0,200))}
// the map takes the order from the address
{const p=await boot('map',1440,'?study=cs&country=Spain&sort=cost');await wait(300);ok(!p.errors.length,'map with sort boots',p.errors.join(' | '))}
console.log(good+' good, '+bad+' bad');process.exit(bad?1:0)})();
