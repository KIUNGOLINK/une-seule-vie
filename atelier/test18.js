const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Yanis');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
const r=await p.evaluate(()=>{const S=window.__G(),F=window.__F,out=[];S.age=40;
 // distribution des métiers
 const cnt={};for(let i=0;i<600;i++){const k={p:'A',g:i%2?'f':'m',inv:Math.floor(Math.random()*6)-1,rel:Math.random()*100,etud:Math.random()<.5?1:0,talent:Math.random()<.15?1:0};const d=F.destinEnfant(k);cnt[d]=(cnt[d]||0)+1}
 out.push('distinct '+Object.keys(cnt).length+' '+JSON.stringify(Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,12)));
 // primes
 S.job='autre';S.jobT='Comptable';S.jobRev=2600;S.jobStat=65;S.eff={travail:1};S.st.discipline=60;
 for(let i=0;i<5;i++){S.av=null;out.push(F.avantagesTexte()+' => '+JSON.stringify(F.primesAnnee()))}
 // enfants : tous les types d'événements enfantMetier
 const T=window.__GEN.enfantMetier;const snap=JSON.stringify(S);let n=0;
 for(const dest of F.DESTINS.map(x=>x[0]))for(const age of [11,30,45])for(const arg of [5000,-20000]){Object.assign(S,JSON.parse(snap));S.argent=arg;S.kids=[{p:'Léa',g:'f',an:S.age-age,rel:60,inv:2,dest:age>20?dest:null,sal:5000}];for(let t=0;t<4;t++){const pp=T.mk();if(pp.i<0)continue;try{T.t(pp);T.c(pp).forEach(c=>{const s2=JSON.stringify(S);if(typeof c.t==='function')c.t();if(!c.si||c.si()){const x=c.f();if(typeof x!=='string')out.push('nostr '+dest+pp.type);n++}Object.assign(S,JSON.parse(s2))})}catch(e){out.push(dest+' '+pp.type+' '+e.message)}}}
 out.push('choix testés '+n);
 for(const k of ['augmentation','primeExcep','gelSalaires']){Object.assign(S,JSON.parse(snap));S.av={k:'x',treize:true,prime:.1};const T2=window.__GEN[k];const pp=T2.mk();T2.t(pp);T2.c(pp).forEach(c=>{c.f()})}
 S.job='autre';S.jobRev=2600;S.av=null;out.push(F.budgetHTML().slice(-200));
 return out});
console.log(r.join('\n'));console.log('errs',errs);await b.close()})();
