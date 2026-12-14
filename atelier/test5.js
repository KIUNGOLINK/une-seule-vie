const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/une-seule-vie.html');
await p.fill('#pr','Kylian');await p.click('[data-v="m"]');await p.click('button[type=submit]');
for(let i=0;i<1500;i++){
 if(await p.$('#nv'))break;
 const go=await p.$('#go,#ok');if(go){await go.click();continue}
 const ret=await p.$('#ret');if(ret){await ret.click();continue}
 const suite=await p.$('#suite');
 if(suite){const bs=await p.$$('[data-a]:not([disabled])');let done=false;for(const x of bs){const tx=await x.innerText();if(tx.startsWith("T'entraîner")||tx.startsWith('Réviser')){await x.click();done=true;break}}
   if(!done){const age=await p.$eval('#age',e=>parseInt(e.textContent));if(age<8){for(const x of bs){if((await x.innerText()).includes('basket')){await x.click();done=true;break}}}}
   if(!done)await suite.click();continue}
 const sc=await p.$$('.choix button');if(sc.length){let k=0;for(let j=0;j<sc.length;j++){const tx=await sc[j].innerText();if(/Signer|Foncer|basket|Dormir|Tout donner|Réviser|Le sport|Driver|Servir|Faire toute/.test(tx)){k=j;break}}await sc[k].click();continue}
}
const t=await p.$eval('.destin',e=>e.innerText).catch(()=>'NOFIN');console.log(errs,t.replace(/\n/g,' | ').slice(0,1500));await b.close()})();
