const YEUX=['#3b2a1f','#5b7a3a','#3d6fa8','#7a5230'];
const corpEff=()=>Math.max(0,Math.min(2.6,(S.look.corp??1)+(S.poids||0)));
function porte(){const P={};for(const sl in (S.porte||{})){const b=(S.biens||[])[S.porte[sl]];if(b&&b.sl===sl)P[sl]=b}return P}
const looks=()=>{const P=porte();return {...S.look,genre:S.genre,age:S.age,moral:S.st.moral,sante:S.st.sante,tenue:P.haut&&S.age>=12?[P.haut.v,P.haut.ty]:tenue(),corp:corpEff(),montre:P.montre&&P.montre.v,bijou:P.bijou&&P.bijou.v,sac:P.sac&&P.sac.v,chaussures:P.chaussures&&P.chaussures.v}};
function tete(L){
  const age=L.age,peau=PEAUX[L.peau],ch_=age>=62?'#c9c9c4':age>=50&&L.style!=='rase'?'#6d655d':COULEURS[L.couleur];
  const bebe=age<3,enf=age<12;const hy=bebe?66:enf?62:58,hr=bebe?28:enf?25:23;const [tc,ty]=L.tenue;let back='',f='';
  if(!bebe&&(L.style==='long'||L.style==='tresses'))back+=`<path d="M${60-hr-4} ${hy-4} Q${60-hr-8} ${hy+30} ${60-hr+2} ${hy+42} L${60+hr-2} ${hy+42} Q${60+hr+8} ${hy+30} ${60+hr+4} ${hy-4} Z" fill="${ch_}"/>`;
  if(!bebe&&L.style==='afro')back+=`<circle cx="60" cy="${hy-8}" r="${hr+10}" fill="${ch_}"/>`;
  if(ty==='capuche')back+=`<path d="M${60-hr-8} ${hy+30} Q${60-hr-10} ${hy-hr-6} 60 ${hy-hr-8} Q${60+hr+10} ${hy-hr-6} ${60+hr+8} ${hy+30} Z" fill="${tc}"/>`;
  f+=`<ellipse cx="${60-hr}" cy="${hy+2}" rx="4" ry="5.5" fill="${peau}"/><ellipse cx="${60+hr}" cy="${hy+2}" rx="4" ry="5.5" fill="${peau}"/>`;
  if(L.boucles&&!bebe||L.bijou==='diamants')f+=`<circle cx="${60-hr}" cy="${hy+8}" r="${L.bijou==='diamants'?2.6:1.8}" fill="${L.bijou==='diamants'?'#e8f7ff':'#ffc83d'}" stroke="#fff" stroke-width=".6"/><circle cx="${60+hr}" cy="${hy+8}" r="${L.bijou==='diamants'?2.6:1.8}" fill="${L.bijou==='diamants'?'#e8f7ff':'#ffc83d'}" stroke="#fff" stroke-width=".6"/>`;
  const jw=hr+Math.max(0,(L.corp??1)-1)*2.5;
  f+=`<ellipse cx="60" cy="${hy}" rx="${jw}" ry="${hr+(bebe?0:3)}" fill="${peau}"/>`;
  const top=hy-hr-(bebe?0:3);
  if(bebe)f+=`<path d="M56 ${top+2} q4 -6 8 0" fill="none" stroke="${ch_}" stroke-width="2.5" stroke-linecap="round"/>`;
  else if(L.style==='rase')f+=`<path d="M${60-hr} ${hy-4} Q${60-hr} ${top} 60 ${top} Q${60+hr} ${top} ${60+hr} ${hy-4} Q60 ${top+8} ${60-hr} ${hy-4}Z" fill="${ch_}" opacity=".45"/>`;
  else if(L.style==='afro')f+=`<path d="M${60-hr-2} ${hy-2} Q${60-hr} ${top-4} 60 ${top-4} Q${60+hr} ${top-4} ${60+hr+2} ${hy-2} Q60 ${top+10} ${60-hr-2} ${hy-2}Z" fill="${ch_}"/>`;
  else if(L.style==='boucles'){for(let i=0;i<7;i++){const a=Math.PI*(1.05+i*.15);f+=`<circle cx="${60+Math.cos(a)*(hr-2)}" cy="${hy-3+Math.sin(a)*(hr+1)}" r="7" fill="${ch_}"/>`}}
  else{f+=`<path d="M${60-hr-1} ${hy+(L.style==='long'?6:-2)} Q${60-hr-2} ${top-3} 60 ${top-3} Q${60+hr+2} ${top-3} ${60+hr+1} ${hy+(L.style==='long'?6:-2)} Q${60+hr-6} ${top+9} 60 ${top+8} Q${60-hr+4} ${top+10} ${60-hr-1} ${hy+(L.style==='long'?6:-2)}Z" fill="${ch_}"/>`;
    if(L.style==='chignon')f+=`<circle cx="60" cy="${top-6}" r="9" fill="${ch_}"/>`;
    if(L.style==='tresses')for(const x of[-1,1])f+=`<path d="M${60+x*(hr+1)} ${hy} l${x*2} 34" stroke="${ch_}" stroke-width="5" stroke-linecap="round" stroke-dasharray="5 2"/>`}
  if(ty==='casquette')f+=`<path d="M${60-hr-1} ${hy-8} Q60 ${top-8} ${60+hr+1} ${hy-8} Z" fill="${tc}"/><rect x="${60-hr-1}" y="${hy-10}" width="${hr*2+12}" height="5" rx="2" fill="${tc}"/><text x="60" y="${hy-12}" text-anchor="middle" font-size="7" font-weight="800" fill="#ffc83d" font-family="Archivo,sans-serif">M</text>`;
  const ey=hy+(bebe?2:0),dx=bebe?9:8;const sad=L.moral<30,happy=L.moral>60;const sc=ch_==='#c9c9c4'?'#8b8b86':ch_;
  if(!bebe)f+=`<path d="M${60-dx-4} ${ey-7+(sad?2:0)} l7 ${sad?-2:-1}" stroke="${sc}" stroke-width="2" stroke-linecap="round"/><path d="M${60+dx+4} ${ey-7+(sad?2:0)} l-7 ${sad?-2:-1}" stroke="${sc}" stroke-width="2" stroke-linecap="round"/>`;
  const iris=YEUX[L.yeux||0];
  f+=`<g class="oeil"><ellipse cx="${60-dx}" cy="${ey}" rx="3" ry="${bebe?3.4:3.1}" fill="#fff"/><circle cx="${60-dx}" cy="${ey+.3}" r="2.1" fill="${iris}"/><circle cx="${60-dx}" cy="${ey+.3}" r="1" fill="#111"/></g><g class="oeil"><ellipse cx="${60+dx}" cy="${ey}" rx="3" ry="${bebe?3.4:3.1}" fill="#fff"/><circle cx="${60+dx}" cy="${ey+.3}" r="2.1" fill="${iris}"/><circle cx="${60+dx}" cy="${ey+.3}" r="1" fill="#111"/></g>`;
  if(L.lunettes&&!bebe)f+=`<g fill="none" stroke="#1b1b1b" stroke-width="1.6"><rect x="${60-dx-5.5}" y="${ey-4.5}" width="11" height="9" rx="3"/><rect x="${60+dx-5.5}" y="${ey-4.5}" width="11" height="9" rx="3"/><path d="M${60-dx+5.5} ${ey} h${2*dx-11}"/></g>`;
  if(enf)f+=`<circle cx="${60-dx-4}" cy="${ey+7}" r="3.5" fill="#ff7a7a" opacity=".3"/><circle cx="${60+dx+4}" cy="${ey+7}" r="3.5" fill="#ff7a7a" opacity=".3"/>`;
  f+=`<path d="M59 ${ey+4} q1.5 3 0 4" fill="none" stroke="#0003" stroke-width="1.3" stroke-linecap="round"/>`;
  const my=ey+11;
  f+=happy?`<path d="M53 ${my} Q60 ${my+7} 67 ${my}" fill="${L.bijou==='grillz'?'#ffc83d':'none'}" stroke="#5b2a20" stroke-width="2.2" stroke-linecap="round"/>`:sad?`<path d="M54 ${my+4} Q60 ${my-2} 66 ${my+4}" fill="none" stroke="#5b2a20" stroke-width="2.2" stroke-linecap="round"/>`:`<path d="M55 ${my+2} L65 ${my+2}" stroke="#5b2a20" stroke-width="2.2" stroke-linecap="round"/>`;
  if(L.genre==='m'&&L.barbe&&age>=19)f+=`<path d="M${60-hr+3} ${hy+4} Q${60-hr+4} ${hy+hr+6} 60 ${hy+hr+6} Q${60+hr-4} ${hy+hr+6} ${60+hr-3} ${hy+4} Q60 ${my+12} ${60-hr+3} ${hy+4}Z" fill="${ch_}" opacity=".85"/>`;
  if(age>=60)f+=`<path d="M${60-dx-6} ${ey+2} l-3 2 M${60+dx+6} ${ey+2} l3 2" stroke="#0003" stroke-width="1.4"/>`;
  if(L.sante<25)f+=`<rect x="${60+hr-10}" y="${hy-hr+2}" width="12" height="5" rx="2" fill="#fff" transform="rotate(30 ${60+hr-4} ${hy-hr+4})"/>`;
  return {back,front:f,hy,hr,peau}}
function hautDeco(ty,sh,y2,lx,rx){let o='';
  if(ty==='maillot')o+=`<text x="60" y="${sh+20}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Archivo,sans-serif">${S.age<18?'7':'10'}</text>`;
  if(ty==='costume')o+=`<path d="M60 ${sh-4} L52 ${sh+4} L60 ${y2} L68 ${sh+4} Z" fill="#fff"/><path d="M60 ${sh} l-3 6 l3 20 l3 -20 z" fill="#b51f2e"/>`;
  if(ty==='chemise')o+=`<path d="M52 ${sh-3} L60 ${sh+6} L68 ${sh-3}" fill="none" stroke="#ffffffaa" stroke-width="2"/>`;
  if(ty==='gilet')o+=`<rect x="${lx+6}" y="${sh+10}" width="${rx-lx-12}" height="5" fill="#fff" opacity=".8"/>`;
  if(ty==='blouse')o+=`<path d="M60 ${sh-4} L60 ${y2}" stroke="#0002" stroke-width="2"/>`;
  if(ty==='doudoune')for(let y=sh+6;y<y2;y+=9)o+=`<path d="M${lx+3} ${y} Q60 ${y+3} ${rx-3} ${y}" fill="none" stroke="#0004" stroke-width="1.4"/>`;
  return o}
function avatarSVG(L){
  const T=tete(L),bebe=L.age<3,enf=L.age<12,[tc,ty]=L.tenue,w=1+((L.corp??1)-1)*.12;
  const mood=L.moral>60?'#2fbf7b':L.moral>30?'#4f8f74':'#a8564b';
  const sh=bebe?96:enf?92:88,l=60-(bebe?30:44)*w,r=60+(bebe?30:44)*w;
  let o=`<svg viewBox="0 0 120 120" class="av" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="${mood}" opacity=".55"/><g class="corps">${T.back}`;
  o+=`<path d="M${l} 122 Q${l+2} ${sh} 60 ${sh-4} Q${r-2} ${sh} ${r} 122 Z" fill="${tc}"/><rect x="53" y="${T.hy+T.hr-6}" width="14" height="${sh-T.hy-T.hr+4}" rx="5" fill="${T.peau}"/>`+hautDeco(ty,sh,122,l,r);
  if(L.bijou==='chaine'||L.bijou==='collier')o+=`<path d="M51 ${sh-4} Q60 ${sh+10} 69 ${sh-4}" fill="none" stroke="${L.bijou==='collier'?'#e8f7ff':'#e6b422'}" stroke-width="2.4"/>`;
  return o+T.front+'</g></svg>'}
function corpsSVG(L){
  const T=tete(L),[tc,ty]=L.tenue,w=.86+(L.corp??1)*.15,bebe=L.age<3,enf=L.age<12;
  const sc=bebe?.5:enf?.62+(L.age-3)*.035:L.age<16?.9:1;
  const pant=ty==='costume'?(tc==='#b07a3c'?'#3a2b20':'#1c2029'):ty==='capuche'?tc:ty==='maillot'?'#f4f4f0':ty==='blouse'?'#e9edf2':'#34507a';
  const shoe=L.chaussures||'#2b2b2b',lx=60-27*w,rx=60+27*w,sh=88,y2=ty==='blouse'?182:162;
  let b=`<rect x="53" y="${T.hy+T.hr-6}" width="14" height="${sh-T.hy-T.hr+6}" rx="5" fill="${T.peau}"/>`;
  b+=`<rect x="${60-15*w}" y="158" width="${13*w}" height="76" rx="6" fill="${pant}"/><rect x="${60+2*w}" y="158" width="${13*w}" height="76" rx="6" fill="${pant}"/>`;
  b+=`<ellipse cx="${60-9*w}" cy="236" rx="${10+w}" ry="5.5" fill="${shoe}"/><ellipse cx="${60+9*w}" cy="236" rx="${10+w}" ry="5.5" fill="${shoe}"/>`;
  b+=`<path d="M${lx-6} ${sh+8} Q${lx-8} ${sh+40} ${lx-4} ${sh+64}" stroke="${tc}" stroke-width="${11*w}" stroke-linecap="round" fill="none"/><path d="M${rx+6} ${sh+8} Q${rx+8} ${sh+40} ${rx+4} ${sh+64}" stroke="${tc}" stroke-width="${11*w}" stroke-linecap="round" fill="none"/>`;
  b+=`<circle cx="${lx-4}" cy="${sh+70}" r="5.5" fill="${T.peau}"/><circle cx="${rx+4}" cy="${sh+70}" r="5.5" fill="${T.peau}"/>`;
  b+=`<path d="M${lx} ${y2} L${lx-2} ${sh+10} Q${lx} ${sh-2} 60 ${sh-4} Q${rx} ${sh-2} ${rx+2} ${sh+10} L${rx} ${y2} Z" fill="${tc}"/>`+hautDeco(ty,sh,y2,lx,rx);
  if(L.montre){const mc={or:'#e6b422',acier:'#c9ced6',noir:'#222',rose:'#e7a78f'}[L.montre]||'#c9ced6';b+=`<rect x="${rx-3}" y="${sh+59}" width="14" height="6" rx="2" fill="${mc}"/><circle cx="${rx+4}" cy="${sh+62}" r="4.2" fill="${mc}" stroke="#0005" stroke-width=".8"/><circle cx="${rx+4}" cy="${sh+62}" r="2.4" fill="${L.montre==='noir'?'#444':'#1b2a44'}"/>`}
  if(L.sac)b+=`<path d="M${lx-11} ${sh+74} q7 -12 14 0" fill="none" stroke="${L.sac}" stroke-width="2.2"/><rect x="${lx-15}" y="${sh+73}" width="22" height="17" rx="3" fill="${L.sac}"/>`;
  if(L.bijou==='chaine'||L.bijou==='collier')b+=`<path d="M51 ${sh-4} Q60 ${sh+12} 69 ${sh-4}" fill="none" stroke="${L.bijou==='collier'?'#e8f7ff':'#e6b422'}" stroke-width="2.4"/>`;
  return `<svg viewBox="0 0 120 250" class="av" aria-hidden="true"><ellipse cx="60" cy="240" rx="34" ry="5" fill="#0002"/><g transform="translate(${60-60*sc} ${242-242*sc}) scale(${sc})"><g class="corps">${T.back}${b}${T.front}</g></g></svg>`}

/* ---------- boutique, garde-robe ---------- */
const ITEMS=[
 ['montres','montre','Casio F-91W',20,.9,0,'noir'],['montres','montre','Swatch',120,.7,0,'noir'],['montres','montre','Apple Watch',450,.5,1,'noir'],['montres','montre','Tissot PRX',700,.75,1,'acier'],['montres','montre','TAG Heuer Carrera',6000,.85,3,'acier'],['montres','montre','Omega Seamaster',7000,.92,4,'acier'],['montres','montre','Rolex Submariner',13000,1.04,7,'acier'],['montres','montre','Rolex Daytona (occasion)',32000,1.04,10,'or'],['montres','montre','Rolex Day-Date en or',45000,1.02,11,'or'],['montres','montre','Audemars Piguet Royal Oak',70000,1.03,13,'acier'],['montres','montre','Patek Philippe Nautilus',120000,1.04,15,'acier'],['montres','montre','Richard Mille RM 011',250000,1.03,18,'noir'],['montres','montre','Rolex Daytona « Paul Newman » (enchères)',5000000,1.05,25,'or'],
 ['mode','haut','Ensemble Nike Tech Fleece',200,.15,1,'#2b2f36','capuche'],['mode','haut','Doudoune The North Face',350,.3,1,'#1d1d1f','doudoune'],['mode','haut','Doudoune Moncler',1800,.35,4,'#1f2a44','doudoune'],['mode','haut','Sweat Louis Vuitton',1300,.25,4,'#6b4f2a','capuche'],['mode','haut','Costume sur mesure',2500,.25,4,'#1e2430','costume'],['mode','haut','Veste Dior',4500,.3,6,'#2a2a2e','costume'],['mode','haut','Manteau en cachemire Hermès',9000,.35,7,'#b07a3c','costume'],
 ['mode','chaussures','Nike Air Force 1',120,.2,0,'#f5f5f5'],['mode','chaussures','Air Jordan 1',200,.6,1,'#c8102e'],['mode','chaussures','Balenciaga Triple S',1000,.3,3,'#d9d4c7'],['mode','chaussures','Christian Louboutin',900,.3,3,'#111111'],['mode','chaussures','Dior B23',1200,.3,3,'#e8e8e8'],
 ['mode','sac','Sac Longchamp',150,.4,0,'#26355e'],['mode','sac','Louis Vuitton Neverfull',2000,.75,4,'#7a5230'],['mode','sac','Chanel Classic Flap',11000,1.03,8,'#151515'],['mode','sac','Hermès Birkin (marché)',30000,1.05,12,'#c8792f'],
 ['bijoux','bijou','Chaîne en or 18 carats',3500,1.01,4,'chaine'],['bijoux','bijou','Boucles d\'oreilles en diamants',8000,.8,5,'diamants'],['bijoux','bijou','Grillz en or',1500,.3,3,'grillz'],['bijoux','bijou','Collier de diamants sur mesure',120000,.85,15,'collier'],
 ['materiel',null,'iPhone 17 Pro',1329,.55,1],['materiel',null,'PlayStation 5 Pro',800,.6,0],['materiel',null,'PC gamer haut de gamme',2500,.5,0],['materiel',null,'MacBook Pro',2700,.6,0],['materiel',null,'TV OLED 77 pouces',3000,.6,1],['materiel',null,'Salle de sport à la maison',4000,.7,0,null,null,0,'gym'],['materiel',null,'Caméra et éclairage pro',6000,.6,1,null,null,0,'camera'],['materiel',null,'Studio d\'enregistrement',25000,.7,3,null,null,0,'studio'],
 ['prestige',null,'Moto Ducati Panigale V4',30000,.85,4,null,null,150],['prestige',null,'Hélicoptère Robinson R44',500000,.9,10,null,null,4000],['prestige',null,'Œuvre de Basquiat (enchères)',15000000,1.05,20],['prestige',null,'Jet privé Cessna Citation',10000000,.9,20,null,null,60000],['prestige',null,'Yacht de 50 mètres',30000000,.92,25,null,null,150000]
].map(x=>({c:x[0],sl:x[1],n:x[2],p:x[3],k:x[4],r:x[5],v:x[6],ty:x[7],cout:x[8]||0,fx:x[9]||null}));
const CATS=[['montres','Montres'],['mode','Mode'],['bijoux','Bijoux'],['materiel','Matériel'],['prestige','Prestige']];
const SLOTS={montre:'Montre',haut:'Haut',chaussures:'Chaussures',sac:'Sac',bijou:'Bijou'};
const aMat=fx=>(S.biens||[]).some(b=>b.fx===fx);
function acheter(I){S.biens=S.biens||[];S.porte=S.porte||{};S.argent-=I.p;S.biens.push({n:I.n,sl:I.sl,v:I.p,k:I.k,col:I.v,ty:I.ty,cout:I.cout,fx:I.fx});const i=S.biens.length-1;if(I.sl){const cur=S.biens[S.porte[I.sl]];if(!cur||cur.v<=I.p)S.porte[I.sl]=i}D=[];m({moral:I.p>=1e4?6:2,reput:I.r});if(I.p>=10000)S.jalons.push({age:S.age,t:`${I.n} à ${S.age} ans`})}
function vendreBien(i){const b=S.biens[i];S.argent+=Math.round(b.v);S.biens.splice(i,1);for(const sl in S.porte){if(S.porte[sl]===i)delete S.porte[sl];else if(S.porte[sl]>i)S.porte[sl]--}return b}
function rendreBoutique(E){const tab=UI.tab||'montres';
 E.innerHTML=`<div class="card libre">${retour}<h2>Boutique</h2><p class="vide" style="margin:0 0 8px">Prix indicatifs 2026. Les montres de prestige et les sacs iconiques prennent de la valeur avec le temps ; la mode et le matériel en perdent. Ce que tu portes se voit sur ton personnage.</p>${UI.res||''}<div class="seg" style="margin-bottom:10px">${CATS.map(([k,l])=>`<button type="button" data-tab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>
 ${ITEMS.map((I,i)=>[I,i]).filter(([I])=>I.c===tab).map(([I,i])=>`<div class="offre"><div><b>${esc(I.n)}</b><small>${eur(I.p)}${I.k>1?' · prend de la valeur':I.k>=.9?' · garde sa valeur':''}${I.cout?` · ${eur(I.cout)} de frais par mois`:''}${I.fx==='gym'?' · tes entraînements rapportent plus':I.fx==='camera'?' · aide une carrière sur les réseaux':I.fx==='studio'?' · aide une carrière musicale':''}</small></div><button class="btn" data-it="${i}" ${S.argent>=I.p?'':'disabled'}>Acheter</button></div>`).join('')}</div>`;
 $('ret').onclick=()=>{UI.vue='menu';UI.res='';rendre()};
 E.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{UI.tab=b.dataset.tab;UI.res='';rendre()});
 E.querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{const I=ITEMS[+b.dataset.it];if(S.argent<I.p)return;acheter(I);UI.res=`<div class="msg">Acheté : ${esc(I.n)}.${I.sl?' Tu le portes déjà.':''}</div>`;finChoix()});
}
function rendrePerso(E){S.biens=S.biens||[];S.porte=S.porte||{};const P=porte();
 E.innerHTML=`<div class="card libre">${retour}<h2>Ton personnage</h2><div class="perso"><div class="avfull">${corpsSVG(looks())}</div><div>${UI.res||''}${Object.entries(SLOTS).map(([sl,l])=>{const L=S.biens.map((b,i)=>[b,i]).filter(([b])=>b.sl===sl);return `<div class="cat">${l}</div>${L.length?L.map(([b,i])=>`<div class="offre"><div><b>${esc(b.n)}</b><small>Valeur ${eur(b.v)}${P[sl]===b?' · tu le portes':''}</small></div><div class="cotes"><button data-po="${i}">${P[sl]===b?'Retirer':'Porter'}</button><button data-ve="${i}">Revendre</button></div></div>`).join(''):`<p class="vide" style="margin:0">Rien pour l'instant.</p>`}`}).join('')}
 ${S.biens.some(b=>!b.sl)?`<div class="cat">Matériel et prestige</div>${S.biens.map((b,i)=>[b,i]).filter(([b])=>!b.sl).map(([b,i])=>`<div class="offre"><div><b>${esc(b.n)}</b><small>Valeur ${eur(b.v)}${b.cout?` · ${eur(b.cout)} de frais par mois`:''}</small></div><button class="btn" data-ve="${i}">Revendre</button></div>`).join('')}`:''}
 <button class="btn plein" id="shop" style="width:100%;margin-top:14px">Aller à la boutique</button></div></div></div>`;
 $('ret').onclick=()=>{UI.vue='menu';UI.res='';rendre()};$('shop').onclick=()=>{UI.vue='boutique';UI.res='';rendre()};
 E.querySelectorAll('[data-po]').forEach(b=>b.onclick=()=>{const i=+b.dataset.po,B=S.biens[i];if(S.porte[B.sl]===i)delete S.porte[B.sl];else S.porte[B.sl]=i;UI.res='';finChoix()});
 E.querySelectorAll('[data-ve]').forEach(b=>b.onclick=()=>{const B=vendreBien(+b.dataset.ve);UI.res=`<div class="msg">Revendu : ${esc(B.n)}, ${eur(B.v)}.</div>`;finChoix()});
}

/* ---------- enfants ---------- */
const ageK=k=>S.age-k.an;
const mineurs=()=>(S.kids||[]).filter(k=>ageK(k)<18);
const sonFils=k=>k.g==='f'?'Ta fille':'Ton fils';
function naitre(){S.kids=S.kids||[];const g2=ch(.5)?'f':'m';const L=(g2==='f'?PF:PM).filter(x=>x!==S.prenom&&(!S.part||x!==S.part.nom)&&!S.kids.some(k=>k.p===x));const n=pick(L.length?L:(g2==='f'?PF:PM));S.kids.push({p:n,g:g2,an:S.age,rel:65,inv:0});S.flags.enfant=1;S.enfants=S.kids.length;return n}
function coutEnfants(){let c=0;for(const k of S.kids||[]){const a=ageK(k);if(a<3)c+=550;else if(a<11)c+=450;else if(a<18)c+=650;else if(a<25&&k.etud)c+=500}if(S.flags.sansGarde)c=Math.round(c*.25);return c}
function allocs(){const n=(S.kids||[]).filter(k=>ageK(k)<20).length;return n<2?0:n===2?150:345+(n-3)*195}
const DESTINS=[['medecin','médecin',6],['avocat','avocat'+'',5],['entrepreneur','chef d\'entreprise',4],['ingenieur','ingénieur',4],['commercial','commercial',1],['prof','professeur',2],['artiste','artiste qui vit de sa passion',2],['galere','dans la galère, de petit boulot en petit boulot',-2],['reseau','dans le réseau',-4]];
function destinEnfant(k){const sc=k.inv*12+k.rel/2+(S.milieu*8)+Math.min(30,Math.log10(1+Math.max(0,patrimoine()))*3)+R()*40-30;let d;if(sc>75)d=pick(['medecin','avocat','entrepreneur']);else if(sc>55)d=pick(['ingenieur','entrepreneur','prof']);else if(sc>38)d=pick(['commercial','prof','artiste']);else if(sc>20)d='galere';else d=k.rel<35?'reseau':'galere';k.dest=d;return d}
const fem=(k,s)=>k.g!=='f'?s:s.replace('médecin','médecin').replace('avocat','avocate').replace('ingénieur','ingénieure').replace('commercial','commerciale').replace('professeur','professeure');
Object.assign(GEN,{
 enfantvie:{a:[18,95],mk:()=>{const K=(S.kids||[]).map((k,i)=>[k,i]);const types=[];for(const [k,i] of K){const a=ageK(k);if(a>=4&&a<=10)types.push(['ecole',i]);if(a>=8&&a<=14&&!k.talent)types.push(['talent',i]);if(a>=13&&a<=17)types.push(['ado',i]);if(a>=17&&a<=19&&k.etud==null)types.push(['etudes',i]);if(a>=22&&a<=30&&!k.dest)types.push(['destin',i],['destin',i]);if(a>=25&&a<=45&&k.dest&&!k.aide)types.push(['apport',i])}if(!types.length)return {i:-1};const [type,i]=pick(types);return {type,i,x:pick([10000,20000,40000])}},si:p=>p.i>=0&&S.kids&&S.kids[p.i],
  t:p=>{const k=S.kids[p.i],il2=k.g==='f'?'elle':'il';return {ecole:`La maîtresse de ${k.p} te convoque : ${il2} a du mal à suivre en classe.`,talent:`${k.p} a un vrai talent. L'entraîneur veut ${k.g==='f'?'la':'le'} faire entrer en section sport-études : 2 500 € par an.`,ado:`${k.p} rentre à 3 h du matin, sans prévenir. Ce n'est pas la première fois.`,etudes:`${k.p} veut faire des études longues. Il faut payer ${k.g==='f'?'sa':'son'} logement : environ 500 € par mois pendant plusieurs années.`,destin:`${k.p} a ${ageK(k)} ans. Ce que tu lui as donné, en temps et en moyens, se voit maintenant.`,apport:`${k.p} veut acheter son premier appartement. Il ${k.g==='f'?'lui':'lui'} manque ${eur(p.x)} d'apport.`}[p.type]},
  c:p=>{const k=S.kids[p.i];
   if(p.type==='ecole')return [{t:'L\'aider tous les soirs',f:()=>{k.rel+=10;k.inv+=1;m({moral:-2,famille:4});return 'Des mois de devoirs à la table de la cuisine. Ses notes remontent.'}},{t:'Payer du soutien scolaire',f:()=>{m({argent:-1500});k.inv+=1;return 'Deux heures par semaine avec un étudiant. Ça aide.'}},{t:'Ça passera',f:()=>{k.inv-=1;return 'Ça ne passe pas tout seul.'}}];
   if(p.type==='talent')return [{t:'Payer le sport-études',f:()=>{m({argent:-2500});k.inv+=1;k.talent=1;k.rel+=6;return `${k.p} part à l'internat sportif. Tu vas à tous ses matchs.`}},{t:'Non, l\'école d\'abord',f:()=>{k.rel-=6;return 'Tu préfères les études. '+k.p+' t\'en voudra un moment.'}}];
   if(p.type==='ado')return [{t:'Crier un bon coup',f:()=>{k.rel-=8;return 'La porte claque. Silence pendant une semaine.'}},{t:'Lui parler calmement',f:()=>{k.rel+=6;m({moral:-2});return 'Vers 4 h, '+(k.g==='f'?'elle':'il')+' finit par tout te raconter.'}},{t:'Confisquer le téléphone',f:()=>{k.rel-=4;k.inv+=1;return 'Les notes remontent. L\'ambiance, moins.'}}];
   if(p.type==='etudes')return [{t:'Payer ses études',f:()=>{k.etud=1;k.inv+=2;k.rel+=8;return 'Tu fais un virement tous les mois. C\'est le meilleur placement de ta vie, peut-être.'}},{t:'Qu\''+(k.g==='f'?'elle':'il')+' travaille à côté',f:()=>{k.etud=0;k.inv+=1;k.rel-=3;return 'Serveur le soir, cours le jour. Ça forge, ça fatigue.'}},{t:'Pas d\'études longues',f:()=>{k.etud=0;k.inv-=1;return 'Ça coûtait trop cher.'}}];
   if(p.type==='destin'){const d=destinEnfant(k);const D2=DESTINS.find(x=>x[0]===d);const lib=d==='galere'||d==='reseau'?`${sonFils(k)} ${k.p} est ${D2[1]}`:`${sonFils(k)} ${k.p} devient ${fem(k,D2[1])}`;jal(`${lib} (tu as ${S.age} ans)`);m({moral:D2[2]*3,famille:D2[2]});return [{t:'Le prendre comme il vient',f:()=>d==='galere'||d==='reseau'?'Tu te demandes ce que tu aurais pu faire autrement.':'Tu ne le dis pas assez, mais tu es fier'+e()+'.'}]}
   return [{t:'Donner l\'argent',si:()=>S.argent>=p.x,f:()=>{m({argent:-p.x});k.rel+=15;k.aide=1;return 'Le jour de la remise des clés, '+k.p+' t\'appelle en premier.'}},{t:'Refuser',f:()=>{k.rel-=12;k.aide=1;return 'Personne ne dit rien. Tout le monde y pense.'}}]}},
});
function genKid(){const p=GEN.enfantvie.mk();if(p.i<0)return null;S.gen=(S.gen||0)+1;S.gp=S.gp||{};S.gp['g'+S.gen]={k:'enfantvie',p};return 'g'+S.gen}

/* ---------- succession ---------- */
const BAREME=[[8072,.05],[12109,.10],[15932,.15],[552324,.20],[902838,.30],[1805677,.40],[1e15,.45]];
function droits(base){let t=0,prev=0;for(const [lim,tx] of BAREME){if(base>prev)t+=(Math.min(base,lim)-prev)*tx;prev=lim}return Math.round(t)}
function succession(){const actif=Math.max(0,Math.round(patrimoine()));const K=S.kids||[];const conj=S.flags.marie&&S.part?Math.round(actif*.25):0;const reste=actif-conj;
 if(!K.length)return {actif,conj,parts:[],etat:Math.round(reste*.55)};const part=reste/K.length;return {actif,conj,parts:K.map(k=>{const dr=droits(Math.max(0,part-100000));return {k,brut:Math.round(part),dr,net:Math.round(part-dr)}})}}
function continuerAvec(idx){const old=S,su=succession(),P=su.parts[idx],k=P.k,a=ageK(k);
 const lig=(old.lignee||[]).concat([{p:old.prenom,g:old.genre,age:old.age,fin:Math.round(patrimoine())}]);
 ARCH.unshift(`${old.prenom} ${old.nomFamille||''}, ${old.genre==='f'?'née':'né'} ${av()} · fin à ${old.age} ans`);ARCH=ARCH.slice(0,12);
 const net=P.net,mil=net>500000?2:net>50000?1:old.milieu;
 S={v:3,attirance:k.g==='f'?(ch(.9)?'h':'f'):(ch(.9)?'f':'h'),bourse:0,immo:[],genre:k.g,prenom:k.p,nomFamille:old.nomFamille,
  look:{peau:Math.max(0,Math.min(5,old.look.peau+rint(-1,1))),style:k.g==='f'?pick(['long','tresses','boucles','chignon','afro']):pick(['court','boucles','afro','rase']),couleur:old.look.couleur,barbe:k.g==='m'&&ch(.5),yeux:old.look.yeux||0,corp:1,lunettes:ch(.2),boucles:k.g==='f'&&ch(.5)},
  ville:old.ville,milieu:mil,parents:'monoparental',don:Math.round(20+R()*75)+(k.talent?10:0),
  st:{sante:88,moral:40,famille:cl(k.rel),amis:50,etudes:cl(40+k.inv*8+(k.etud?10:0)),foot:k.talent?55:12,discipline:cl(45+k.inv*3),reput:40},
  argent:a>=18?net:0,livret:a>=18?0:net,crypto:0,job:'',mods:{},flags:{},vus:{},jalons:[],courbe:[],age:a,file:[],scene:null,res:null,phase:'annee',bilan:{rev:0},lignee:lig,centre:pick(CENTRES)};
 S.ami=pick((k.g==='f'?PF:PM).filter(n=>n!==S.prenom));
 const D3=k.dest;if(a>=18&&D3){const map={medecin:['Médecin|Médecin',7000,88],avocat:['Avocat|Avocate',3800,80],ingenieur:['Ingénieur|Ingénieure',3300,72],commercial:['Commercial|Commerciale',2600,58],prof:['Professeur|Professeure',2100,60],artiste:['Artiste|Artiste',1800,50]};if(map[D3]){S.job='autre';S.jobT=tg(map[D3][0]);S.jobRev=map[D3][1];S.jobStat=map[D3][2]}else if(D3==='entrepreneur'){startCar('entreprise',1);S.jalons=[]}else if(D3==='reseau'){startCar('reseau',1);S.jalons=[]}else S.job='interim'}
 S.jalons.push({age:a,t:`Héritage de ${eur(net)} (succession de ${old.prenom}) à ${a} ans`});
 S.courbe.push({a,f:fortune()});C=null;sauver();rendre();window.scrollTo({top:0})}
function successionHTML(){const su=succession();if(!su.actif&&!(S.kids||[]).length)return '';
 let h=`<div style="margin:0 0 18px"><h3 style="font:800 20px Archivo,system-ui,sans-serif;margin:0 0 8px">Succession</h3><p class="sous" style="margin:0 0 10px">Patrimoine transmis : ${eur(su.actif)}.${su.conj?` ${esc(S.part.nom)} (époux${S.part.g==='f'?'se':''}) reçoit ${eur(su.conj)}, sans droits.`:''} Barème français : 100 000 € d'abattement par enfant, puis de 5 à 45 %.</p>`;
 if(!su.parts.length)return h+`<p class="sous">Pas d'enfant : ton patrimoine part à des héritiers éloignés, taxés jusqu'à 60 %. L'État prend environ ${eur(su.etat)}.</p></div>`;
 return h+su.parts.map((P,i)=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;border-top:1px solid #ffffff22;padding:10px 0"><div><b>${esc(P.k.p)}</b>, ${ageK(P.k)} ans${P.k.dest?' · '+esc(fem(P.k,(DESTINS.find(x=>x[0]===P.k.dest)||['','',0])[1])):''}<br><span class="sous" style="font-size:14px">Reçoit ${eur(P.brut)} · droits ${eur(P.dr)} · net ${eur(P.net)}</span></div><button class="btn" data-hk="${i}" style="min-height:44px;padding:8px 12px">Continuer avec ${esc(P.k.p)}</button></div>`).join('')+`</div>`}
