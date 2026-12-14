const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:760,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Yanis');await p.click('[data-v="m"]');await p.click('button[type=submit]');
for(let i=0;i<900;i++){const s=await p.$('#suite');if(s){const age=await p.$eval('#age',e=>parseInt(e.textContent));if(age>=24)break;await s.click();continue}
 const go=await p.$('#go,#ok');if(go){await go.click();continue}const c=await p.$$('.choix button');if(c.length)await c[0].click()}
const shot=async(name,fn)=>{await p.evaluate(fn);await p.click('[data-sc="maison"]');await p.click('[data-sc="quartier"]');await p.waitForTimeout(900);const el=await p.$('.card.libre svg');await el.screenshot({path:name})};
await shot('q-cite.png',()=>{const S=window.__G();S.milieu=0;S.logement='studio';S.immo=[];delete S.vit;S.age=24});
await shot('q-chic.png',()=>{const S=window.__G();S.logement='standing';S.autos=[{n:'Ferrari SF90',v:450000,k:1800}];S.flags.couple=1;S.part={nom:'Inès',g:'f'};S.pet={t:'chien',n:'Rocky',an:S.age};S.age=25});
await shot('q-dubai.png',()=>{const S=window.__G();S.vit='Dubaï';S.age=26});
console.log(errs);await b.close()})();
