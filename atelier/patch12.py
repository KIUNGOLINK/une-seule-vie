p='une-seule-vie.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep(" if(type==='luxe'){",open('cine3.js').read()+" if(type==='luxe'){")
rep("/* ---------- moteur ---------- */",open('pouvoir.js').read()+open('entretien.js').read()+"\n/* ---------- moteur ---------- */")
rep("function rendreLibre(E){\n  const v=UI.vue;","function rendreLibre(E){\n  if(UI.ent){rendreEntretien(E);return}\n  const v=UI.vue;")
# emploi : entretien
i=s.index("E.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(S.energie<=0)return;S.energie--;const k=L[+b.dataset.o]")
j=s.index("finChoix()});return;",i)+len("finChoix()});return;")
s=s[:i]+"""E.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(S.energie<=0)return;const k=L[+b.dataset.o],o=EMPLOIS[k];S.energie--;D=[];if(!o[3]()){m({moral:-3});UI.msg={t:`Candidature : ${tg(o[0])}`,txt:'Refusé : ton profil ne correspond pas aux exigences du poste. Pas même un entretien.',d:D};finChoix();return}lancerEntretien({titre:tg(o[0]),sal:o[1],stat:o[2],base:chanceEmploi(o),ok:rev=>{S.car=null;S.job='autre';S.jobT=tg(o[0]);S.jobBase=S.jobT;S.grade=0;S.jobDepuis=S.age;S.jobRev=rev;S.jobStat=o[2];S.av=null;delete S.mods.augm;delete S.flags.retraite;S.jalons.push({age:S.age,t:`${S.jobT} à ${S.age} ans`});D.push({k:'jalon',t:S.jobT});const jj=L.indexOf(k);if(jj>=0)L.splice(jj,1)}});sauver();rendre()});return;"""+s[j:]
# carrières : entretien pour les grandes entreprises et le barreau, texte pour la politique
rep("E.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c,c=CAR[k];if(S.energie<=0||c.ok())return;S.energie--;D=[];let txt;",
    "E.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c,c=CAR[k];if(S.energie<=0||c.ok())return;S.energie--;D=[];let txt;if(k==='corpo'||k==='droit'){lancerEntretien({titre:`${c.nom} · ${titreR(k,0)}`,sal:salR(k,0),stat:k==='droit'?80:66,base:Math.max(.05,Math.min(.92,c.p())),noNeg:1,ok:()=>{if(S.job==='car')quitterCar();startCar(k,0)}});sauver();rendre();return}")
rep("bureau:'Tu signes ton contrat. Badge, ordinateur, open space.'}[c.cat]","bureau:'Tu signes ton contrat. Badge, ordinateur, open space.',pol:`Tu prends ta carte au parti et tu entres au conseil municipal de ${S.ville||'ta ville'}. Premier conseil lundi soir, jusqu'à minuit.`}[k==='politique'?'pol':c.cat]")
# distinctions dans le personnage
rep("<div class=\"avfull\">${corpsSVG(looks())}</div><div>${UI.res||''}","<div class=\"avfull\">${corpsSVG(looks())}</div><div>${honneursHTML()}${UI.res||''}")
open(p,'w').write(s);print('ok12')
