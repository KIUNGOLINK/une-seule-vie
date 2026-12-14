import re
p='une-seule-vie.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
imp=open('imprevus.js').read().replace("function versLaRue(){job('rue');","function versLaRue(){CINE=CINE||'rue';job('rue');")
met=open('meteo.js').read()
css=re.search(r"const METEO_CSS=`([^`]*)`",met).group(1)
rep("@media(prefers-reduced-motion:reduce)",css+"@media(prefers-reduced-motion:reduce)")
rep("/* ---------- moteur ---------- */",met+imp+"\n/* ---------- moteur ---------- */")
rep(" if(type==='luxe'){",open('cine2.js').read()+" if(type==='luxe'){")
# un propriétaire n'est pas expulsé
rep("si:()=>S.argent<-6000&&!['rue','pro','patron','prison'].includes(S.job)&&!S.flags.heberge,","si:()=>S.argent<-6000&&!['rue','pro','patron','prison'].includes(S.job)&&!S.flags.heberge&&logementCourant()!=='proprio',")
rep("{t:'Tenir jusqu\\'au bout',f:()=>{job('rue');","{t:'Tenir jusqu\\'au bout',f:()=>{CINE='rue';job('rue');")
# plus d'imprévus chaque année
rep("  if(!out.length)out.push(S.age<6?'petit':'annee');","  if(S.age>=18&&ch(.5)){const gid=genere();if(gid)out.push(gid)}\n  if(!out.length)out.push(S.age<6?'petit':'annee');")
# animal détaillé dans le quartier
old=s[s.index("  if(S.pet&&amb!=='rue')o+=`<g transform=\"translate(${gx-30} 262)\">"):]
old=old[:old.index("\n")]
s=s.replace(old,"  if(S.pet&&amb!=='rue')o+=animalSVG(S.pet,gx-34,266,1.1);",1)
# météo dans le quartier et par la baie
rep(" o+=`<rect x=\"10\" y=\"10\" width=\"${titres[amb].length*7.4+20}\"",""" o+=meteoSVG(0,W,H);
 o+=`<rect x="10" y="10" width="${titres[amb].length*7.4+20}\"""")
rep(" // la pièce (vue en coupe)\n"," o+=meteoSVG(F+120,W-F-120,H);\n // la pièce (vue en coupe)\n")
# animal à la maison
rep(" o+=persoMini(looks(),x0+14,252,140);"," o+=persoMini(looks(),x0+14,252,140);if(S.pet&&!['rue','prison'].includes(st))o+=animalSVG(S.pet,250,254,1.2);")
open(p,'w').write(s);print('ok10')
s=open(p).read()
rep(" if(moment==='nuit')o+=`<rect width=\"${F+120}\" height=\"${H}\" fill=\"#ffb84d\" opacity=\".07\"/><rect x=\"${F-40}\" y=\"40\" width=\"130\" height=\"110\" fill=\"#0b1640\" opacity=\".55\"/>`;"," if(moment==='nuit')o+=`<rect width=\"${F+120}\" height=\"${H}\" fill=\"#ffb84d\" opacity=\".07\"/>`;")
rep(" // les habitants\n"," if(moment==='nuit')o+=`<rect x=\"${F-40}\" y=\"40\" width=\"130\" height=\"110\" fill=\"#0b1640\" opacity=\".55\"/>`;\n // les habitants\n")
rep("animalSVG(S.pet,250,254,1.2)","animalSVG(S.pet,246,256,1.45)")
open(p,'w').write(s);print('ok10b')
