const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,name,lives] of [[1100,900,"d",3],[390,844,'m',1]]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/v22test.html');
const out=[];let shot=0;
for(let life=0;life<lives;life++){
 let steps=0;
 for(;steps<3000;steps++){
  if(await p.$('#f')){ if(name==='m'&&life===0&&!shot){await p.click('[data-v="m"]');await p.click('[data-v="afro"]');await p.screenshot({path:'crea-m.png'});shot=1}
    await p.fill('#pr','Test'+life);await p.fill('#nf','Koumba');await p.click('button[type=submit]');continue}
  if(await p.$('#nv')){break}
  const go=await p.$('#go,#ok');if(go){await go.click();continue}
  const sc=await p.$$('.choix button:not([disabled])');const suite=await p.$('#suite');const ret=await p.$('#ret');
  if(ret){ // in a sub view
    const cotes=await p.$$('[data-m]');if(cotes.length&&Math.random()<.7){await cotes[Math.floor(Math.random()*cotes.length)].click();const v=await p.$('#val:not([disabled])');if(v)await v.click()}
    const off=await p.$$('[data-o]:not([disabled]),[data-b]:not([disabled]),[data-c]:not([disabled]),[data-pr]:not([disabled]),[data-h],[data-au]:not([disabled]),[data-lg]:not([disabled]),[data-it]:not([disabled]),[data-tab],[data-po],[data-sp]:not([disabled]),[data-jt],[data-op]:not([disabled]),[data-fi],[data-bt],[data-bz]:not([disabled])');if(off.length&&Math.random()<.6)await off[Math.floor(Math.random()*off.length)].click();
    const r=await p.$('[data-r]');if(r&&Math.random()<.5)await r.click();
    const a=await p.$('#ach');if(a&&Math.random()<.4)await a.click();
    {const rr=await p.$('#ret');if(rr)await rr.click();}continue}
  if(suite){const acts=await p.$$('[data-a]:not([disabled])');if(acts.length&&Math.random()<.55){await acts[Math.floor(Math.random()*acts.length)].click()}else await suite.click();
    if(name==='m'&&steps>60&&shot===1){await p.screenshot({path:'libre-m.png'});shot=2}continue}
  if(sc.length){await sc[Math.floor(Math.random()*sc.length)].click();if(name==='d'&&steps>200&&shot===0){await p.screenshot({path:'scene-d.png'});shot=1}continue}
  errs.push('stuck '+steps);break;
 }
 const t=await p.$eval('.destin',e=>e.innerText).catch(()=>'NOFIN');out.push(steps+' '+t.split('\n').join(' | ').slice(0,900));
 if(life===0&&name==='d')await p.screenshot({path:'fin-d.png',fullPage:false});
 const hk=await p.$('[data-hk]');if(hk&&life%2===0){await hk.click();out.push('-> continue avec enfant')}else{const nv=await p.$('#nv');if(nv)await nv.click();}
}
console.log(name,errs.slice(0,5),'\n'+out.join('\n'));
console.log('sw',await p.evaluate(()=>document.documentElement.scrollWidth));
}
await b.close()})();
