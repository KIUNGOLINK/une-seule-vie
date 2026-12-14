p='une-seule-vie.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep(" // fenêtre et vue\n",""" // ambiance de la pièce : papier peint, plinthe, moulures, lumière
 {const md=tnt(mur,-.08),ml=tnt(mur,.25);o+=`<defs><linearGradient id="murg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".35" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="solg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient><radialGradient id="lampe" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>`;
  if(riche)for(let x=10;x<F+120;x+=34)for(let y=20;y<200;y+=34)o+=`<path d="M${x} ${y} q4 -6 8 0 q-4 6 -8 0" fill="${md}" opacity=".45"/>`;
  else if(['t2','t3','maison','parents'].includes(st))for(let x=0;x<F+120;x+=22)o+=`<rect x="${x}" y="0" width="9" height="205" fill="${md}" opacity=".35"/>`;
  else if(['studio','coloc','foyer'].includes(st))o+=Array.from({length:6},(_,i)=>`<path d="M${30+i*70} ${60+(i%2)*40} l18 4" stroke="#0001" stroke-width="2"/>`).join('');
  o+=`<rect width="${F+120}" height="205" fill="url(#murg)"/><rect y="196" width="${F+120}" height="9" fill="${ml}"/><rect y="204" width="${F+120}" height="2" fill="#0003"/><rect y="205" width="${F+120}" height="65" fill="url(#solg)"/>`;
  if(riche)o+=`<rect y="0" width="${F+120}" height="10" fill="${ml}"/><rect y="10" width="${F+120}" height="3" fill="#0002"/>`;
  if(!['foyer','coloc'].includes(st))o+=`<g transform="translate(190 44)"><rect width="34" height="44" fill="${riche?'#c9a227':'#6b4f2a'}"/><rect x="4" y="4" width="26" height="36" fill="${riche?'#12355b':'#e9dcc3'}"/><path d="M6 34 l8 -12 l6 7 l4 -5 l6 10z" fill="${riche?'#e6c76a':'#7cc36a'}"/></g>`;
  o+=`<path d="M${F-36} 150 L${F+86} 150 L${F+40} 205 L${F-90} 205Z" fill="#fff" opacity="${moment==='nuit'?0:.10}"/>`;}
 // fenêtre et vue
""")
rep(" // les habitants\n",""" if(!['parents','foyer','coloc','studio'].includes(st)){const sc=riche?'#e9e2d3':st==='maison'?'#8e5b3a':'#5d6d7e';o+=`${[28,98].map(x=>`<rect x="${x}" y="146" width="74" height="26" rx="9" fill="${tnt(sc,.12)}"/><path d="M${x+6} 152 q30 -4 62 0" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>`).join('')}<rect x="20" y="168" width="160" height="6" fill="#0002"/><rect x="28" y="205" width="6" height="7" fill="#3b2a1f"/><rect x="166" y="205" width="6" height="7" fill="#3b2a1f"/><rect x="62" y="130" width="22" height="20" rx="5" fill="${riche?'#c9a227':'#e85d04'}" transform="rotate(-10 73 140)"/><rect x="128" y="132" width="20" height="18" rx="5" fill="${riche?'#12355b':'#2a9d8f'}" transform="rotate(8 138 141)"/>`}
 // éclairage selon l'heure
 if(moment==='nuit')o+=`<rect width="${F+120}" height="${H}" fill="#0b1030" opacity=".28"/><circle cx="${riche?150:110}" cy="${riche?60:120}" r="120" fill="url(#lampe)"/>`;
 else if(moment==='coucher')o+=`<rect width="${F+120}" height="${H}" fill="#ff7a3d" opacity=".08"/>`;
 // les habitants
""")
open(p,'w').write(s);print('ok9')
