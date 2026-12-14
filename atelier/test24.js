const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:430,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/dbg.html');
await p.fill('#pr','Mehdi');await p.fill('#nf','Koumba');await p.click('[data-v="m"]');await p.click('button[type=submit]');
const r=await p.evaluate(()=>{const S=window.__G(),F=window.__F,out=[];S.age=58;S.argent=1.5e11;S.kids=[{p:'Lina',g:'f',an:58-31,rel:60,inv:2,dest:'avocat'},{p:'Sara',g:'f',an:58-27,rel:55,inv:2,dest:'medecin'}];
 for(let i=0;i<10;i++)F.finAnnee();out.push('age '+S.age+' '+S.kids.map(k=>k.p+'('+F.ageK(k)+') fec='+k.fecond+' ptits='+JSON.stringify(k.ptits.map(x=>x.p+':'+(S.age-x.an)))).join(' | '));
 out.push(S.jalons.filter(j=>/Naissance/.test(j.t)).map(j=>j.t).join(' / '));
 const su=F.succession();const idx=su.parts.findIndex(x=>x.k.ptits.length);F.continuerAvec(Math.max(0,idx));{const S=window.__G();out.push('NOUVELLE VIE '+S.prenom+' '+S.age+' ans, kids '+JSON.stringify(S.kids.map(k=>k.p+':'+F.ageK(k)+':'+(k.dest||'')))+' part '+(S.part&&S.part.nom)+' argent '+Math.round(S.argent/1e9)+'Md')}
 return out});
console.log(r.join('\n'));await p.screenshot({path:'lignee.png'});console.log('errs',errs);await b.close()})();
