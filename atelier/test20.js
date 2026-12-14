const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Inès');await p.fill('#nf','Koumba');await p.click('[data-v="f"]');await p.click('button[type=submit]');
const r=await p.evaluate(()=>{const S=window.__G(),F=window.__F,G=window.__GEN,out=[];S.age=30;
 for(const [id,r] of [['foot',3],['tennis',3],['musique',3],['corpo',3],['medecine',3],['droit',3],['entreprise',3]]){S.job='';F.startCar(id,0);S.car.r=Math.min(r,F.CAR[id].r.length-1);const res=[];for(const k of ['interview','dilemme']){let ok=0,err='';for(let t=0;t<30;t++){const T=G[k],pp=T.mk();if(!T.si(pp))continue;ok++;const snap=JSON.stringify(S);try{T.t(pp);T.c(pp).forEach(c=>{Object.assign(S,JSON.parse(snap));if(!c.si||c.si()){const x=c.f();if(typeof x!=='string')err='nostr'}})}catch(e){err=e.message}Object.assign(S,JSON.parse(snap))}res.push(k+':'+ok+(err?' ERR '+err:''))}out.push(id+' '+res.join(' '))}
 return out});
console.log(r.join('\n'));console.log('errs',errs);await b.close()})();
