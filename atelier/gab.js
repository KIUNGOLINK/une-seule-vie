const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1536}});
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Test');await p.fill('#nf','Test');await p.click('[data-v="m"]');await p.click('button[type=submit]');
for(const g of ['m','f']){
 await p.evaluate(g=>{const L={genre:g,age:30,peau:2,style:'rase',couleur:0,yeux:0,barbe:false,corp:1,moral:70,sante:80,tenue:['#bdbdbd','tshirt'],chaussures:'#e8e8e8'};
  let s=window.__CS(L).replace('class="av ink"','class="av ink" width="1024" height="1536" preserveAspectRatio="xMidYMax meet"').replace('<svg ','<svg x="0" y="-36" ');
  // feet at viewBox y=240 -> pixel 1536-36-(250-240)*6.144
  const fy=Math.round(1536-36-10*6.144), hy=Math.round(1536-36-(250-16)*6.144);
  document.body.innerHTML=`<div id="c" style="position:relative;width:1024px;height:1536px;background:#fff;font:600 22px sans-serif;color:#0aa">
  <div style="position:absolute;inset:0;opacity:.55">${s}</div>
  </div>`;
  window.__fy=fy;window.__hy=hy},g);
 await p.waitForTimeout(300);await (await p.$('#c')).screenshot({path:`/mnt/user-data/outputs/gabarits/gabarit-${g==='m'?'homme':'femme'}.png`});
 console.log(g,await p.evaluate(()=>[window.__fy,window.__hy]));}
await b.close()})();
