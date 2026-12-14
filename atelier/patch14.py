p='une-seule-vie.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep("/* ---------- moteur ---------- */",open('vie3.js').read()+open('dil2.js').read()+"\n/* ---------- moteur ---------- */")
rep("if(UI.ent){rendreEntretien(E);return}","if(UI.ent){rendreEntretien(E);return}if(UI.vue==='rachats'){rendreRachats(E);return}if(UI.vue==='cadeau'){rendreCadeau(E);return}")
s=s.replace("couteau|abattu|","couteau|abattu|tueur|overdose|arrêt cardiaque|")
rep("droit:'Tu craques. Burn-out, après des mois à 70 heures par semaine.'}[S.car.id]","droit:'Tu craques. Burn-out, après des mois à 70 heures par semaine.'}[S.car.id]||pick(['Restructuration : ton poste disparaît.','Une erreur grave te vaut une sanction disciplinaire.','Conflit ouvert avec ta hiérarchie. On te pousse vers la sortie.'])")
rep("c.cat==='bureau'&&!estPol()?'bureau':null","['corpo','droit','affaires'].includes(S.car.id)?'bureau':['police','impots','pompiers'].includes(S.car.id)?S.car.id:null")
# un peu moins de fortunes faciles
rep("if(p.x<.3){const g=x*rint(30,80);","if(p.x<.18*S.chance){const g=x*rint(30,80);")
rep("if(p.x<.3){const x=sal*20*rint(15,60);","if(p.x<.22*S.chance){const x=sal*20*rint(15,60);")
rep("if(p.x<.18){const x=sal*10*45;","if(p.x<.14*S.chance){const x=sal*10*45;")
open(p,'w').write(s);print('ok14')
s=open(p).read()
rep("if(S.mods.label)B.push(['Revenus de ton label',S.mods.label]);","if(S.mods.label)B.push(['Revenus de ton label',S.mods.label]);if(S.mods.actifs)B.push([S.mods.actifs>=0?'Revenus de tes affaires (restos, entreprises, clubs)':'Pertes de tes affaires (restos, entreprises, clubs)',S.mods.actifs]);")
rep("!['pension','catalogue','label'].includes(k)","!['pension','catalogue','label','actifs'].includes(k)")
open(p,'w').write(s);print('ok14b')
