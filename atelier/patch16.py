p='une-seule-vie.html';s=open('v16.html').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep("/* ---------- moteur ---------- */",open('immo2.js').read()+"\n/* ---------- moteur ---------- */")
rep("S.actifs=S.actifs.filter(a=>{let g=","S.actifs=S.actifs.filter(a=>{if(a.t==='cfa')return true;let g=")
rep("if(lp)B.push(['Loyers perçus',lp]);","if(lp)B.push(['Loyers perçus',lp]);const tf=Math.round((S.immo||[]).reduce((a,b)=>a+b.v*.006,0)/12);if(tf)B.push(['Taxe foncière, charges et entretien',-tf]);")
open(p,'w').write(s);print('ok16')
