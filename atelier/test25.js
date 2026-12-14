const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1400}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
await p.evaluate(()=>{const S=window.__G();S.age=40;S.argent=3e8;S.phase='libre';S.energie=3;S.immo=[{n:'T2 à Lyon (45 m²)',v:215000,c:0,m:0,l:750}];const U=window.__UI();U.vue='immo';window.__R()});
// acheter immeuble lyon, bureaux part-dieu
for(const name of ['Immeuble de 14 logements à Lyon','Immeuble de bureaux à Lyon Part-Dieu']){await p.evaluate(n=>{const U=window.__UI();U.vue='immo';window.__G().phase='libre';window.__R()},name);const btns=await p.$$('[data-b]');for(const bt of btns){const t=await bt.evaluate(e=>e.closest('.offre').innerText);if(t.includes(name)){await bt.click();break}}}
await p.evaluate(()=>{const U=window.__UI();U.vue='immo';window.__G().phase='libre';window.__R()});
for(let i=0;i<4;i++)await p.click('[data-lh="1"]');
await p.screenshot({path:'immo1.png',fullPage:true});
const r=await p.evaluate(()=>{const S=window.__G(),F=window.__F,G=window.__GEN,out=[];
 out.push(S.immo.map(b=>`${b.n}: ${b.occ}/${b.lots} lp=${b.lp} lm=${b.lm} l=${b.l}`).join(' | '));
 for(let y=0;y<3;y++){F.finAnnee();out.push('an '+S.age+': '+S.immo.map(b=>`${b.occ}/${b.lots} l=${b.l}`).join(' | '))}
 // marque
 for(let t=0;t<3;t++){const T=G.grandeMarque,pp=T.mk();if(!T.si(pp)){out.push('marque si false');break}const s2=JSON.stringify(S);T.t(pp);T.c(pp).forEach(c=>{Object.assign(S,JSON.parse(s2));out.push('marque: '+c.f().slice(0,60))});Object.assign(S,JSON.parse(s2))}
 // CFA
 const A=F.ACT.find(a=>a.t==='Ouvrir un CFA');out.push('cfa si '+A.si()+' '+A.f().slice(0,40));for(let t=0;t<6;t++){const T=G.monCFA,pp=T.mk();const s2=JSON.stringify(S);T.t(pp);T.c(pp).forEach(c=>{Object.assign(S,JSON.parse(s2));c.f()});}
 F.finAnnee();F.finAnnee();const cfa=S.actifs.find(a=>a.t==='cfa');out.push('cfa '+JSON.stringify(cfa));
 for(const k of ['encadrement','partenariatBoite','dependance']){const T=G[k];const pp=T.mk();out.push(k+' si '+(T.si?T.si(pp):'-'))}
 out.push(F.budget().map(x=>x[0]+':'+x[1]).join(', '));
 return out});
console.log(r.join('\n'));
// chantier négociation
await p.evaluate(()=>{const U=window.__UI();U.vue='immo';U.res='';window.__G().phase='libre';window.__G().energie=3;window.__R()});
await p.click('[data-cs="1"]');await p.screenshot({path:'immo2.png'});await p.click('[data-ng="0"]');
const r2=await p.evaluate(()=>{const S=window.__G(),F=window.__F;const o=[JSON.stringify(S.chantiers)];F.finAnnee();F.finAnnee();F.finAnnee();o.push(JSON.stringify(S.chantiers)+' immo:'+S.immo.map(b=>b.n).join(','));o.push(S.jalons.slice(-4).map(j=>j.t).join(' / '));return o});
console.log(r2.join('\n'));console.log('errs',errs);await b.close()})();
