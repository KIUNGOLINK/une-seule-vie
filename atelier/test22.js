const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Yanis');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
const r=await p.evaluate(()=>{const S=window.__G(),F=window.__F,G=window.__GEN,out=[];S.age=35;S.ville='Ermont';
 // chômage
 S.job='autre';S.jobT='Comptable';S.jobRev=3000;S.jobDepuis=28;F.job('chomage');out.push('ARE '+JSON.stringify(S.are)+' sal='+F.salaire()+' prud='+JSON.stringify(S.flags.prudhom));
 F.finAnnee();out.push('après 1 an mois='+S.are.mois+' sal='+F.salaire());
 S.job='autre';S.jobRev=2500;S.flags.dem=1;F.job('chomage');out.push('dem ARE '+JSON.stringify(S.are)+' sal='+F.salaire());
 // divorce
 S.flags.couple=1;S.flags.marie=1;S.part={nom:'Inès',g:'f'};S.argent=20000;S.kids=[{p:'Léo',g:'m',an:S.age-6,rel:60,inv:1},{p:'Mia',g:'f',an:S.age-13,rel:50,inv:1}];S.job='autre';S.jobRev=3500;
 F.finCouple();out.push('sep '+JSON.stringify(S.flags.separation));const sc=window.__SC.find(x=>x.id==='divorceGarde');out.push(sc.t());
 const snap=JSON.stringify(S);sc.c.forEach((c,i)=>{Object.assign(S,JSON.parse(snap));const x=c.f();out.push('garde'+i+': '+x.slice(0,90)+' | pension '+S.mods.pension)});
 Object.assign(S,JSON.parse(snap));sc.c[2].f();out.push(F.budget().map(x=>x[0]+':'+x[1]).join(', '));
 // tous les GEN nouveaux
 const ks=['franceTravail','arret','partir','conges','prudhommes','pensionImpayee','gardeAdo','solitude','bande','brouille','enfantDistant','heritageFamille','empire','passeRefait','quartier','tragedie','longevite','fusees','luxe','academieEtranger'];
 const setups={franceTravail:()=>{S.job='chomage';S.are={mt:1500,mois:10}},arret:()=>{S.job='autre';S.jobRev=2600},partir:()=>{S.job='autre';S.jobRev=2600},conges:()=>{S.job='autre';S.jobRev=2600},prudhommes:()=>{S.flags.prudhom={sal:2600,anc:6}},pensionImpayee:()=>{S.garde='toi'},gardeAdo:()=>{S.garde='autre'},solitude:()=>{S.st.amis=10},bande:()=>{S.st.amis=90},brouille:()=>{S.st.famille=10},enfantDistant:()=>{S.kids[1].rel=10},heritageFamille:()=>{S.st.famille=20},empire:()=>{S.job='';F.startCar('musique',3);S.argent=5e6},passeRefait:()=>{S.job='';F.startCar('musique',3);S.flags.sale=1},quartier:()=>{S.job='';F.startCar('musique',3);S.milieu=0;delete S.flags.quartierInvest},tragedie:()=>{S.job='';F.startCar('musique',4)},longevite:()=>{S.job='';F.startCar('musique',3);S.debutMusique=20},fusees:()=>{S.argent=2e7;delete S.flags.fusees},luxe:()=>{S.argent=5e7;S.groupe={n:2,val:3e7}},academieEtranger:()=>{S.age=17;S.job='';S.car=null;S.st.foot=70;delete S.flags.academie}};
 Object.assign(S,JSON.parse(snap));const base=JSON.stringify(S);
 for(const k of ks){for(let t=0;t<3;t++){Object.assign(S,JSON.parse(base));setups[k]();const T=G[k];const pp=T.mk();if(T.si&&!T.si(pp)){out.push(k+' si=false');break}const s2=JSON.stringify(S);try{T.t(pp);T.c(pp).forEach(c=>{Object.assign(S,JSON.parse(s2));if(typeof c.t==='function')c.t();if(!c.si||c.si()){const x=c.f();if(typeof x!=='string')out.push(k+' nostr')}})}catch(e){out.push(k+' ERR '+e.message+' '+(e.stack||'').split('\n')[1])}}}
 Object.assign(S,JSON.parse(base));const V=F.ACT.find(a=>a.t==='Partir en vacances');S.argent=20000;out.push('vac '+V.f());const E=F.ACT.find(a=>a.t==='Passer du temps avec tes enfants');out.push('enf '+(E.si()?E.f():'si false'));
 S.eff={};const fa=S.st.famille,am=S.st.amis;F.finAnnee();out.push('decay famille '+fa+'->'+S.st.famille+' amis '+am+'->'+S.st.amis);
 return out});
console.log(r.join('\n'));console.log('errs',errs);await b.close()})();
