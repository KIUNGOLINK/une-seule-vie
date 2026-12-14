const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.st.moral=50;S.pet={t:'chien',n:'Rocky'};S.autos=[{n:'Peugeot 3008',v:30000}];S.part={nom:'Inès',g:'f'};S.flags.couple=1;
 const cas=[['rue',25,''],['prison',25,''],['monde',25,'Dubaï'],['monde',26,'New York'],['monde',25,'Londres'],['monde',24,'Dubaï']];let h='<div id="g" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:1280px;background:#222">';
 for(const [a,age,v] of cas){window.__AMB=a;S.age=age;S.vit=v;h+=`<div>${window.__Q()}</div>`}
 document.body.innerHTML=h+'</div>'});
await p.waitForTimeout(1500);await (await p.$('#g')).screenshot({path:'dec1.png'});console.log(errs);await b.close()})();
