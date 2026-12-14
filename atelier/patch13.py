p='une-seule-vie.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep("/* ---------- moteur ---------- */",open('vie2.js').read()+"\n/* ---------- moteur ---------- */")
n=s.count("couteau|fusillade|");print('regex',n);s=s.replace("couteau|fusillade|","couteau|abattu|fusillade|")
open(p,'w').write(s);print('ok13')
s=open(p).read()
rep("if(ke)B.push([S.flags.sansGarde?'Pension alimentaire':`Enfants (${(S.kids||[]).length})`,-ke]);","if(ke)B.push([S.garde==='autre'?'Enfants (week-ends et vacances)':S.flags.sansGarde?'Pension alimentaire':`Enfants (${(S.kids||[]).length})`,-ke]);if(S.mods.pension)B.push([S.mods.pension<0?'Pension alimentaire versée':'Pension alimentaire reçue',S.mods.pension]);if(S.mods.catalogue)B.push(['Droits d\\'auteur de ton catalogue',S.mods.catalogue]);if(S.mods.label)B.push(['Revenus de ton label',S.mods.label]);")
rep(".filter(([k])=>!k.startsWith('enfant'))",".filter(([k])=>!k.startsWith('enfant')&&!['pension','catalogue','label'].includes(k))")
open(p,'w').write(s);print('ok13b')
