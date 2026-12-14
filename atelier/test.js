const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,name] of [[1100,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/une-seule-vie.html');
let ages=[],steps=0;
for(let life=0;life<(name==='d'?6:1);life++){
 for(steps=0;steps<400;steps++){
  const fin=await p.$('#nv');if(fin)break;
  const go=await p.$('#go,#ok');if(go){await go.click();continue}
  const bs=await p.$$('.choix button');if(!bs.length){errs.push('no buttons');break}
  await bs[Math.floor(Math.random()*bs.length)].click();
  if(name==='m'&&steps===30) await p.screenshot({path:'mid-m.png',fullPage:false});
 }
 const t=await p.$eval('.destin',e=>e.innerText).catch(()=>'NOFIN');ages.push(t.split('\n').slice(0,8).join(' | '));
 if(name==='d'&&life===0)await p.screenshot({path:'fin-d.png'});
 const nv=await p.$('#nv');if(nv)await nv.click();
}
console.log(name,errs,ages.join('\n'));
const sw=await p.evaluate(()=>document.documentElement.scrollWidth);console.log('sw',sw);
}
await b.close()})();
