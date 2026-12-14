const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/une-seule-vie.html');
await p.fill('#pr','Maxime');await p.click('[data-v="m"]');await p.click('[data-k="lunettes"]');await p.click('[data-k="corp"][data-v="2"]');await p.click('[data-k="barbe"][data-v="1"]');
await p.screenshot({path:'crea2.png'});
await p.click('button[type=submit]');
for(let i=0;i<900;i++){const s=await p.$('#suite');if(s){const age=await p.$eval('#age',e=>parseInt(e.textContent));if(age>=20)break;await s.click();continue}
 const go=await p.$('#go,#ok');if(go){await go.click();continue}const c=await p.$$('.choix button');if(c.length)await c[0].click()}
for(const x of await p.$$('[data-a]')){if((await x.innerText()).startsWith('Boutique')){await x.click();break}}
await p.click('[data-tab="mode"]');const its=await p.$$('[data-it]:not([disabled])');for(let k=0;k<3&&k<its.length;k++){const a=await p.$$('[data-it]:not([disabled])');if(a[k])await a[k].click()}
await p.click('[data-tab="montres"]');const w=await p.$$('[data-it]:not([disabled])');if(w.length)await w[w.length-1].click();
await p.click('#ret');for(const x of await p.$$('[data-a]')){if((await x.innerText()).startsWith('Ton personnage')){await x.click();break}}
await p.screenshot({path:'perso.png',fullPage:true});
console.log(errs);await b.close()})();
