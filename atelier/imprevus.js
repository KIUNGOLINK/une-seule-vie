
/* ================= Imprévus : maison, argent, vie quotidienne ================= */
const habBien=()=>(S.immo||[]).find(b=>b.hab);
function perdreMaison(b,prix,raison){const i=S.immo.indexOf(b);if(i>=0)S.immo.splice(i,1);S.argent+=Math.round(prix-(b.c||0));S.logement='studio';jal(`${raison} à ${S.age} ans`)}
function versLaRue(){job('rue');S.mods={};jal(`À la rue à ${S.age} ans`)}
const sansFilet=()=>S.st.famille<35&&S.st.amis<40;
SC.push({id:'saisie',a:[19,95],prio:1,cd:2,si:()=>S.argent<-6000&&logementCourant()==='proprio'&&!['prison','rue'].includes(S.job),
 t:()=>`Lettre recommandée de ta banque : tes dettes dépassent ${eur(-S.argent)}. Sans solution rapide, ta maison sera saisie et vendue aux enchères. Être propriétaire ne protège pas de tout.`,
 c:[{t:'Vendre toi-même avant la saisie',f:()=>{const b=habBien();CINE='saisie';perdreMaison(b,b.v*.95,'Maison vendue pour payer les dettes');m({moral:-15});return S.argent>=0?`Vendue au prix du marché. Les dettes sont effacées, il te reste ${eur(S.argent)}. Tu repars en location.`:'Même vendue, la maison ne couvre pas tout. Tu repars en location, avec des dettes.'}},
    {t:'Hypothéquer la maison pour gagner du temps',si:()=>{const b=habBien();return b&&b.v-(b.c||0)>-S.argent+5000},f:()=>{const b=habBien();const x=Math.round(-S.argent+5000);b.c=(b.c||0)+x;b.m=(b.m||0)+Math.round(x*.0065);S.argent+=x;m({moral:-6});return `La banque te prête ${eur(x)} sur ta maison. Tes mensualités montent à ${eur(b.m)} par mois. Si ça recommence, il n'y aura plus de seconde chance.`}},
    {t:'Laisser la banque saisir',f:()=>{const b=habBien();CINE='saisie';perdreMaison(b,b.v*.6,'Maison saisie et vendue aux enchères');m({moral:-25,famille:-6});if(S.argent<0&&sansFilet()){versLaRue();return 'Vendue aux enchères à 60 % de sa valeur. Il reste des dettes, tu n\'as plus de toit et personne pour t\'héberger. Tu dors dehors.'}return 'Vendue aux enchères à 60 % de sa valeur. Tu repars dans un petit studio en location, avec ce qu\'il reste.'}}]});
Object.assign(GEN,{
 incendie:{a:[20,95],w:.5,mk:()=>({}),si:()=>logementCourant()==='proprio',t:()=>'Un court-circuit dans la cuisine. En vingt minutes, les flammes ont pris tout le rez-de-chaussée.',c:()=>[
  {t:'Sortir tout le monde et appeler les pompiers',f:()=>{CINE='incendie';const b=habBien();if(ch(.72)){m({argent:-1500,moral:-14});return 'Tout le monde est sain et sauf. L\'assurance couvre les travaux, tu es relogé·e six mois. 1 500 € de franchise.'.replace('·e',e())}perdreMaison(b,0,'Maison détruite par un incendie');m({moral:-30,famille:2});if(S.argent<0&&sansFilet()){versLaRue();return 'Ton assurance habitation n\'était plus à jour. La maison est perdue, le crédit reste à payer. Tu te retrouves sans rien, à la rue.'}return 'Ton assurance habitation n\'était plus à jour. La maison est perdue, mais le crédit reste à rembourser. Tu repars de zéro, en location.'}},
  {t:'Rentrer sauver tes affaires',f:()=>{CINE='incendie';if(ch(.07)){S.st.sante=0;S.cause='un incendie, en retournant chercher ses affaires';return 'La fumée. Puis plus rien.'}m({sante:-22});if(ch(.72)){m({argent:-1500});return 'Tu ressors avec quelques photos et une semaine à l\'hôpital. L\'assurance prend en charge les travaux.'}perdreMaison(habBien(),0,'Maison détruite par un incendie');m({moral:-30});return 'Brûlures aux bras. Et l\'assurance refuse de payer : contrat résilié depuis des mois. La maison est perdue.'}}]},
 inondation:{a:[20,95],w:.5,mk:()=>({}),si:()=>logementCourant()==='proprio',t:()=>'Trois jours de pluie. La rivière sort de son lit. L\'eau monte à un mètre dans ta maison.',c:()=>[
  {t:'Déclarer en catastrophe naturelle',f:()=>{CINE='inondation';const b=habBien();if(ch(.7)){m({argent:-1500,moral:-10});return 'L\'arrêté de catastrophe naturelle tombe. L\'assurance rembourse presque tout, mais il faut six mois de travaux.'}const x=Math.round(b.v*.12);m({argent:-x,moral:-18});return `Ta maison n'était pas couverte pour les inondations. ${eur(x)} de travaux à ta charge.`}},
  {t:'Vendre en l\'état et partir',f:()=>{CINE='inondation';const b=habBien();perdreMaison(b,b.v*.7,'Maison inondée revendue');m({moral:-10});return 'Tu vends à perte, 30 % sous le prix. Tu ne veux plus jamais vivre près de l\'eau.'}}]},
 vicecache:{a:[25,85],mk:()=>({}),si:()=>logementCourant()==='proprio',t:()=>'Une fissure traverse le mur du salon. L\'expert est formel : vice caché, les fondations bougent.',c:()=>[
  {t:'Attaquer l\'ancien propriétaire en justice',f:()=>{CINE='tribunal';const b=habBien();m({argent:-4000});if(ch(.55)){const x=Math.round(b.v*.15);m({argent:x,moral:8});return `Deux ans de procédure. Le tribunal te donne raison : ${eur(x)} d'indemnités.`}m({moral:-10});return 'Deux ans de procédure, perdus. Le vendeur a prouvé qu\'il ne savait pas.'}},
  {t:'Payer les travaux',f:()=>{const b=habBien();const x=Math.round(b.v*.08);m({argent:-x,moral:-6});return `${eur(x)} de reprise en sous-œuvre. Ta maison tient debout, ton compte un peu moins.`}},
  {t:'Ne rien faire',f:()=>{const b=habBien();b.v=Math.round(b.v*.78);m({moral:-4});return 'La fissure s\'agrandit. Ta maison a perdu plus de 20 % de sa valeur.'}}]},
 squat:{a:[25,95],mk:()=>({}),si:()=>(S.immo||[]).some(b=>!b.hab),t:()=>'Ton appartement en location était vide entre deux locataires. Des squatteurs ont changé la serrure.',c:()=>[
  {t:'Lancer la procédure légale',f:()=>{CINE='tribunal';const b=S.immo.find(x=>!x.hab);m({argent:-Math.round((b.l||600)*5)-2500,moral:-8});return 'Huit mois de procédure, cinq mois de loyers perdus et un appartement à refaire. Mais tu le récupères.'}},
  {t:'Envoyer des gros bras',f:()=>{if(ch(.35)){prison(1);return 'Les squatteurs portent plainte pour violation de domicile. C\'est toi qui pars en prison.'}m({reput:-4});return 'Ils partent dans la nuit. Ça a marché cette fois, mais tu as joué gros.'}},
  {t:'Négocier leur départ',f:()=>{m({argent:-3000});return '3 000 € pour qu\'ils partent dans la semaine. Injuste, mais rapide.'}}]},
 impaye:{a:[25,95],mk:()=>({}),si:()=>(S.immo||[]).some(b=>!b.hab),t:()=>'Ton locataire ne paie plus depuis trois mois. Il ne répond plus au téléphone.',c:()=>[
  {t:'Engager un huissier',f:()=>{const b=S.immo.find(x=>!x.hab);m({argent:-Math.round((b.l||600)*7)-1800});return 'Sept mois d\'impayés et des frais d\'huissier avant de récupérer ton bien.'}},
  {t:'Passer par la garantie loyers impayés',f:()=>{if(ch(.6)){m({argent:-400});return 'Ton assurance loyers impayés prend le relais. Tu respires.'}m({argent:-4500});return 'Mauvaise surprise : ton contrat ne couvrait pas ce cas.'}}]},
 cambriolage:{a:[18,95],mk:()=>({}),si:()=>(S.biens||[]).length>0||S.argent>3000,t:()=>'En rentrant, ta porte est fracturée. Les tiroirs sont vidés par terre.',c:()=>[
  {t:'Porter plainte et prévenir l\'assurance',f:()=>{CINE='cambriolage';const B=(S.biens||[]).map((b,i)=>[b,i]).sort((a,b)=>b[0].v-a[0].v);if(B.length){const b=vendreBien(B[0][1]);S.argent-=Math.round(b.v);const r=ch(.55)?Math.round(b.v*.7):0;m({argent:r,moral:-12});return `Ils ont pris ta ${b.n}. ${r?`L'assurance rembourse ${eur(r)}.`:'L\'assurance refuse : pas de facture, pas de remboursement.'}`}m({argent:-1200,moral:-10});return 'Ordinateur, bijoux, liquide : 1 200 € envolés.'}},
  {t:'Mener ta propre enquête',f:()=>{CINE='cambriolage';if(ch(.25)){m({reput:6});return 'Une caméra du voisin, une revente sur Leboncoin : tu remontes la piste et la police récupère tout.'}if(ch(.25)){m({sante:-15});return 'Tu les retrouves. Ils sont trois. Mauvaise idée.'}m({moral:-8});return 'Des semaines à chercher, pour rien.'}}]},
 /* argent */
 heritageOncle:{a:[20,90],w:.5,mk:()=>({x:pick([8000,45000,180000,900000,-12000])}),t:()=>'Un notaire t\'appelle. Un grand-oncle que tu n\'as jamais connu vient de mourir, et tu es son seul héritier.'.replace('héritier',S.genre==='f'?'héritière':'héritier'),c:p=>[
  {t:'Accepter la succession',f:()=>{m({argent:p.x,moral:p.x>0?8:-8});if(p.x>=900000)CINE='luxe';return p.x>0?`Il possédait des terres en Bretagne et un compte bien garni. Tu touches ${eur(p.x)}.`:`Surprise : il ne laisse que des dettes. ${eur(-p.x)} à ta charge. Il fallait lire le dossier.`}},
  {t:'Faire l\'inventaire avant de décider',f:()=>{m({argent:-800});if(p.x>0){m({argent:p.x});return `800 € de frais de notaire, puis ${eur(p.x)} sur ton compte. Prudent·e et riche.`.replace('·e',e())}return 'L\'inventaire révèle des dettes. Tu renonces à la succession. Tu as évité le piège.'}},
  {t:'Refuser',f:()=>'Tu ne connaissais pas cet homme. Tu ne sauras jamais ce que tu as laissé.'}]},
 loto:{a:[18,95],mk:()=>({}),t:()=>'Cagnotte record ce soir à l\'EuroMillions : 230 millions d\'euros. Tout le bureau en parle.',c:()=>[
  {t:'Jouer une grille (2,50 €)',f:()=>{const r=R();if(r<.002){CINE='jackpot';m({argent:230000000,moral:30});jal(`Gagnant·e de l'EuroMillions à ${S.age} ans`.replace('·e',e()));return 'Tu vérifies sept fois. Tous les numéros. 230 millions d\'euros. Ta vie vient de changer à jamais.'}if(r<.03){m({argent:1850,moral:6});return 'Quatre bons numéros et une étoile : 1 850 €.'}m({argent:-3});return 'Rien. Comme presque tout le monde.'}},
  {t:'Jouer 100 € en système',f:()=>{const r=R();if(r<.008){CINE='jackpot';m({argent:230000000,moral:30});jal(`Gagnant·e de l'EuroMillions à ${S.age} ans`.replace('·e',e()));return 'LE JACKPOT. 230 millions. Tu ne dors pas pendant trois jours.'}if(r<.12){m({argent:2400,moral:5});return 'Quelques combinaisons gagnantes : 2 400 €.'}m({argent:-100});return '100 € partis en fumée.'}},
  {t:'Ne pas jouer',f:()=>'Tu sais compter. Une chance sur 140 millions.'}]},
 erreurBanque:{a:[18,90],w:.5,mk:()=>({}),t:()=>'Ta banque crédite 24 000 € sur ton compte. Par erreur.',c:()=>[
  {t:'Le signaler',f:()=>{m({reput:3,discipline:3});return 'Le conseiller te remercie, un peu surpris. Tu as la conscience tranquille.'}},
  {t:'Tout dépenser vite',f:()=>{if(ch(.85)){m({argent:-2500,moral:-10});return 'Trois semaines plus tard, la banque reprend tout, et tu dois rembourser ce que tu as dépensé, plus les agios.'}m({argent:24000,moral:8});return 'Personne ne réclame jamais rien. Un bug que tu ne t\'expliques pas.'}}]},
 arnaque:{a:[22,95],mk:()=>({}),si:()=>S.argent>1500,t:()=>'« Bonjour, service fraude de votre banque. Une opération suspecte est en cours, il faut valider un code pour la bloquer. »',c:()=>[
  {t:'Donner le code reçu par SMS',f:()=>{const x=Math.round(Math.min(S.argent*.6,25000));m({argent:-x,moral:-14});return `Le code ne bloquait rien : il validait un virement. ${eur(x)} partis vers un compte en Lituanie.`}},
  {t:'Raccrocher et appeler ta banque',f:()=>{m({discipline:2});return 'Ta banque confirme : c\'était une arnaque au faux conseiller. Tu as eu le bon réflexe.'}}]},
 usurpation:{a:[20,85],mk:()=>({}),t:()=>'Une lettre de recouvrement : un crédit de 6 000 € a été souscrit à ton nom. Ce n\'est pas toi.',c:()=>[
  {t:'Porter plainte et prouver l\'usurpation',f:()=>{CINE='tribunal';if(ch(.7)){m({moral:-6});return 'Six mois de démarches, mais la banque annule tout.'}m({argent:-3000,moral:-10});return 'La moitié te reste sur le dos. Tu changes tous tes mots de passe.'}},
  {t:'Payer pour être tranquille',f:()=>{m({argent:-6000,moral:-8});return 'Tu paies pour un crédit que tu n\'as jamais fait. Et ils recommencent ailleurs.'}}]},
 startupAmi:{a:[22,60],mk:()=>({x:pick([5000,10000,25000])}),si:p=>S.argent>p.x,t:p=>`${S.ami} lance une start-up dans l'IA et te propose ${eur(p.x)} de parts.`,c:p=>[
  {t:'Investir',f:()=>{const r=R();m({argent:-p.x});if(r<.06){m({argent:p.x*60,moral:20});CINE='luxe';jal(`Investissement gagnant dans la start-up de ${S.ami} à ${S.age} ans`);return `Rachat par un géant américain. Tes parts valent ${eur(p.x*60)}.`}if(r<.3){m({argent:p.x*3});return `Une belle levée de fonds. Tu revends ta part trois fois plus cher.`}return 'Dix-huit mois plus tard, la start-up ferme. Ton argent avec.'}},
  {t:'Refuser poliment',f:()=>'Tu restes prudent·e. Tu suivras l\'aventure de loin.'.replace('·e',e())}]},
 tresor:{a:[25,90],w:.3,mk:()=>({x:pick([4000,35000,180000])}),t:()=>'En vidant le grenier de ta grand-mère, tu trouves un tableau poussiéreux signé d\'un nom que tu ne connais pas.',c:p=>[
  {t:'Le faire expertiser',f:()=>{m({argent:p.x,moral:8});return `Le commissaire-priseur s'emballe : vendu ${eur(p.x)} aux enchères.`}},
  {t:'Le garder au mur',f:()=>{m({famille:5});return 'Il trône dans ton salon. Tu ne sauras jamais ce qu\'il valait.'}}]},
 jeuTV:{a:[20,75],w:.4,mk:()=>({}),t:()=>'Tu passes le casting d\'un grand jeu télé. Te voilà sur le plateau, sous les projecteurs, face à la dernière question.',c:()=>[
  {t:'Répondre au hasard',f:()=>{CINE='scene';const r=R();if(r<.25){m({argent:1000000,moral:25,reput:10});jal(`Million gagné à la télévision à ${S.age} ans`);return 'C\'était la bonne réponse. 1 MILLION D\'EUROS. Le public se lève.'}m({argent:1500,moral:-4});return 'Mauvaise réponse. Tu repars avec le palier : 1 500 €.'}},
  {t:'Prendre l\'argent et partir',f:()=>{CINE='scene';m({argent:48000,moral:12});return 'Tu repars avec 48 000 €. Ta mère pleure devant sa télé.'}}]},
 /* corps, travail, vie */
 accidentTravail:{a:[18,64],mk:()=>({}),si:()=>salarie&&salarie(),t:()=>'Au travail, tu glisses dans un escalier. Ton dos craque.',c:()=>[
  {t:'Déclarer l\'accident du travail',f:()=>{CINE='hopital';m({sante:-14,moral:-4});return 'Trois mois d\'arrêt, payés. Ton dos ne sera plus tout à fait le même.'}},
  {t:'Serrer les dents et continuer',f:()=>{if(ch(.35)){CINE='hopital';m({sante:-32,moral:-10});return 'Hernie discale. Opération, six mois d\'arrêt. Tu aurais dû t\'arrêter tout de suite.'}m({sante:-6,discipline:3});return 'Ça passe, avec des antidouleurs.'}}]},
 burnout:{a:[24,64],mk:()=>({}),si:()=>salarie&&salarie()&&S.st.moral<55,t:()=>'Un lundi matin, impossible de sortir de ta voiture devant le bureau. Tu pleures sans savoir pourquoi.',c:()=>[
  {t:'Voir un médecin et t\'arrêter',f:()=>{m({moral:12,sante:4,argent:-1200});return 'Deux mois d\'arrêt. Tu réapprends à dormir.'}},
  {t:'Démissionner',f:()=>{CINE='bureau';job('chomage');m({moral:15});return 'Tu poses ta démission le jour même. Le soulagement est immédiat. L\'inquiétude viendra plus tard.'}},
  {t:'Tenir encore',f:()=>{if(ch(.3)){CINE='hopital';m({sante:-25,moral:-20});return 'Malaise en pleine réunion. Hospitalisation.'}m({moral:-12,sante:-8});return 'Tu tiens. À quel prix.'}}]},
 heros:{a:[16,80],mk:()=>({}),t:()=>'Quai du métro, heure de pointe. Une femme tombe sur les voies. La rame arrive dans 40 secondes.',chrono:6,def:1,c:()=>[
  {t:'Sauter pour la remonter',f:()=>{if(ch(.07)){S.st.sante=0;S.cause='en sauvant une inconnue tombée sur les voies du métro';return 'Tu la pousses sur le quai. Tu n\'as pas le temps de remonter.'}m({reput:16,moral:15});jal(`Médaille du courage à ${S.age} ans`);return 'Tu la hisses sur le quai à trois secondes près. Ta photo fait la une le lendemain.'}},
  {t:'Crier et tirer le signal d\'alarme',f:()=>{m({reput:5,moral:6});return 'La rame freine à temps. Elle s\'en sort avec une jambe cassée.'}},
  {t:'Rester figé',f:()=>{m({moral:-10});return 'Quelqu\'un d\'autre saute. Tu y repenses toutes les nuits.'}}]},
 temoin:{a:[18,85],mk:()=>({}),t:()=>'Tu es témoin d\'une agression violente dans ta rue. Le suspect habite à deux immeubles.',c:()=>[
  {t:'Témoigner au procès',f:()=>{CINE='tribunal';m({reput:6});if(ch(.2)){m({sante:-12,moral:-8});return 'Il est condamné. Ses amis t\'attendent un soir.'}return 'Grâce à toi, il est condamné. La victime t\'écrit une lettre.'}},
  {t:'Te taire',f:()=>{m({moral:-6});return 'Il est relâché faute de preuves. Tu le croises encore.'}}]},
 radar:{a:[18,90],mk:()=>({}),si:()=>(S.autos||[]).length>0,t:()=>'Flash. 162 km/h sur l\'autoroute, limitée à 110.',c:()=>[
  {t:'Payer et assumer',f:()=>{m({argent:-750,moral:-4});return 'Six points en moins, permis suspendu trois mois, 750 €.'}},
  {t:'Désigner un ami',f:()=>{if(ch(.3)){CINE='tribunal';S.flags.casier=1;m({argent:-5000,amis:-6});return 'Fausse déclaration découverte. 5 000 € d\'amende et un casier.'}m({amis:-3});return 'Ton ami perd les points à ta place. Il ne te le refera pas.'}}]},
 panne:{a:[18,90],mk:()=>({}),si:()=>(S.autos||[]).length>0,t:()=>'Ta voiture lâche sur l\'autoroute. Le garagiste annonce : moteur à changer.',c:()=>[
  {t:'Réparer',f:()=>{const a=S.autos.slice().sort((x,y)=>y.v-x.v)[0];const x=Math.round(Math.max(1500,a.v*.12));m({argent:-x});return `${eur(x)} de réparation. Elle repart comme neuve.`}},
  {t:'Revendre en l\'état',f:()=>{const a=S.autos.slice().sort((x,y)=>y.v-x.v)[0];S.autos.splice(S.autos.indexOf(a),1);m({argent:Math.round(a.v*.25)});return `Tu la cèdes ${eur(Math.round(a.v*.25))} à un marchand. Tu repars à pied.`}}]},
 tempete:{a:[18,95],mk:()=>({}),si:()=>(S.autos||[]).length>0,t:()=>'Tempête dans la nuit, rafales à 140 km/h. Le matin, un arbre est couché sur ta voiture.',c:()=>[
  {t:'Appeler l\'assurance',f:()=>{if(ch(.75)){m({argent:-400});return 'Prise en charge tous risques. 400 € de franchise.'}const a=S.autos.slice().sort((x,y)=>y.v-x.v)[0];S.autos.splice(S.autos.indexOf(a),1);m({moral:-12});return `Assurée au tiers seulement. Ta ${a.n.replace(/ \(.*\)$/,'')} part à la casse.`}}]},
 viral:{a:[14,50],mk:()=>({}),t:()=>'Une vidéo de toi, filmée par un ami, fait six millions de vues en une nuit.',c:()=>[
  {t:'Surfer sur la vague',f:()=>{const x=rint(1500,40000);m({argent:x,reput:10,moral:8});return `Placements de produits, interviews : ${eur(x)} en un mois. Puis tout le monde passe à autre chose.`}},
  {t:'Demander qu\'elle soit supprimée',f:()=>{m({moral:-4});return 'Trop tard, elle circule partout. Ça finira par passer.'}}]},
 voyageGagne:{a:[18,85],w:.5,mk:()=>({}),t:()=>'Tu as gagné un concours : deux semaines à Bali, tout compris.',c:()=>[
  {t:'Partir',f:()=>{CINE='plage';m({moral:16,sante:4});return 'Rizières, plages, couchers de soleil. Tu reviens avec un autre regard.'}},
  {t:'Revendre le voyage',f:()=>{m({argent:3800});return '3 800 € sur Leboncoin. Pragmatique.'}}]},
 telephoneVole:{a:[14,70],mk:()=>({}),t:()=>'Dans le métro, quelqu\'un t\'arrache ton téléphone des mains et saute du wagon.',chrono:5,def:1,c:()=>[
  {t:'Lui courir après',f:()=>{if(ch(.3)){m({reput:4});return 'Tu le rattrapes au bout du quai. Il lâche le téléphone.'}if(ch(.2)){m({sante:-12});return 'Il se retourne. Un coup de poing. Tu restes au sol.'}m({argent:-1100});return 'Il disparaît dans la foule. 1 100 € envolés.'}},
  {t:'Laisser tomber',f:()=>{m({argent:-1100,moral:-4});return 'Un nouveau téléphone, 1 100 €.'}}]},
 addiction:{a:[18,70],mk:()=>({}),si:()=>(S.flags.paris||0)>=1||S.argent>20000,t:()=>'Depuis des semaines, tu joues en ligne tous les soirs. Poker, paris, roulette. Tu caches les relevés.',c:()=>[
  {t:'Te faire interdire de jeu',f:()=>{m({discipline:8,moral:4});return 'Une démarche, un formulaire, et c\'est fini. Tu dors mieux.'}},
  {t:'Encore une soirée',f:()=>{const x=Math.round(Math.max(800,S.argent*.35));m({argent:-x,moral:-10});S.flags.paris=(S.flags.paris||0)+1;return `Une nuit entière. ${eur(x)} de perdus. Tu te dis que tu te refais demain.`}}]},
 amiPret:{a:[20,85],mk:()=>({x:pick([2000,5000,15000])}),si:p=>S.argent>p.x,t:p=>`${S.ami} traverse une passe difficile et te demande ${eur(p.x)}. « Je te rembourse dans trois mois, promis. »`,c:p=>[
  {t:'Prêter',f:()=>{if(ch(.55)){m({amis:8});return 'Trois mois plus tard, pile, l\'argent revient. Votre amitié aussi, plus forte.'}m({argent:-p.x,amis:-10,moral:-6});return 'Les mois passent. Il évite tes appels. Tu as perdu l\'argent et l\'ami.'}},
  {t:'Refuser',f:()=>{m({amis:-6});return 'Il dit qu\'il comprend. Il ne comprend pas.'}}]},
 veto:{a:[18,95],mk:()=>({}),si:()=>!!S.pet,t:()=>`${S.pet&&S.pet.n} ne mange plus. Le vétérinaire parle d'une opération à 2 400 €.`,c:()=>[
  {t:'Payer l\'opération',f:()=>{m({argent:-2400,moral:6});return `${S.pet.n} se remet. Il dort à nouveau sur tes pieds.`}},
  {t:'Ne pas opérer',f:()=>{const n=S.pet.n;S.pet=null;m({moral:-16});return `${n} s'endort pour la dernière fois dans tes bras.`}}]},
 crypto:{a:[18,80],mk:()=>({}),si:()=>(S.crypto||0)>500,t:()=>'Ta plateforme crypto suspend les retraits. Rumeur de faillite.',c:()=>[
  {t:'Attendre',f:()=>{if(ch(.4)){return 'Fausse alerte, les retraits reprennent.'}const x=S.crypto;S.crypto=0;m({moral:-14});return `La plateforme fait faillite. ${eur(x)} disparus.`}}]},
 ex:{a:[22,65],mk:()=>({}),si:()=>S.flags.couple&&S.part,t:()=>'Ton ex t\'écrit à minuit : « Je pense encore à toi. On se voit, juste un verre ? »',c:()=>[
  {t:'Y aller',f:()=>{if(ch(.5)){m({famille:-20,moral:-10});if(typeof finCouple==='function')finCouple();return `${S.ex||'Ton couple'} ne résiste pas. Les messages sont découverts. C'est fini.`}m({moral:-4});return 'Un verre, puis deux. Tu rentres seul·e. Tu ne recommenceras pas.'.replace('·e',e())}},
  {t:'Ignorer et le dire à ton couple',f:()=>{m({famille:8});return 'Tu montres le message. Votre couple sort plus fort de la confiance.'}}]},
 voisins:{a:[20,90],mk:()=>({}),t:()=>'Ton voisin du dessus fait la fête jusqu\'à 4 h, quatre soirs par semaine.',c:()=>[
  {t:'Aller lui parler',f:()=>{if(ch(.6)){m({amis:3});return 'Il s\'excuse. Vous finissez par devenir potes.'}m({moral:-6});return 'Il te claque la porte au nez.'}},
  {t:'Déménager',f:()=>{m({argent:-2500,moral:4});return 'Cartons, caution, frais d\'agence : 2 500 €. Mais le silence.'}},
  {t:'Porter plainte',f:()=>{m({moral:-2});return 'La police passe. Ça se calme, pour un temps.'}}]},
 greve:{a:[18,64],mk:()=>({}),si:()=>salarie&&salarie(),t:()=>'Ton entreprise annonce des suppressions de postes. Les collègues votent la grève.',c:()=>[
  {t:'Faire grève',f:()=>{m({argent:-600,amis:5});if(ch(.4))return 'Après trois semaines, la direction recule. Personne n\'est licencié.';return 'La grève échoue. Tu as perdu 600 € de salaire, mais pas ta dignité.'}},
  {t:'Continuer à travailler',f:()=>{m({amis:-6,reput:2});return 'La direction te remarque. Tes collègues aussi.'}}]},
 selfie:{a:[14,70],mk:()=>({}),t:()=>'À l\'aéroport, tu croises une immense star internationale. Elle te sourit.',c:()=>[
  {t:'Demander un selfie',f:()=>{m({moral:6,reput:2});return 'Elle accepte. La photo fait le tour de ta famille.'}},
  {t:'Lui laisser son calme',f:()=>{m({moral:2});return 'Vous échangez un regard complice. Ça te suffit.'}}]},
});
