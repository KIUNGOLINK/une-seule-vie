const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Maxime');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('[data-k="barbe"][data-v="1"]');await p.click('button[type=submit]');
for(let i=0;i<900;i++){const s=await p.$('#suite');if(s){const age=await p.$eval('#age',e=>parseInt(e.textContent));if(age>=30)break;await s.click();continue}
 const go=await p.$('#go,#ok');if(go){await go.click();continue}const c=await p.$$('.choix button');if(c.length)await c[0].click()}
await p.evaluate(()=>{const S=window.__G();S.argent=80000000;S.flags.couple=1;S.part=S.part||{nom:'Aimée',g:'f',tox:false};S.kids=[{p:'Noah',g:'m',an:S.age-6,rel:70,inv:0},{p:'Lina',g:'f',an:S.age-2,rel:70,inv:0}];});
const clickAct=async(t)=>{for(const x of await p.$$('[data-a]')){if((await x.innerText()).startsWith(t)){await x.click();return true}}return false};
await clickAct('Boutique');
for(const tab of ['montres','mode','bijoux','materiel','prestige']){await p.click(`[data-tab="${tab}"]`);const n=(await p.$$('[data-it]')).length;for(let k=n-1;k>=0;k-=(tab==='materiel'?1:3)){const a=await p.$$('[data-it]');if(a[k]&&await a[k].isEnabled())await a[k].click()}}
await p.click('#ret');await p.screenshot({path:'dbg11.png'});console.log('DBG',await p.evaluate(()=>window.__M()));console.log('DBG2',await p.evaluate(()=>{try{document.getElementById('ret').click()}catch(e){return 'ERR '+e.message+e.stack.slice(0,300)}const r=document.querySelectorAll('#ret');return r.length+' '+!!(r[0]&&r[0].onclick)+' '+(document.querySelector('[data-tab]')?'shop':'?')}));console.log(await p.$$eval('[data-a]',a=>a.map(x=>x.innerText.slice(0,15)).join('|')), await p.evaluate(()=>window.__G().job));await clickAct('Voitures');for(const k of [24,13]){const a=await p.$$('[data-au]');await a[k].click()}await p.click('#ret');
await clickAct('Immobilier');{const a=await p.$$('[data-b]');await a[6].click();const h=await p.$$('[data-h]');await h[0].click()}await p.click('#ret');
await p.evaluate(()=>{const S=window.__G();S.age+=1});await clickAct('Boutique');await p.click('#ret');await p.waitForTimeout(700);await p.screenshot({path:'maison-villa.png'});
await clickAct('Ton personnage');await p.screenshot({path:'perso2.png'});
console.log(errs);await b.close()})();
