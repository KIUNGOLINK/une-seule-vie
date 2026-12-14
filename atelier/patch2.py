f='une-seule-vie.html';t=open(f).read()
def rep(a,b):
    global t
    n=t.count(a);assert n==1,(n,a[:90]);t=t.replace(a,b)
CLUBS=r"""
const villeCourte=()=>S.ville.startsWith('un ')?'Guéret':S.ville.split(',')[0].replace(/ \d+e$/,'');
const CLUBS={foot:[[()=>'US '+villeCourte(),'FC Martigues','Stade briochin','US Créteil'],['Red Star','FC Versailles','Le Mans FC','US Orléans'],['AS Saint-Étienne','Stade de Reims','FC Metz','Girondins de Bordeaux'],['Olympique de Marseille','Olympique lyonnais','RC Lens','AS Monaco','LOSC Lille','Stade rennais'],['Real Madrid','FC Barcelone','Manchester City','Bayern Munich','Liverpool','Inter Milan','Paris Saint-Germain','Arsenal'],['Real Madrid','FC Barcelone','Paris Saint-Germain','Manchester City']],
 footF:[[()=>'FC '+villeCourte(),'Le Havre AC','RC Strasbourg'],['Stade de Reims','Montpellier HSC','En Avant Guingamp'],['Paris FC','FC Fleury 91','Dijon FCO','Montpellier HSC'],['OL Lyonnes','Paris Saint-Germain','Paris FC'],['FC Barcelone','Chelsea','Arsenal','Real Madrid','Bayern Munich'],['FC Barcelone','OL Lyonnes','Chelsea','Arsenal']],
 basket:[['Saint-Chamond','Rouen Métropole','Aix-Maurienne'],['Vichy-Clermont','Antibes','Fos-sur-Mer'],['ASVEL','AS Monaco','Paris Basketball','JL Bourg'],['Real Madrid','Fenerbahçe','Panathinaïkos','FC Barcelone'],['Miami Heat','Los Angeles Lakers','Boston Celtics','San Antonio Spurs','Golden State Warriors','New York Knicks'],['Miami Heat','Los Angeles Lakers','Golden State Warriors','Boston Celtics']],
 basketF:[['Toulouse','Charnay','Le Havre'],['Bourges','Basket Landes','ASVEL Féminin'],['Fenerbahçe','Valence','Bourges'],['Las Vegas Aces','New York Liberty','Seattle Storm','Minnesota Lynx'],['Las Vegas Aces','New York Liberty'],['Las Vegas Aces','New York Liberty']]};
function clubPour(id,r){if(id!=='foot'&&id!=='basket')return null;const L=CLUBS[id+(S.genre==='f'?'F':'')][r];let c;for(let i=0;i<5;i++){c=pick(L);if(typeof c==='function')c=c();if(!S.car||c!==S.car.club)break}return c}
const sportNom=()=>({foot:'football',basket:'basket',boxe:'boxe'})[S.sportType||'foot'];
const SEUILS=[0,45,60,72,82,90];
"""
rep("function startCar(id,r=0){S.job='car';S.car={id,r,depuis:S.age,parts:1};if(CAR[id].cat==='crime')S.flags.sale=1;S.jalons.push({age:S.age,t:`${titreR(id,r)} à ${S.age} ans`});D.push({k:'jalon',t:titreR(id,r)})}",
 CLUBS+"function startCar(id,r=0,club){S.job='car';S.car={id,r,depuis:S.age,parts:1,club:club||clubPour(id,r)};if(CAR[id].cat==='crime')S.flags.sale=1;const lb=titreR(id,r)+(S.car.club?` (${S.car.club})`:'');S.jalons.push({age:S.age,t:`${lb} à ${S.age} ans`});D.push({k:'jalon',t:lb})}")
rep("function setRang(nr){const c=CAR[S.car.id];nr=Math.max(0,Math.min(c.r.length-1,nr));if(nr===S.car.r)return;const monte=nr>S.car.r;S.car.r=nr;S.car.depuis=S.age;S.car.bonus=0;if(monte)jal(`${titreR(S.car.id,nr)} à ${S.age} ans`);else D.push({k:'jalon',t:'Retour à : '+titreR(S.car.id,nr)})}",
 "function setRang(nr,club){const c=CAR[S.car.id];nr=Math.max(0,Math.min(c.r.length-1,nr));if(nr===S.car.r)return;const monte=nr>S.car.r;S.car.r=nr;S.car.depuis=S.age;S.car.bonus=0;const cb=club||clubPour(S.car.id,nr);if(cb)S.car.club=cb;const lb=titreR(S.car.id,nr)+(cb?` (${cb})`:'');if(monte)jal(`${lb} à ${S.age} ans`);else{S.jalons.push({age:S.age,t:`Redescendu${e()} : ${lb} à ${S.age} ans`});D.push({k:'jalon',t:'Retour à : '+lb})}}")
rep("const jl=j=>j==='car'?titreR(S.car.id,S.car.r):","const jl=j=>j==='car'?titreR(S.car.id,S.car.r)+(S.car.club?' · '+S.car.club:''):")
# genCar : clubs dans les propositions
rep("S.gp['g'+S.gen]={k:'car',p:{type,mois:rint(4,11),coef:1.3+R()*1.4}};","S.gp['g'+S.gen]={k:'car',p:{type,mois:rint(4,11),coef:1.3+R()*1.4,club:r<top?clubPour(S.car.id,r+1):null,club2:clubPour(S.car.id,Math.min(top,r+2))}};")
rep("const chancePromo=()=>{const c=CAR[S.car.id];return Math.max(.08,Math.min(.9,.55+(S.st[c.stat]-55)/100-S.car.r*.06+(S.car.bonus||0)))};",
 "const regul=()=>{const c=CAR[S.car.id];const k=c.cat==='sport'?'sport':c.cat==='bureau'||c.cat==='boite'?'travail':c.cat==='scene'?'travail':null;return k?((S.streak||{})[k]||0):0};\nconst chancePromo=()=>{const c=CAR[S.car.id];return Math.max(.06,Math.min(.92,.5+(S.st[c.stat]-55)/100-S.car.r*.07+(S.car.bonus||0)+Math.min(.24,regul()*.05)-(c.cat==='sport'&&S.st.foot<SEUILS[Math.min(5,S.car.r+1)]?.25:0)))};")
rep("sport:`Un recruteur est venu te voir jouer. Il te propose de passer un cap : ${nx}, environ ${eur(sx)} net par mois.`",
 "sport:`${p.club?p.club+' te veut':'Un recruteur est venu te voir'}. Il te propose de passer un cap : ${nx}, environ ${eur(sx)} net par mois.${regul()>=3?` Tes ${regul()} années d'entraînement sans relâche ont été remarquées.`:regul()===0?' Mais on te reproche de ne pas t\\'entraîner assez.':''}`")
rep("sport:`Coup de tonnerre : un club étranger met une offre record sur la table. ${titreR(S.car.id,j)}","sport:`Coup de tonnerre : ${p.club2||'un grand club'} met une offre record sur la table. ${titreR(S.car.id,j)}")
rep("{t:'Signer',f:()=>{const j=Math.min(top,r+2);setRang(j);","{t:()=>p.club2?`Signer au ${p.club2}`.replace('au Real','au Real').replace(/au (FC|AS|RC|OL|Olympique|Stade|LOSC|Paris|Girondins|Bayern|Manchester|Inter|Miami|Los|Boston|San|Golden|New|Las|Seattle|Minnesota|Chelsea|Arsenal|Liverpool|Fenerbahçe|Panathinaïkos)/,'à $1').replace(/^Signer au /,'Signer au '):'Signer',f:()=>{const j=Math.min(top,r+2);setRang(j,p.club2);")
rep("return [{t:'Foncer',f:()=>{if(ch(chancePromo())){setRang(r+1);m({moral:10,reput:5});","return [{t:'Foncer',f:()=>{if(ch(chancePromo())){setRang(r+1,p.club);m({moral:10,reput:5});")
rep("  return [{t:'Tout donner',f:()=>{m({[c.stat]:4,sante:-3});S.car.bonus=.12;","  return [{t:'Tout donner',f:()=>{m({[c.stat]:4,sante:-3});S.car.bonus=.12;S.eff=S.eff||{};S.eff[c.cat==='sport'?'sport':'travail']=1;")
# CAR : amateur réaliste
rep("['Footballeur amateur (N3)|Footballeuse amateur (D2)',900,400,42]","['Footballeur amateur + petit boulot|Footballeuse amateur + petit boulot',1500,1300,40]")
rep("['Boxeur amateur|Boxeuse amateur',300,null,36]","['Boxeur amateur + petit boulot|Boxeuse amateur + petit boulot',1500,null,38]")
rep("['Basketteur de Nationale 1|Basketteuse de Ligue 2',1800,1200,42]","['Basketteur de Nationale 1|Basketteuse de Ligue 2',1800,1400,42]")
# entraînement et révision : effort récompensé
rep("{cat:'Santé et sport',t:'T\\'entraîner au foot',s:'Foot +',si:()=>footOn()&&S.age<36,f:()=>{m({foot:4,sante:3});return 'Une heure de plus que les autres, chaque soir.'}},",
 "{cat:'Santé et sport',pr:1,t:()=>`T'entraîner (${sportNom()})`,s:()=>{const s=(S.streak||{}).sport||0;return s>=2?`${s} ans de régularité`:'Sport +'},si:()=>footOn()&&S.age<40,f:()=>{S.eff=S.eff||{};if(S.eff.sport){m({foot:1,sante:-2});return 'Tu en rajoutes. Ton corps commence à protester.'}S.eff.sport=1;const s=(S.streak||{}).sport||0;m({foot:Math.round(3+Math.min(5,s)+S.st.discipline/50),sante:3});return s>=3?'Tu t\\'entraînes comme un pro. Les autres le remarquent.':'Une heure de plus que les autres, chaque soir.'}},")
rep("si:()=>S.age<18||S.job==='etudiant'||S.job==='prison',f:()=>{m({etudes:6,discipline:3,moral:-1});return 'Tu bosses. Ça finit par payer.'}},",
 "si:()=>S.age<18||S.job==='etudiant'||S.job==='prison',f:()=>{S.eff=S.eff||{};S.eff.etudes=1;const s=(S.streak||{}).etudes||0;m({etudes:5+Math.min(4,s),discipline:3,moral:-1});return s>=3?'Des années de travail régulier. Tes profs parlent de toi en conseil de classe.':'Tu bosses. Ça finit par payer.'}},")
rep("c:[{t:'Le sport',f:()=>{m({sante:5,moral:2,foot:footOn()?3:0});","c:[{t:'Le sport',f:()=>{S.eff=S.eff||{};S.eff.sport=1;m({sante:5,moral:2,foot:footOn()?3:0});")
# fin d'année : régularité, recul si on lâche, rétrogradation
rep("  if(S.flags.couple&&S.coupleDepuis==null)S.coupleDepuis=S.age;",
 """  if(S.flags.couple&&S.coupleDepuis==null)S.coupleDepuis=S.age;
  S.streak=S.streak||{};S.eff=S.eff||{};for(const d of ['sport','etudes','travail']){S.streak[d]=S.eff[d]?(S.streak[d]||0)+1:Math.max(0,(S.streak[d]||0)-1)}
  if(footOn()&&!S.eff.sport&&(S.job==='car'&&CAR[S.car.id].cat==='sport'||S.age<18)){st.foot=cl(st.foot-(S.age>30?6:4));b.lache=1}
  if(S.job==='car'&&CAR[S.car.id].cat==='sport'&&S.car.r>0&&st.foot<SEUILS[S.car.r]-8){D=[];setRang(S.car.r-1);b.retro=titreR(S.car.id,S.car.r)+(S.car.club?' ('+S.car.club+')':'')}
  S.eff={};""")
rep("if(b.bou)L.push(","if(b.lache)L.push('Tu ne t\\'es pas entraîné'+e()+' cette année : ton niveau baisse.');if(b.retro)L.push(`Ton niveau ne suit plus : retour à ${b.retro}.`);if(b.bou)L.push(")
# jauge sport avec régularité
rep("$('jauges').innerHTML=k.map(n=>`<div class=\"j${st[n]<25?' low':''}\">${VIS[n]}<i>","$('jauges').innerHTML=k.map(n=>`<div class=\"j${st[n]<25?' low':''}\">${VIS[n]}${n==='foot'&&(S.streak||{}).sport>=2?` · ${S.streak.sport} ans réguliers`:''}<i>")
# non conservé -> amateur réel
rep("c:[{t:'Tenter des essais en National 3',f:()=>{job('n3');m({moral:-5});return 'Un club de N3 te prend. 800 € par mois et un petit boulot à côté.'}},","c:[{t:'Rebondir en amateur',f:()=>{startCar('foot',S.st.foot>=60?1:0);m({moral:-5});return `${S.car.club} te prend. Tu continues à jouer, et tu peux encore remonter.`}},")
# nouvelles scènes de parcours sportif
rep("/* ---------- scènes de la deuxième moitié de vie ---------- */","""/* ---------- parcours sportifs progressifs ---------- */
SC.push(
{id:'polebasket',a:[12,15],u:1,si:()=>S.sportType==='basket'&&S.st.foot>=38,chrono:6,def:0,t:()=>'Tournoi régional. Le sélectionneur du Pôle Espoirs est dans les tribunes. Dernière possession, une seconde à jouer, le ballon est pour toi.',
 c:[{t:'Tirer à trois points',f:()=>pole((S.st.foot+S.don)/200-.12,'Le ballon tremble sur le cercle… et rentre.')},{t:'Driver vers le panier',f:()=>pole((S.st.foot+S.don)/200-.02,'Tu passes entre deux défenseurs et tu marques en lay-up.')},{t:'Servir le coéquipier démarqué',f:()=>pole((S.st.foot+S.don)/200+S.st.discipline/400-.06,'Passe parfaite, panier au buzzer. Le sélectionneur note ta vision du jeu.')}]},
{id:'boxecompet',a:[13,16],u:1,si:()=>S.sportType==='boxe'&&S.st.foot>=35,chrono:6,def:0,t:()=>'Ton premier vrai combat, en championnat régional. Troisième round, ton adversaire baisse sa garde.',
 c:[{t:'Attaquer à fond',f:()=>pole((S.st.foot+S.don)/200-.08,'Crochet du gauche. L\\'arbitre arrête le combat.')},{t:'Rester patient et travailler au corps',f:()=>pole((S.st.foot+S.don)/200+S.st.discipline/350-.06,'Tu gagnes aux points, à l\\'unanimité.')}]},
{id:'passage',a:[17,19],u:1,prio:1,si:()=>(S.flags.club||S.flags.sportClub)&&!S.flags.centre&&S.job!=='car'&&S.st.foot>=30,t:()=>`Fin de tes années de formation en ${sportNom()}. ${(S.streak||{}).sport>=4?'Tes années d\\'entraînement sans relâche ont été vues par tout le monde.':(S.streak||{}).sport>=2?'Tu as été plutôt régulier'+e()+'.':'Tu as souvent séché l\\'entraînement, et ça se sait.'} Voilà ce que ton niveau te permet :`,
 get c(){const sp=S.sportType||'foot',L=S.st.foot+(S.flags.pole?8:0)+Math.min(10,((S.streak||{}).sport||0)*2),hi=sp==='boxe'?1:2,mid=sp==='boxe'?0:1,o=[];
  if(L>=84)o.push({t:()=>`Signer pro : ${titreR(sp,hi)}`,f:()=>{startCar(sp,hi);m({moral:15,reput:10});return `Contrat pro. ${S.car.club?S.car.club+'. ':''}Tout ce que tu as fait depuis l'enfance paie maintenant.`}});
  if(L>=65)o.push({t:()=>`Signer en semi-pro : ${titreR(sp,mid)}`,f:()=>{startCar(sp,mid);m({moral:8});return `${S.car.club||'Le club'} te fait confiance. Tu as encore tout à prouver.`}});
  if(L>=35)o.push({t:'Jouer en amateur, avec un boulot à côté',f:()=>{startCar(sp,0);return 'Le soir, l\\'entraînement. Le jour, le boulot. Et l\\'espoir qu\\'un recruteur passe.'}});
  o.push({t:'Arrêter le sport',f:()=>{S.flags.exfoot=1;m({moral:-4});return 'Tu ranges tes affaires de sport. Une page se tourne.'}});return o}},
);
function pole(p,txt){if(ch(p)){S.flags.pole=1;m({foot:6,moral:10});jal(S.sportType==='boxe'?`Champion${g('','ne')} régional${g('','e')} de boxe à ${S.age} ans`:`Pôle Espoirs basket à ${S.age} ans`);return txt+(S.sportType==='boxe'?' Ta première ceinture.':' Tu es sélectionné'+e()+' pour le Pôle Espoirs.')}m({moral:-8});return 'Ça ne passe pas. Il faudra travailler encore.'}

/* ---------- scènes de la deuxième moitié de vie ---------- */""")
# immobilier : habiter ou louer
rep("function immoFlux(){return (S.immo||[]).reduce((a,b)=>a+b.l-(b.c>0?b.m:0),0)}","function immoFlux(){return (S.immo||[]).reduce((a,b)=>a+(b.hab?0:b.l)-(b.c>0?b.m:0),0)}")
rep("const base=(S.flags.heberge||'parents' in S.mods||'canape' in S.mods)?500:S.job==='etudiant'?850:1150;","const base=(S.flags.heberge||'parents' in S.mods||'canape' in S.mods)?500:(S.immo||[]).some(b=>b.hab)?500:S.job==='etudiant'?850:1150;")
rep("<small>Valeur ${eur(b.v)} · loyer ${eur(b.l)}/mois${b.c>0?` · reste ${eur(b.c)} de crédit (${eur(b.m)}/mois)`:''}</small></div><button class=\"btn\" data-v=\"${i}\">Vendre</button></div>",
 "<small>Valeur ${eur(b.v)} · ${b.hab?'tu y habites (plus de loyer à payer)':`loué ${eur(b.l)}/mois`}${b.c>0?` · reste ${eur(b.c)} de crédit (${eur(b.m)}/mois)`:''}</small></div><div class=\"cotes\"><button data-h=\"${i}\">${b.hab?'Louer':'Y habiter'}</button><button data-v=\"${i}\">Vendre</button></div></div>")
rep("E.querySelectorAll('[data-v]').forEach(b=>b.onclick=","E.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const i=+b.dataset.h,B=S.immo[i];if(B.hab){B.hab=0;UI.res=`<div class=\"msg\">${esc(B.n)} est mis en location : ${eur(B.l)} par mois.</div>`}else{S.immo.forEach(x=>x.hab=0);B.hab=1;UI.res=`<div class=\"msg\">Tu t'installes : ${esc(B.n)}. Tu ne paies plus de loyer, mais tu ne le loues plus.</div>`}finChoix()});\n E.querySelectorAll('[data-v]').forEach(b=>b.onclick=")
rep("Les biens sont loués : le loyer rembourse une partie du crédit.","Chaque bien peut être loué (le loyer rembourse le crédit) ou devenir ta résidence (tu ne paies plus de loyer).")
# événements de propriétaire
rep("function mariage(cout){","""Object.assign(GEN,{
 locataire:{a:[18,95],mk:()=>{const L=(S.immo||[]).map((b,i)=>[b,i]).filter(x=>!x[0].hab);if(!L.length)return {i:-1};const x=pick(L);return {i:x[1],n:x[0].n,l:x[0].l}},si:p=>p.i>=0&&S.immo[p.i]&&S.immo[p.i].n===p.n,t:p=>`Ton locataire de « ${p.n} » ne paie plus depuis trois mois.`,
  c:p=>[{t:'Lancer une procédure',f:()=>{m({argent:-p.l*6-1500,moral:-4});return 'Huit mois de procédure et un huissier. Tu récupères le logement, abîmé.'}},
   {t:'Trouver un arrangement',f:()=>{if(ch(.6)){m({argent:-p.l});return 'Un échéancier. Il rembourse, petit à petit.'}m({argent:-p.l*4,moral:-6});return 'Il promet. Il ne paie toujours pas.'}},
   {t:'Vendre le bien occupé, avec une décote',f:()=>{const B=S.immo[p.i];const net=Math.round(B.v*.85-B.c);S.argent+=net;S.immo.splice(p.i,1);return `Vendu ${eur(B.v*.85)} à un investisseur qui récupère le problème.`}}]},
 travaux:{a:[20,95],mk:()=>{const L=S.immo||[];if(!L.length)return {i:-1};const i=rint(0,L.length-1);return {i,n:L[i].n,x:Math.round(L[i].v*.03),o:pick(['La toiture','La chaudière','Un dégât des eaux','Le ravalement de façade'])}},si:p=>p.i>=0&&S.immo[p.i]&&S.immo[p.i].n===p.n,t:p=>`${p.o} de « ${p.n} » : ${eur(p.x)} de travaux.`,
  c:p=>[{t:'Faire les travaux',f:()=>{m({argent:-p.x});S.immo[p.i].v=Math.round(S.immo[p.i].v*1.02);return 'C\\'est fait, et bien fait. Le bien prend un peu de valeur.'}},
   {t:'Reporter',f:()=>{S.immo[p.i].v=Math.round(S.immo[p.i].v*.9);return 'Tu repousses. Le bien perd de la valeur.'}}]},
});
function mariage(cout){""")
open(f,'w').write(t);print('ok')
