const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Inès');await p.fill('#nf','Koumba');await p.click('[data-v="f"]');await p.click('button[type=submit]');
const r=await p.evaluate(()=>{const S=window.__G(),F=window.__F,G=window.__GEN,out=[];S.age=35;S.st.reput=70;S.ville='Ermont';
 const run=(k,n=1)=>{for(let t=0;t<n;t++){const T=G[k];const pp=T.mk();if(T.si&&!T.si(pp)){out.push(k+' si=false');continue}const snap=JSON.stringify(S);try{T.t(pp);T.c(pp).forEach(c=>{Object.assign(S,JSON.parse(snap));if(typeof c.t==='function')c.t();if(!c.si||c.si()){const x=c.f();if(typeof x!=='string')out.push(k+' nostr')}})}catch(e){out.push(k+' ERR '+e.message+' '+e.stack.split('\n')[1])}Object.assign(S,JSON.parse(snap))}};
 // politique : chaque échelon
 for(let r=0;r<=6;r++){S.job='';F.startCar('politique',0);S.car.r=r;S.car.depuis=S.age-6;for(const ty of ['promo','chute','reelection','routine']){const id=F.genCar();S.gp[id].p.type=ty;const T=G.car,pp=S.gp[id].p;const snap=JSON.stringify(S);try{const tx=T.t(pp);if(!tx)out.push('pol notext r'+r+ty);T.c(pp).forEach(c=>{Object.assign(S,JSON.parse(snap));if(typeof c.t==='function')c.t();if(!c.si||c.si()){const x=c.f();if(typeof x!=='string')out.push('pol nostr '+r+ty)}})}catch(e){out.push('pol ERR r'+r+ty+' '+e.message)}Object.assign(S,JSON.parse(snap))}run('crisePol',5);run('interview',4)}
 out.push('pres?'+S.flags.president);
 // sport, scène, bureau : interviews et dilemmes
 for(const [id,r] of [['foot',3],['tennis',4],['musique',3],['corpo',4],['medecine',3],['droit',3]]){if(!F.CAR[id]){out.push('nocar '+id);continue}S.job='';F.startCar(id,0);S.car.r=r;run('interview',4);run('dilemme',6)}
 S.job='';F.startCar('entreprise',0);S.car.r=3;run('dilemme',6);
 // honneurs
 S.job='';F.startCar('foot',0);S.car.r=5;S.flags.ballon=1;S.argent=5e7;out.push('prestige '+Math.round(F.prestige()));for(let i=0;i<10;i++){S.age+=3;const T=G.honneur,pp=T.mk();if(pp.h){T.t(pp);out.push('honneur '+pp.h+' '+T.c(pp)[0].f().slice(0,30))}}
 return out});
console.log(r.join('\n'));
// UI : entretien d'embauche via la vue emploi
await p.evaluate(()=>{const S=window.__G();S.age=30;S.job='chomage';S.car=null;S.energie=3;S.st.etudes=80;S.offres=null});
await p.evaluate(()=>{});
console.log('errs',errs);await b.close()})();
