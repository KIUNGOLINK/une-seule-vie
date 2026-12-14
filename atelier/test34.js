const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.age=40;S.pet={t:'chat',n:'Mina'};S.part={nom:'Inès',g:'f'};S.flags.couple=1;
 let h='<style>.cine *{animation:none!important}</style><div id="g" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:1280px;background:#222">';
 
 for(const t of ['incendie','inondation','cambriolage','hopital','tribunal','accident'])h+=`<div style="color:#fff">${window.__C(t,'Test de sous-titre.')}</div>`;
 document.body.innerHTML=h+'</div>'});
await p.waitForTimeout(1500);await (await p.$('#g')).screenshot({path:'dec6.png'});console.log(errs);await b.close()})();
