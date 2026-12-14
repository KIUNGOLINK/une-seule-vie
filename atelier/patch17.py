p='une-seule-vie.html';s=open('v17.html').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep("/* ---------- moteur ---------- */",open('bd.js').read()+"\n/* ---------- moteur ---------- */")
rep(".ink .oeil *,.ink text{stroke:none}",".ink .oeil *,.ink text{stroke:none}\n.bd :is(rect,path,circle,ellipse,polygon):not([opacity]):not([stroke]):not([filter]):not([fill^=url]):not(.etoile){stroke:#15120f;stroke-width:2.2px;stroke-linejoin:round;paint-order:stroke fill}\n.bd .ink :is(rect,path,circle,ellipse,polygon):not([stroke]){stroke-width:2.4px}\n.bd .oeil *{stroke:none!important}")
# yeux mi-clos, l'air blasé, quand le moral est moyen
rep('<circle cx="${60+s*dx+.8}" cy="${ey-.7}" r=".7" fill="#fff"/>','<circle cx="${60+s*dx+.8}" cy="${ey-.7}" r=".7" fill="#fff"/>${!happy&&!sad&&!bebe?`<path d="M${60+s*dx-4.2} ${ey+.3} Q${60+s*dx} ${ey-5} ${60+s*dx+4.2} ${ey+.3} Z" fill="${P}"/><path d="M${60+s*dx-4.2} ${ey+.3} Q${60+s*dx} ${ey-1.3} ${60+s*dx+4.2} ${ey+.3}" stroke="#2a1a10" stroke-width="1.1" fill="none"/>`:\'\'}')
open(p,'w').write(s);print('ok17')
