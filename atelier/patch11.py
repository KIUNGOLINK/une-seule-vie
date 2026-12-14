p='une-seule-vie.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
# remplacer anciens DESTINS / destinEnfant / fem
i=s.index("const DESTINS=[['medecin'");j=s.index("Object.assign(GEN,{\n enfantvie:")
s=s[:i]+open('enfants.js').read()+"\n"+open('primes.js').read()+"\n"+s[j:]
# continuer la vie avec l'enfant : tous les métiers
rep("if(map[D3]){S.job='autre';","const DD=DESTINS.find(x=>x[0]===D3);if(DD&&['elite','haut','artisan','public','tertiaire','terrain','art','sport'].includes(DD[4])){S.job='autre';S.jobT=(t=>t[0].toUpperCase()+t.slice(1))(tg(DD[1]));S.jobRev=k.sal||DD[3];S.jobStat=Math.min(88,40+DD[2]*7)}else if(DD&&DD[4]==='entrepreneur'&&D3!=='entrepreneur'){startCar('entreprise',1);S.jalons=[]}else if(map[D3]){S.job='autre';")
# primes en fin d'année
rep("const rev=revenu();S.argent+=rev*12;","const rev=revenu();S.argent+=rev*12;const PR=primesAnnee();if(PR)S.argent+=PR.t;")
rep("const st=S.st;const b={rev,liv:0,cry:null};","const st=S.st;const b={rev,liv:0,cry:null,prime:PR};")
rep("if(b.lache)L.push(","if(b.prime)L.push(`En plus de ton salaire sur 12 mois : ${b.prime.det.join(' · ')}.`);if(b.lache)L.push(")
rep("<b style=\"white-space:nowrap\">${r>=0?'+':'−'}${eur(Math.abs(r))}</b></div></details>`}","<b style=\"white-space:nowrap\">${r>=0?'+':'−'}${eur(Math.abs(r))}</b></div>${estSalarie()?`<p style=\"margin:8px 0 0;font-size:14px;color:var(--mute)\">Ton employeur : ${avantagesTexte()}.</p>`:''}</details>`}")
open(p,'w').write(s);print('ok11')
