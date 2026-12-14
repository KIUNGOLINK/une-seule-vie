Object.assign(DILEMMES,{
 police:[{t:()=>'Intervention de nuit qui dégénère. Ton collègue a frappé un suspect menotté. L\'inspection générale te demande ta version.',c:k=>[
  {t:'Dire la vérité',f:()=>{m({reput:6,amis:-10});if(ch(.3))return 'Ton collègue est révoqué. Au commissariat, certains ne te disent plus bonjour.';return 'L\'enquête suit son cours. Tu dors mieux que lui.'}},
  {t:'Couvrir ton collègue',f:()=>{if(ch(.3+.04*k)){CINE='tribunal';quitterCar(`Révocation de la police à ${S.age} ans`);m({reput:-15});return 'Une vidéo de passant sort. Vous êtes révoqués tous les deux.'}m({moral:-8});return 'Le dossier est classé. Tu ne regardes plus ton collègue de la même façon.'}}]},
  {t:()=>'Un trafiquant te propose 5 000 € par mois pour fermer les yeux sur son point de deal.',c:k=>[
  {t:'Refuser et le faire tomber',f:()=>{m({reput:8});if(ch(.5)){setRang(Math.min(topR(),S.car.r+1));return 'Tu montes un dossier en béton. Coup de filet, promotion.'}return 'Le réseau se méfie et disparaît. Mais tu as les mains propres.'}},
  {t:'Accepter',f:()=>{if(ch(.35)){CINE='tribunal';prison(4);return 'Écoutes téléphoniques. Policier ripou, quatre ans ferme.'}m({argent:60000});return '60 000 € en un an. Chaque sirène te fait sursauter.'}}]}],
 impots:[{t:()=>'Le contrôle fiscal qu\'on te confie vise un homme d\'affaires très puissant. Un « ami commun » te glisse qu\'il serait reconnaissant si tu ne trouvais rien.',c:k=>[
  {t:'Mener le contrôle jusqu\'au bout',f:()=>{m({reput:8});if(ch(.4)){setRang(Math.min(topR(),S.car.r+1));return '12 millions de redressement. Ton nom circule en haut de la pyramide. Promotion.'}return 'Le dossier est solide. Ses avocats le contestent pendant cinq ans.'}},
  {t:'Fermer les yeux',f:()=>{if(ch(.35)){CINE='tribunal';prison(3);return 'Corruption de fonctionnaire. L\'enquête remonte jusqu\'à toi.'}m({argent:80000});return 'Une enveloppe, une maison de vacances prêtée. Le dossier est vide.'}}]}],
 pompiers:[{t:()=>'Incendie dans un immeuble. Une famille est bloquée au quatrième. Ton chef ordonne de ne pas entrer : le plancher peut céder.',c:k=>[
  {t:'Entrer quand même',f:()=>{CINE='incendie';if(ch(.1)){S.st.sante=0;S.cause='un incendie, en sauvant une famille';return 'Tu sors l\'enfant. Le plancher cède derrière toi.'}m({reput:15,sante:-12});jal(`Médaille du courage à ${S.age} ans`);return 'Tu ressors avec deux enfants dans les bras. Médaille du courage, blâme pour désobéissance.'}},
  {t:'Obéir',f:()=>{CINE='incendie';m({moral:-10});return 'La grande échelle arrive à temps. Tout le monde est sauvé. Tu y repenses quand même.'}}]}]});
