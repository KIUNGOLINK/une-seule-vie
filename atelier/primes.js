
/* ================= 13e mois, primes, intéressement ================= */
const SALARIES_J=['manager','cdi','cuisinier','cariste','soignant','dev','mcdo','interim','alternant'];
function estSalarie(){if(S.age<18)return false;if(S.job==='autre')return !S.flags.retraite&&(S.jobStat||0)<90;if(SALARIES_J.includes(S.job))return true;return S.job==='car'&&S.car&&['corpo','medecine'].includes(S.car.id)}
function avantages(){const k=S.job+'|'+(S.jobT||'')+'|'+(S.car?S.car.id:'');if(!S.av||S.av.k!==k){const grand=(S.job==='car'&&S.car.id==='corpo')||(S.jobStat||0)>=62||ch(.3);const interim=S.job==='interim';
  S.av={k,treize:!interim&&ch(grand?.75:.4),treizeQuatorze:grand&&ch(.18),prime:ch(grand?.65:.3)?pick([.04,.06,.08,.1,.15,.2]):0,interess:grand&&ch(.55),ppv:ch(.22),fin:interim}}return S.av}
function avantagesTexte(){if(!estSalarie())return '';const A=avantages(),L=[];if(A.treize)L.push(A.treizeQuatorze?'13e et 14e mois':'13e mois');if(A.prime)L.push(`prime d'objectifs jusqu'à ${Math.round(A.prime*100)} % du salaire annuel`);if(A.interess)L.push('intéressement et participation');if(A.fin)L.push('prime de fin de mission (10 %)');return L.length?L.join(', '):'aucune prime (salaire sur 12 mois)'}
function primesAnnee(){if(!estSalarie())return null;const sm=salaire();if(sm<=0)return null;const A=avantages();let t=0;const det=[];
 if(A.treize){t+=sm;det.push(`13e mois ${eur(sm)}`);if(A.treizeQuatorze){t+=sm;det.push(`14e mois ${eur(sm)}`)}}
 if(A.prime){const perf=(S.eff&&S.eff.travail?1:.35)*Math.min(1.3,Math.max(.3,(S.st.discipline||50)/60));const x=Math.round(sm*12*A.prime*perf);if(x>50){t+=x;det.push(`prime d'objectifs ${eur(x)}`)}}
 if(A.interess){const x=Math.round(sm*pick([.4,.8,1.2,2])*(ch(.15)?0:1));if(x){t+=x;det.push(`intéressement ${eur(x)}`)}}
 if(A.fin){const x=Math.round(sm*12*.1);t+=x;det.push(`fin de mission ${eur(x)}`)}
 if(A.ppv&&ch(.6)){const x=pick([300,500,1000]);t+=x;det.push(`prime de partage de la valeur ${eur(x)}`)}
 return t?{t,det}:null}
Object.assign(GEN,{
 augmentation:{a:[20,64],mk:()=>({}),si:()=>S.job==='autre'&&estSalarie(),t:()=>`Entretien annuel. Ton manager te demande si tu as quelque chose à ajouter. Ton salaire actuel : ${eur(S.jobRev)} net par mois.`,c:()=>[
  {t:'Demander 10 % d\'augmentation',f:()=>{if(ch(.3+(S.st.discipline||50)/200)){S.jobRev=Math.round(S.jobRev*1.1);m({moral:8});return `Accordé. ${eur(S.jobRev)} par mois à partir de janvier.`}m({moral:-5});return '« Pas cette année, le budget est gelé. » Tu repars avec une tape sur l\'épaule.'}},
  {t:'Annoncer que tu as une offre ailleurs',f:()=>{const r=R();if(r<.4){S.jobRev=Math.round(S.jobRev*1.2);m({moral:10});return `Contre-offre immédiate : +20 %, ${eur(S.jobRev)} par mois.`}if(r<.7){S.jobRev=Math.round(S.jobRev*1.15);S.av=null;m({moral:6});return `Ils ne s'alignent pas. Tu pars vraiment : +15 % ailleurs, avec d'autres avantages.`}m({moral:-12});job('chomage');return 'Ils te souhaitent bonne chance. Problème : l\'autre offre n\'existait pas. Te voilà sans emploi.'}},
  {t:'Ne rien demander',f:()=>'Tu dis que tout va bien. L\'inflation, elle, ne demande rien non plus.'}]},
 primeExcep:{a:[20,64],w:.6,mk:()=>({}),si:()=>estSalarie(),t:()=>'Ton entreprise vient de signer le plus gros contrat de son histoire. La direction annonce une prime exceptionnelle.',c:()=>[
  {t:'Ouvrir l\'enveloppe',f:()=>{const x=Math.round(salaire()*pick([.5,1,2,3]));m({argent:x,moral:8});return `${eur(x)} de prime. Tu ne l'avais pas vue venir.`}}]},
 gelSalaires:{a:[20,64],w:.6,mk:()=>({}),si:()=>estSalarie()&&S.av&&(S.av.treize||S.av.prime),t:()=>'Mauvaise année pour ton entreprise. La direction supprime le 13e mois et les primes « temporairement ».',c:()=>[
  {t:'Accepter',f:()=>{S.av.treize=false;S.av.prime=0;m({moral:-8});return 'Tu acceptes. Tout le monde accepte. « Temporairement » dure souvent longtemps.'}},
  {t:'Chercher ailleurs',f:()=>{if(ch(.55)){S.jobRev=Math.round((S.jobRev||salaire())*1.08);S.av=null;m({moral:6});return 'Trois entretiens, une offre. Nouveau poste, nouveaux avantages.'}m({moral:-6});return 'Le marché est calme. Tu restes, faute de mieux.'}}]}
});
