const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Inès');await p.fill('#nf','Koumba');await p.click('[data-v="f"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.age=30;S.job='chomage';S.car=null;S.st.etudes=85;S.st.reput=72;S.offres=null;S.energie=4;S.phase='libre';const U=window.__UI();U.vue='emploi';U.jtab='pro';window.__R()});
await p.click('[data-jt="pro"]').catch(()=>{});
await p.click('[data-o]');await p.waitForTimeout(300);await p.screenshot({path:'ent1.png'});
for(let i=0;i<6;i++){const bt=await p.$$('.choix button');if(!bt.length)break;await bt[0].click();await p.waitForTimeout(100)}
await p.screenshot({path:'ent2.png'});
console.log(await p.evaluate(()=>{const S=window.__G();return S.job+' '+S.jobT+' '+S.jobRev}));
// carrières : politique
await p.evaluate(()=>{const S=window.__G();S.energie=3;S.job='';S.car=null;S.honneurs=[{id:'medaille',age:28},{id:'cle',age:33},{id:'legion',age:41}]});
await p.click('#ret').catch(()=>{});
await p.evaluate(()=>{window.__G().phase='libre'});
let h='';await p.evaluate(()=>{const types=['entretien','interview','ceremonie','elysee','cle'];document.querySelector('main').insertAdjacentHTML('afterbegin','<div id="cg" style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'+types.map(t=>window.__cine(t,'Sous-titre de test')).join('')+'<div>'+window.__F.honneursHTML()+'</div></div>')});
await p.waitForTimeout(600);await (await p.$('#cg')).screenshot({path:'cine4.png'});
console.log('errs',errs);await b.close()})();
