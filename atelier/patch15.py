p='une-seule-vie.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep("/* ---------- moteur ---------- */",open('petits.js').read()+"\n/* ---------- moteur ---------- */")
rep("<div><b>${esc(P.k.p)}</b>, ${ageK(P.k)} ans${","<div><b>${esc(P.k.p)}</b>, ${ageK(P.k)} ans${(initPetits(P.k),P.k.ptits.length)?` · ${P.k.ptits.length} enfant${P.k.ptits.length>1?'s':''} (${P.k.ptits.map(x=>x.p).join(', ')})`:''}${")
open(p,'w').write(s);print('ok15')
s=open(p).read()
rep("${(S.kids||[]).length?` · ${S.kids.length} enfant${S.kids.length>1?'s':''}`:''}${(S.lignee||[]).length?","${(S.kids||[]).length?` · ${S.kids.length} enfant${S.kids.length>1?'s':''}`:''}${nbPetits()?` · ${nbPetits()} petit${nbPetits()>1?'s':''}-enfant${nbPetits()>1?'s':''}`:''}${(S.lignee||[]).length?")
open(p,'w').write(s);print('ok15b')
