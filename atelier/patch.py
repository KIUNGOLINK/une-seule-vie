import re
f='une-seule-vie.html';t=open(f).read();add=open('add.js').read()
add=add.replace("return `Une année de plus comme ${lc(cur)}. Cette année, tu…`","return `Une année de plus comme ${lc(cur)}. Cette année, ta priorité :`")
add=add.replace("{t:'Donnes tout',","{t:'Tout donner',").replace("{t:'Gardes l\\'équilibre',","{t:'Garder l\\'équilibre',").replace("{t:'Profites de ton statut',","{t:'Profiter de ton statut',")
assert "{t:'Tout donner'," in add and "{t:'Garder l\\'équilibre'," in add
R=[]
def rep(a,b,count=1):
    global t
    n=t.count(a)
    assert n>=1,('MISSING',a[:80])
    if count==1: assert n==1,('MULTI',n,a[:80])
    t=t.replace(a,b)
# argent
rep("const eur=n=>Math.round(n).toLocaleString('fr-FR')+' €';","const eur=n=>{const a=Math.abs(n),s=n<0?'-':'';if(a>=1e9)return s+(a/1e9).toLocaleString('fr-FR',{maximumFractionDigits:1})+' Md €';if(a>=1e6)return s+(a/1e6).toLocaleString('fr-FR',{maximumFractionDigits:1})+' M €';return Math.round(n).toLocaleString('fr-FR')+' €'};")
t=re.sub(r"const JOBS=\{.*?\};","const JOBS={pro:['Footballeur pro',12000],patron:['Patron',3000],manager:['Manager de restaurant',2100],cdi:['Salarié en CDI',1900],cuisinier:['Cuisinier',1700],cariste:['Cariste',1650],soignant:['Aide-soignant',1600],dev:['Développeur web',2900],alternant:['Alternant',950],etudiant:['Étudiant',700],n3:['Joueur de N3 + petit boulot',1500],formation:['En formation',750],mcdo:['Équipier chez McDo',1350],interim:['Intérimaire',1550],livreur:['Livreur à vélo',1200],chomage:['Sans emploi',950],rue:['À la rue',0],prison:['En détention',0],autre:['',0],car:['',0]};",t,count=1,flags=re.S)
rep("const jl=j=>j==='autre'?S.jobT:","const jl=j=>j==='car'?titreR(S.car.id,S.car.r):j==='autre'?S.jobT:")
rep("foot:'Foot',argent:'Argent'","foot:'Sport',argent:'Argent'")
rep("const footOn=()=>S.flags.club||S.flags.centre||S.job==='pro'||S.flags.exfoot;","const footOn=()=>S.flags.club||S.flags.sportClub||S.flags.centre||(S.job==='car'&&CAR[S.car.id].cat==='sport')||S.flags.exfoot;")
t=re.sub(r"function revenu\(\)\{.*?\n","""function salaire(){if(S.age<18)return 0;const j=S.job;if(j==='car')return salR(S.car.id,S.car.r);if(j==='autre')return S.jobRev||0;return j?JOBS[j][1]:0}
function impot(s){if(S.job==='car'&&CAR[S.car.id].cat==='crime')return 0;let t=0,prev=0;for(const [lim,tx] of [[1500,0],[3500,.11],[8000,.3],[15000,.41],[1e13,.45]]){if(s>prev)t+=(Math.min(s,lim)-prev)*tx;prev=lim}return t}
function depenses(net){if(S.age<18||S.job==='prison')return 0;if(S.job==='rue')return 100;const base=(S.flags.heberge||'parents' in S.mods||'canape' in S.mods)?500:S.job==='etudiant'?850:1150;return base+.35*Math.max(0,net-2200)}
function immoFlux(){return (S.immo||[]).reduce((a,b)=>a+b.l-(b.c>0?b.m:0),0)}
function revenu(){if(S.age<18)return 0;const s=salaire(),net=s-impot(s);let r=net-depenses(net)+immoFlux();for(const k in S.mods)r+=S.mods[k];return Math.round(r)}
""",t,count=1)
# emplois réels
t=re.sub(r"const EMPLOIS=\[.*?\];\n","""const EMPLOIS=[['Vendeur|Vendeuse en boutique',1500,38,()=>1],['Caissier|Caissière',1450,35,()=>1],['Serveur|Serveuse',1650,36,()=>1],['Chauffeur|Chauffeuse VTC',1900,40,()=>S.age>=21],['Agent|Agente de sécurité',1550,38,()=>!S.flags.casier],['Préparateur|Préparatrice de commandes',1600,36,()=>1],['Agent|Agente d\\'escale ferroviaire',1900,50,()=>!S.flags.casier&&S.st.etudes>=35],['Conducteur|Conductrice de train',2600,56,()=>!S.flags.casier&&S.st.etudes>=40],['Commercial|Commerciale B2B',2600,58,()=>S.st.etudes>=45],['Assistant|Assistante RH',2000,52,()=>S.st.etudes>=50],['Comptable|Comptable',2400,62,()=>S.st.etudes>=60],['Infirmier|Infirmière',2300,62,()=>S.st.etudes>=62],['Développeur|Développeuse web',2900,68,()=>S.st.etudes>=60||S.metier==='dev'],['Ingénieur|Ingénieure',3300,72,()=>S.st.etudes>=72],['Chef|Cheffe de projet',3400,72,()=>S.st.etudes>=65&&S.age>=25],['Architecte|Architecte',3200,72,()=>S.st.etudes>=75],['Journaliste|Journaliste',2300,60,()=>S.st.etudes>=65],['Plombier|Plombière',2300,55,()=>S.voie==='pro'||S.voie==='cap'||S.metier],['Électricien|Électricienne',2100,54,()=>S.voie==='pro'||S.voie==='cap'||S.metier],['Boulanger|Boulangère',1700,45,()=>1],['Chauffeur routier|Chauffeuse routière',2100,42,()=>S.age>=21],['Barbier|Barbière',1600,42,()=>1],['Coach sportif|Coach sportive',1900,48,()=>S.st.sante>=70],['Policier|Policière',2100,55,()=>!S.flags.casier&&S.age<=35],['Pompier|Pompière',2000,56,()=>!S.flags.casier&&S.st.sante>=70&&S.age<=35],['Militaire|Militaire',1900,50,()=>!S.flags.casier&&S.st.sante>=65&&S.age<=32],['Steward|Hôtesse de l\\'air',2100,52,()=>S.age<=40],['Professeur|Professeure des écoles',2100,60,()=>S.st.etudes>=65],['Conseiller|Conseillère bancaire',2200,60,()=>S.st.etudes>=55&&!S.flags.casier],['Data analyst|Data analyst',3000,68,()=>S.st.etudes>=70],['Pharmacien|Pharmacienne',4500,80,()=>S.st.etudes>=82],['Pilote de ligne|Pilote de ligne',9000,88,()=>S.st.etudes>=75&&S.st.sante>=70&&S.age>=23],['Trader|Trader',12000,88,()=>S.st.etudes>=85&&S.age>=23&&S.age<=40],['Notaire|Notaire',9000,88,()=>S.st.etudes>=88&&S.age>=30],['Directeur|Directrice commerciale',5500,82,()=>S.st.etudes>=60&&S.age>=30&&S.st.reput>=55],['Agent|Agente immobilier',2300,55,()=>1],['Animateur|Animatrice périscolaire',1100,34,()=>1],['Éboueur|Éboueuse',1800,38,()=>1],['Aide à domicile|Aide à domicile',1350,36,()=>1],['Mécanicien|Mécanicienne',1750,46,()=>1],['Agent|Agente d\\'entretien',1400,32,()=>1]];
""",t,count=1,flags=re.S)
rep("function chanceEmploi(o){if(!o[4]())return .04;return Math.max(.05,Math.min(.9,.62-(o[3]-40)/120","function chanceEmploi(o){if(!o[3]())return .04;return Math.max(.05,Math.min(.9,.62-(o[2]-40)/120")
rep("const o=EMPLOIS[k],p=chanceEmploi(o);return `<div class=\"offre\"><div><b>${esc(tg(o[0]))}</b><small>${eur(o[1])} brut par mois","const o=EMPLOIS[k],p=chanceEmploi(o);return `<div class=\"offre\"><div><b>${esc(tg(o[0]))}</b><small>${eur(o[1])} net par mois")
rep("if(ch(chanceEmploi(o))){S.job='autre';S.jobT=tg(o[0]);S.jobRev=o[2];S.jobStat=o[3];","if(ch(chanceEmploi(o))){S.car=null;S.job='autre';S.jobT=tg(o[0]);S.jobRev=o[1];S.jobStat=o[2];")
rep("txt=o[4]()?pick(","txt=o[3]()?pick(")
# pro, fin de carrière, couple, partenaire, retraite
rep("function pro(p){job('pro');m({argent:Math.round(p),moral:15,reput:12});delete S.flags.centre;jal(`Premier contrat pro à ${S.age} ans`)}","function pro(p){startCar('foot',2);m({argent:Math.round(p),moral:15,reput:12});delete S.flags.centre}")
rep("function finCarriere(){job('');","function finCarriere(){job('');S.car=null;")
rep("function finCouple(){delete S.flags.couple;","function finCouple(veuf){if(S.flags.marie&&!veuf){const x=Math.max(0,Math.round(S.argent*.5));S.argent-=x;S.jalons.push({age:S.age,t:`Divorce à ${S.age} ans`});D.push({k:'argent',v:-x})}delete S.flags.marie;delete S.coupleDepuis;delete S.flags.couple;")
rep("function partenaire(ptox){const f=S.genre==='f'?ch(.1):ch(.9);","function partenaire(ptox){const at=S.attirance||(S.genre==='f'?'h':'f');const f=at==='2'?ch(.5):at==='f';")
rep("function retraite(){const p=Math.max(80,Math.round(revenu()*.45));","function retraite(){const p=Math.max(1030,Math.round(salaire()*.55));S.car=null;")
rep("{t:'T\\'entourer de ta famille',f:()=>{finCouple();","{t:'T\\'entourer de ta famille',f:()=>{finCouple(1);")
rep("{t:()=>'Rester seul'+e(),f:()=>{finCouple();m({moral:-6})","{t:()=>'Rester seul'+e(),f:()=>{finCouple(1);m({moral:-6})")
rep("S.crush=S.genre==='f'?pick(PM):pick(PF);","S.crush=partenaire(0).nom;")
# estPro partout
t=t.replace("S.job==='pro'","estPro()")
# statut, tenue
rep("if(S.job==='autre')return S.jobStat;const t={pro:","if(S.job==='car')return CAR[S.car.id].r[S.car.r][3];if(S.job==='autre')return S.jobStat;const t={pro:")
rep("if(S.job==='autre')return S.flags.retraite?","if(S.job==='car'){const C2=CAR[S.car.id];return {sport:[S.car.id==='basket'?'#e8702a':S.car.id==='boxe'?'#c62828':'#0b8a52','maillot'],scene:['#c9a227','capuche'],nuit:['#16161a','tshirt'],crime:['#18181b','capuche'],bureau:[S.car.id==='medecine'?'#f4f4f0':'#20252b',S.car.id==='medecine'?'blouse':'costume'],boite:['#20252b','costume']}[C2.cat]}\n if(S.job==='autre')return S.flags.retraite?")
# patrimoine
rep("function patrimoine(){return S.argent+(S.livret||0)+(S.crypto||0)}","function patrimoine(){return S.argent+(S.livret||0)+(S.crypto||0)+(S.bourse||0)+(S.immo||[]).reduce((a,b)=>a+b.v-b.c,0)+valBoite()}")
# fin d'année
rep("  if(S.age<18&&(S.flags.club||S.flags.centre))","  if(S.bourse){const k=ch(.04)?-.35:.07+.17*(R()+R()+R()-1.5)*1.4;b.bou=Math.round(S.bourse*k);S.bourse+=b.bou}\n  if(S.immo&&S.immo.length){for(const x of S.immo){x.v=Math.round(x.v*(1+.02+.05*(R()+R()-1)));if(x.c>0)x.c=Math.max(0,Math.round(x.c-(x.m*12-x.c*.036)))}}\n  if(S.flags.couple&&S.coupleDepuis==null)S.coupleDepuis=S.age;\n  if(S.job==='car'&&CAR[S.car.id].cat==='sport'&&S.age>=CAR[S.car.id].fin+rint(0,2)){const c=CAR[S.car.id],top=salR(S.car.id,S.car.r);S.jalons.push({age:S.age,t:`Fin de carrière (${lc(titreR(S.car.id,S.car.r))}) à ${S.age} ans`});S.car=null;S.job='autre';S.jobT=g('Ancien sportif reconverti','Ancienne sportive reconvertie');S.jobRev=Math.max(1800,Math.round(top*.08));S.jobStat=62;S.flags.exfoot=1}\n  if(S.age<18&&(S.flags.club||S.flags.sportClub||S.flags.centre))")
rep("  if(estPro()&&S.age>=34&&ch(.5)){S.job='autre';S.jobT=g('Ancien footballeur pro','Ancienne footballeuse pro');S.jobRev=S.genre==='f'?80:900;S.jobStat=70;S.flags.exfoot=1;S.jalons.push({age:S.age,t:`Fin de carrière pro à ${S.age} ans`})}\n","")
# bilan
rep("if(S.age>=18)L.push(`Salaire et dépenses : ${b.rev>=0?'+':'−'}${eur(Math.abs(b.rev*12))}`);","if(S.age>=18){const sl=salaire();if(sl)L.push(`Salaire : ${eur(sl)} net par mois`);L.push(`Épargné sur l'année, après impôts et dépenses : ${b.rev>=0?'+':'−'}${eur(Math.abs(b.rev*12))}`)}if(b.bou)L.push(`Bourse : ${b.bou>=0?'+':'−'}${eur(Math.abs(b.bou))}`);if(valBoite())L.push(`Valeur de tes parts dans ta boîte : ${eur(valBoite())}`);")
# en-tête
rep("(S.job?jl(S.job):'Sans emploi')}`;","(S.job?jl(S.job):'Sans emploi')}${S.age>=18&&salaire()>0?' · '+eur(salaire())+'/mois':''}`;")
rep("`<div class=\"j money${S.argent<0?' neg':''}\">Argent<br><b>${eur(S.argent)}</b></div>`;","`<div class=\"j money${S.argent<0?' neg':''}\">Argent<br><b>${eur(S.argent)}</b></div>`+(Math.abs(patrimoine()-S.argent)>1?`<div class=\"j money${patrimoine()<0?' neg':''}\">Patrimoine<br><b>${eur(patrimoine())}</b></div>`:'');")
# scènes générées + carrière
rep("return {id,gen:1,t:()=>T.t(p),c:T.c(p)}","return {id,gen:1,car:k==='car',t:()=>T.t(p),c:T.c(p)}")
rep("if(id==='annee'||id==='petit'||s.gen||dispo(s))","if(id==='annee'||id==='petit'||(s.gen&&(!s.car||S.job==='car'))||(!s.gen&&dispo(s)))")
rep("const L=SC.filter(dispo);const out=L.filter(s=>s.prio).map(s=>s.id);","const L=SC.filter(dispo);const out=L.filter(s=>s.prio).map(s=>s.id);if(S.job==='car')out.unshift(genCar());")
# insertion du module
rep("/* ---------- moteur ---------- */",add+"\n/* ---------- moteur ---------- */")
# actions
rep("{cat:'Argent',t:'Paris sportifs'","""{cat:'Travail',t:'Carrières',s:'Sport, scène, nuit, réseau, grandes écoles…',si:()=>S.age>=13&&S.job!=='prison',vue:'carrieres'},
 {cat:'École et enfance',t:'T\\'inscrire au basket',s:'Sport +',si:()=>S.age>=6&&S.age<17&&!S.flags.sportClub&&S.job!=='prison',f:()=>{S.flags.sportClub=1;S.sportType='basket';m({foot:5,moral:3});return 'Premier entraînement. Tu rates tout, et tu adores.'}},
 {cat:'École et enfance',t:'T\\'inscrire à la boxe',s:'Sport +',si:()=>S.age>=8&&S.age<17&&!S.flags.sportClub&&S.job!=='prison',f:()=>{S.flags.sportClub=1;S.sportType='boxe';m({foot:5,discipline:4});return 'Le coach te fait sauter à la corde pendant une heure. Tu reviens le lendemain.'}},
 {cat:'Vie perso',t:()=>`Demander ${S.part.nom} en mariage`,s:'Grand mariage, environ 15 000 €',si:()=>S.flags.couple&&S.part&&!S.flags.marie&&S.age>=18&&S.argent>=15000,f:()=>{if(ch(S.part.tox?.85:.75)){mariage(15000);return 'Oui ! Cent cinquante invités, une salle des fêtes, ta grand-mère qui danse.'}m({moral:-12});return 'Un long silence. « Je ne suis pas prêt'+pe()+'. »'}},
 {cat:'Vie perso',t:()=>`Épouser ${S.part.nom} à la mairie`,s:'Simple, environ 1 500 €',si:()=>S.flags.couple&&S.part&&!S.flags.marie&&S.age>=18,f:()=>{if(ch(.75)){mariage(1500);return 'Une mairie, deux témoins, un restaurant. Parfait.'}m({moral:-12});return '« Pas encore. » Ça fait mal.'}},
 {cat:'Vie perso',t:'Avoir un enfant',s:'Famille +, environ 400 € par mois',si:()=>S.flags.couple&&S.age>=18&&S.age<=45&&(S.enfants||0)<4,f:()=>{if(ch(S.age>38?.35:.65)){S.enfants=(S.enfants||0)+1;S.flags.enfant=1;S.mods['enfant'+S.enfants]=-400;const n=pick(R()<.5?PF:PM);m({moral:12,famille:10});jal(`Naissance de ${n} à ${S.age} ans`);return `${n} naît un matin de ${pick(['mai','janvier','septembre','décembre'])}. Tu ne dormiras plus jamais pareil.`}m({moral:-5});return 'Ça ne vient pas cette année. Vous continuez d\\'essayer.'}},
 {cat:'Argent',t:'Bourse',s:()=>S.bourse?`Investi : ${eur(S.bourse)}`:'Environ 7 % par an',si:()=>S.age>=18,gratuit:1,vue:'bourse'},
 {cat:'Argent',t:'Immobilier',s:()=>(S.immo||[]).length?`${S.immo.length} bien${S.immo.length>1?'s':''}`:'Acheter, louer, revendre',si:()=>S.age>=18,gratuit:1,vue:'immo'},
 {cat:'Argent',t:'Paris sportifs'""")
rep("{cat:'Travail',t:'Demander une augmentation',s:'Risqué',si:()=>travaille()&&S.job!=='patron'&&S.job!=='pro',f:()=>{if(ch(.3+S.st.discipline/300+S.st.reput/400)){S.mods.augm=(S.mods.augm||0)+rint(60,180);","{cat:'Travail',t:'Demander une augmentation',s:'Risqué',si:()=>travaille()&&S.job!=='patron'&&S.job!=='car'&&!S.flags.retraite,f:()=>{if(ch(.3+S.st.discipline/300+S.st.reput/400)){if(S.job==='autre')S.jobRev=Math.round(S.jobRev*(1.06+R()*.08));else S.mods.augm=(S.mods.augm||0)+rint(60,180);")
rep("const ancien=jl(S.job);job('chomage');","const ancien=jl(S.job);S.car=null;job('chomage');")
rep("{cat:'École et enfance',t:'Réviser',s:'Études +',si:()=>S.age<18||S.job==='etudiant',","{cat:'École et enfance',pr:1,t:'Réviser',s:'Études +',si:()=>S.age<18||S.job==='etudiant'||S.job==='prison',")
rep("{cat:'Santé et sport',t:'Faire du sport',","{cat:'Santé et sport',pr:1,t:'Faire du sport',")
rep("{cat:'Vie perso',t:'Appeler ta famille',","{cat:'Vie perso',pr:1,t:'Appeler ta famille',")
rep("ACT.forEach((a,i)=>{if(a.si&&!a.si())return;","ACT.forEach((a,i)=>{if(a.si&&!a.si())return;if(S.job==='prison'&&!a.pr)return;")
rep("  const v=UI.vue;\n","  const v=UI.vue;\n  if(v==='carrieres'){rendreCarrieres(E);return}if(v==='immo'){rendreImmo(E);return}if(v==='bourse'){rendreBourse(E);return}\n")
# business -> entreprise qui grandit
rep("Si ça marche, tu deviens ${g('patron','patronne')} et tes revenus suivent ta mise. Si ça rate, la mise est perdue. Une action.","Si ça marche, ta boîte démarre (plus la mise est grosse, plus elle démarre haut), puis elle peut grandir d'année en année jusqu'à devenir un géant mondial. Si ça rate, la mise est perdue. Une action.")
t=re.sub(r"if\(ch\(p\)\)\{S\.job='autre';S\.jobT=`\$\{g\('Patron','Patronne'\)\} : \$\{B\[0\]\}`;.*?D\.push\(\{k:'jalon',t:B\[0\]\}\);","if(ch(p)){if(S.job==='car')S.car=null;startCar('entreprise',mise>=250000?2:mise>=25000?1:0);S.car.nom=B[0];m({moral:15,reput:8});",t,count=1,flags=re.S)
assert "startCar('entreprise'" in t
# création : attirance
rep("<div class=\"champ\"><span>Couleur de peau</span>","<div class=\"champ\"><span>Attiré${C.genre==='f'?'e':''} par</span><div class=\"seg\">${[['h','Les hommes'],['f','Les femmes'],['2','Les deux']].map(([k,l])=>`<button type=\"button\" data-k=\"attirance\" data-v=\"${k}\" aria-pressed=\"${(C.attirance||(C.genre==='f'?'h':'f'))===k}\">${l}</button>`).join('')}</div></div>\n  <div class=\"champ\"><span>Couleur de peau</span>")
rep("barbe:C.barbe});C=null;","barbe:C.barbe,attirance:C.attirance||(C.genre==='f'?'h':'f')});C=null;")
rep("S={v:2,genre:c.genre,","S={v:3,attirance:c.attirance,bourse:0,immo:[],genre:c.genre,")
# club enfance
rep("c:[{t:'Supplier tes parents',f:","c:[{t:'Plutôt le basket',f:()=>{S.flags.sportClub=1;S.sportType='basket';m({foot:5,moral:5});return 'Tu passes tes mercredis à shooter. Tu grandis plus vite que les autres.'}},\n    {t:'Plutôt la boxe',f:()=>{S.flags.sportClub=1;S.sportType='boxe';m({foot:5,discipline:5});return 'La salle sent la sueur et le cuir. Tu adores.'}},\n    {t:'Le foot : supplier tes parents',f:")
# prison, rue réutilisables
rep("{id:'sortieprison',a:[17,95],u:1,prio:1,si:()=>S.job==='prison'&&S.age>S.vus.plan2,","{id:'sortieprison',a:[14,95],cd:1,prio:1,si:()=>S.job==='prison'&&S.age>=(S.prisonFin??(S.vus.plan2??S.age)+1),")
rep("{t:'Accepter la formation',f:()=>formation('cariste')}","{t:'Accepter la formation',f:()=>{delete S.prisonFin;return formation('cariste')}}")
rep("{t:()=>'Te débrouiller seul'+e(),f:()=>{job('chomage');","{t:()=>'Te débrouiller seul'+e(),f:()=>{delete S.prisonFin;job('chomage');")
rep("if(ch(.5)){job('prison');S.mods={};S.flags.casier=1;","if(ch(.5)){job('prison');S.prisonFin=S.age+1;S.mods={};S.flags.casier=1;")
rep("{id:'sortierue',a:[18,95],u:1,","{id:'sortierue',a:[18,95],cd:1,")
rep("function sortieRue(m2){S.mods={};","function sortieRue(m2){S.mods={};delete S.flags.accomp;")
# coûts réalistes
rep("S.mods.studio=-320","S.mods.studio=-120")
rep("S.mods.parents=150","S.mods.parents=0")
rep("S.mods.parents=200;S.flags.heberge=1","S.mods.parents=0;S.flags.heberge=1")
rep("S.mods={parents:200}","S.mods={parents:0}")
rep("S.mods={canape:100}","S.mods={canape:0}")
rep("S.mods.enfant=-250","S.enfants=(S.enfants||0)+1;S.mods.enfant=-400")
# féminin
rep("Il te rend 30 000 € et te propose d'ouvrir le deuxième avec lui.","${g('Il','Elle')} te rend 30 000 € et te propose d'ouvrir le deuxième avec ${g('lui','elle')}.")
rep("return 'Il raconte partout que sans toi rien n\\'aurait existé.'","return g('Il','Elle')+' raconte partout que sans toi rien n\\'aurait existé.'")
rep("return 'Un an plus tard, il frappe à ta porte avec 500 € et des excuses.'","return 'Un an plus tard, '+g('il','elle')+' frappe à ta porte avec 500 € et des excuses.'")
rep("return 'Tu fais le virement en pyjama. Il pleure au téléphone.'","return 'Tu fais le virement en pyjama. '+g('Il','Elle')+' pleure au téléphone.'")
rep("return 'Il dort chez toi une semaine. Ça se tasse.'","return g('Il','Elle')+' dort chez toi une semaine. Ça se tasse.'")
rep("{t:'Payer pour lui',","{t:()=>'Payer pour '+g('lui','elle'),")
rep("return 'Tu es le plus vieux de la promo. Tu es aussi le plus motivé.'","return g('Tu es le plus vieux de la promo. Tu es aussi le plus motivé.','Tu es la plus vieille de la promo. Tu es aussi la plus motivée.')")
rep("Tes coéquipiers se moquent de ta Clio.","Tes coéquipi${g('ers','ères')} se moquent de ta Clio.")
t=re.sub(r"return `\$\{S\.ami\} écoute sans rien dire pendant deux heures\. Puis il\$\{.*?\} t'emmène marcher\.`","return `${S.ami} écoute sans rien dire pendant deux heures. Puis ${g('il','elle')} t'emmène marcher.`",t,count=1)
assert "Puis ${g('il','elle')} t'emmène" in t
# règle / données
rep("Les événements, les offres d'emploi, les matchs et les rencontres sont générés à chaque partie.</p>","Les événements, les offres d'emploi, les matchs et les rencontres sont générés à chaque partie. Salaires : ordres de grandeur nets mensuels en France en 2026 (SMIC net : 1 478 €). Repères réels : un patron du CAC 40 a touché 7,5 M€ en moyenne en 2025, le joueur le mieux payé de Ligue 1 environ 1,5 M€ brut par mois.</p>")
# migration ancienne sauvegarde
rep("S.v=2}","if(S.job==='pro'){S.job='car';S.car={id:'foot',r:2,depuis:S.age,parts:1}}S.bourse=S.bourse||0;S.immo=S.immo||[];S.v=3}")
open(f,'w').write(t)
print('ok', len(t))
