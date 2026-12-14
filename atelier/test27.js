const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.age=24;S.st.moral=50;S.pet={t:'chien',n:'Rocky'};S.autos=[{n:'Peugeot 206 (occasion)',v:3500}];
 const cas=[['cite','jour','studio'],['ville','coucher','t3'],['chic','nuit','villa'],['rue','jour','foyer']];let h='<div id="g" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:1280px;background:#222">';
 for(const [a,mo,n] of cas){window.__AMB=a;S.age={jour:25,coucher:26,nuit:24}[mo];window.__NIV=n;h+=`<div>${window.__Q()}</div><div>${window.__MS()}</div>`}
 document.body.innerHTML=h+'</div>'});
await p.waitForTimeout(800);await (await p.$('#g')).screenshot({path:'bd1.png'});console.log(errs);await b.close()})();
