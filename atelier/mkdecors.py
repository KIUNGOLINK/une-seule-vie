import base64,os,glob
parts=[]
for f in sorted(glob.glob('decors/*.webp')):
    k=os.path.basename(f)[:-5]
    parts.append(f"{k}:'data:image/webp;base64,{base64.b64encode(open(f,'rb').read()).decode()}'")
js="/* ================= Décors illustrés ================= */\nconst DECORS={"+",".join(parts)+"};\n"
js+=r"""
function teinteMoment(W,H,moment){if(moment==='nuit')return `<rect width="${W}" height="${H}" fill="#0b1236" opacity=".58" style="mix-blend-mode:multiply"/><rect width="${W}" height="${H}" fill="#1b2a6b" opacity=".18"/>`;if(moment==='coucher')return `<rect width="${W}" height="${H}" fill="#ff7a3d" opacity=".22" style="mix-blend-mode:multiply"/><rect width="${W}" height="${H}" fill="#7a2a8a" opacity=".12" style="mix-blend-mode:multiply"/>`;return ''}
const _qBD=quartierSVG;
const cleDecor=amb=>amb==='monde'?({'Dubaï':'dubai','New York':'newyork','Londres':'londres'}[S.vit]||'ailleurs'):amb;
const DECAL={londres:-45,ailleurs:-45};
quartierSVG=function(){const amb=ambiance(),cle=cleDecor(amb);if(!cle||!DECORS[cle])return _qBD();const moment0=momentDuJour();
 if(amb==='prison')return `<svg class="bd" viewBox="0 0 640 360" role="img" aria-label="La cour de la prison" style="width:100%;height:auto;display:block;border-radius:12px"><image href="${DECORS.prison}" x="0" y="-28" width="640" height="427" preserveAspectRatio="none"/>${teinteMoment(640,360,moment0)}<g transform="translate(0 90)">${persoMini(lookAutre({p:'gardien'},'m',40),520,262,110)}${persoMini(lookAutre({p:'Détenu'},'m',30),130,262,104)}${persoMini(looks(),320,262,120)}${meteoSVG(0,640,270)}</g><rect x="10" y="10" width="170" height="24" rx="12" fill="#0b3a2b"/><text x="20" y="27" fill="#fff" font-size="13" font-weight="700" font-family="Archivo,system-ui,sans-serif">La cour de la prison</text></svg>`;let s=_qSVG();const i0=s.indexOf('<rect width="640" height="270" fill="url(#cielq)"/>'),iT=s.indexOf('<g class="trafic');if(i0<0||iT<0)return _qBD();
 const moment=momentDuJour();const img=`<image href="${DECORS[cle]}" x="0" y="${DECAL[cle]??-28}" width="640" height="427" preserveAspectRatio="none"/>`+(cle==='rue'?'':teinteMoment(640,360,moment))+'<g transform="translate(0 90)">';
 s=s.slice(0,i0)+img+s.slice(iT);const it=s.lastIndexOf('<rect x="10" y="10"');s=it>0?s.slice(0,it)+'</g>'+s.slice(it):s.replace(/<\/svg>$/,'</g></svg>');s=s.replace('viewBox="0 0 640 270"','viewBox="0 0 640 360"');return s.replace('<svg ','<svg class="bd" ')};

/* --- intérieurs illustrés --- */
const OBJETS_MAISON=[['TV OLED','TV OLED 77 pouces',472,80,120],['Basquiat','Basquiat',560,40,70],['PlayStation','PlayStation 5',500,200,40],['PC gamer','PC gamer',540,170,74],['MacBook','MacBook',430,200,52],['gym','Salle de sport',590,200,70],['camera','Caméra',430,140,60],['studio','Studio',600,130,60],['Ducati','Ducati',360,230,100]];
const _mBD=maisonSVG;
maisonSVG=function(){const niv=niveauLogement(),cle='int_'+niv;if(!DECORS[cle])return _mBD();const moment=momentDuJour();const titre=({parents:'Ta chambre chez tes parents',foyer:'Foyer d\'hébergement',coloc:'Ta colocation',studio:'Ton studio',t2:'Ton T2',t3:'Ton T3 familial',maison:'Ta maison',standing:'Ton appartement haussmannien',villa:'Ta villa sur la Côte',palace:'Ton hôtel particulier'})[niv]||'Chez toi';
 const B=(S.biens||[]).map(b=>b.fx||b.n);const has=n=>B.some(x=>x&&String(x).includes(n));
 let o=`<svg class="bd" viewBox="0 0 640 360" role="img" aria-label="${esc(titre)}" style="width:100%;height:auto;display:block;border-radius:12px"><image href="${DECORS[cle]}" x="0" y="-40" width="640" height="427" preserveAspectRatio="none"/>`;
 if(has('TV OLED')||has('PlayStation'))o+=`<rect x="462" y="236" width="140" height="48" rx="3" fill="#6b4a2c"/><rect x="470" y="246" width="58" height="30" fill="#5a3d23"/><rect x="536" y="246" width="58" height="30" fill="#5a3d23"/>`;
 for(const [k,n,x,y,w] of OBJETS_MAISON)if(has(k)){const I=(ITEMS||[]).find(i=>i.n&&i.n.includes(n.split(' ')[0]))||{n,sl:'',v:''};o+=`<g transform="translate(${x} ${y})">${objetSVG(I,w).replace('<svg ','<svg x="0" y="0" ')}</g>`}
 o+=teinteMoment(640,360,moment);
 const gens=[];if(S.part&&S.flags.couple)gens.push(lookAutre(S.part,S.part.g,Math.max(18,S.age)));for(const k of (S.kids||[]).filter(k=>ageK(k)<20).slice(0,4))gens.push(lookAutre(k,k.g,ageK(k)));
 gens.forEach((L,i)=>{o+=persoMini(L,380+i*52,338,L.age<12?95+L.age*7:180)});
 o+=persoMini(looks(),300,342,196);if(S.pet)o+=animalSVG(S.pet,230,346,1.9);
 if(moment==='nuit')o+=`<rect width="640" height="360" fill="#ffb84d" opacity=".08"/>`;
 o+=`<rect x="10" y="10" width="${titre.length*7.4+20}" height="24" rx="12" fill="#0b3a2b"/><text x="20" y="27" fill="#fff" font-size="13" font-weight="700" font-family="Archivo,system-ui,sans-serif">${esc(titre)}</text>`;
 return o+'</svg>'};
"""
js+=r"""
/* --- cinématiques illustrées --- */
const _cBD=cineSVG;
cineSVG=function(type,sub){const img=DECORS['c_'+type];if(!img)return _cBD(type,sub);const W=640,H=300,L=looks();
 const rim={boite:'#ff3df2',police:'#4da3ff',prison:'#9fb3c4',morgue:'#cfe3f5',stade:'#ffffff',scene:'#ffd166',mariage:'#fff6d8',accident:'#ff9f1c',luxe:'#ffd166',incendie:'#ff7a1a',inondation:'#7cc6ff',cambriolage:'#cfd8e3',hopital:'#bfe3d0',tribunal:'#e8c98a',saisie:'#9fb3c4',jackpot:'#ffd166',plage:'#fff1c1',bureau:'#dfe7f0',entretien:'#dfe7f0',interview:'#ffffff',ceremonie:'#ffe9a8',elysee:'#ffe28a',cle:'#ffe9a8'}[type]||'#fff';let av='',ap='',titre='',fx0=290;
 const flashs=(n,y0,y1)=>Array.from({length:n},(_,i)=>`<circle class="flashp" style="animation-delay:${(i%9)*.3}s" cx="${(i*97)%640}" cy="${y0+((i*41)%(y1-y0))}" r="2.2" fill="#fffbe6"/>`).join('');
 if(type==='incendie')ap=Array.from({length:16},(_,i)=>`<circle class="etincelle" style="animation-delay:-${(i%7)*.3}s" cx="${170+(i*23)%300}" cy="${20+(i*37)%90}" r="2" fill="#ffd166"/>`).join('');
 if(type==='inondation')ap=`<rect class="eau" y="222" width="${W}" height="78" fill="#7d6c57" opacity=".6"/><path d="M0 224 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#c9b99f" stroke-width="2" fill="none" class="vague"/>`+Array.from({length:50},(_,i)=>`<line class="goutte" style="animation-delay:-${(i%10)*.1}s" x1="${(i*41)%640}" y1="${(i*23)%240}" x2="${(i*41)%640-6}" y2="${(i*23)%240+18}" stroke="#dfe7ee" stroke-width="1.2" opacity=".55"/>`).join('');
 const pluie=n=>Array.from({length:n},(_,i)=>`<line class="goutte" style="animation-delay:-${(i%10)*.1}s" x1="${(i*41)%640}" y1="${(i*23)%240}" x2="${(i*41)%640-6}" y2="${(i*23)%240+18}" stroke="#dfe7ee" stroke-width="1.2" opacity=".5"/>`).join('');
 if(type==='saisie')ap=pluie(50);
 if(type==='jackpot')ap=`<text class="neon" x="320" y="92" text-anchor="middle" font-size="54" font-weight="900" fill="#fff6c8" stroke="#8a5a00" stroke-width="2" font-family="Archivo,sans-serif">JACKPOT</text>`+Array.from({length:26},(_,i)=>`<g class="piece" style="animation-delay:-${(i%10)*.25}s"><ellipse cx="${(i*67)%640}" cy="${(i*31)%200}" rx="8" ry="8" fill="#ffd43b" stroke="#8a5a00" stroke-width="2"/></g>`).join('');
 if(type==='entretien'){fx0=450;av=`<g transform="translate(-105 -29)"><circle cx="320" cy="128" r="17" fill="#c98e62" stroke="#15120f" stroke-width="2"/><path d="M296 146 Q320 136 344 146 L350 176 H290Z" fill="#1e2430" stroke="#15120f" stroke-width="2"/><path d="M314 146 l6 8 l6 -8" stroke="#fff" stroke-width="2" fill="none"/><path d="M302 116 Q320 100 338 116 Q330 108 320 108 Q310 108 302 116Z" fill="#2b1d14"/></g>`}
 const gflash=(pts)=>pts.map(([x,y],i)=>`<circle class="flashp" style="animation-delay:-${i*.37}s" cx="${x}" cy="${y}" r="26" fill="#fff" opacity="0"/>`).join('');
 if(type==='interview')ap=gflash([[40,150],[600,150],[110,220],[530,220]]);
 if(type==='ceremonie')ap=Array.from({length:14},(_,i)=>`<circle class="etincelle" style="animation-delay:-${i*.4}s" cx="${100+i*32}" cy="${30+(i*37)%110}" r="1.8" fill="#fff3c4"/>`).join('');
 if(type==='elysee'){ap=gflash([[90,210],[560,210]])}
 if(type==='cle')ap=`<g transform="translate(400 118) rotate(-24)" stroke="#15120f" stroke-width="1.5"><circle r="13" fill="none" stroke="#e6b422" stroke-width="6"/><rect x="12" y="-3.5" width="48" height="7" fill="#e6b422"/><rect x="48" y="3" width="6" height="11" fill="#e6b422"/><rect x="38" y="3" width="6" height="8" fill="#e6b422"/></g>`+Array.from({length:30},(_,i)=>`<rect class="feuille" style="animation-delay:-${i*.3}s" x="${(i*43)%640}" y="${(i*17)%120-20}" width="5" height="3" fill="${['#e11d2e','#1d4ed8','#ffd166','#fff'][i%4]}"/>`).join('');
 if(type==='stade')av=flashs(30,70,140);
 if(type==='scene'){av=flashs(26,160,215);ap=`<g class="faisceau" style="transform-origin:260px 0"><path d="M260 0 L200 300 L320 300 Z" fill="#ffd166" opacity=".08"/></g><g class="faisceau2" style="transform-origin:380px 0"><path d="M380 0 L320 300 L440 300 Z" fill="#8338ec" opacity=".10"/></g>`}
 if(type==='mariage'&&S.part)ap=persoMini(lookAutre(S.part,S.part.g,S.age),370,272,150);
 if(type==='accident'){fx0=130;av=`${Array.from({length:12},(_,i)=>`<circle class="etincelle" style="animation-delay:${(i%6)*.15}s;--dx:${((i*53)%120)-60}px;--dy:${-((i*31)%70)-15}px" cx="330" cy="160" r="2.2" fill="#ffd166"/>`).join('')}`}
 if(type==='boite'){av=(typeof ICONES!=='undefined'&&ICONES['F2-3'])?'':'<g opacity=".8">'+silhouettes(8,262,'#12081a',3)+'</g>';ap=`<g class="faisceau" style="transform-origin:200px 0"><path d="M200 0 L150 300 L250 300 Z" fill="#ff3df2" opacity=".10"/></g><g class="faisceau2" style="transform-origin:440px 0"><path d="M440 0 L390 300 L490 300 Z" fill="#39e0ff" opacity=".10"/></g>`}
 if(type==='police')ap=`<rect class="flash-r" width="${W}" height="${H}" fill="#ff2b2b" opacity="0"/><rect class="flash-b" width="${W}" height="${H}" fill="#2b6bff" opacity="0"/>`;
 if(type==='morgue'){titre='À LA MORGUE';av=`<g stroke="#15120f" stroke-width="2"><rect x="196" y="250" width="6" height="34" fill="#9aa5ad"/><rect x="438" y="250" width="6" height="34" fill="#9aa5ad"/><rect x="180" y="238" width="280" height="14" rx="3" fill="#b7c2ca"/><path d="M188 240 Q250 206 320 214 Q400 206 452 240 Z" fill="#eef2f4"/><rect x="440" y="226" width="22" height="12" rx="2" fill="#f6e9b0" transform="rotate(-12 451 232)"/></g>`}
 const fig=type==='morgue'?'':`<g class="avance" style="transform-origin:320px 300px"><g transform="translate(${fx0-60*.92} 112) scale(.92)">${dosSVG(L,rim)}</g></g>`;
 return `<div class="cine"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="camera" style="transform-origin:320px 150px"><image href="${img}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMid${type==='incendie'?'YMin':'YMid'} slice"/>${av}${fig}${ap}</g>${titre?`<text x="320" y="70" text-anchor="middle" font-size="40" font-weight="900" font-style="italic" fill="#ff3c3c" stroke="#000" stroke-width="2" font-family="Archivo,sans-serif">${titre}</text>`:''}<rect class="barre-h" width="${W}" height="26" fill="#000"/><rect class="barre-b" y="${H-26}" width="${W}" height="26" fill="#000"/></svg>${sub?sousTitre(sub):''}</div>`};
"""
import os
if os.path.exists('icones.js'):js+=open('icones.js').read()
if os.path.exists('persos.js'):js+=open('persos.js').read()
open('decors.js','w').write(js);print(len(js))
