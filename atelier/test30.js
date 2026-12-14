const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.st.moral=50;S.pet={t:'chat',n:'Mina'};S.biens=[{n:'TV OLED 77 pouces',v:3000},{n:'PlayStation 5',v:500},{n:'Basquiat (lithographie)',v:20000}];S.part={nom:'Inès',g:'f'};S.flags.couple=1;
 let h='<div id="g" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:1280px;background:#222">';
 for(const [n,age] of [['parents',25],['foyer',26],['coloc',24],['studio',25]]){window.__NIV=n;S.age=age;h+=`<div>${window.__MS()}</div>`}
 window.__AMB='monde';S.vit='Tokyo';S.age=25;h+=`<div>${window.__Q()}</div>`;
 document.body.innerHTML=h+'</div>'});
await p.waitForTimeout(1500);await (await p.$('#g')).screenshot({path:'dec2.png'});console.log(errs);await b.close()})();
