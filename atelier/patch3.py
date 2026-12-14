import re
f='une-seule-vie.html';t=open(f).read();A=open('avatar.js').read()
def rep(a,b,src=None):
    global t
    n=t.count(a);assert n==1,(n,a[:90]);t=t.replace(a,b)
# destin : effets dans le choix, pas dans l'affichage
old="if(p.type==='destin'){const d=destinEnfant(k);const D2=DESTINS.find(x=>x[0]===d);const lib=d==='galere'||d==='reseau'?`${sonFils(k)} ${k.p} est ${D2[1]}`:`${sonFils(k)} ${k.p} devient ${fem(k,D2[1])}`;jal(`${lib} (tu as ${S.age} ans)`);m({moral:D2[2]*3,famille:D2[2]});return [{t:'Le prendre comme il vient',f:()=>d==='galere'||d==='reseau'?'Tu te demandes ce que tu aurais pu faire autrement.':'Tu ne le dis pas assez, mais tu es fier'+e()+'.'}]}"
assert A.count(old)==1
A=A.replace(old,"if(p.type==='destin')return [{t:()=>`Voir ce que ${k.p} est devenu${k.g==='f'?'e':''}`,f:()=>{const d=destinEnfant(k);const D2=DESTINS.find(x=>x[0]===d);const lib=d==='galere'||d==='reseau'?`${sonFils(k)} ${k.p} est ${D2[1]}`:`${sonFils(k)} ${k.p} devient ${fem(k,D2[1])}`;S.jalons.push({age:S.age,t:lib});D.push({k:'jalon',t:lib});m({moral:D2[2]*3,famille:D2[2]});return lib+'. '+(d==='galere'||d==='reseau'?'Tu te demandes ce que tu aurais pu faire autrement.':'Tu ne le dis pas assez, mais tu es fier'+e()+'.')}}];")
# 1. avatar + modules
i=t.index('function avatarSVG(L){');j=t.index('const looks=');j=t.index('\n',j)+1
t=t[:i]+A+'\n'+t[j:]
# 2. CSS
rep(".crea .apercu .avbig{width:200px;height:200px;border-radius:50%;overflow:hidden;background:var(--band);margin:0 auto 8px}",".crea .apercu .avbig{width:200px;height:360px;border-radius:14px;overflow:hidden;background:var(--band);margin:0 auto 8px;padding:10px 0}\n.avfull{background:var(--band);border-radius:14px;padding:10px 0;height:380px;position:sticky;top:12px}\n.avfull svg,.avbig svg{width:100%;height:100%}\n.perso{display:grid;grid-template-columns:200px minmax(0,1fr);gap:20px;align-items:start}\n@media(max-width:600px){.perso{grid-template-columns:1fr}.avfull{position:static;height:300px;max-width:200px;margin:0 auto}}")
rep(".crea .apercu .avbig{width:150px;height:150px}",".crea .apercu .avbig{width:160px;height:290px}")
# 3. création
rep("if(!C)C={prenom:'',nom:'',genre:R()<.5?'f':'m',peau:rint(0,5),style:pick(['court','boucles','afro','long','tresses']),couleur:rint(0,2),barbe:false,err:''};",
 "if(!C)C={prenom:'',nom:'',genre:R()<.5?'f':'m',peau:rint(0,5),style:pick(['court','boucles','afro','long','tresses']),couleur:rint(0,2),barbe:false,yeux:0,corp:1,lunettes:false,boucles:false,err:''};")
rep("const prev={peau:C.peau,style:C.style,couleur:C.couleur,barbe:C.barbe,genre:C.genre,age:26,moral:70,sante:80,tenue:['#2c3e66','chemise']};",
 "const prev={peau:C.peau,style:C.style,couleur:C.couleur,barbe:C.barbe,yeux:C.yeux,corp:C.corp,lunettes:C.lunettes,boucles:C.boucles,genre:C.genre,age:26,moral:70,sante:80,tenue:['#2c3e66','chemise'],chaussures:'#f5f5f5'};")
rep("const svgBig=avatarSVG(prev),svgBebe","const svgBig=corpsSVG(prev),svgBebe")
rep("<span class=\"vide\" style=\"font-size:14px\">À 26 ans, si tout va bien</span>","<span class=\"vide\" style=\"font-size:14px\">À 26 ans, si tout va bien. Ton corps évoluera avec ta vie.</span>")
rep("  ${C.genre==='m'?`<div class=\"champ\"><span>Barbe à l'âge adulte</span>",
 """  <div class="champ"><span>Couleur des yeux</span><div class="seg">${YEUX.map((c,i)=>`<button type="button" class="sw" style="background:${c}" data-k="yeux" data-v="${i}" aria-pressed="${C.yeux===i}" aria-label="Yeux ${i+1}"></button>`).join('')}</div></div>
  <div class="champ"><span>Silhouette</span><div class="seg">${[['0','Mince'],['1','Normale'],['2','Costaud'+(C.genre==='f'?'e':'')]].map(([k,l])=>`<button type="button" data-k="corp" data-v="${k}" aria-pressed="${C.corp===+k}">${l}</button>`).join('')}</div></div>
  <div class="champ"><span>Accessoires</span><div class="seg"><button type="button" data-k="lunettes" data-v="${C.lunettes?0:1}" aria-pressed="${C.lunettes}">Lunettes</button><button type="button" data-k="boucles" data-v="${C.boucles?0:1}" aria-pressed="${C.boucles}">Boucles d'oreilles</button></div></div>
  ${C.genre==='m'?`<div class="champ"><span>Barbe à l'âge adulte</span>""")
rep("C[k]=k==='peau'||k==='couleur'?+v:k==='barbe'?v==='1':v;","C[k]=k==='peau'||k==='couleur'||k==='yeux'||k==='corp'?+v:k==='barbe'||k==='lunettes'||k==='boucles'?v==='1':v;")
rep("couleur:C.couleur,barbe:C.barbe,attirance:","couleur:C.couleur,barbe:C.barbe,yeux:C.yeux,corp:C.corp,lunettes:C.lunettes,boucles:C.boucles,attirance:")
rep("look:{peau:c.peau,style:c.style,couleur:c.couleur,barbe:c.barbe}","look:{peau:c.peau,style:c.style,couleur:c.couleur,barbe:c.barbe,yeux:c.yeux||0,corp:c.corp??1,lunettes:!!c.lunettes,boucles:!!c.boucles},kids:[],biens:[],porte:{}")
# 5. budget
rep(" const vo=(S.autos||[]).reduce((a,x)=>a+x.k,0);if(vo)B.push(['Voitures (assurance, entretien, carburant)',-vo]);",
 " const vo=(S.autos||[]).reduce((a,x)=>a+x.k,0);if(vo)B.push(['Voitures (assurance, entretien, carburant)',-vo]);\n const bc=(S.biens||[]).reduce((a,x)=>a+(x.cout||0),0);if(bc)B.push(['Entretien (jet, yacht, moto…)',-bc]);\n const ke=coutEnfants();if(ke)B.push([S.flags.sansGarde?'Pension alimentaire':`Enfants (${(S.kids||[]).length})`,-ke]);const al=allocs();if(al)B.push(['Allocations familiales',al]);")
rep("const md=Object.values(S.mods).reduce((a,v)=>a+v,0);","const md=Object.entries(S.mods).filter(([k])=>!k.startsWith('enfant')).reduce((a,[,v])=>a+v,0);")
rep("+(S.autos||[]).reduce((a,x)=>","+(S.biens||[]).reduce((a,x)=>a+x.v,0)+(S.autos||[]).reduce((a,x)=>")
# 7. fin d'année
rep("\n  S.eff={};","\n  for(const x of S.biens||[])x.v=Math.round(x.v*x.k);\n  for(const k of S.kids||[]){if(ageK(k)<18&&!S.eff.kids)k.rel=Math.max(0,k.rel-5);k.rel=Math.min(100,k.rel)}\n  if(S.look){if(S.eff.sport)S.poids=Math.max(-.8,(S.poids||0)-.15);else if(S.age>25)S.poids=Math.min(1.3,(S.poids||0)+.08)}\n  S.eff={};")
# 8. énergie avec jeunes enfants
rep("S.energie=S.age<12?2:S.st.discipline>=65?4:3;S.emax=S.energie;","S.energie=S.age<12?2:S.st.discipline>=65?4:3;if((S.kids||[]).some(k=>ageK(k)<6))S.energie=Math.max(1,S.energie-1);S.emax=S.energie;")
rep("'Plus d\\'actions cette année (l\\'argent, lui, reste disponible)'}</div>","'Plus d\\'actions cette année (l\\'argent, lui, reste disponible)'}${(S.kids||[]).some(k=>ageK(k)<6)?' · enfant en bas âge : une action en moins':''}</div>")
# 9. actions
i=t.index(" {cat:'Vie perso',t:'Avoir un enfant',");j=t.index('\n',i)
t=t[:i]+""" {cat:'Vie perso',t:'Avoir un enfant',s:()=>`${(S.kids||[]).length?(S.kids.length+' déjà · '):''}environ 500 € par mois chacun`,si:()=>S.flags.couple&&S.age>=18&&S.age<=45&&(S.kids||[]).length<8,f:()=>{if(ch(S.age>38?.35:.65)){const n=naitre();let x=`${n} naît un matin de ${pick(['mai','janvier','septembre','décembre'])}. Tu ne dormiras plus jamais pareil.`;let lb=`Naissance ${/^[AEIOUYÉÈÂÎaeiouy]/.test(n)?'d\\'':'de '}${n}`;if(ch(.03)){const n2=naitre();x=`Des jumeaux ! ${n} et ${n2}. Tout est multiplié par deux, à commencer par la fatigue.`;lb=`Naissance des jumeaux ${n} et ${n2}`}m({moral:12,famille:10});jal(`${lb} à ${S.age} ans`);return x}m({moral:-5});return 'Ça ne vient pas cette année. Vous continuez d\\'essayer.'}},
 {cat:'Vie perso',t:()=>(S.kids||[]).length>1?'Passer du temps avec tes enfants':`Passer du temps avec ${S.kids[0].p}`,s:'Relation +, une action',si:()=>(S.kids||[]).some(k=>ageK(k)<30),f:()=>{S.eff=S.eff||{};S.eff.kids=1;for(const k of S.kids)k.rel=Math.min(100,k.rel+12);m({famille:6,moral:4});return pick(['Un dimanche au parc, des glaces, des fous rires.','Tu fais les devoirs, tu racontes des histoires, tu écoutes.','Un week-end rien que vous. Ils s\\'en souviendront.'])}},
 {cat:'Style',pr:1,t:'Ton personnage',s:'Garde-robe, montres, bijoux',si:()=>S.age>=6,gratuit:1,vue:'perso'},
 {cat:'Style',t:'Boutique',s:'Montres, mode, bijoux, matériel, prestige',si:()=>S.age>=12&&S.job!=='prison',gratuit:1,vue:'boutique'},"""+t[j:]
rep("c:[{t:'Le garder',f:()=>{S.flags.enfant=1;S.enfants=(S.enfants||0)+1;S.mods.enfant=-400;m({moral:15,famille:10});jal(`Parent à ${S.age} ans`);","c:[{t:'Le garder',f:()=>{const n=naitre();m({moral:15,famille:10});jal(`Naissance ${/^[AEIOUYÉÈÂÎaeiouy]/.test(n)?'d\\'':'de '}${n} à ${S.age} ans`);")
# 11. planifier
rep("const n=S.age<6?1:S.age<26?2:ch(.5)?2:1;const L=SC.filter(dispo);const out=L.filter(s=>s.prio).map(s=>s.id);if(S.job==='car')out.unshift(genCar());",
 "const n=S.age<6?1:S.age<26?2:ch(.5)?2:1;const L=SC.filter(dispo);const out=L.filter(s=>s.prio).map(s=>s.id);if(S.job==='car')out.unshift(genCar());if((S.kids||[]).length&&ch(.55)){const gk=genKid();if(gk)out.push(gk)}")
# 12. fin : succession
rep("<ol>${t}</ol><div class=\"actions\"><button class=\"btn\" id=\"cp\">","<ol>${t}</ol>${successionHTML()}<div class=\"actions\"><button class=\"btn\" id=\"cp\">")
rep("    $('nv').onclick=()=>{ARCH.unshift(","    E.querySelectorAll('[data-hk]').forEach(b=>b.onclick=()=>continuerAvec(+b.dataset.hk));\n    $('nv').onclick=()=>{ARCH.unshift(")
# 13. en-tête
rep("${S.age>=18&&salaire()>0?' · '+eur(salaire())+'/mois':''}`;","${S.age>=18&&salaire()>0?' · '+eur(salaire())+'/mois':''}${(S.kids||[]).length?` · ${S.kids.length} enfant${S.kids.length>1?'s':''}`:''}${(S.lignee||[]).length?` · génération ${S.lignee.length+1}`:''}`;")
# 14. routes
rep("if(v==='logement'){rendreLogement(E);return}","if(v==='logement'){rendreLogement(E);return}if(v==='perso'){rendrePerso(E);return}if(v==='boutique'){rendreBoutique(E);return}")
# 15. bonus matériel
rep("const chancePromo=()=>{const c=CAR[S.car.id];return Math.max(.06,Math.min(.92,.5+","const chancePromo=()=>{const c=CAR[S.car.id];return Math.max(.06,Math.min(.92,(S.car.id==='musique'&&aMat('studio')||S.car.id==='influence'&&aMat('camera')?.12:0)+.5+")
rep("m({foot:Math.round(3+Math.min(5,s)+S.st.discipline/50),sante:3});","m({foot:Math.round(3+Math.min(5,s)+S.st.discipline/50+(aMat('gym')?2:0)),sante:3});")
# 16. migration
rep("S.bourse=S.bourse||0;S.immo=S.immo||[];S.v=3}","S.bourse=S.bourse||0;S.immo=S.immo||[];S.biens=S.biens||[];S.porte=S.porte||{};if(S.enfants&&!S.kids){S.kids=[];for(let i=0;i<S.enfants;i++){const g2=ch(.5)?'f':'m';S.kids.push({p:pick(g2==='f'?PF:PM),g:g2,an:Math.max(18,S.age-rint(1,15)),rel:60,inv:0})}}S.kids=S.kids||[];for(const k in S.mods)if(k.startsWith('enfant'))delete S.mods[k];S.v=3}")
# 17. vol de montre
rep("function genKid(){","""Object.assign(GEN,{arrache:{a:[16,90],mk:()=>({}),si:()=>{const P=porte();return P.montre&&P.montre.v>=5000},t:()=>`En sortant d'un restaurant, deux hommes en scooter ralentissent à ta hauteur. Ils regardent ta ${porte().montre.n}.`,
 c:()=>[{t:'La retirer et la donner',f:()=>{const i=S.porte.montre;const b=vendreBien(i);S.argent-=Math.round(b.v);m({moral:-10});jal(`${b.n} volée à ${S.age} ans`);return 'Dix secondes. Ils repartent. Toi, tu trembles encore une heure après.'}},
  {t:'Résister',f:()=>{if(ch(.4)){m({moral:4,reput:3});return 'Des passants interviennent. Ils s\\'enfuient sans rien.'}const i=S.porte.montre;const b=vendreBien(i);S.argent-=Math.round(b.v);m({sante:-25,moral:-12});jal(`Agressé${e()} pour ta ${b.n} à ${S.age} ans`);return 'Un coup, puis un autre. Ils partent avec la montre. Tu passes la nuit aux urgences.'}}]}});
function genKid(){""")
# 18. garde après séparation
rep("function finCouple(veuf){","function finCouple(veuf){if(!veuf&&S.flags.couple&&mineurs().length&&!S.flags.sansGarde){S.flags.sansGarde=ch(.5);if(S.flags.sansGarde)S.jalons.push({age:S.age,t:`Garde des enfants confiée à l'autre parent à ${S.age} ans`})}")
open(f,'w').write(t);print('ok')
