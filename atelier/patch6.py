f='une-seule-vie.html';t=open(f).read()
def rep(a,b):
    global t
    n=t.count(a);assert n==1,(n,a[:90]);t=t.replace(a,b)
# CSS
rep("@media(prefers-reduced-motion:reduce)","""/* style vivant, inspiré des jeux en monde ouvert */
.ink path:not([stroke]),.ink ellipse:not([stroke]),.ink rect:not([stroke]),.ink circle:not([stroke]){stroke:#15120f;stroke-width:1.3px;stroke-linejoin:round}
.ink .oeil *,.ink text{stroke:none}
.nuages{animation:nuages 46s linear infinite}
@keyframes nuages{from{transform:translateX(-160px)}to{transform:translateX(760px)}}
.vague{animation:vague 3s ease-in-out infinite alternate}
@keyframes vague{to{transform:translateX(14px)}}
.vole{animation:vole 22s linear infinite}
@keyframes vole{from{transform:translateX(220px)}to{transform:translateX(-620px)}}
.ecran{animation:ecran 2.6s steps(2) infinite}
@keyframes ecran{50%{opacity:.72}}
.etoile{animation:scint 2.2s ease-in-out infinite alternate}
@keyframes scint{to{opacity:.25}}
.card,.destin{animation:entree .35s ease-out}
@keyframes entree{from{opacity:0;transform:translateY(12px)}}
.banniere{margin:-6px 0 16px;padding:10px 14px;background:#111;border-radius:6px;transform:skewX(-8deg);animation:bann .6s cubic-bezier(.2,1.4,.4,1)}
.banniere b{display:block;transform:skewX(8deg);font:900 italic clamp(18px,4.4vw,28px)/1.1 Archivo,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.01em;color:#ffc83d;text-shadow:2px 2px 0 #7a3b00}
.banniere small{display:block;transform:skewX(8deg);color:#eee;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:2px}
.banniere.vert b{color:#5ef0a3;text-shadow:2px 2px 0 #0b3a2b}.banniere.rouge b{color:#ff5a4e;text-shadow:2px 2px 0 #4a0d08}
@keyframes bann{from{opacity:0;transform:skewX(-8deg) translateX(-40px) scale(1.1)}}
body.mort .band{filter:grayscale(1) contrast(1.1)}
.fini{font:900 italic clamp(44px,12vw,88px)/.9 Archivo,system-ui,sans-serif;color:#ff5a4e;text-transform:uppercase;text-shadow:3px 3px 0 #000;margin:0 0 10px;animation:bann .8s ease-out}
@media(prefers-reduced-motion:reduce)""")
# contours encrés sur les personnages et les voitures
t=t.replace('<svg viewBox="0 0 120 120" class="av" aria-hidden="true">','<svg viewBox="0 0 120 120" class="av ink" aria-hidden="true">')
t=t.replace('<svg viewBox="0 0 120 250" class="av" aria-hidden="true">','<svg viewBox="0 0 120 250" class="av ink" aria-hidden="true">')
rep("return `<g transform=\"translate(${x} ${y})\"><path d=\"M0 ${-8} Q2 ${-h}","return `<g class=\"ink\" transform=\"translate(${x} ${y})\"><path d=\"M0 ${-8} Q2 ${-h}")
rep("function persoMini(L,x,y,h){const s=h/250;return `<g transform=","function persoMini(L,x,y,h){const s=h/250;return `<g class=\"ink\" transform=")
# ciel selon le moment
rep("o+=`<rect width=\"${W}\" height=\"${H}\" fill=\"${vue==='mer'?'#8fd3f4':vue==='palace'?'#f4c98f':'#bcdcf0'}\"/>`;",
r"""const moment=['jour','coucher','nuit'][(S.age+(S.prenom||'').length)%3];const CI={jour:['#5bb8f0','#d8f1ff'],coucher:['#3a1460','#ff6f61','#ffc46b'],nuit:['#070b22','#1d2a5c']}[moment];
 o+=`<defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">${CI.map((c,i)=>`<stop offset="${i/(CI.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="${W}" height="${H}" fill="url(#ciel)"/>`;
 if(moment==='coucher')o+=`<circle cx="${W-90}" cy="150" r="34" fill="#ffd27a" opacity=".9"/>`;
 if(moment==='nuit')o+=Array.from({length:18},(_,i)=>`<circle class="etoile" style="animation-delay:${(i%6)*.4}s" cx="${330+((i*53)%300)}" cy="${10+((i*37)%110)}" r="${i%3?1.2:1.8}" fill="#fff"/>`).join('')+`<circle cx="${W-70}" cy="45" r="16" fill="#f4f1d0"/>`;
 else o+=`<g class="nuages">${[0,1,2].map(i=>`<g transform="translate(${i*260} ${30+i*18})"><ellipse cx="0" cy="0" rx="40" ry="12" fill="#fff" opacity="${moment==='coucher'?.35:.8}"/><ellipse cx="22" cy="-8" rx="22" ry="12" fill="#fff" opacity="${moment==='coucher'?.35:.8}"/></g>`).join('')}</g>`;""")
rep("else if(vue==='mer')o+=`<rect y=\"150\" width=\"${W}\" height=\"120\" fill=\"#2f8fcf\"/>","else if(vue==='mer')o+=`<rect y=\"150\" width=\"${W}\" height=\"120\" fill=\"#2f8fcf\"/><g class=\"vague\">${[0,1,2,3].map(i=>`<path d=\"M${F+120+i*60} ${165+i%2*12} q15 -6 30 0 t30 0\" stroke=\"#bfe9ff\" stroke-width=\"2\" fill=\"none\"/>`).join('')}</g>")
rep("if(has('Jet'))o+=`<g transform=\"translate(${ex+40} 40) rotate(-8)\">","if(has('Jet'))o+=`<g class=\"vole\"><g transform=\"translate(${ex+40} 40) rotate(-8)\">")
rep("<path d=\"M30 2 L50 -14 L58 -14 L44 3 Z M30 6 L50 22 L58 22 L44 5 Z\" fill=\"#dfe6ec\"/></g>`;","<path d=\"M30 2 L50 -14 L58 -14 L44 3 Z M30 6 L50 22 L58 22 L44 5 Z\" fill=\"#dfe6ec\"/></g></g>`;")
rep("<rect x=\"44\" y=\"64\" width=\"112\" height=\"60\" fill=\"#203a5a\"/>","<rect class=\"ecran\" x=\"44\" y=\"64\" width=\"112\" height=\"60\" fill=\"#203a5a\"/>")
rep(" o+=`<rect x=\"10\" y=\"10\" width=\"${titre.length*7.4+20}\"",r""" if(moment==='nuit')o+=`<rect width="${F+120}" height="${H}" fill="#ffb84d" opacity=".07"/><rect x="${F-40}" y="40" width="130" height="110" fill="#0b1640" opacity=".55"/>`;
 o+=`<rect x="10" y="10" width="${titre.length*7.4+20}\"""")
# bandeaux d'annonce animés
rep("E.innerHTML=`<div class=\"card\">${head}<p class=\"texte\" style=\"color:var(--mute);font-size:16px;margin-bottom:10px\">${esc(S.texte)}</p><p class=\"res\">",
 "const jl1=S.res.d.find(x=>x.k==='jalon'),big=S.res.d.find(x=>x.k==='argent'&&Math.abs(x.v)>=100000);const ban=jl1?`<div class=\"banniere\"><small>Nouveau chapitre</small><b>${esc(court(jl1.t))}</b></div>`:big?`<div class=\"banniere ${big.v>0?'vert':'rouge'}\"><small>${big.v>0?'Jackpot':'Coup dur'}</small><b>${big.v>0?'+':'−'}${eur(Math.abs(big.v))}</b></div>`:'';\n    E.innerHTML=`<div class=\"card\">${ban}${head}<p class=\"texte\" style=\"color:var(--mute);font-size:16px;margin-bottom:10px\">${esc(S.texte)}</p><p class=\"res\">")
rep("E.innerHTML=`<div class=\"destin\"><h2>${nomComplet()}, ${S.age} ans</h2>","E.innerHTML=`<div class=\"destin\"><p class=\"fini\">C'est fini</p><h2>${nomComplet()}, ${S.age} ans</h2>")
rep("  clearTimeout(timer);\n  const E=$('ecran');","  clearTimeout(timer);\n  document.body.classList.toggle('mort',!!(S&&S.phase==='fin'));\n  const E=$('ecran');")
open(f,'w').write(t);print('ok')
