const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:900},deviceScaleFactor:1});
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.age=25;S.st.moral=50;S.autos=[];window.__AMB='cite';window.__NIV='studio';document.body.innerHTML='<div id="g" style="width:880px">'+window.__Q()+'<br>'+window.__MS()+'</div>'});
await p.waitForTimeout(800);await (await p.$('#g')).screenshot({path:'bd2.png'});await b.close()})();
