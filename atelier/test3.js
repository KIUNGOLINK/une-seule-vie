const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/une-seule-vie.html');
await p.fill('#pr','Inès');await p.click('[data-v="f"]');await p.click('[data-v="tresses"]');await p.click('button[type=submit]');
for(let i=0;i<600;i++){const s=await p.$('#suite');if(s){const age=await p.$eval('#age',e=>parseInt(e.textContent));if(age>=19)break;await s.click();continue}
 const go=await p.$('#go,#ok');if(go){await go.click();continue}const c=await p.$$('.choix button');if(c.length)await c[0].click()}
await p.evaluate(()=>{});await p.screenshot({path:'libre-menu.png',fullPage:true});
const bt=await p.$$('[data-a]');for(const x of bt){if((await x.innerText()).startsWith('Paris')){await x.click();break}}
await (await p.$$('[data-m]'))[0].click();await (await p.$$('[data-m]'))[4].click();await p.screenshot({path:'paris.png'});
await p.click('[data-p="10"]');const v=await p.$('#val:not([disabled])');if(v)await v.click();await p.screenshot({path:'paris2.png'});
console.log(errs);await b.close()})();
