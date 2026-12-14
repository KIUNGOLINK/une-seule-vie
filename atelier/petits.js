/* ================= Petits-enfants : la lignée continue ================= */
function probaBebe(a){return a<22||a>43?0:a<26?.06:a<36?.12:a<40?.07:.03}
function bebePetit(k,anNaiss){const g2=ch(.5)?'f':'m';const pris=new Set([S.prenom,k.p,...(k.ptits||[]).map(x=>x.p)]);const L=(g2==='f'?PF:PM).filter(x=>!pris.has(x));const n=pick(L.length?L:(g2==='f'?PF:PM));k.ptits.push({p:n,g:g2,an:anNaiss});return n}
function initPetits(k){if(k.ptits)return;k.ptits=[];k.fecond=ch(.82);const a=ageK(k);if(!k.fecond)return;for(let y=22;y<a;y++){if(k.ptits.length<4&&ch(probaBebe(y)))bebePetit(k,S.age-(a-y))}}
function majPetits(){for(const k of S.kids||[]){initPetits(k);const a=ageK(k);if(k.fecond&&k.ptits.length<4&&ch(probaBebe(a))){const n=bebePetit(k,S.age);const t=`Naissance de ${n}, ${n&&k.ptits[k.ptits.length-1].g==='f'?'ta petite-fille':'ton petit-fils'} (enfant de ${k.p}), à ${S.age} ans`;jal(t);if(typeof D!=='undefined'&&D)D.push({k:'jalon',t:`${k.ptits[k.ptits.length-1].g==='f'?'Petite-fille':'Petit-fils'} : ${n}`});m({moral:6,famille:4})}}}
const nbPetits=()=>(S.kids||[]).reduce((a,k)=>a+((k.ptits||[]).length),0);
const _fa2=finAnnee;
finAnnee=function(){const r=_fa2.apply(this,arguments);try{if(S.phase!=='fin')majPetits()}catch(err){console.error(err)}return r};
const _cont0=continuerAvec;
continuerAvec=function(idx){(S.kids||[]).forEach(initPetits);const su=succession(),k=su.parts[idx].k,ageOld=S.age,PT=JSON.parse(JSON.stringify(k.ptits||[])),fec=k.fecond;
 _cont0(idx);
 try{S.kids=PT.map(g=>({p:g.p,g:g.g,an:S.age-(ageOld-g.an),rel:62,inv:1,ptits:undefined}));S.flags.fecond=fec;
  if(S.kids.length){S.flags.enfant=1;S.enfants=S.kids.length;S.part=partenaire(.2);S.flags.couple=1;if(ch(.55))S.flags.marie=1;S.kids.forEach(c=>{if(ageK(c)>=22&&!c.dest)destinEnfant(c)});S.jalons.push({age:S.age,t:`${S.kids.length} enfant${S.kids.length>1?'s':''} : ${S.kids.map(c=>`${c.p} (${ageK(c)} ans)`).join(', ')}`})}
  sauver();rendre()}catch(err){console.error(err)}};
