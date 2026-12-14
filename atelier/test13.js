const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Kylian');await p.click('[data-v="m"]');await p.click('button[type=submit]');
const step=async(stopAge,train)=>{for(let i=0;i<1500;i++){const s=await p.$('#suite');if(s){const age=await p.$eval('#age',e=>parseInt(e.textContent));if(age>=stopAge)return;if(train){for(const x of await p.$$('[data-a]:not([disabled])')){if((await x.innerText()).startsWith("T'entraîner")){await x.click();break}}}await (await p.$('#suite')).click();continue}
 const go=await p.$('#go,#ok');if(go){await go.click();continue}const c=await p.$$('.choix button');if(c.length){let k=0;for(let j=0;j<c.length;j++){const tx=await c[j].innerText();if(/Signer|Foncer|Accepter|Tout donner|Monter|Y aller|Postuler/.test(tx)){k=j;break}}await c[k].click()}}};
await step(19);
await p.evaluate(()=>{const S=window.__G();S.job='car';S.car={id:'foot',r:3,depuis:S.age-1,parts:1,club:'Olympique de Marseille'};S.st.foot=88;S.flags.club=1});
await step(33,true);
const j=await p.$eval('#journal',e=>e.innerText);console.log(j.slice(-1200));console.log(errs);await b.close()})();
