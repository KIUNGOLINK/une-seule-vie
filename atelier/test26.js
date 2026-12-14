const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:1600}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.age=40;S.argent=3e8;S.phase='libre';S.energie=3;S.immo=[{n:'T2 à Lyon (45 m²)',v:215000,c:0,m:0,l:750},{n:'Immeuble de 14 logements à Lyon',v:3200000,c:0,m:0}];const U=window.__UI();U.vue='immo';window.__R()});
await p.waitForTimeout(1200);await p.screenshot({path:'immo3.png'});console.log(errs);await b.close()})();
