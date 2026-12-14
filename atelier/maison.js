
/* ---------- la maison, vue en coupe ---------- */
function lookAutre(o,genre,age){if(!o.look)o.look={peau:Math.max(0,Math.min(5,(S.look.peau??2)+rint(-2,2))),style:genre==='f'?pick(['long','tresses','chignon','boucles','afro']):pick(['court','rase','boucles','afro']),couleur:rint(0,3),barbe:genre==='m'&&ch(.4),yeux:rint(0,3),corp:rint(0,2)};
 const c=['#c0392b','#2e86de','#f39c12','#8e44ad','#16a085','#d35400'];return {...o.look,genre,age,moral:70,sante:80,tenue:[c[(o.p||o.nom||'x').length%c.length],age<3?'bebe':'tshirt'],chaussures:'#f5f5f5'}}
function niveauLogement(){const L=logementCourant();if(L==='proprio'){const b=(S.immo||[]).find(x=>x.hab);const v=b?b.v:0;return v>=2e7?'palace':v>=2e6?'villa':v>=5e5?'standing':v>=2e5?'t3':v>=8e4?'maison':'studio'}return L}
const AUTO_STYLE=p=>p<5000?['#9a6b4f',0]:p<25000?['#d8dde3',0]:p<60000?['#2d4b73',1]:p<200000?['#111111',2]:p<1e6?['#ffcc00',3]:['#c0392b',3];
function voitureSVG(x,y,p){const [c,k]=AUTO_STYLE(p);const h=k===3?16:k===2?20:k===1?26:22;const w=k>=2?96:78;
 return `<g transform="translate(${x} ${y})"><path d="M0 ${-8} Q2 ${-h} ${w*.28} ${-h-2} L${w*.62} ${-h-2} Q${w*.82} ${-h+2} ${w} ${-10} L${w} 0 L0 0 Z" fill="${c}"/><path d="M${w*.3} ${-h+2} L${w*.6} ${-h+2} L${w*.72} ${-10} L${w*.22} ${-10} Z" fill="#bfe3ff" opacity=".85"/><circle cx="${w*.2}" cy="1" r="8" fill="#1b1b1b"/><circle cx="${w*.2}" cy="1" r="3.5" fill="#aab"/><circle cx="${w*.8}" cy="1" r="8" fill="#1b1b1b"/><circle cx="${w*.8}" cy="1" r="3.5" fill="#aab"/>${p<5000?`<circle cx="${w*.5}" cy="-6" r="3" fill="#6b3f26"/>`:''}</g>`}
function persoMini(L,x,y,h){const s=h/250;return `<g transform="translate(${x-60*s} ${y-250*s}) scale(${s})">${corpsSVG(L).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g>`}
function maisonSVG(){
 const W=640,H=270,niv=niveauLogement(),F=300;const B=(S.biens||[]).map(b=>b.fx||b.n);const has=n=>B.some(x=>x&&String(x).includes(n));
 const T={parents:['#f6e7c8','#b88a5a','fenetre-ville','Ta chambre chez tes parents'],foyer:['#e7e2d6','#9c9586','fenetre-ville','Foyer d\'hébergement'],coloc:['#e9eef2','#a7836b','fenetre-ville','Ta colocation'],studio:['#f1ece2','#b5895e','fenetre-ville','Ton studio'],t2:['#e6efe8','#a77b54','fenetre-ville','Ton T2'],t3:['#efe6dc','#8f6440','fenetre-ville','Ton T3'],maison:['#f3ead6','#9b6b43','jardin','Ta maison'],standing:['#ece9e4','#e4ddd2','ville-haut','Ton appartement de standing'],villa:['#f7f3ea','#eae4d8','mer','Ta villa'],palace:['#f1e8d8','#efe7d7','palace','Ta suite au palace'],rue:['#9aa3ad','#6d6f72','rue','À la rue'],aucun:['#9aa3ad','#6d6f72','rue','—'],prison:['#c9c6bd','#8e8a80','prison','Ta cellule']};
 const st=S.job==='prison'?'prison':S.job==='rue'?'rue':niv;const [mur,sol,vue,titre]=T[st]||T.studio;const riche=['standing','villa','palace'].includes(st);
 let o=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(titre)}" style="width:100%;height:auto;display:block;border-radius:12px">`;
 // ciel / extérieur à droite
 o+=`<rect width="${W}" height="${H}" fill="${vue==='mer'?'#8fd3f4':vue==='palace'?'#f4c98f':'#bcdcf0'}"/>`;
 if(st==='rue'){o+=`<rect y="80" width="${W}" height="120" fill="#b7aea2"/>${[0,1,2,3,4,5].map(i=>`<rect x="${i*110}" y="${20+(i%2)*20}" width="90" height="${140-(i%2)*20}" fill="${['#c9b8a6','#a9b6c2','#d2c1aa'][i%3]}"/>`).join('')}<rect y="200" width="${W}" height="70" fill="#7b7f84"/><rect x="120" y="186" width="120" height="16" rx="6" fill="#4a5a7a"/><rect x="250" y="176" width="60" height="26" fill="#b08a5b"/>${persoMini(looks(),180,200,120)}</svg>`;return o}
 if(st==='prison'){o+=`<rect width="${W}" height="${H}" fill="${mur}"/><rect y="210" width="${W}" height="60" fill="${sol}"/><rect x="60" y="150" width="170" height="40" fill="#6b6f73"/><rect x="60" y="140" width="170" height="14" fill="#e8e6df"/><rect x="420" y="40" width="60" height="50" fill="#9fb3c4"/>${Array.from({length:14},(_,i)=>`<rect x="${20+i*45}" y="0" width="7" height="${H}" fill="#555"/>`).join('')}${persoMini(looks(),330,232,150)}</svg>`;return o}
 // décor extérieur visible par la grande baie à droite
 const ex=F+150;
 if(vue==='jardin')o+=`<rect y="170" width="${W}" height="100" fill="#7cc36a"/><circle cx="${ex+70}" cy="120" r="34" fill="#4e9a45"/><rect x="${ex+64}" y="140" width="12" height="40" fill="#7a5230"/>`;
 else if(vue==='mer')o+=`<rect y="150" width="${W}" height="120" fill="#2f8fcf"/><rect y="200" width="${W}" height="70" fill="#f0dca8"/><path d="M${ex+40} 200 q10 -60 -10 -90" stroke="#7a5230" stroke-width="6" fill="none"/><path d="M${ex+30} 110 q-30 0 -40 15 M${ex+30} 110 q30 -5 40 12 M${ex+30} 110 q-10 -20 -30 -22" stroke="#2f8a3c" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 else if(vue==='palace')o+=`<rect y="170" width="${W}" height="100" fill="#c9b49a"/>${[0,1,2,3].map(i=>`<rect x="${ex-40+i*60}" y="${100-i*8}" width="50" height="${80+i*8}" fill="#e8d3b5"/>`).join('')}<path d="M${ex+70} 170 L${ex+85} 40 L${ex+100} 170 Z" fill="#7a6a58"/>`;
 else o+=`<rect y="170" width="${W}" height="100" fill="#b9c2cc"/>${[0,1,2,3,4].map(i=>`<rect x="${ex-60+i*45}" y="${60+(i%3)*25}" width="38" height="${120-(i%3)*25}" fill="${['#a9b6c2','#c3b39f','#9fb0bf'][i%3]}"/>`).join('')}`;
 if(has('Yacht'))o+=`<g transform="translate(${ex+20} ${vue==='mer'?172:150})"><path d="M0 0 L90 0 L78 14 L8 14 Z" fill="#fff"/><rect x="20" y="-12" width="44" height="12" fill="#e8eef3"/><rect x="30" y="-20" width="24" height="8" fill="#e8eef3"/></g>`;
 if(has('Jet'))o+=`<g transform="translate(${ex+40} 40) rotate(-8)"><path d="M0 0 L80 0 Q92 3 80 7 L0 7 Z" fill="#fff"/><path d="M30 2 L50 -14 L58 -14 L44 3 Z M30 6 L50 22 L58 22 L44 5 Z" fill="#dfe6ec"/></g>`;
 if(has('Hélicoptère'))o+=`<g transform="translate(${ex+110} 70)"><ellipse cx="0" cy="0" rx="18" ry="10" fill="#c0392b"/><rect x="14" y="-2" width="26" height="4" fill="#c0392b"/><rect x="-30" y="-14" width="60" height="3" fill="#333"/></g>`;
 // la pièce (vue en coupe)
 o+=`<rect width="${F+120}" height="${H}" fill="${mur}"/><rect x="${F+120}" y="0" width="10" height="${H}" fill="#00000022"/>`;
 o+=`<rect y="205" width="${F+120}" height="65" fill="${sol}"/>${riche?Array.from({length:7},(_,i)=>`<rect x="${i*62}" y="205" width="60" height="65" fill="#fff" opacity="${i%2?.18:.05}"/>`).join(''):Array.from({length:12},(_,i)=>`<path d="M${i*36} 205 L${i*36-14} 270" stroke="#0001" stroke-width="2"/>`).join('')}`;
 // fenêtre et vue
 o+=`<rect x="${F-40}" y="40" width="130" height="110" fill="none" stroke="#fff" stroke-width="8"/><rect x="${F-40}" y="40" width="130" height="110" fill="#bcdcf0" opacity=".35"/><path d="M${F+25} 40 V150" stroke="#fff" stroke-width="5"/>`;
 if(riche)o+=`<g transform="translate(150 22)"><path d="M0 0 V14" stroke="#c9a227" stroke-width="2"/><path d="M-24 22 Q0 10 24 22 L18 30 L-18 30 Z" fill="#e6c76a"/>${[-16,-8,0,8,16].map(x=>`<circle cx="${x}" cy="33" r="2.5" fill="#fff6c8"/>`).join('')}</g>`;
 // mobilier
 if(st==='parents')o+=`<rect x="20" y="160" width="120" height="45" rx="6" fill="#4f7cff"/><rect x="20" y="150" width="34" height="18" rx="5" fill="#fff"/><rect x="170" y="70" width="40" height="55" fill="#ffcd3c"/><rect x="215" y="80" width="34" height="45" fill="#ff7a59"/>`;
 else if(st==='foyer')o+=`<rect x="20" y="120" width="110" height="10" fill="#8e8a80"/><rect x="20" y="170" width="110" height="10" fill="#8e8a80"/><rect x="20" y="110" width="8" height="95" fill="#555"/><rect x="122" y="110" width="8" height="95" fill="#555"/>`;
 else if(['coloc','studio'].includes(st))o+=`<rect x="14" y="165" width="130" height="40" rx="6" fill="#7f8c8d"/><rect x="14" y="156" width="36" height="16" rx="5" fill="#fff"/><rect x="160" y="150" width="70" height="55" fill="#d9cbb5"/><rect x="166" y="140" width="58" height="10" fill="#555"/>`;
 else{const sc=riche?'#e9e2d3':st==='maison'?'#8e5b3a':'#5d6d7e';o+=`<rect x="20" y="160" width="160" height="45" rx="10" fill="${sc}"/><rect x="20" y="140" width="160" height="30" rx="10" fill="${sc}" opacity=".85"/><rect x="40" y="200" width="110" height="10" rx="4" fill="#0002"/><ellipse cx="130" cy="236" rx="120" ry="14" fill="${riche?'#c9a227':'#a45a52'}" opacity=".35"/><rect x="200" y="175" width="40" height="30" rx="3" fill="#7a5230"/><circle cx="235" cy="160" r="14" fill="#4e9a45"/><rect x="230" y="168" width="10" height="10" fill="#8e5b3a"/>`}
 // objets achetés
 if(has('TV OLED'))o+=`<rect x="40" y="60" width="120" height="68" rx="3" fill="#111"/><rect x="44" y="64" width="112" height="60" fill="#203a5a"/><path d="M44 110 L80 85 L110 100 L156 70 V124 H44Z" fill="#2e86de" opacity=".6"/>`;
 if(has('PlayStation'))o+=`<rect x="70" y="132" width="30" height="8" rx="2" fill="#f5f5f5"/><rect x="100" y="132" width="14" height="8" rx="2" fill="#222"/>`;
 if(has('PC gamer'))o+=`<rect x="186" y="120" width="44" height="30" fill="#111"/><rect x="188" y="122" width="40" height="24" fill="#5b2a86"/><rect x="232" y="124" width="12" height="28" fill="#222" stroke="#ff2bd6" stroke-width="1.5"/>`;
 if(has('MacBook'))o+=`<path d="M205 172 h26 l4 4 h-34 z" fill="#c9ced6"/>`;
 if(has('gym'))o+=`<rect x="250" y="190" width="60" height="6" fill="#333"/><rect x="246" y="182" width="8" height="22" fill="#111"/><rect x="306" y="182" width="8" height="22" fill="#111"/><rect x="262" y="178" width="34" height="8" rx="3" fill="#c0392b"/>`;
 if(has('studio'))o+=`<rect x="320" y="120" width="22" height="34" rx="3" fill="#222"/><circle cx="331" cy="130" r="6" fill="#555"/><circle cx="331" cy="145" r="4" fill="#555"/><path d="M360 205 V140" stroke="#333" stroke-width="3"/><ellipse cx="360" cy="136" rx="6" ry="9" fill="#444"/>`;
 if(has('camera'))o+=`<circle cx="372" cy="110" r="16" fill="none" stroke="#fff6c8" stroke-width="5"/><path d="M372 126 V205" stroke="#333" stroke-width="2"/>`;
 if(has('Basquiat'))o+=`<rect x="200" y="50" width="70" height="56" fill="#f4d03f" stroke="#3b2a1f" stroke-width="4"/><path d="M212 90 l10 -24 l10 24 l10 -24 l10 24" stroke="#c0392b" stroke-width="4" fill="none"/><path d="M220 62 h28" stroke="#111" stroke-width="3"/>`;
 if(has('Ducati'))o+=`<g transform="translate(${F+150} 238)"><circle cx="0" cy="0" r="11" fill="#1b1b1b"/><circle cx="48" cy="0" r="11" fill="#1b1b1b"/><path d="M0 0 L18 -18 L40 -18 L48 0 Z" fill="#c0392b"/></g>`;
 // voitures garées dehors
 const autos=(S.autos||[]).slice().sort((a,b)=>b.v-a.v).slice(0,2);autos.forEach((a,i)=>{o+=voitureSVG(F+140+(i?0:100),i?262:250,AUTOS.find(x=>x[0]===a.n)?.[1]||a.v)});
 // les habitants
 let x0=290;const gens=[];if(S.part&&S.flags.couple)gens.push(lookAutre(S.part,S.part.g,Math.max(18,S.age+rint(-3,3))));
 for(const k of (S.kids||[]).filter(k=>ageK(k)<20).slice(0,4))gens.push(lookAutre(k,k.g,ageK(k)));
 gens.forEach((L,i)=>{o+=persoMini(L,x0+60+i*34,236,L.age<12?60+L.age*4:105)});
 o+=persoMini(looks(),x0+12,238,118);
 o+=`<rect x="10" y="10" width="${titre.length*7.4+20}" height="24" rx="12" fill="#0b3a2b"/><text x="20" y="27" fill="#fff" font-size="13" font-weight="700" font-family="Archivo,system-ui,sans-serif">${esc(titre)}</text>`;
 return o+'</svg>'}
