import json,base64,io,os
from PIL import Image
P={'P1':['Casio F-91W','Swatch','Apple Watch','Tissot PRX','TAG Heuer Carrera','Omega Seamaster','Rolex Submariner','Rolex Daytona (occasion)','Rolex Day-Date en or','Audemars Piguet Royal Oak','Patek Philippe Nautilus','Richard Mille RM 011'],
 'P2':['Ensemble Nike Tech Fleece','Doudoune The North Face','Doudoune Moncler','Sweat Louis Vuitton','Costume sur mesure','Veste Dior','Manteau en cachemire Hermès','Nike Air Force 1','Air Jordan 1','Balenciaga Triple S','Christian Louboutin','Dior B23'],
 'P3':['Sac Longchamp','Louis Vuitton Neverfull','Chanel Classic Flap','Hermès Birkin (marché)','Chaîne en or 18 carats',"Boucles d'oreilles en diamants",'Grillz en or','Collier de diamants sur mesure','Rolex Daytona « Paul Newman » (enchères)','Un bouquet de fleurs','Un parfum de créateur','Une bague en diamants'],
 'P4':['iPhone 17 Pro','PlayStation 5 Pro','PC gamer haut de gamme','MacBook Pro','TV OLED 77 pouces','Salle de sport à la maison','Caméra et éclairage pro',"Studio d'enregistrement",'Moto Ducati Panigale V4','Hélicoptère Robinson R44','Jet privé Cessna Citation','Yacht de 50 mètres']}
AU=json.load(open('autos.json'));P['P5']=AU[:12];P['P6']=AU[12:24];P['P7']=[AU[24],'Œuvre de Basquiat (enchères)','Dîner étoilé','Voyage','Maldives','Maillot dédicacé','Clés','Billets','Lingots','Champagne','Trophée','Médaille']
RATIO={}
out={}
for pl,names in P.items():
  f=f'icones/{pl}.png'
  if not os.path.exists(f):continue
  im=Image.open(f).convert('RGBA').resize((1536,1024))
  W,H=384,341
  for k,n in enumerate(names):
    if not n:continue
    c,r=k%4,k//4
    cell=im.crop((c*W,r*H,(c+1)*W,(r+1)*H if r<2 else 1024))
    px=cell.load()
    for y in range(cell.height):
      for x in range(cell.width):
        R,G,B,A=px[x,y]
        if A<70 or (A<(250 if pl in ('P1','P3','P7') else 170) and R>G+50 and R>B+50): px[x,y]=(R,G,B,0)
    bb=cell.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
    if not bb:continue
    cell=cell.crop(bb);cell.thumbnail((320,240) if pl in ('P5','P6','P7') else (240,240),Image.LANCZOS);RATIO[n]=round(cell.width/cell.height,3)
    b=io.BytesIO();cell.save(b,'WEBP',quality=82,method=6)
    out[n]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
    cell.save(f'icones/_{pl}_{k+1}.png')
for pl in ('F1','F2'):
  f=f'icones/{pl}.png'
  if not os.path.exists(f):continue
  im=Image.open(f).convert('RGBA').resize((1536,1024))
  for k in range(12):
    c,r=k%6,k//6
    cell=im.crop((c*256,r*512,(c+1)*256,(r+1)*512));px=cell.load()
    for y in range(cell.height):
      for x in range(cell.width):
        R_,G_,B_,A_=px[x,y]
        if A_<140 or (A_<235 and R_>B_+60 and (R_>G_+40 or G_>B_+80)): px[x,y]=(R_,G_,B_,0)
    bb=cell.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox()
    if not bb:continue
    cell=cell.crop(bb);cell.thumbnail((200,320),Image.LANCZOS)
    n=f'{pl}-{k+1}';RATIO[n]=round(cell.width/cell.height,3)
    b=io.BytesIO();cell.save(b,'WEBP',quality=80,method=6)
    out[n]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
    cell.save(f'icones/_{n}.png')
js='/* --- icônes illustrées --- */\nconst ICONES='+json.dumps(out,ensure_ascii=False)+';\nconst ICO_R='+json.dumps(RATIO,ensure_ascii=False)+';\n'
js+=r"""
const icoImg=(n,sz)=>`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" aria-hidden="true"><image href="${ICONES[n]}" x="2" y="2" width="96" height="96" preserveAspectRatio="xMidYMid meet"/></svg>`;
const _montreBD=montreSVG;montreSVG=function(n,sz=46){return ICONES[n]?icoImg(n,sz):_montreBD(n,sz)};
const CAD_ICO={'Un sac Hermès Birkin':'Hermès Birkin (marché)','Une Rolex Submariner':'Rolex Submariner','Une PlayStation 5 avec dix jeux':'PlayStation 5 Pro','Une Porsche 911':'Porsche 911 Carrera','Un dîner dans un restaurant étoilé':'Dîner étoilé','Un week-end surprise à Rome':'Voyage','Un voyage surprise aux Maldives':'Maldives','Un maillot dédicacé de son joueur préféré':'Maillot dédicacé','Un appartement à son nom':'Clés'};
const _cadBD=rendreCadeau;rendreCadeau=function(E){_cadBD(E);E.querySelectorAll('[data-cad]').forEach(b=>{const c=CADEAUX[+b.dataset.cad];const n=ICONES[c[0]]?c[0]:CAD_ICO[c[0]];if(!n||!ICONES[n])return;const o=b.closest('.offre');if(o&&!o.querySelector('.vign'))o.insertAdjacentHTML('afterbegin',`<span class="vign">${icoImg(n,52)}</span>`)})};
const _voitBD=voitureSVG;
const autoParPrix=p=>{let b=null,d=1e99;for(const A of AUTOS)if(ICONES[A[0]]){const e=Math.abs(Math.log((p||1)/A[1]));if(e<d){d=e;b=A[0]}}return b};
voitureSVG=function(x,y,p,nom){const n=nom&&ICONES[nom]?nom:(!nom?autoParPrix(p):null);if(!n)return _voitBD(x,y,p,nom);const w=104,h=w/(ICO_R[n]||2.4);return `<g transform="translate(${x} ${y})"><image href="${ICONES[n]}" x="-4" y="${(-h+4).toFixed(1)}" width="${w}" height="${h.toFixed(1)}"/></g>`};
const _objetBD=objetSVG;objetSVG=function(I,sz=46){return I&&ICONES[I.n]?icoImg(I.n,sz):_objetBD(I,sz)};
"""
open('icones.js','w').write(js);print(len(out),len(js))
