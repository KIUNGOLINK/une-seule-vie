import re
f='une-seule-vie.html';t=open(f).read();V=open('v6.js').read()
def rep(a,b):
    global t
    n=t.count(a);assert n==1,(n,a[:90]);t=t.replace(a,b)
V+=r"""
/* --- suite v6 : jobboards, international dans les imprévus, garde-fous --- */
EMPLOIS.push(['Agent|Agente de la RATP',2100,50,()=>!S.flags.casier],['Contrôleur|Contrôleuse SNCF',2200,52,()=>!S.flags.casier],['Aide-soignant|Aide-soignante',1650,45,()=>1],['Ambulancier|Ambulancière',1800,44,()=>S.age>=21],['Gardien|Gardienne d\'immeuble',1600,36,()=>1],['Facteur|Factrice',1600,40,()=>1],['Magasinier|Magasinière',1650,38,()=>1],['Cuisinier|Cuisinière',1750,44,()=>1],['Chef cuisinier|Cheffe cuisinière',3000,60,()=>S.voie==='cap'||S.metier==='cuisinier'],['Chargé de clientèle|Chargée de clientèle',1900,46,()=>1],['Responsable logistique|Responsable logistique',3000,64,()=>S.st.etudes>=55],['Responsable marketing|Responsable marketing',3500,70,()=>S.st.etudes>=65],['Ingénieur commercial|Ingénieure commerciale',3500,70,()=>S.st.etudes>=60],['Product manager|Product manager',4000,74,()=>S.st.etudes>=65],['Directeur financier|Directrice financière',7500,86,()=>S.st.etudes>=75&&S.age>=32],['Directeur des ressources humaines|Directrice des ressources humaines',6500,84,()=>S.st.etudes>=70&&S.age>=32],['Directeur d\'usine|Directrice d\'usine',6000,82,()=>S.st.etudes>=65&&S.age>=35],['Head of sales|Head of sales',6000,80,()=>S.st.etudes>=60&&S.age>=30],['Directeur général de PME|Directrice générale de PME',9000,88,()=>S.st.etudes>=65&&S.age>=35&&S.st.reput>=55],['Agent|Agente de sûreté aéroportuaire',1800,42,()=>!S.flags.casier],['Hôte|Hôtesse d\'accueil',1500,36,()=>1],['Opérateur|Opératrice de production',1750,38,()=>1],['Paysagiste|Paysagiste',1750,42,()=>1],['Éducateur spécialisé|Éducatrice spécialisée',1900,52,()=>S.st.etudes>=45]);
const BOARDS=[['ft','France Travail','Emplois ouvriers et employés, accessibles à tous.',o=>o[2]<50,8],['pro','Réseau professionnel','Postes qualifiés et cadres.',o=>o[2]>=50&&o[2]<78,6],['ch','Cabinet de recrutement','Postes de direction, sur approche directe.',o=>o[2]>=78,3]];
const accesChasseur=()=>S.st.reput>=55||(S.grade||0)>=2||S.st.etudes>=80;
BEVT[6]={t:()=>'Des clients étrangers s\'intéressent à ta boîte. Le moment est peut-être venu de t\'implanter à l\'international.',c:x=>{const a=x%12,b=(a+5)%12,c=(a+9)%12;return [a,b,c].map(i=>({t:`Ouvrir à ${PAYS[i][0]} (${eur(PAYS[i][5])})`,si:()=>S.argent>=PAYS[i][5],f:()=>ouvrirFiliale(i)})).concat([{t:'Rester en France pour l\'instant',f:()=>'Tu consolides d\'abord ton marché.'}])}};
GEN.selection.si=()=>S.job==='car'&&CAR[S.car.id].cat==='sport';
GEN.filiale.si=p=>!!filiales()[p.i];
GEN.boulot.si=()=>salarie();
"""
rep("/* ---------- moteur ---------- */",V+"\n/* ---------- moteur ---------- */")
rep("const sportNom=()=>({foot:'football',basket:'basket',boxe:'boxe'})[S.sportType||'foot'];","let sportNom=()=>({foot:'football',basket:'basket',boxe:'boxe'})[S.sportType||'foot'];")
# garde-fous scènes générées
rep("return {id,gen:1,car:k==='car',","return {id,gen:1,car:k==='car',get ok(){return !T.si||T.si(p)},")
rep("(s.gen&&(!s.car||S.job==='car'))","(s.gen&&(!s.car||S.job==='car')&&s.ok)")
# planification
rep("if((S.kids||[]).length&&ch(.55)){const gk=genKid();if(gk)out.push(gk)}","if((S.kids||[]).length&&ch(.55)){const gk=genKid();if(gk)out.push(gk)}if(S.job==='car'&&CAR[S.car.id].cat==='sport'){const gs=genSel();if(gs)out.push(gs)}if(salarie()&&ch(.6)){const gb=genBoulot();if(gb)out.push(gb)}if(filiales().length&&ch(.6)){const gf=genFiliale();if(gf)out.push(gf)}")
# anciennes études
rep("{id:'etudessup',a:[18,19],u:1,prio:1,si:()=>S.voie==='gen'&&!S.job,","{id:'etudessup',a:[18,19],u:1,prio:1,si:()=>false,")
rep("{id:'diplome',a:[20,25],prio:1,cd:1,si:()=>","{id:'diplome',a:[20,25],prio:1,cd:1,si:()=>!S.etu&&")
# jobboards
i=t.index("  if(v==='emploi'){");j=t.index("\n  }\n",i)
t=t[:i]+r"""  if(v==='emploi'){
    const tb=UI.jtab||'ft';if(!S.offres||Array.isArray(S.offres)){S.offres={};for(const [k,,,fl,n] of BOARDS){S.offres[k]=EMPLOIS.map((o,i)=>[o,i]).filter(([o])=>fl(o)).sort(()=>R()-.5).slice(0,n).map(x=>x[1])}}
    const B=BOARDS.find(x=>x[0]===tb),L=S.offres[tb]||[],bloq=tb==='ch'&&!accesChasseur();
    E.innerHTML=`<div class="card libre">${retour}<h2>Offres d'emploi</h2><div class="seg" style="margin-bottom:10px">${BOARDS.map(([k,n])=>`<button type="button" data-jt="${k}" aria-pressed="${tb===k}">${n}</button>`).join('')}</div><p class="vide" style="margin:0 0 8px">${esc(B[2])} Chaque candidature coûte une action. Les offres changent chaque année.${S.flags.casier?' Ton casier ferme certaines portes.':''}</p>${msgBox()}${bloq?'<p class="vide">Les chasseurs de têtes ne te connaissent pas encore. Il faut une réputation de 55, un poste à responsabilités ou de très hautes études.</p>':L.map((k,i)=>{const o=EMPLOIS[k],p=chanceEmploi(o);return `<div class="offre"><div><b>${esc(tg(o[0]))}</b><small>${eur(o[1])} net par mois · ${p<.1?'profil pas adapté':p<.35?'chances faibles':p<.6?'chances moyennes':'bonnes chances'}</small></div><button class="btn" data-o="${i}" ${S.energie<=0?'disabled':''}>Postuler</button></div>`}).join('')||'<p class="vide">Plus d\'offres cette année sur ce site.</p>'}</div>`;
    $('ret').onclick=()=>{UI.vue='menu';UI.msg=null;rendre()};
    E.querySelectorAll('[data-jt]').forEach(b=>b.onclick=()=>{UI.jtab=b.dataset.jt;UI.msg=null;rendre()});
    E.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(S.energie<=0)return;S.energie--;const k=L[+b.dataset.o],o=EMPLOIS[k];D=[];let txt;if(ch(chanceEmploi(o))){S.car=null;S.job='autre';S.jobT=tg(o[0]);S.jobBase=S.jobT;S.grade=0;S.jobDepuis=S.age;S.jobRev=o[1];S.jobStat=o[2];delete S.mods.augm;delete S.flags.retraite;m({moral:8});S.jalons.push({age:S.age,t:`${S.jobT} à ${S.age} ans`});D.push({k:'jalon',t:S.jobT});txt='Entretien réussi. Tu commences lundi.';L.splice(+b.dataset.o,1)}else{m({moral:-3});txt=o[3]()?pick(['« Nous avons retenu un autre profil. »','Pas de réponse. Jamais.','Tu étais en finale. L\'autre candidat avait un piston.','Trois entretiens, puis un mail automatique de refus.']):'Refusé : ton profil ne correspond pas aux exigences du poste.'}UI.msg={t:`Candidature : ${tg(o[0])}`,txt,d:D};finChoix()});return;"""+t[j:]
# actions
rep(" {cat:'École et enfance',t:'T\\'inscrire au basket',"," {cat:'École et enfance',t:'T\\'inscrire en club de sport',s:'Foot, basket, boxe, tennis, rugby…',si:()=>S.age>=5&&S.age<17&&S.job!=='prison',gratuit:1,vue:'sports'},\n {cat:'Travail',t:'T\\'investir à fond au travail',s:'Promotions et augmentations plus faciles',si:()=>salarie()||(S.job==='car'&&CAR[S.car.id].cat!=='sport'&&CAR[S.car.id].cat!=='crime'),f:()=>{S.eff=S.eff||{};S.eff.travail=1;m({discipline:3,moral:-2,sante:-1});return 'Tu arrives tôt, tu pars tard, tu proposes des idées. On commence à le remarquer.'}},\n {cat:'Travail',t:'International',s:()=>filiales().length?`${filiales().length} filiale${filiales().length>1?'s':''} à l'étranger`:'Ouvrir une filiale dans un autre pays',si:()=>S.job==='car'&&S.car.id==='entreprise'&&S.car.r>=1,gratuit:1,vue:'monde'},\n {cat:'École et enfance',xx:1,t:'T\\'inscrire au basket',")
t=re.sub(r" \{cat:'École et enfance',xx:1,t:'T\\'inscrire au basket',.*?\n","",t,count=1)
t=re.sub(r" \{cat:'École et enfance',t:'T\\'inscrire à la boxe',.*?\n","",t,count=1)
assert "T\\'inscrire à la boxe" not in t and "xx:1" not in t
rep("if(v==='perso'){rendrePerso(E);return}","if(v==='perso'){rendrePerso(E);return}if(v==='sports'){rendreSports(E);return}if(v==='monde'){rendreMonde(E);return}")
# argent : filiales, impôt Dubaï, ville de vie
rep("const valBoite=()=>S.job==='car'&&S.car.id==='entreprise'?Math.round(","const valBoite=()=>S.job==='car'&&S.car.id==='entreprise'?Math.round((S.car.fil||[]).reduce((a,f)=>a+filVal(f),0)*(S.car.parts??1)+")
rep("function impot(s){if(S.job==='car'&&CAR[S.car.id].cat==='crime')return 0;","function impot(s){if(S.job==='car'&&CAR[S.car.id].cat==='crime')return 0;if(S.vit==='Dubaï')return 0;")
rep("const facteurVille=()=>{const v=S.ville;","const facteurVille=()=>{if(S.vit){const P=PAYS.find(x=>x[0]===S.vit);if(P)return P[6]}const v=S.ville;")
rep("'Autres revenus (aides, colocataire…)'","'Autres revenus (sponsoring, indemnités…)'")
rep(" const ke=coutEnfants();"," if(S.pet)B.push(['Animal de compagnie',-70]);const fv=filiales().reduce((a,f)=>a+filVal(f)*.004*(1-PAYS[f.p][2]),0);if(fv)B.push(['Dividendes des filiales',Math.round(fv)]);\n const ke=coutEnfants();")
# fin d'année : maladies, filiales, ancienneté
rep("\n  S.eff={};","\n  for(const k of S.maladies||[]){const x=MAL[k];if(x)st.sante=cl(st.sante-(k==='diabete'&&S.flags.hygiene?.5:k==='hyper'&&S.flags.hyperIgnore?2.5:x[1]))}\n  if((S.maladies||[]).includes('cancer')&&ch(.12)){st.sante=0;S.cause='un cancer'}\n  for(const f of filiales()){const P=PAYS[f.p];f.perf=Math.max(.2,Math.min(2.5,f.perf*Math.exp(.04+P[4]*(f.dir?.35:.7)*(R()+R()-1))))}\n  if(salarie()&&S.jobDepuis!=null&&[10,20,30].includes(S.age-S.jobDepuis))S.jalons.push({age:S.age,t:`${S.age-S.jobDepuis} ans dans la même entreprise à ${S.age} ans`});\n  S.eff={};")
# en-tête : ville de vie, maladie
rep("${(S.lignee||[]).length?` · génération ${S.lignee.length+1}`:''}`;","${(S.lignee||[]).length?` · génération ${S.lignee.length+1}`:''}${S.vit?` · vit à ${S.vit}`:''}${(S.maladies||[]).length?` · ${MAL[S.maladies[0]][0].toLowerCase()}`:''}${S.pet?` · ${S.pet.t} ${S.pet.n}`:''}`;")
open(f,'w').write(t);print('ok')
