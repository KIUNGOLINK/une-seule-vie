import re
f='une-seule-vie.html';t=open(f).read();C=open('cine.js').read()
C=C.replace("function cineSVG(type){","function cineSVG(type,sub){")
C=C.replace("<rect class=\"barre-b\" y=\"${H-26}\" width=\"${W}\" height=\"26\" fill=\"#000\"/></svg></div>`}","<rect class=\"barre-b\" y=\"${H-26}\" width=\"${W}\" height=\"26\" fill=\"#000\"/></svg>${sub?sousTitre(sub):''}</div>`}")
assert "${sub?sousTitre(sub):''}" in C
RISK=r"""
/* ---------- choix risqués : prison ou morgue ---------- */
Object.assign(GEN,{
 bagarre:{a:[16,55],mk:()=>({}),chrono:5,def:0,t:()=>'3 h du matin, devant la boîte. Un type bouscule ton ami, le ton monte, et il sort un couteau.',c:()=>[{t:'Riposter',f:()=>{CINE='boite';if(ch(.12)){S.st.sante=0;S.cause='un coup de couteau, devant une boîte de nuit';return 'Tout va très vite. Trop vite.'}if(ch(.4)){CINE='police';m({sante:-10});prison(1);return 'La police arrive. Coups et blessures : un an ferme.'}m({sante:-15,reput:5});return 'Tu le désarmes. Tu repars avec une entaille au bras et une histoire que tu raconteras toute ta vie.'}},{t:'Partir en courant',f:()=>{m({amis:-3});return 'Tu cours sans te retourner. Ton ami t\'en veut un peu, mais vous êtes vivants.'}},{t:'Appeler la sécurité',f:()=>{CINE='boite';m({reput:2});return 'Les videurs maîtrisent le type. La soirée est finie, mais personne n\'est blessé.'}}]},
 alcool:{a:[18,75],mk:()=>({}),si:()=>(S.autos||[]).length>0,t:()=>'Fin de soirée. Tu as bu quatre verres. Ta voiture est garée juste devant.',c:()=>[{t:'Prendre le volant quand même',f:()=>{const r=R();if(r<.05){CINE='accident';S.st.sante=0;S.cause='un accident de la route, en état d\'ivresse';return 'Un virage, un arbre.'}if(r<.13){CINE='police';prison(3);jal(`Accident mortel en état d'ivresse à ${S.age} ans`);return 'Tu percutes une voiture. Le conducteur ne s\'en sort pas. Trois ans ferme.'}if(r<.35){CINE='police';m({argent:-1500,moral:-8});return 'Contrôle d\'alcoolémie. Permis suspendu, 1 500 € d\'amende.'}return 'Tu rentres. Le lendemain, tu as honte, et tu as eu de la chance.'}},{t:'Rentrer en VTC',f:()=>{m({argent:-40});return '40 €. Le prix le moins cher de ta vie.'}},{t:'Dormir chez un ami',f:()=>{m({amis:3});return 'Un canapé, un café le matin. Parfait.'}}]},
 braquage:{a:[16,45],mk:()=>({x:pick([60000,120000,250000])}),si:()=>S.milieu<2||S.flags.casier||S.flags.guet||S.job==='rue',t:p=>`Une vieille connaissance prépare le braquage d'une bijouterie. Ta part : ${eur(p.x)}.`,c:p=>[{t:'En être',f:()=>{const r=R();if(r<.3){m({argent:p.x,moral:6});S.flags.casier=S.flags.casier||0;jal(`Braquage réussi à ${S.age} ans`);return 'Quatre minutes. Personne n\'est blessé. Tu ne dors plus tranquille.'}if(r<.82){CINE='police';const ans=6;prison(ans);return 'Les caméras, l\'ADN, la voiture repérée. Six ans ferme.'}CINE='police';S.st.sante=0;S.cause='une fusillade avec la police lors d\'un braquage';return 'Les sirènes. Les cris. Puis plus rien.'}},{t:'Refuser',f:()=>{m({discipline:4});return 'Trois semaines plus tard, tu lis dans le journal qu\'ils sont tous tombés.'}}]},
 course:{a:[18,40],mk:()=>({}),si:()=>(S.autos||[]).length>0,chrono:6,def:0,t:()=>'Rodéo de nuit sur une zone industrielle : 2 000 € pour le gagnant de la course.',c:()=>[{t:'Faire la course',f:()=>{const r=R();if(r<.06){CINE='accident';S.st.sante=0;S.cause='un accident lors d\'une course de rue';return 'À 200 km/h, le moindre écart ne pardonne pas.'}if(r<.2){CINE='accident';m({sante:-35});return 'Sortie de route. Ta voiture est détruite, tu passes un mois à l\'hôpital.'}if(r<.35){CINE='police';m({argent:-3000});return 'La police boucle la zone. Garde à vue, voiture saisie, amende.'}m({argent:2000,reput:4});return 'Tu gagnes. L\'adrénaline met des heures à redescendre.'}},{t:'Regarder seulement',f:()=>'Tu regardes. C\'est déjà beaucoup trop.'}]},
 vol:{a:[12,25],mk:()=>({}),t:()=>'Dans un grand magasin, tes potes glissent des articles dans leurs poches. Ils te regardent.',c:()=>[{t:'Faire pareil',f:()=>{if(ch(.3)){CINE='police';m({famille:-8,moral:-6});if(S.age>=18){S.flags.casier=1;jal(`Condamné${e()} pour vol à ${S.age} ans`)}return 'Le vigile t\'attrape à la sortie. Police, parents, et la honte.'}m({moral:2});return 'Ça passe. Tu ne te sens pas mieux pour autant.'}},{t:'Refuser',f:()=>{m({amis:-3,discipline:3});return 'On te traite de lâche. Tu t\'en fiches.'}}]},
 dette:{a:[16,60],mk:()=>({x:pick([3000,8000,15000])}),si:()=>(S.flags.paris||0)>=2||S.flags.fume===2,t:p=>`Tu dois ${eur(p.x)} à des gens qui ne plaisantent pas. Ils t'attendent en bas de chez toi.`,c:p=>[{t:'Payer',si:()=>S.argent>=p.x,f:()=>{m({argent:-p.x});return 'Tu paies tout. Ils disparaissent. Pour l\'instant.'}},{t:'Fuir dans une autre ville',f:()=>{m({amis:-10,famille:-6,moral:-8});S.argent-=Math.min(2000,Math.max(0,S.argent));return 'Tu pars la nuit même. Tu changes de numéro.'}},{t:'Les ignorer',f:()=>{if(ch(.2)){S.st.sante=0;S.cause='un règlement de comptes pour une dette';return 'Ils ne t\'ont pas attendu longtemps.'}m({sante:-30});return 'Ils te font comprendre. Hôpital, côtes cassées.'}}]},
});
"""
START=r"""
/* ---------- point de départ et cadeau des 18 ans ---------- */
VILLES.push(['Neuilly-sur-Seine',[.02,.28,.7]],['Versailles',[.08,.42,.5]],['Aix-en-Provence',[.15,.5,.35]],['Annecy',[.1,.5,.4]],['Rennes',[.22,.6,.18]],['Montpellier',[.3,.55,.15]],['Angers',[.25,.6,.15]],['Lille, Vieux-Lille',[.12,.48,.4]]);
SC.push({id:'cadeau18',a:[18,18],u:1,prio:1,si:()=>S.milieu>=1,t:()=>S.milieu===2?'Pour tes 18 ans, tes parents te font asseoir dans le salon. « On a prévu quelque chose pour toi. »':'Pour tes 18 ans, tes parents ont mis un peu de côté pour toi.',
 get c(){return S.milieu===2?[{t:'Un studio à ton nom',f:()=>{S.immo=S.immo||[];S.immo.push({n:'Studio offert par tes parents',v:180000,c:0,m:0,l:650,hab:1});jal(`Studio offert pour tes 18 ans`);m({moral:12});return 'Les clés d\'un studio de 25 m². À 18 ans, tu es propriétaire.'}},{t:'Un capital de 50 000 €',f:()=>{m({argent:50000,moral:10});return 'Un virement de 50 000 €. À toi d\'en faire quelque chose.'}},{t:'Une Tesla neuve',f:()=>{S.autos=S.autos||[];S.autos.push({n:'Tesla Model 3',v:40000,k:coutAuto(40000)});S.flags.premiereAuto=1;m({moral:12,reput:4});jal(`Tesla offerte pour tes 18 ans`);return 'Une Tesla blanche avec un nœud rouge sur le capot.'}}]:[{t:'Le permis et une Clio d\'occasion',f:()=>{S.autos=S.autos||[];S.autos.push({n:'Clio d\'occasion',v:9000,k:coutAuto(9000)});S.flags.premiereAuto=1;m({moral:10});return 'Tes parents ont payé le permis et une petite Clio. La liberté.'}},{t:'5 000 € pour démarrer',f:()=>{m({argent:5000,moral:6});return 'Une enveloppe et un conseil : « Ne fais pas de bêtises. »'}}]}});
"""
def rep(a,b):
    global t
    n=t.count(a);assert n==1,(n,a[:90]);t=t.replace(a,b)
rep("/* ---------- moteur ---------- */",C+RISK+START+"\n/* ---------- moteur ---------- */")
# CSS
rep("@media(prefers-reduced-motion:reduce)",""".cine{position:relative;margin:-6px 0 14px;border-radius:10px;overflow:hidden;background:#000}
.cine svg{display:block;width:100%;height:auto}
.soustitre{position:absolute;left:0;right:0;bottom:3%;margin:0;text-align:center;color:#fff;font-weight:600;font-size:clamp(12px,2.6vw,16px);line-height:1.3;text-shadow:0 1px 2px #000,0 0 8px #000;padding:0 10%}
.camera{animation:camera 7s ease-out forwards}
@keyframes camera{from{transform:scale(1.1)}to{transform:scale(1)}}
.avance{animation:avance 7s ease-out forwards}
@keyframes avance{from{transform:scale(1.1) translateY(8px)}to{transform:scale(1)}}
.barre-h{animation:barreh .7s ease-out}@keyframes barreh{from{transform:translateY(-26px)}}
.barre-b{animation:barreb .7s ease-out}@keyframes barreb{from{transform:translateY(26px)}}
.neon{animation:neon 3.2s infinite}@keyframes neon{0%,17%,23%,100%{opacity:1}20%{opacity:.35}}
.faisceau{animation:fx 4s ease-in-out infinite alternate}.faisceau2{animation:fx 5s ease-in-out infinite alternate-reverse}
@keyframes fx{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.gyro-r{animation:gr .8s steps(1) infinite}.gyro-b{animation:gb .8s steps(1) infinite}
@keyframes gr{0%{opacity:1}50%{opacity:.2}}@keyframes gb{0%{opacity:.2}50%{opacity:1}}
.flash-r{animation:fr .8s steps(1) infinite}.flash-b{animation:fb .8s steps(1) infinite}
@keyframes fr{0%{opacity:.18}50%{opacity:0}}@keyframes fb{0%{opacity:0}50%{opacity:.18}}
.flashp{animation:flashp 1.7s steps(1) infinite}@keyframes flashp{0%{opacity:1;fill:#fff}40%{opacity:.6}}
.boum{transform-box:fill-box;transform-origin:center;animation:boum 1.1s ease-out infinite alternate}
@keyframes boum{from{transform:scale(.8);opacity:.75}to{transform:scale(1.12);opacity:1}}
.etincelle{animation:etin 1s ease-out infinite}@keyframes etin{to{transform:translate(var(--dx),var(--dy));opacity:0}}
@media(prefers-reduced-motion:reduce)""")
# déclencheurs
rep("function prison(ans){","function prison(ans){CINE=CINE||'police';")
rep("function mariage(cout){","function mariage(cout){CINE='mariage';")
rep("function startCar(id,r=0,club){","function startCar(id,r=0,club){{const ca=CAR[id].cat;CINE=ca==='sport'&&r>=1?'stade':ca==='nuit'?'boite':ca==='scene'&&r>=1?'scene':CINE}")
rep("const lb=titreR(S.car.id,nr)+(cb?` (${cb})`:'');if(monte)","const lb=titreR(S.car.id,nr)+(cb?` (${cb})`:'');if(monte){const ca=c.cat;CINE=ca==='sport'?'stade':ca==='scene'?'scene':ca==='nuit'?'boite':(ca==='bureau'||ca==='boite')&&nr>=3?'luxe':CINE}if(monte)")
rep("{cat:'Vie perso',t:'Faire la fête',s:'Amis +, moral +',si:()=>S.age>=14&&S.st.sante>15,f:()=>{","{cat:'Vie perso',t:'Faire la fête',s:'Amis +, moral +',si:()=>S.age>=14&&S.st.sante>15,f:()=>{CINE='boite';")
rep("D=[];const lb=ty","CINE=null;D=[];const lb=ty")
rep("UI.msg={t:lb,txt,d:D};","UI.msg={t:lb,txt,d:D,cine:CINE};")
rep("const txt=c.f();if(!s.gen)S.vus[S.scene]=S.age;S.res={txt,d:D,choix:lab(c)};","CINE=null;const txt=c.f();if(s.gen&&S.gp&&S.gp[S.scene]&&S.gp[S.scene].k==='selection'&&/Champions|trophée|Ballon|Marseillaise|maillot bleu/.test(txt))CINE=CINE||'stade';if(S.scene==='accident'&&/hôpital|bruit/.test(txt))CINE='accident';if(S.scene==='infarctus'||/^g/.test(S.scene)&&/SAMU|urgences/.test(txt))CINE=CINE||null;if(!s.gen)S.vus[S.scene]=S.age;S.res={txt,d:D,choix:lab(c),cine:CINE};")
# rendu
rep("const jl1=S.res.d.find","const cin=S.res.cine||(S.res.d.some(x=>x.k==='argent'&&x.v>=100000)?'luxe':null);const jl1=S.res.d.find")
t=t.replace("E.innerHTML=`<div class=\"card\">${ban}${head}","E.innerHTML=`<div class=\"card\">${cin?cineSVG(cin,S.res.txt):''}${ban}${head}",1)
assert "cineSVG(cin,S.res.txt)" in t
rep("function msgBox(){if(!UI.msg)return '';return `<div class=\"msg\">","function msgBox(){if(!UI.msg)return '';return `${UI.msg.cine?cineSVG(UI.msg.cine,UI.msg.txt):''}<div class=\"msg\">")
rep("<p class=\"fini\">C'est fini</p>","${cineSVG(/couteau|fusillade|accident|règlement|infarctus|braquage|course/.test(S.cause||'')?'morgue':'adieu','')}<p class=\"fini\">${/couteau|fusillade|accident|règlement|braquage|course/.test(S.cause||'')?'À la morgue':'C\\'est fini'}</p>")
# point de départ à la création
rep("<div class=\"champ\"><span>Attiré","<div class=\"champ\"><span>Point de départ</span><div class=\"seg\">${[['hasard','Au hasard'],['0','Famille modeste'],['1','Classe moyenne'],['2','Famille aisée']].map(([k,l])=>`<button type=\"button\" data-k=\"depart\" data-v=\"${k}\" aria-pressed=\"${(C.depart||'hasard')===k}\">${l}</button>`).join('')}</div></div>\n  <div class=\"champ\"><span>Attiré")
rep("nouvelleVie({prenom:p[0].toUpperCase()+p.slice(1),nom:C.nom.trim(),genre:C.genre,","nouvelleVie({depart:C.depart||'hasard',prenom:p[0].toUpperCase()+p.slice(1),nom:C.nom.trim(),genre:C.genre,")
rep("  const v=pick(VILLES);let x=R(),mil=0;while(mil<2&&x>v[1][mil]){x-=v[1][mil];mil++}","  let v=pick(VILLES),x=R(),mil=0;while(mil<2&&x>v[1][mil]){x-=v[1][mil];mil++}\n  if(c.depart&&c.depart!=='hasard'){mil=+c.depart;const tot=VILLES.reduce((a,w)=>a+w[1][mil],0);let r=R()*tot;for(const w of VILLES){r-=w[1][mil];if(r<=0){v=w;break}}}")
open(f,'w').write(t);print('ok')
