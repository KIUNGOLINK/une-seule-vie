const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Yanis');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
const r=await p.evaluate(()=>{const S=window.__G();S.age=34;S.pet={t:'chien',n:'Rocky',an:30};S.immo=[{n:'Maison',v:350000,c:200000,m:1400,l:1200,hab:1},{n:'Appart',v:150000,c:0,m:0,l:600}];S.autos=[{n:'Peugeot 3008',v:30000,k:200}];S.argent=50000;S.crypto=2000;S.flags.couple=1;S.part={nom:'Inès',g:'f'};
 // exécuter chaque imprévu : texte + chaque choix sur une copie
 const out=[];const snap=JSON.stringify(S);
 for(const k of ['incendie','inondation','vicecache','squat','impaye','cambriolage','heritageOncle','loto','erreurBanque','arnaque','usurpation','startupAmi','tresor','jeuTV','accidentTravail','burnout','heros','temoin','radar','panne','tempete','viral','voyageGagne','telephoneVole','addiction','amiPret','veto','crypto','ex','voisins','greve','selfie']){const T=window.__GEN[k];const pp=T.mk();try{T.t(pp);const cs=T.c(pp);cs.forEach((c,i)=>{Object.assign(S,JSON.parse(snap));const t=typeof c.t==='function'?c.t():c.t;const res=c.f();if(typeof res!=='string')out.push(k+i+' no string')})}catch(e){out.push(k+': '+e.message)}}
 Object.assign(S,JSON.parse(snap));S.argent=-30000;S.st.famille=10;S.st.amis=10;const sc=window.__SC.find(x=>x.id==='saisie');out.push('saisie si '+sc.si());
 const ex=window.__SC.find(x=>x.id==='expulsion');out.push('expulsion si (proprio) '+ex.si());
 sc.c[2].f();out.push('apres saisie job='+S.job+' immo='+S.immo.length+' argent='+S.argent);
 return out});
console.log(r.join('\n'));
await p.evaluate(()=>{const S=window.__G();S.job='autre';S.immo=[{n:'Maison',v:350000,c:0,m:0,l:1200,hab:1}];S.argent=5000;
 const types=['incendie','inondation','cambriolage','hopital','tribunal','saisie','jackpot','rue','plage','bureau'];
 let h='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:1240px;margin-left:-230px">'+types.map(t=>window.__cine(t,'x')).join('');
 for(const a of [30,31,32,33]){S.age=a;h+=`<div>${window.__MS()}</div><div>${window.__Q()}</div>`}
 document.querySelector('main').innerHTML=h+'</div>'});
await p.waitForTimeout(3000);await p.screenshot({path:'gfx2.png',fullPage:true});
console.log('errs',errs);await b.close()})();
