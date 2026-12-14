p='une-seule-vie.html';s=open('v18.html').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep("/* ---------- moteur ---------- */",open('decors.js').read()+"\n/* ---------- moteur ---------- */")
open(p,'w').write(s);print('ok18',len(s))
