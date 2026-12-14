const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.age=35;S.autos=[{n:'Lamborghini Urus',v:250000},{n:'Peugeot 206 d\'occasion',v:3500}];
 let h='<style>.trafic,.trafic2{animation-play-state:paused!important}</style><div id="g" style="width:1260px;background:#f4efe6;padding:10px;display:flex;flex-wrap:wrap;gap:6px">'+window.__A().map(A=>`<div style="width:150px;text-align:center;font:10px sans-serif;background:#fff;border-radius:8px">${window.__AI(A[0],A[1]).replace('width="92" height="44"','width="140" height="67"')}<br>${A[0]}</div>`).join('')+'</div>';
 for(const a of ['ville','chic']){window.__AMB=a;h+=`<div style="width:640px;display:inline-block">${window.__Q()}</div>`}
 document.body.innerHTML=h});
await p.waitForTimeout(1500);await p.screenshot({path:'ico5.png',fullPage:true});console.log(errs);await b.close()})();
