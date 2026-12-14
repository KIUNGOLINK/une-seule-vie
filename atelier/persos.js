
/* ================= Personnages style BD (proportions réalistes) ================= */
const INK='#15120f',OL=`stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
const LONG_MANCHES=['costume','capuche','blouse','doudoune','chemise'];
const pantOf=(tc,ty)=>ty==='costume'?(tc==='#b07a3c'?'#3a2b20':'#1c2029'):ty==='capuche'?tnt(tc,-.15):ty==='maillot'?'#f4f4f0':ty==='blouse'?'#3d4a5c':'#34507a';
// membre dessiné comme un trait épais cerné d'encre
const membre=(d,col,ep)=>`<path d="${d}" stroke="${INK}" stroke-width="${ep+3.4}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${col}" stroke-width="${ep}" stroke-linecap="round" fill="none"/>`;
const ombre=(d,op=.16)=>`<path d="${d}" fill="#000" opacity="${op}" stroke="none"/>`;

const _corpsOld=corpsSVG;
corpsSVG=function(L){
 if(L.age<3)return _corpsOld(L);
 const T=tete(L),[tc,ty]=L.tenue,w=.86+(L.corp??1)*.15,f=L.genre==='f',age=L.age,enf=age<12,ado=age<16;
 const sc=enf?.6+(age-3)*.035:ado?.9:1, k=enf?.8:ado?.68:.64;
 const top=16,hh=53*k,hc=top+hh/2,SH=top+hh+8;
 const peau=T.peau,pd=tnt(peau,-.28),pant=pantOf(tc,ty),shoe=L.chaussures||'#2b2b2b';
 const sw=(f?18.5:22.5)*w,ww=(f?13.5:16)*w*(w>1.1?1.1:1),hw=(f?18.5:16.5)*w,waist=SH+50,hip=SH+74,ank=229;
 const long=LONG_MANCHES.includes(ty),coat=ty==='blouse',short=ty==='maillot';
 const tco=ty==='doudoune'?2.5:0,tcd=tnt(tc,-.3);
 const head=`translate(${60-60*k} ${hc-57.5*k}) scale(${k})`;
 let o=`<g transform="${head}">${T.back}</g>`;
 // jambes
 const leg=d=>{const x0=60+d*hw,x1=60+d*1,xa=60+d*13.5*w;return [`M${x0} ${hip-10} L${x1} ${hip-10} L${x1} ${hip+6} L${xa-d*4.5} ${ank} L${xa+d*5} ${ank} Z`,xa]};
 for(const d of[-1,1]){const [p,xa]=leg(d);
  if(short){const ys=hip+30;o+=`<path d="M${60+d*(hw-2.5)} ${ys-2} L${60+d*2} ${ys-2} L${xa-d*4.5} ${ank} L${xa+d*5} ${ank} Z" fill="${peau}" ${OL}/><path d="M${xa-d*4.5} ${ank-30} L${xa+d*5} ${ank-30} L${xa+d*5} ${ank} L${xa-d*4.5} ${ank}Z" fill="${tc}" ${OL}/><path d="M${60+d*hw} ${hip-10} L${60+d*1} ${hip-10} L${60+d*2} ${ys} L${60+d*(hw+1)} ${ys} Z" fill="${pant}" ${OL}/>`}
  else{o+=`<path d="${p}" fill="${pant}" ${OL}/>`;o+=ombre(`M${60+d*1} ${hip-6} L${60+d*1} ${hip+6} L${xa-d*4.5} ${ank} L${xa-d*1} ${ank} L${60+d*5} ${hip+4}Z`,d>0?.18:.08)}
  o+=`<path d="M${xa-d*6} ${ank-2} L${xa+d*5} ${ank-2} Q${xa+d*9} ${ank+2} ${xa+d*11} ${ank+8} L${xa+d*11} ${ank+11} L${xa-d*7} ${ank+11} Q${xa-d*8} ${ank+4} ${xa-d*6} ${ank-2}Z" fill="${shoe}" ${OL}/><path d="M${xa-d*7} ${ank+8} H${xa+d*10.5}" stroke="${shoe==='#f5f5f5'||shoe==='#e8e8e8'?'#c9c4b8':'#f2efe8'}" stroke-width="1.6"/>`}
 if(!short&&!coat)o+=`<path d="M${60} ${hip-6} V${hip+6}" stroke="${INK}" stroke-width="1.2" opacity=".5"/>`;
 if(!short&&!coat)for(const d of[-1,1]){const xa=60+d*13.5*w;o+=`<path d="M${60+d*(hw-3)} ${hip-8} Q${60+d*(hw-6)} ${hip+2} ${60+d*(hw-12)} ${hip-8}" stroke="${tnt(pant,-.35)}" stroke-width="1.2" fill="none"/><path d="M${60+d*6} ${hip+52} q${d*4} 3 ${d*8} 0 M${60+d*7} ${hip+60} q${d*3} 2 ${d*6} 0" stroke="${tnt(pant,-.3)}" stroke-width="1" fill="none"/><path d="M${xa-d*4} ${ank-6} q${d*4} -2 ${d*8} 0" stroke="${tnt(pant,-.3)}" stroke-width="1" fill="none"/>`}
 // bras (derrière le buste pour les épaules, mains devant)
 const ep=tco*.8;
 const bras=(d,col,y1)=>{const so=60+d*(sw+1+ep),eo=60+d*(sw+4.5+ep),wo=60+d*(sw+4+ep*.6),wi=60+d*(sw-1.5),ei=60+d*(sw-3-ep*.3),ai=60+d*(sw-6);const yE=SH+44,yW=Math.min(y1,hip-8);return `<path d="M${60+d*(sw-5)} ${SH+1} Q${so+d*1} ${SH+2} ${so} ${SH+12} Q${eo} ${yE-8} ${eo-d*.5} ${yE} L${wo} ${yW} L${wi} ${yW} L${ei} ${yE} Q${ai} ${SH+24} ${ai} ${SH+16}Z" fill="${col}" ${OL}/>`};
 for(const d of[-1,1]){
  o+=bras(d,long?tc:peau,hip-8);
  if(long)o+=`<path d="M${60+d*(sw-2.5)} ${SH+44} q${d*3} -2 ${d*6} 0" stroke="${tcd}" stroke-width="1.3" fill="none"/>`;
  else o+=`<path d="M${60+d*(sw-5)} ${SH+1} Q${60+d*(sw+3)} ${SH+1} ${60+d*(sw+4)} ${SH+12} L${60+d*(sw+5.5)} ${SH+24} Q${60+d*(sw)} ${SH+27} ${60+d*(sw-5)} ${SH+23}Z" fill="${tc}" ${OL}/>`+ombre(`M${60+d*(sw-1.5)} ${SH+30} L${60+d*(sw-2.5)} ${SH+44} L${60+d*(sw-1.5)} ${hip-8} L${60+d*(sw)} ${hip-8}Z`,.14);
  const hx=60+d*(sw+1.5),hy=hip-2;o+=`<path d="M${hx-4.4} ${hy-6} L${hx+4.4} ${hy-6} Q${hx+5.4} ${hy+2} ${hx+3} ${hy+6.5} Q${hx} ${hy+8} ${hx-3} ${hy+6.5} Q${hx-5.4} ${hy+2} ${hx-4.4} ${hy-6}Z" fill="${peau}" ${OL}/><path d="M${hx-d*4.6} ${hy-4} q${-d*2.4} 4 ${-d*.6} 7" stroke="${INK}" stroke-width="1.2" fill="${peau}"/>`}
 // cou
 o+=`<path d="M${60-5.6} ${SH-11} L${60-6} ${SH} L${60+6} ${SH} L${60+5.6} ${SH-11}Z" fill="${peau}" ${OL}/>`+ombre(`M${60-4.6} ${SH-11} L${60+4.6} ${SH-11} L${60+4.6} ${SH-6} Q60 ${SH-3} ${60-4.6} ${SH-6}Z`,.22);
 // buste
 const bas=coat?hip+44:ty==='costume'?hip+6:hip-8;const sx=sw+tco,wx=ww+tco,hx=(coat||ty==='costume'?hw+2:ww+2)+tco;
 const torse=`M${60-sx} ${SH+9} Q${60-sx} ${SH+1} ${60-sx+7} ${SH} L${60+sx-7} ${SH} Q${60+sx} ${SH+1} ${60+sx} ${SH+9} L${60+wx} ${waist} L${60+hx} ${bas} L${60-hx} ${bas} L${60-wx} ${waist} Z`;
 o+=`<path d="${torse}" fill="${tc}" ${OL}/>`+ombre(`M${60+sx-6} ${SH+1} Q${60+sx} ${SH+1} ${60+sx} ${SH+9} L${60+wx} ${waist} L${60+hx} ${bas} L${60+hx-9} ${bas} L${60+wx-8} ${waist} Z`,.16);
 // détails de tenue
 if(ty==='costume'){o+=`<path d="M${60-7} ${SH-1} L60 ${SH+30} L${60+7} ${SH-1}Z" fill="#f4f1ea" ${OL}/><path d="M60 ${SH+3} l-2.6 4 l2.6 20 l2.6 -20Z" fill="#9b1c26" stroke="${INK}" stroke-width="1.2"/><path d="M${60-8} ${SH} L${60-3} ${SH+34} L${60-12} ${SH+18}" fill="${tnt(tc,.08)}" ${OL}/><path d="M${60+8} ${SH} L${60+3} ${SH+34} L${60+12} ${SH+18}" fill="${tnt(tc,.08)}" ${OL}/><path d="M60 ${SH+34} V${bas}" stroke="${INK}" stroke-width="1.4"/>${[0,1].map(i=>`<circle cx="${60+3}" cy="${SH+42+i*11}" r="1.4" fill="${INK}"/>`).join('')}<path d="M${60-wx+3} ${waist+6} h9" stroke="${INK}" stroke-width="1.2"/>`}
 else if(ty==='chemise'||ty==='gilet'){o+=`<path d="M${60-7} ${SH-2} L60 ${SH+7} L${60+7} ${SH-2} L${60+3} ${SH-3} L60 ${SH+1} L${60-3} ${SH-3}Z" fill="${tnt(tc,.25)}" stroke="${INK}" stroke-width="1.4"/><path d="M60 ${SH+7} V${bas}" stroke="${tcd}" stroke-width="1.2"/>${[0,1,2,3].map(i=>`<circle cx="61.5" cy="${SH+14+i*11}" r="1" fill="${tnt(tc,.5)}"/>`).join('')}`;
  if(ty==='gilet')o+=[SH+26,SH+40].map(y=>`<path d="M${60-wx+1} ${y} H${60+wx-1}" stroke="#e8f0f2" stroke-width="3.2"/><path d="M${60-wx+1} ${y} H${60+wx-1}" stroke="#b8c4c8" stroke-width="1" stroke-dasharray="2 3"/>`).join('')}
 else if(ty==='capuche'){o+=`<path d="M${60-11} ${SH-1} Q60 ${SH+12} ${60+11} ${SH-1}" fill="${tcd}" stroke="${INK}" stroke-width="1.5"/><path d="M${60-3} ${SH+6} v13 M${60+3} ${SH+6} v13" stroke="#f2efe8" stroke-width="1.4"/><path d="M${60-12} ${bas-2} L${60-10} ${bas-20} L${60+10} ${bas-20} L${60+12} ${bas-2}" fill="${tnt(tc,-.12)}" stroke="${INK}" stroke-width="1.5"/><path d="M${60-wx+1} ${bas-4} H${60+wx-1}" stroke="${tcd}" stroke-width="3"/>`}
 else if(ty==='doudoune'){for(let y=SH+12;y<bas-3;y+=11)o+=`<path d="M${60-wx+2} ${y} Q60 ${y+3} ${60+wx-2} ${y}" stroke="${tcd}" stroke-width="1.5" fill="none"/>`;o+=`<path d="M60 ${SH+1} V${bas}" stroke="#c9ced6" stroke-width="1.6"/><path d="M${60-8} ${SH-3} L${60-8} ${SH+4} L${60+8} ${SH+4} L${60+8} ${SH-3}" fill="${tc}" ${OL}/><path d="M${60-wx+6} ${SH+14} q2 6 0 12" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" fill="none"/>`}
 else if(ty==='blouse'){o+=`<path d="M${60-7} ${SH-1} L60 ${SH+18} L${60+7} ${SH-1}" fill="#dfe6ee" ${OL}/><path d="M60 ${SH+18} V${bas}" stroke="${INK}" stroke-width="1.4"/><path d="M${60-hx+5} ${hip+6} h10 v8 h-10z M${60+hx-15} ${hip+6} h10 v8 h-10z" fill="none" stroke="${INK}" stroke-width="1.2"/><path d="M${60+5} ${SH+16} h8 v7 h-8z" fill="none" stroke="${INK}" stroke-width="1.2"/>`}
 else if(ty==='maillot'){o+=`<path d="M${60-7} ${SH-1} L60 ${SH+8} L${60+7} ${SH-1}" fill="none" stroke="#fff" stroke-width="2"/><text x="60" y="${SH+32}" text-anchor="middle" font-size="17" font-weight="900" fill="#fff" stroke="${INK}" stroke-width=".8" font-family="Archivo,sans-serif">${S.car&&S.car.r>=5?'10':'7'}</text>`}
 else o+=`<path d="M${60-7.5} ${SH-1} Q60 ${SH+7} ${60+7.5} ${SH-1}" fill="${tcd}" stroke="${INK}" stroke-width="1.5"/><path d="M${60-wx+3} ${SH+20} q4 8 2 16" stroke="${tcd}" stroke-width="1.2" fill="none" opacity=".7"/>`;
 if(!coat&&ty!=='costume'&&!short)o+=`<path d="M${60-hx+1} ${bas} L${60+hx-1} ${bas}" stroke="${INK}" stroke-width="2"/>`;
 // accessoires
 if(L.bijou==='chaine'||L.bijou==='collier')o+=`<path d="M${60-6} ${SH-2} Q60 ${SH+13} ${60+6} ${SH-2}" fill="none" stroke="${L.bijou==='collier'?'#e8f7ff':'#e6b422'}" stroke-width="2.4"/><path d="M${60-6} ${SH-2} Q60 ${SH+13} ${60+6} ${SH-2}" fill="none" stroke="${INK}" stroke-width=".6" stroke-dasharray="1.5 1.5"/>`;
 if(L.montre){const mc={or:'#e6b422',acier:'#c9ced6',noir:'#2a2a2a',rose:'#e7a78f'}[L.montre]||'#c9ced6';const mx=60+sw+3.5,my=hip-12;o+=`<rect x="${mx-4.5}" y="${my-2.5}" width="9" height="5" rx="1.5" fill="${mc}" ${OL}/><circle cx="${mx}" cy="${my}" r="3.6" fill="${mc}" stroke="${INK}" stroke-width="1.4"/><circle cx="${mx}" cy="${my}" r="2" fill="${L.montre==='or'?'#efe2b8':'#1b2a44'}"/>`}
 if(L.sac){const bx=60-sw-4;o+=`<path d="M${bx-6} ${hip+2} q6 -12 12 0" fill="none" stroke="${INK}" stroke-width="3.6"/><path d="M${bx-6} ${hip+2} q6 -12 12 0" fill="none" stroke="${L.sac}" stroke-width="1.8"/><path d="M${bx-11} ${hip+1} h22 l-2 18 h-18z" fill="${L.sac}" ${OL}/><rect x="${bx-2.5}" y="${hip+5}" width="5" height="3" fill="#e6b422" stroke="${INK}" stroke-width=".8"/>`}
 o+=`<g transform="${head}">${T.front}</g>`;
 return `<svg viewBox="0 0 120 250" class="av ink" aria-hidden="true"><ellipse cx="60" cy="240" rx="${26*sc}" ry="4" fill="#000" opacity=".16" stroke="none"/><g transform="translate(${60-60*sc} ${240-240*sc}) scale(${sc})"><g class="corps">${o}</g></g></svg>`};

/* --- vu de dos, pour les cinématiques --- */
const _dosOld=dosSVG;
dosSVG=function(L,rim){
 if(L.age<3)return _dosOld(L,rim);
 const [tc,ty]=L.tenue,peau=PEAUX[L.peau],age=L.age,st=L.style,w=.86+(L.corp??1)*.15,f=L.genre==='f';
 const chv=age>=62?'#c9c9c4':age>=50&&st!=='rase'?'#6d655d':COULEURS[L.couleur],hd=tnt(chv,-.35),hl=tnt(chv,.3);
 const pant=pantOf(tc,ty),tcd=tnt(tc,-.32),pd=tnt(peau,-.25);
 const sw=(f?32:37)*w,ww=(f?24:28)*w,SH=84,long=LONG_MANCHES.includes(ty),dd=ty==='doudoune'?4:0;
 let o='';
 const RL=`stroke="${rim}" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".85"`;
 // jambes (hors cadre la plupart du temps)
 for(const d of[-1,1])o+=`<path d="M${60+d*(ww+2)} 196 L${60+d*1} 196 L${60+d*4} 330 L${60+d*(ww-2)} 330Z" fill="${pant}" ${OL}/>`;
 // cheveux longs derrière les épaules
 if(st==='long'&&age>=12)o+=`<path d="M${60-21} 50 Q${60-26} 100 ${60-20} 124 Q60 132 ${60+20} 124 Q${60+26} 100 ${60+21} 50Z" fill="${chv}" ${OL}/>`;
 // bras
 const ep=(f?13:15)*w+dd;
 for(const d of[-1,1]){const a=`M${60+d*(sw-7)} ${SH+8} Q${60+d*(sw+5)} 140 ${60+d*(sw+1)} 196`;o+=membre(a,long?tc:peau,ep);if(!long)o+=membre(`M${60+d*(sw-7)} ${SH+8} Q${60+d*(sw-1)} ${SH+20} ${60+d*(sw+1)} ${SH+34}`,tc,ep+2);o+=`<ellipse cx="${60+d*(sw+1)}" cy="204" rx="${6.5*w}" ry="9" fill="${peau}" ${OL}/>`}
 // buste
 const torse=`M${60-sw-dd} ${SH+14} Q${60-sw-dd} ${SH+1} ${60-sw+12} ${SH-2} L${60+sw-12} ${SH-2} Q${60+sw+dd} ${SH+1} ${60+sw+dd} ${SH+14} L${60+ww+dd} 170 L${60+ww+3+dd} ${ty==='blouse'?260:ty==='costume'?212:200} L${60-ww-3-dd} ${ty==='blouse'?260:ty==='costume'?212:200} L${60-ww-dd} 170Z`;
 o+=`<path d="${torse}" fill="${tc}" ${OL}/>`+ombre(`M${60+12} ${SH-2} L${60+sw-12} ${SH-2} Q${60+sw+dd} ${SH+1} ${60+sw+dd} ${SH+14} L${60+ww+dd} 170 L${60+ww+3+dd} 212 L${60+8} 212 Q${60+16} 140 ${60+12} ${SH-2}Z`,.14);
 o+=`<path d="M${60-sw+10} ${SH} Q60 ${SH-6} ${60+sw-10} ${SH}" ${RL}/><path d="M${60-sw-dd+1} ${SH+16} Q${60-sw-3} 130 ${60-ww-dd} 170" ${RL} opacity=".5"/>`;
 if(ty==='costume')o+=`<path d="M60 150 V212" stroke="${INK}" stroke-width="1.6"/><path d="M${60-ww+4} 112 Q60 118 ${60+ww-4} 112" stroke="${tcd}" stroke-width="1.4" fill="none"/>`;
 else if(ty==='doudoune'){for(let y=SH+14;y<198;y+=16)o+=`<path d="M${60-ww-dd+4} ${y} Q60 ${y+4} ${60+ww+dd-4} ${y}" stroke="${tcd}" stroke-width="2" fill="none"/>`}
 else if(ty==='capuche')o+=`<path d="M${60-22} ${SH-2} Q${60-24} ${SH+26} 60 ${SH+30} Q${60+24} ${SH+26} ${60+22} ${SH-2}" fill="${tcd}" ${OL}/><path d="M${60-14} ${SH+2} Q60 ${SH+20} ${60+14} ${SH+2}" stroke="${INK}" stroke-width="1.2" fill="none" opacity=".6"/>`;
 else if(ty==='chemise'||ty==='gilet'){o+=`<path d="M${60-sw+8} ${SH+22} Q60 ${SH+28} ${60+sw-8} ${SH+22}" stroke="${tcd}" stroke-width="1.5" fill="none"/>`;if(ty==='gilet')o+=[120,150].map(y=>`<path d="M${60-ww-1} ${y} H${60+ww+1}" stroke="#e8f0f2" stroke-width="5"/>`).join('')}
 else if(ty==='maillot')o+=`<text x="60" y="122" text-anchor="middle" font-size="11" font-weight="900" fill="#fff" font-family="Archivo,sans-serif">${esc(String(S.nomFamille||S.prenom||'').toUpperCase().slice(0,10))}</text><text x="60" y="168" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" stroke="${INK}" stroke-width="1.4" font-family="Archivo,sans-serif">${S.car&&S.car.r>=5?'10':'7'}</text>`;
 else o+=`<path d="M${60-ww+6} 132 q6 10 2 22 M${60+ww-6} 128 q-5 12 -1 24" stroke="${tcd}" stroke-width="1.4" fill="none" opacity=".7"/>`;
 // cou et oreilles
 o+=`<path d="M${60-9} 62 L${60-10} ${SH+1} Q60 ${SH+5} ${60+10} ${SH+1} L${60+9} 62Z" fill="${peau}" ${OL}/>`+ombre(`M${60-9} 66 L${60+9} 66 L${60+9.6} 76 Q60 72 ${60-9.6} 76Z`,.2);
 if(ty!=='capuche'&&ty!=='doudoune'&&ty!=='costume'&&ty!=='blouse')o+=`<path d="M${60-11} ${SH-1} Q60 ${SH+4} ${60+11} ${SH-1}" fill="none" stroke="${tcd}" stroke-width="2.5"/>`;
 if(ty==='costume'||ty==='blouse')o+=`<path d="M${60-10} ${SH-3} Q60 ${SH+1} ${60+10} ${SH-3} L${60+9} ${SH-8} Q60 ${SH-5} ${60-9} ${SH-8}Z" fill="#f4f1ea" ${OL}/>`;
 for(const d of[-1,1])o+=`<ellipse cx="${60+d*17.5}" cy="47" rx="4.2" ry="7" fill="${peau}" ${OL}/>`;
 // tête et cheveux de dos
 const crane=`M${60-17.5} 44 Q${60-18} 22 60 21 Q${60+18} 22 ${60+17.5} 44 Q${60+16} 62 60 64 Q${60-16} 62 ${60-17.5} 44Z`;
 o+=`<path d="${crane}" fill="${peau}" ${OL}/>`;
 const capeau=(bas)=>`M${60-18.5} ${bas} Q${60-20} 20 60 18.5 Q${60+20} 20 ${60+18.5} ${bas} Q60 ${bas+5} ${60-18.5} ${bas}Z`;
 if(st==='rase'){o+=`<path d="${capeau(52)}" fill="${chv}" opacity=".45" stroke="none"/>`;for(let i=0;i<40;i++)o+=`<circle cx="${45+(i*29)%30}" cy="${24+(i*13)%28}" r=".7" fill="${hd}" opacity=".6" stroke="none"/>`;o+=`<path d="${crane}" fill="none" ${OL}/>`}
 else if(st==='afro')o+=`<circle cx="60" cy="38" r="${age<12?24:27}" fill="${chv}" ${OL}/>`+Array.from({length:30},(_,i)=>{const a=i*2.4,r=6+(i*7)%20;return `<circle cx="${60+Math.cos(a)*r}" cy="${38+Math.sin(a)*r}" r="2.4" fill="none" stroke="${hd}" stroke-width="1" opacity=".55"/>`}).join('');
 else if(st==='boucles')o+=`<path d="${capeau(56)}" fill="${chv}" ${OL}/>`+Array.from({length:22},(_,i)=>`<circle cx="${45+(i*17)%31}" cy="${24+(i*11)%30}" r="3.2" fill="${chv}" stroke="${hd}" stroke-width="1.1"/>`).join('');
 else if(st==='tresses'||st==='locks'){o+=`<path d="${capeau(48)}" fill="${chv}" ${OL}/>`;for(let i=0;i<8;i++){const x=46+i*4;o+=`<path d="M${x} 40 Q${x+(i-3.5)*.8} 80 ${x+(i-3.5)*2} 118" stroke="${INK}" stroke-width="5.6" stroke-linecap="round" fill="none"/><path d="M${x} 40 Q${x+(i-3.5)*.8} 80 ${x+(i-3.5)*2} 118" stroke="${chv}" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M${x} 42 Q${x+(i-3.5)*.8} 80 ${x+(i-3.5)*2} 116" stroke="${hl}" stroke-width="1" stroke-dasharray="2 3" fill="none" opacity=".6"/>`}}
 else{const bas=st==='long'?58:st==='carre'?66:st==='chignon'||st==='queue'?52:48;o+=`<path d="${capeau(bas)}" fill="${chv}" ${OL}/>`;
  for(let i=0;i<7;i++){const x=48+i*4;o+=`<path d="M60 23 Q${x} 34 ${x+(x-60)*.15} ${bas-4}" stroke="${i%2?hd:hl}" stroke-width="1.1" fill="none" opacity=".55"/>`}
  if(st==='court'||st==='degrade'||st==='waves')o+=`<path d="M${60-15} ${bas-1} Q60 ${bas+2} ${60+15} ${bas-1} L${60+14} ${bas+5} Q60 ${bas+7} ${60-14} ${bas+5}Z" fill="${chv}" opacity=".35" stroke="none"/>`;
  if(st==='chignon')o+=`<circle cx="60" cy="24" r="9" fill="${chv}" ${OL}/><path d="M55 22 q5 -5 10 0" stroke="${hd}" stroke-width="1.2" fill="none"/>`;
  if(st==='queue')o+=membre(`M60 46 Q63 70 60 96`,chv,9)+`<rect x="56" y="44" width="8" height="5" rx="2" fill="#e5383b" ${OL}/>`}
 o+=`<path d="M${60-12} 26 Q60 20 ${60+10} 24" ${RL}/>`;
 if(ty==='casquette')o+=`<path d="${capeau(36)}" fill="${tc}" ${OL}/><path d="M${60-17} 36 h34" stroke="${tcd}" stroke-width="2.5"/><path d="M57 37 h6 v5 h-6z" fill="${tcd}" stroke="${INK}" stroke-width="1"/>`;
 const sc=age<12?.78:age<16?.92:1;
 return `<g transform="translate(${60-60*sc} ${(1-sc)*120}) scale(${sc})">${o}</g>`};

/* --- figurants illustrés --- */
const figSVG=(k,x,yb,h)=>{if(!ICONES[k])return '';const w=h*(ICO_R[k]||.4);return `<image href="${ICONES[k]}" x="${(x-w/2).toFixed(1)}" y="${(yb-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h}"/>`};
const PASS_AMB={cite:[10,11,8,9],ville:[1,2,9,12,10],chic:[1,2,11,12],pavillon:[11,12,9,8],village:[12,9,8,11],rue:[10,12,9],prison:[8],monde:[1,2,10,11]};
const _passBD=passant;
passant=function(x,dur,delay,i){const L=PASS_AMB[ambiance()]||PASS_AMB.ville;const k='F1-'+L[(i+S.age)%L.length];if(!ICONES[k])return _passBD(x,dur,delay,i);return `<g class="marche" style="animation-duration:${dur}s;animation-delay:-${delay}s"><g class="pas">${figSVG(k,x,264,112)}</g></g>`};
const CINE_FIG={
 police:{fond:[['F1-4',110,288,205],['F1-5',530,288,198]]},
 hopital:{fond:[['F1-3',480,282,190]]},
 tribunal:{fond:[['F1-6',150,205,118]]},
 incendie:{fond:[['F1-7',540,292,185]]},
 entretien:{fond:[['F1-1',350,252,150]]},
 ceremonie:{fond:[['F1-1',170,262,165]]},
 stade:{avant:[['F2-1',60,330,270],['F2-2',585,330,260]]},
 scene:{avant:[['F2-2',70,330,260],['F2-4',580,330,265]]},
 boite:{avant:[['F2-3',105,330,250],['F2-4',545,330,262]]},
 mariage:{avant:[['F2-8',85,330,262],['F2-9',565,330,250]]},
 interview:{avant:[['F2-5',75,330,262],['F2-7',575,330,262]]},
 elysee:{avant:[['F2-5',80,330,255],['F2-7',570,330,255]]},
 cle:{avant:[['F2-10',75,330,255],['F2-12',560,330,250]]},
 inondation:{avant:[['F2-11',555,330,250]]}};
const _cineFig=cineSVG;
cineSVG=function(type,sub){let s=_cineFig(type,sub);const C=CINE_FIG[type];if(!C||!s.includes('<image '))return s;
 const mk=a=>(a||[]).map(([k,x,y,h])=>figSVG(k,x,y,h)).join('');
 if(type==='entretien')s=s.replace(/<g transform="translate\(-105 -29\)">[\s\S]*?<\/g>/,'');
 if(C.fond){const i=s.indexOf('/>',s.indexOf('<image '))+2;s=s.slice(0,i)+mk(C.fond)+s.slice(i)}
 if(C.avant){const i=s.indexOf('</g><rect class="barre-h"');if(i>0)s=s.slice(0,i)+mk(C.avant)+s.slice(i)}
 return s};
