/* Atelier « Ils ont fini. Ont-ils appris ? » : contenu des quatre dossiers et des six repères.
   Pour changer de séance, modifier ce fichier seulement.
   Les fiches élèves sont celles de l'académie de Bordeaux ; elles font foi.
   Les réponses manuscrites des élèves sont écrites pour la formation. */
window.ATELIER={
 page:'https://ent2d.ac-bordeaux.fr/disciplines/sti-college/2026/06/19/exemples-de-sequences-3eme/',
 dossiers:[
 {id:'savon',
  titre:"Le distributeur de savon en panne",
  ref:"Séquence 7 · fiche d’activité n° 1 · 1 h",
  exact:"Séquence n° 7 « En panne ! Diagnostique, répare, fabrique la pièce manquante », fiche d’activité n° 1 « En panne ! Diagnostique. », thématique T11, 1 h",
  eleve:"https://docs.google.com/document/d/17adl_7rTfVmaSCOqE_9OFBnzj0Mkc6W4/edit",
  fiche:"https://docs.google.com/document/d/1O_2t9OqS8PAu4QQWFCEHmC06NR4JZiZP/edit",
  plus:["Document ressource", "https://docs.google.com/document/d/1rtvrWOK_TcQa4-cT2iJ_C9Q8ShuAZZYw/edit"],
  corrige:"https://docs.google.com/document/d/1Q0pbavpmNDc5We4aHyP0uAp7qp9-a-hq/edit",
  situation:"Un distributeur de savon automatique tout neuf, avec ses piles et son savon, ne délivre rien. Les élèves cherchent la panne.",
  taches:["N1 et N2 · Donner la définition d’une plaque d’essai et citer deux composants que l’on peut y brancher, après une vidéo.", "N3a · Formuler une hypothèse expliquant la panne.", "N3b · Mener l’investigation avec le document ressource, dont les photos montrent les branchements, et proposer une cause.", "N3c · Expliquer sa recherche en « si… alors ». La première ligne est déjà imprimée : « Si le moteur ne fonctionne pas, alors c’est peut-être le moteur qui est cassé. »", "N4 · Écrire la même démarche pour une lampe de poche."],
  savoir:"Formuler une hypothèse et choisir le test qui permet de la trancher.",
  pari:"devant un autre objet en panne, sauront proposer une hypothèse et le test qui la tranche",
  test:"« Une lampe solaire ne s’allume plus. Écris une hypothèse, le test que tu ferais, et ce que tu verrais si ton hypothèse était fausse. »",
  pages:5,
  frise:false,
  eleves:[{"n": "Inès", "id": "ines", "etat": "Fiche terminée", "l": "Tout est rempli, mais ses quatre phrases suivent le modèle imprimé : elle change le nom de la pièce, sans annoncer de test. Le moteur ne tourne pas sur la plaque : elle conclut qu’il est cassé, alors que son câble peut être coupé. La forme « si… alors » est là, le raisonnement n’y est pas encore."}, {"n": "Marc", "id": "marc", "etat": "Fiche inachevée", "l": "Il garde deux causes ouvertes, le moteur ou son fil, et invente le test qui les sépare, avec les deux résultats possibles. C’est le savoir visé. Il manque la lampe de poche : rien ne prouve encore qu’il sait refaire sur un autre objet."}, {"n": "Lina", "id": "lina", "etat": "Cause trouvée", "l": "La cause est la bonne, mais rien ne dit comment elle l’a trouvée : test, coup d’œil ou voisin de table. On ne peut pas conclure. Question possible : « Qu’est-ce qui t’aurait fait changer d’avis ? »"}],
  obstacle:"Pour l’élève, une hypothèse est souvent une réponse à confirmer. Il cherche à avoir raison, pas à départager plusieurs causes.",
  permis:"Les photos choisissent le test à la place de l’élève, et la phrase modèle peut se recopier sans raisonner. L’unique test de la séance ne sépare pas un moteur cassé d’un câble coupé.",
  variable:"Avec un seul test, montré en photo, on applique. Avec deux causes possibles aux mêmes effets (moteur cassé ou câble coupé) et sans photo, il faut choisir un test qui les sépare.",
  regul:"« Si le moteur est bon mais que son câble est coupé, que verras-tu sur la plaque d’essai ? »",
  noter:"« Un test est utile si son résultat change selon que l’hypothèse est vraie ou fausse. »",
  garder:"La lampe de poche en fin de fiche et l’évaluation sur une lampe solaire : le changement d’objet est déjà prévu.",
  attention:"Le corrigé officiel élimine les causes une à une (« et que l’alimentation est correcte… »), ce que la phrase modèle imprimée ne montre pas à l’élève. Le document ressource le dit lui-même : un moteur muet est en panne ou n’est pas alimenté. La séance 2 ouvre le bas de l’appareil et montre un câble coupé.",
  concepts:[["topaze", "Les photos de branchement donnent la réponse sous forme d’aide. Le test est bien réalisé, mais ce n’est plus l’élève qui le choisit."], ["contrat", "La fiche imprime une première phrase en « si… alors ». Inès la recopie en changeant le nom de la pièce : elle respecte la règle du jeu scolaire, pas encore le raisonnement."], ["variable", "Le nombre de causes possibles est le levier le plus puissant : avec deux causes à départager, la stratégie d’Inès ne suffit plus."], ["performance", "« Origine de la panne trouvée » mesure ce qui se passe ce jour-là. La lampe de poche, puis la lampe solaire de l’évaluation, commencent à mesurer ce qui reste."]]},
 {id:'mbot',
  titre:"Les secrets du mBot",
  ref:"Séquence 4a · fiche d’activité n° 2 · 1 h 30",
  exact:"Séquence n° 4 « Les secrets du mBot » (4a sur le site académique), fiche d’activité n° 2 « Analyse fonctionnelle du robot mbot », thématiques T6 et T8, 1 h 30",
  eleve:"https://docs.google.com/document/d/1PK3KjT7jCk4AJlZjb5U2rBvy5iqlTm4w/edit",
  fiche:"https://docs.google.com/document/d/1Co9T_BE7fMKzv0x48azEcPjD7QFhs-wQ/edit",
  corrige:"https://docs.google.com/document/d/1sc-hqimUNasJ1fmD0WxQwV66UX1Bck6H/edit",
  situation:"Le robot détecte son environnement et se déplace seul. Les élèves cherchent comment une information devient un mouvement.",
  taches:["N1 · Nommer trois mécanismes de transmission dessinés, dire ce qu’est une chaîne d’information et de quoi elle se compose.", "N2 · Cocher le rôle d’un mécanisme de transmission, relier trois composants à leur fonction, relever capteurs et actionneurs dans la notice.", "N3 · Compléter le schéma, la chaîne d’énergie et la chaîne d’information. Piles, câbles et moteur sont déjà imprimés.", "N4a · Le robot chargé peine à avancer : choisir un engrenage parmi A, B et C, et expliquer.", "N4b · Compléter le nombre dans la ligne de code qui allume une LED quand la lumière devient trop faible, et expliquer."],
  savoir:"Distinguer ce qui transporte l’énergie de ce qui transporte l’information, et dire comment l’une commande l’autre.",
  pari:"devant une porte de garage automatique, sauront dire ce qui fonctionne encore si le capteur tombe en panne",
  test:"« Le capteur de présence d’une porte de garage automatique tombe en panne. Qu’est-ce qui peut encore fonctionner ? Qu’est-ce que la porte ne sait plus faire ? Explique. »",
  pages:6,
  frise:false,
  eleves:[{"n": "Chloé", "id": "chloe", "etat": "Fiche inachevée, raturée", "l": "Dans la marge, elle écrit que le capteur prévient la carte et que la carte commande. Elle sépare information et énergie, et dit où elles se rejoignent : c’est le savoir visé. Le vocabulaire et les schémas restent à compléter."}, {"n": "Adam", "id": "adam", "etat": "Bon engrenage choisi", "l": "Le choix A est juste, la raison est fragile : a-t-il compris l’échange entre vitesse et force, ou comparé des tailles ? Il se trompe en reliant les fonctions, puis place bien les mêmes composants sur le schéma. On ne peut pas conclure. Question possible : « Que gagne le robot avec cet engrenage, et que perd-il ? »"}, {"n": "Yanis", "id": "yanis", "etat": "Fiche terminée", "l": "Ses deux chaînes sont exactes, mais sa synthèse dit qu’une chaîne d’information envoie « l’énergie des capteurs jusqu’aux moteurs ». Il confond encore les deux. Sans cette phrase, on l’aurait cru à l’aise."}],
  obstacle:"Tout ce qui est relié par un fil semble transporter la même chose. Le capteur paraît alors « faire marcher » le robot.",
  permis:"Les consignes N2b, N3b et N3c se complètent par repérage ou par élimination. Aucune ne demande ce que chaque chaîne transporte, ni comment l’une commande l’autre.",
  variable:"Compléter un schéma juste se fait par repérage. Corriger un schéma où une erreur est glissée, ou prévoir l’effet d’un composant retiré, oblige à raisonner.",
  regul:"« Débranche le capteur en pensée. Qu’est-ce qui marche encore ? Que manque-t-il à la carte pour décider ? »",
  noter:"« La chaîne d’information permet de décider ; la chaîne d’énergie permet d’agir. La carte fait le lien entre les deux. »",
  garder:"L’évaluation sur une porte de garage, avec une personne détectée pendant la fermeture : elle demande le rôle de chaque composant.",
  attention:"La fiche de présentation appelle « séance n° 1 » cette fiche d’activité n° 2. La fiche élève écrit que les moteurs transmettent le mouvement, alors que cette fonction revient aux engrenages. À discuter aussi : les actionneurs y sont rangés dans la chaîne d’information.",
  concepts:[["theoreme", "« Plus gros, donc plus fort » : Adam raisonne avec une règle qu’il ne formule pas d’habitude. Elle marche ici, elle échouera ailleurs. Mieux vaut la faire dire que la corriger."], ["jourdain", "Devant les deux chaînes sans faute de Yanis, il est tentant de reconnaître un savoir. Une phrase de sa synthèse montre qu’il s’agissait de repérage."], ["variable", "Passer de « compléter » à « corriger un schéma faux » change la stratégie gagnante, pour la même durée."], ["tache", "La fiche demande de compléter. L’activité réelle peut être de chercher des mots dans la notice."]]},
 {id:'livreur',
  titre:"Le robot livreur : protéger le capteur",
  ref:"Séquence 4b · fiche d’activité n° 4 · 1 h 30",
  exact:"Séquence n° 4 « Un robot de livraison autonome pour le dernier kilomètre en centre-ville » (4b sur le site académique), fiche d’activité n° 4 « La protection du capteur », thématique T7, 1 h 30",
  eleve:"https://docs.google.com/document/d/1ps0SjdJPmC8a_fkqKy9mMgqOkRoPfRz1/edit",
  fiche:"https://docs.google.com/document/d/1oMX-MzAY45e7Co6xqG2RY3ig1sijf4CF/edit",
  corrige:"https://docs.google.com/document/d/1-i-jpR5TF7kNGmErEFPxFFwnSFzggxgL/edit",
  situation:"Le capteur du robot de livraison est exposé à la pluie, au soleil et aux coups. Les élèves choisissent un matériau et un procédé pour l’abriter sans l’aveugler.",
  taches:["N1 · Compléter le tableau des familles de matériaux, relier cinq propriétés à leur définition, nommer les étapes du cycle de vie.", "N2 · Pour chaque contrainte (chocs, pluie, soleil, masse), dire quelle propriété regarder ; dire ce que le choix change pour l’environnement.", "N3a · Dans l’application Matériauthèque, dire si chaque filtre est utile ou non, et pourquoi.", "N3b · Tester au choc les deux candidats restants et associer à chacun un procédé du laboratoire.", "N4 · Choisir un couple matériau et procédé, le justifier, dire ce qu’il sacrifie. N4+ · Répondre à l’annonce « 100 % écologique »."],
  savoir:"Justifier un compromis entre matériau, procédé et contraintes.",
  pari:"devant une coque de téléphone, sauront choisir un matériau en disant ce qu’ils acceptent de perdre",
  test:"« Choisis un matériau pour une coque de téléphone. Justifie ton choix et dis ce que tu acceptes de perdre. »",
  pages:6,
  frise:false,
  eleves:[{"n": "Emma", "id": "emma", "etat": "Choix possible", "l": "Aluminium et pliage : le couple fait partie des réponses acceptées. Mais « le prix » arrive sans raison, l’ouverture devant le capteur est oubliée et « tout pollue » peut être un slogan. On ne peut pas conclure. Question possible : « À quelle étape de sa vie l’aluminium coûte-t-il le plus à l’environnement ? »"}, {"n": "Sofia", "id": "sofia", "etat": "Fiche terminée", "l": "Elle a écrit que le PMMA se fissure, puis que son choix ne sacrifie rien. L’application a fait le tri, elle a pris l’un des deux. L’idée de compromis n’est pas encore construite."}, {"n": "Rayan", "id": "rayan", "etat": "Fiche à moitié vide", "l": "Il relie une contrainte, un matériau et une forme, explique pourquoi « transparent » ne sert à rien ici, et nomme ce qu’il accepte de perdre. C’est le savoir visé, malgré des tableaux vides."}],
  obstacle:"L’élève pense souvent qu’il existe un meilleur matériau, valable partout. L’idée de compromis va contre cette évidence.",
  permis:"Une fois les filtres cochés, l’application élimine les autres matériaux, et la fiche annonce qu’il reste deux candidats : l’élève peut arriver à la dernière étape sans avoir comparé.",
  variable:"Si l’application élimine, l’élève constate. S’il classe d’abord les contraintes, puis se sert de l’application pour vérifier, c’est lui qui décide.",
  regul:"« L’autre matériau, qu’est-ce qu’il faisait mieux que le tien ? »",
  noter:"« Choisir un matériau, c’est dire quelle contrainte passe avant les autres, et ce qu’on accepte de perdre. »",
  garder:"La consigne N4a : deux réponses acceptées et un sacrifice à nommer. C’est elle qui sépare Sofia de Rayan. Ici, la marge de progrès est en amont.",
  attention:"Le corrigé et la fiche de connaissances rangent la pierre dans les matériaux organiques naturels. C’est un matériau minéral : à corriger avant de distribuer.",
  concepts:[["etayage", "L’application réduit le nombre de choix : c’est une aide utile. Mais elle reste ouverte jusqu’au bout et finit par choisir."], ["reference", "En bureau d’études, on défend un compromis devant un client. La dernière consigne s’en approche ; les étapes guidées s’en éloignent."], ["charge", "Deux vidéos, un vocabulaire nouveau et une application à plusieurs onglets : quelle part de l’effort va réellement au compromis ?"], ["devolution", "Tant que l’application a la réponse, le problème reste celui du professeur. Il devient celui de l’élève quand son choix peut être contesté."]]},
 {id:'telephone',
  titre:"Du téléphone au smartphone",
  ref:"Séquence 1a · fiche d’activité n° 2 · 1 h 30",
  exact:"Séquence n° 1 « Le smartphone : entre innovation et responsabilité » (1a sur le site académique), fiche d’activité n° 2 « Du téléphone au smartphone », thématique T1, 1 h 30",
  eleve:"https://docs.google.com/document/d/1c8zJEXUhINtYY9Mtq1s1NySV_e-Yy_jW/edit",
  fiche:"https://docs.google.com/document/d/18B5Enpmk1aNkJJinsGn0sIlGHMlRu0c3/edit",
  corrige:"https://docs.google.com/document/d/1QV8OosJUivZm00U3CnoljXT2yo0pMJmz/edit",
  situation:"Le collège prépare une exposition sur 150 ans de moyens de communication. Les élèves expliquent pourquoi les objets ont changé.",
  taches:["N1 · Trois questions à choix multiples (invention et innovation, développement durable, contraintes sociétales) et une lignée de quatre téléphones à relier.", "N2 · Expliquer la différence entre invention et innovation avec un exemple, puis ce qu’est une lignée d’objets.", "N3 · Créer sur Canva une frise de cinq objets, du télégraphe au smartphone : date, innovation et besoin, à choisir dans deux listes imprimées.", "N4 · Compléter la fiche technique d’un smartphone de 2030 : trois enjeux, dont un déjà rempli en exemple."],
  savoir:"Relier un besoin, une innovation et son effet sur les usages ; reconnaître une rupture.",
  pari:"devant l’histoire de l’éclairage, sauront dire quelle évolution est une rupture et ce qu’elle a changé",
  test:"« Bougie, lampe à huile, ampoule à filament, DEL : quelle évolution est une rupture ? Qu’a-t-elle changé dans la vie des gens ? »",
  pages:6,
  frise:true,
  eleves:[{"n": "Tom", "id": "tom", "etat": "Fiche terminée, frise soignée", "l": "La frise est réussie. « Plus moderne » ne dit ni ce qui change techniquement, ni ce qui change dans les usages : la notion de rupture reste à construire."}, {"n": "Noé", "id": "noe", "etat": "Associations toutes justes", "l": "Les associations de sa frise sont toutes justes, mais cinq objets et deux listes de cinq se prêtent à l’élimination. Sa définition est recopiée du QCM, sans exemple. On ne peut pas conclure. Question possible : « Qu’est-ce que le fax a changé pour ceux qui l’utilisaient ? »"}, {"n": "Jade", "id": "jade", "etat": "Frise inachevée, trois objets sur cinq", "l": "Elle relie une innovation, les ondes radio, à un changement d’usage : on appelle une personne, plus une maison. C’est le savoir visé. La frise et la fiche technique, elles, ne sont pas finies."}],
  obstacle:"« Nouveau » et « moderne » suffisent souvent à expliquer un progrès. L’effet sur les usages n’est pas cherché.",
  permis:"Les innovations et les besoins sont imprimés en listes : l’association peut se faire par élimination. Et aucune consigne ne demande de désigner une rupture, alors que c’est le premier objectif affiché (OST11).",
  variable:"Cinq objets et deux listes de cinq permettent l’élimination. Un intrus dans chaque liste, ou le lien à rédiger, rend cette stratégie insuffisante.",
  regul:"« Qu’est-ce que les gens ne pouvaient pas faire avant, et qu’ils font tous après ? »",
  noter:"« Une amélioration fait mieux la même chose ; une rupture change le principe technique et ce que les gens peuvent faire. »",
  garder:"L’évaluation demande un argumentaire court sur les effets d’un objet, puis passe à l’ampoule électrique : l’élève doit y formuler lui-même le lien.",
  attention:"Les documents ne donnent pas les mêmes définitions. Innovation : mise sur le marché réussie dans le QCM, amélioration de l’existant dans le corrigé et la fiche de connaissances. Lignée : même besoin dans le corrigé, même principe technique dans la fiche de connaissances. Les phrases de Tom sur ces deux points suivent le corrigé : ne les comptez pas comme des erreurs. Le coût de fabrication (N1d) se discute aussi : l’évaluation écarte le prix de vente des contraintes sociétales.",
  concepts:[["malentendu", "Pour Tom, la consigne est peut-être « faire une belle frise ». Pour le professeur, c’est « expliquer une évolution ». Tous deux sont de bonne foi."], ["jourdain", "Les associations justes de Noé peuvent passer pour de la compréhension. L’élimination les explique tout aussi bien."], ["motivation", "Choisir les couleurs et les images donne une autonomie de forme. Choisir ce qui fait rupture donnerait une autonomie de pensée."], ["variable", "Ajouter un intrus dans chaque liste coûte deux lignes et change toute la stratégie."]]}
 ],
 reperes:[
  ['Pédagogique','#c2185b','Qui décide ?','Qu’est-ce que l’élève choisit vraiment lui-même : une hypothèse, un test, une solution, un ordre d’actions ?'],
  ['Pédagogique','#c2185b','Qui aide, et quand ?','Les aides sont-elles graduées, sans faire à la place de l’élève ?'],
  ['Didactique','#245d8a','Où est le problème ?','Peut-on réussir la tâche sans construire le savoir visé ?'],
  ['Didactique','#245d8a','Quand le savoir devient-il explicite ?','Quelle trace stabilise ce qui a été appris, et qui la construit ?'],
  ['Cognitive','#8a5e00','Qu’est-ce qui surcharge ?','Outils nouveaux, vocabulaire, consignes longues : qu’est-ce qui détourne du savoir visé ?'],
  ['Cognitive','#8a5e00','Quelle preuve qu’il a appris ?','Quelle trace individuelle le montre, et saura-t-il le réutiliser sur un autre objet ?']
 ],
 evidences:[
 [
  "La pyramide de Maslow : un élève doit d’abord avoir satisfait ses besoins de base avant de pouvoir apprendre.",
  "À nuancer",
  [
   "Maslow a bien décrit une hiérarchie des besoins, mais il n’a jamais dessiné de pyramide. La figure est née dans le monde du management (Bridgman, Cummings et Ballard, 2019).",
   "Une étude menée dans 123 pays confirme l’importance de ces besoins, mais chacun compte en grande partie indépendamment des autres. Elle porte sur le bien-être, pas sur l’apprentissage scolaire (Tay et Diener, 2011).",
   "À garder : l’attention à la sécurité, au climat de classe et à la reconnaissance. À éviter : attendre que tout soit réglé pour proposer un vrai défi.",
   "Plus utile pour une séance : l’autodétermination (Deci et Ryan), avec trois besoins : compétence, autonomie, appartenance. Une méta-analyse de 144 échantillons place le sentiment de compétence en tête (Bureau et ses collègues, 2022 ; données corrélationnelles)."
  ],
  "Quand votre élève termine sa fiche, qu’est-ce qui nourrit son sentiment de compétence : avoir suivi, ou avoir compris ?"
 ],
 [
  "Les niveaux N1 à N4, inspirés de Bloom, se franchissent dans l’ordre : connaître, comprendre, appliquer, maîtriser.",
  "À nuancer",
  [
   "La taxonomie de 1956 supposait une hiérarchie où chaque niveau contient les précédents. Les données recueillies ensuite ne confirment pas toujours cet emboîtement.",
   "La révision de 2001 (Anderson et Krathwohl) est un tableau à deux entrées : le type de connaissance et l’opération mentale demandée. Ce n’est pas un escalier.",
   "À garder : varier les demandes et repérer une séance qui reste au rappel. À éviter : réserver le raisonnement aux élèves rapides, ceux qui arrivent au N4."
  ],
  "Dans votre séance, que se passerait-il si l’on commençait par la question N3 ou N4 ?"
 ],
 [
  "Il faut expliquer la notion avant de faire chercher les élèves.",
  "À nuancer",
  [
   "Une synthèse de 53 études donne l’avantage à la recherche d’un problème suivie d’une explication, pour comprendre et transférer (Sinha et Kapur, 2021).",
   "Trois conditions comptent : des connaissances préalables suffisantes, un problème bien choisi et une vraie explication ensuite. Chez les élèves plus jeunes (7 à 11 ans environ), la tendance s’inverse.",
   "Pour un débutant sans repères, une recherche peu guidée reste coûteuse. La bonne question n’est donc pas « chercher ou expliquer ? », mais « chercher quoi, avec quels acquis, et suivi de quelle explication ? »"
  ],
  "Dans votre séance, où est l’explication qui devrait suivre la recherche ?"
 ],
 [
  "Une aide efficace pour un élève en difficulté l’est aussi pour les autres.",
  "Plutôt faux",
  [
   "Un guidage utile à un débutant peut devenir inutile, voire gênant, pour un élève qui maîtrise déjà : c’est le renversement dû à l’expertise (Kalyuga, 2007).",
   "L’effet n’est pas symétrique : aider les débutants compte davantage que retirer l’aide aux plus avancés. En cas de doute, mieux vaut donc aider, puis retirer.",
   "Conséquence : une aide disponible à la demande, en plusieurs degrés, vaut mieux qu’une aide imprimée sur la fiche de tous."
  ],
  "Quelle aide de votre séance est donnée à tous, alors qu’elle ne sert qu’à quelques-uns ?"
 ]
],
 concepts:[
 [
  "contrat",
  "Didactique",
  "Contrat didactique",
  "Brousseau",
  "Des attentes réciproques, surtout implicites, entre le professeur et l’élève à propos d’un savoir. L’élève répond souvent à ce qu’il croit qu’on attend.",
  "Qu’est-ce que mes élèves croient devoir faire pour que je sois satisfait ?",
  "Tout dire n’est pas la solution : expliquer exactement quoi faire supprime aussi le raisonnement."
 ],
 [
  "devolution",
  "Didactique",
  "Dévolution",
  "Brousseau",
  "Faire en sorte que l’élève prenne le problème à son compte : la solution dépend de ce qu’il sait, pas de ce que veut le professeur.",
  "À quel moment le problème devient-il celui de l’élève ?",
  "Laisser seul n’est pas dévoluer : il faut que la situation réponde à l’élève."
 ],
 [
  "topaze",
  "Didactique",
  "Effet Topaze",
  "Brousseau",
  "À force d’indices de plus en plus clairs, le professeur, ou la fiche, finit par faire le travail. La réponse est juste, le savoir a disparu.",
  "Si je retire cette aide, que reste-t-il à penser ?",
  "Toute aide n’est pas un effet Topaze. Tout dépend de ce qu’elle laisse à l’élève."
 ],
 [
  "jourdain",
  "Didactique",
  "Effet Jourdain",
  "Brousseau",
  "Reconnaître un savoir dans une réponse qui a une cause banale : hasard, copie, élimination.",
  "Quelle autre explication que la compréhension pourrait produire cette réponse ?",
  "Ne pas tomber dans le soupçon : une question de plus suffit souvent."
 ],
 [
  "obstacle",
  "Didactique",
  "Obstacle et objectif-obstacle",
  "Brousseau, Martinand",
  "L’erreur ne vient pas toujours d’un manque. Elle peut venir d’une idée qui marche ailleurs et qui résiste. On peut faire de son franchissement l’objectif de la séance.",
  "Quelle idée, utile dans la vie courante, gêne ici mes élèves ?",
  "Une difficulté passagère n’est pas un obstacle."
 ],
 [
  "variable",
  "Didactique",
  "Variable didactique",
  "Brousseau",
  "Un élément de la situation que le professeur peut modifier et qui change la stratégie gagnante des élèves.",
  "Quel petit changement rendrait insuffisante la stratégie de contournement ?",
  "Changer le décor, ou les nombres, ne change souvent rien à la stratégie."
 ],
 [
  "institution",
  "Didactique",
  "Institutionnalisation",
  "Brousseau",
  "Le moment où ce qui a servi à résoudre un problème devient un savoir reconnu, utilisable ailleurs.",
  "Quelle phrase, valable pour un autre objet, la classe écrit-elle ?",
  "Raconter ce qu’on a fait n’est pas dire ce qu’on a appris."
 ],
 [
  "reference",
  "Didactique",
  "Pratiques sociales de référence",
  "Martinand",
  "Comparer l’activité scolaire à une pratique technique réelle : ce qu’on en garde, ce qu’on en laisse.",
  "Dans l’entreprise ou l’atelier, qui prendrait cette décision, et avec quels critères ?",
  "Copier le décor professionnel ne suffit pas : ce sont les décisions qui comptent."
 ],
 [
  "theoreme",
  "Didactique",
  "Théorème-en-acte",
  "Vergnaud",
  "Une règle que l’élève tient pour vraie et utilise sans la formuler. Elle peut être juste, fausse ou vraie seulement dans certains cas.",
  "Quelle règle cachée rend sa réponse logique ?",
  "C’est une interprétation : elle se vérifie avec un second cas."
 ],
 [
  "tache",
  "Pédagogique",
  "Tâche et activité",
  "Leplat et Hoc",
  "La tâche est ce qui est à faire. L’activité est ce que l’élève fait vraiment pour y répondre.",
  "Qu’est-ce que mes élèves font réellement pendant ces dix minutes ?",
  "Une fiche décrit une tâche. Seule l’observation renseigne sur l’activité."
 ],
 [
  "malentendu",
  "Pédagogique",
  "Malentendu sur la tâche",
  "Bautier et Rayou",
  "L’élève s’acquitte d’une tâche sans voir ce qu’elle doit lui apprendre. Ce malentendu pèse d’abord sur les élèves les moins familiers des attentes de l’école.",
  "Un élève pourrait-il dire ce qu’on cherche à apprendre, et pas seulement ce qu’on fait ?",
  "Écrire l’objectif au tableau ne suffit pas à lever le malentendu."
 ],
 [
  "etayage",
  "Pédagogique",
  "Étayage",
  "Wood, Bruner et Ross",
  "Prendre en charge ce que l’élève ne peut pas encore faire, pour qu’il se concentre sur ce qu’il peut apprendre. Six fonctions, dont réduire les choix, signaler l’essentiel et montrer un modèle.",
  "Laquelle des six fonctions mon aide remplit-elle, et quand s’arrête-t-elle ?",
  "Une aide qui ne se retire jamais devient une béquille."
 ],
 [
  "motivation",
  "Pédagogique",
  "Motivation : trois besoins",
  "Deci et Ryan",
  "La motivation se nourrit de trois besoins : se sentir compétent, avoir une part de choix, se sentir relié aux autres.",
  "Quel choix réel, portant sur le savoir, l’élève fait-il ?",
  "Un contexte attrayant peut motiver pour l’objet sans motiver pour le savoir."
 ],
 [
  "performance",
  "Cognitive",
  "Performance et apprentissage",
  "Soderstrom et Bjork",
  "La réussite pendant la séance est un mauvais indicateur de ce qui restera. L’apprentissage se voit plus tard, ou sur un autre objet.",
  "Quand vais-je revoir ce savoir, sans prévenir et sans support ?",
  "Une séance difficile n’est pas bonne pour autant."
 ],
 [
  "charge",
  "Cognitive",
  "Charge cognitive",
  "Sweller",
  "La mémoire de travail est limitée. Une partie de l’effort sert le savoir visé, une autre est prise par l’outil, la consigne ou la dispersion des documents.",
  "Quel effort puis-je retirer sans rien enlever au raisonnement ?",
  "Alléger ne veut pas dire faciliter le problème."
 ]
],
 sources:[
 [
  "Bridgman, Cummings et Ballard (2019), « Who built Maslow’s pyramid? »",
  "https://doi.org/10.5465/amle.2017.0351"
 ],
 [
  "Tay et Diener (2011), « Needs and subjective well-being around the world »",
  "https://doi.org/10.1037/a0023779"
 ],
 [
  "Bureau, Howard, Chong et Guay (2022), « Pathways to student motivation »",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC8935530"
 ],
 [
  "Krathwohl (2002), « A revision of Bloom’s taxonomy »",
  "https://ocw.metu.edu.tr/mod/resource/view.php?id=4265"
 ],
 [
  "Sinha et Kapur (2021), « When problem solving followed by instruction works »",
  "https://doi.org/10.3102/00346543211019105"
 ],
 [
  "Kalyuga (2007), « Expertise reversal effect »",
  "https://doi.org/10.1007/s10648-007-9054-3"
 ],
 [
  "Tetzlaff et ses collègues, méta-analyse sur le renversement dû à l’expertise",
  "https://d-nb.info/1398457086/34"
 ],
 [
  "Soderstrom et Bjork (2015), « Learning versus performance »",
  "https://pubmed.ncbi.nlm.nih.gov/25910388/"
 ],
 [
  "Brousseau, glossaire de la théorie des situations didactiques",
  "https://sites.unipa.it/grim/Gloss_fr_Brousseau.pdf"
 ],
 [
  "Lebeaume, notice « Pratiques sociales de référence » (Martinand)",
  "https://opus.u-paris.fr/catalog/view/les-mots-cles-des-curricula/33/1761"
 ],
 [
  "Vergnaud (2009), « Pourquoi le couple théorique situation/schème »",
  "https://www.gerard-vergnaud.org/texts/gvergnaud_2009_couple-situation-scheme_symposium-nantes.pdf"
 ],
 [
  "Bautier et Rayou (2009), Les inégalités d’apprentissage, PUF : compte rendu de M. Millet",
  "https://halshs.archives-ouvertes.fr/halshs-00983911v1/file/MMillet,%20Recension%20RFP%20Bautier-Rayou.pdf"
 ],
 [
  "Wood, Bruner et Ross (1976), étayage : présentation par C. Le Manchec",
  "https://savoie-educ.web.ac-grenoble.fr/sites/default/files/inline-images/wEKE8Vwp8qSZazhejo9wDXfS1RIXiPsUEkdOWabkweSKN3aIRW.pdf"
 ]
]
};
/* Erreurs : f = visible, d = discrète ; 1 = touche le savoir visé. */
ATELIER.erreurs={"savon": [[["f", 0, "N1 : la plaque d’essai « sert à souder ». Son intérêt est justement de brancher sans souder."], ["d", 1, "N3b : le moteur ne tourne pas, « donc c’est le moteur qui est cassé ». Un câble coupé donne le même résultat : le test ne sépare pas les deux."], ["d", 1, "N3c et N4 : ses phrases recopient le modèle imprimé. « alors c’est peut-être l’ampoule qui est grillée » n’annonce ni test ni résultat. Le corrigé attend une élimination pas à pas."], ["d", 0, "Problème à résoudre : elle veut réparer. La séance demande de trouver la panne."]], [["f", 0, "N2 : « des fils ». Ils relient les composants, la fiche de connaissances les classe à part."], ["d", 1, "N3b : « Donc ca vient pas des piles ». Le test montre un problème au moteur ou à son fil ; il ne dit rien des piles du distributeur, qui peuvent être usées aussi."]], [["f", 1, "N4 : « il faut en acheter une neuve ». Ce n’est pas une cause, donc pas une hypothèse."], ["d", 1, "N3b : « un fil coupé ». C’est la vraie cause, mais le test sur la plaque ne permet pas de l’affirmer, et le bas de l’appareil n’est ouvert qu’à la séance 2."], ["d", 0, "N3c : « le moteur tourne moins vite ». Un fil coupé ouvre le circuit : le moteur ne tourne pas du tout."]]], "mbot": [[["f", 0, "N1a : « chenille ». C’est une transmission par chaîne et pignons."], ["d", 0, "N2c : le capteur à ultrasons « écoute le bruit des obstacles ». Il émet lui-même un son et mesure le temps de retour de l’écho."]], [["f", 1, "N2b : il inverse deux fonctions. Le microcontrôleur traite l’information ; les actionneurs agissent, ils ne traitent pas. La consigne prête à confusion : « communiquer » n’est pas la fonction d’un moteur."], ["d", 1, "Synthèse : une chaîne d’information sert « A faire marcher les capteurs ». Le capteur en est l’entrée, pas le but."], ["d", 0, "N4a : « plus gros, donc plus fort ». Le bon choix, sans dire que la vitesse baisse quand la force augmente."], ["d", 0, "N4b : « plus le chiffre est petit, plus il y a de lumière ». Le tableau dit l’inverse ; 200 est pourtant une bonne valeur."]], [["f", 0, "N2c : la LED est rangée dans les capteurs. Elle communique une information, comme il l’a lui-même placé en N3c."], ["f", 0, "N4a : le choix B. La roue tournerait plus vite, avec moins de force : la réponse attendue est A."], ["d", 1, "Synthèse : « envoyer l’énergie des capteurs jusqu’aux moteurs ». Les capteurs fournissent une information, les piles l’énergie."], ["d", 0, "N4b : 120. Le bloc teste « plus petit que » : à 120 exactement, dans l’obscurité, la LED reste éteinte. Il faut une valeur entre 120 et 500."]]], "livreur": [[["f", 0, "N1b : conductivité et flexibilité sont inversées."], ["d", 1, "N3b : aluminium et découpe laser. Ce couple n’existe pas au laboratoire, et sa réponse en N4a dit pliage."], ["d", 1, "N4a : aucune ouverture prévue. Une protection fermée bloque les ultrasons et rend le capteur aveugle."], ["d", 1, "N2a : « les UV ». Elle répète la contrainte au lieu de nommer la propriété, la tenue aux UV."], ["d", 0, "N1c : « recyclage ». C’est une fin de vie possible parmi d’autres, avec la valorisation et la destruction."]], [["f", 0, "N1a : le verre est rangé dans les plastiques."], ["f", 1, "N4a : « Mon choix ne sacrifie rien », alors qu’elle a noté plus haut que le PMMA se fissure au choc."], ["d", 1, "N3a : « Transparent : utile, comme ça le capteur peut voir à travers ». Il voit par ultrasons, et le PMMA les arrête. Avec ce filtre, l’aluminium aurait d’ailleurs disparu."], ["d", 1, "N2a : « la dureté » pour les chocs. La dureté, c’est résister à la rayure, comme elle l’a relié en N1b."], ["d", 1, "Synthèse : « on prend le meilleur matériau ». Il n’y a pas de meilleur matériau en soi."]], [["f", 0, "N1a : « verre » donné comme famille, avec « vitre » en exemple. Le verre est un exemple de la famille des céramiques et minéraux."], ["f", 0, "N1c : le transport manque dans le cycle de vie."], ["d", 0, "N1b : résistance et dureté sont inversées, alors qu’il écrit « la resistance » au bon endroit en N2a."], ["d", 0, "N4a : « 2,7 kg au lieu de 1,2 ». Ce sont des masses volumiques, en g/cm³, pas la masse de la pièce."]]], "telephone": [[["f", 0, "N1d : la couleur préférée du concepteur n’est pas une contrainte sociétale."], ["d", 1, "Synthèse : une rupture « parce qu’il est beaucoup plus moderne ». Ni le principe technique ni l’usage qui changent ne sont nommés."], ["d", 0, "N2a : Bell donné comme exemple d’innovation. La fiche de connaissances le cite comme exemple d’invention."]], [["f", 0, "N1b : un meilleur appareil photo ne relève pas du développement durable."], ["d", 1, "N2a : c’est la réponse A du QCM, recopiée mot pour mot, sans l’exemple demandé. Elle ne prouve rien."], ["d", 0, "N2b : « chaque nouvel objet remplace l’ancien, qui disparaît ». Dans une lignée, les objets peuvent coexister, comme le fixe et le mobile."]], [["f", 0, "Frise : 1976 pour le téléphone fixe. C’est 1876, la date est sur la vidéo de la fiche."], ["f", 0, "N1b : elle oublie la coque en plastique recyclé."], ["d", 0, "N2b : le talkie-walkie et le smartphone « passent par les satellites ». Le premier émet directement par radio, le second passe par des antennes au sol."]]]};
/* Texte des réponses manuscrites, page par page, pour les lecteurs d’écran. */
ATELIER.texte={"savon": [["Le distributeur est neuf. On a mis les piles et le savon mais rien ne coule. On n’entend aucun bruit. / Comment réparer le distributeur de savon ?", "- Changer les piles - Démonter le distributeur", "C’est une plaque avec des trous qui sert à souder les composants pour faire un circuit électronique. / une LED / une résistance / Si le savon ne coule pas, alors c’est le moteur. / J’ai branché le moteur sur la plaque comme sur la photo. Il ne tourne pas, donc c’est le moteur qui est cassé. / Si le capteur ne fonctionne pas, alors c’est peut-être le capteur qui est cassé. / Si les piles ne fonctionnent pas, alors c’est peut-être les piles qui sont usées.", "Si l’ampoule ne fonctionne pas, alors c’est peut-être l’ampoule qui est grillée. / Si l’interrupteur ne fonctionne pas, alors c’est peut-être l’interrupteur qui est cassé. / J’ai appris à faire des hypothèses avec « si » et « alors » et à faire un test avec une plaque d’essai.", " ; plus des cases cochées, des lettres entourées ou des traits"], ["Il marche pas alors qu’il est neuf. Aucun bruit de moteur. / Comment trouver d’ou vient la panne ?", "Tester les pièces une par une", "plaque a trous pour brancher des composants sans soudure / un moteur / des fils / La panne vient du moteur ou alors le courant arrive pas jusqua jusqu’a lui. / Sur la plaque avec les piles du test il tourne pas non plus. Donc ca vient pas des piles. C’est le moteur ou son fil. / Si je branche direct sur les pattes du moteur et qu’il tourne, alors c’est le fil. S’il tourne pas, alors c’est le moteur.", "Si la lampe s’allume avec d’autres", " ; plus des cases cochées, des lettres entourées ou des traits"], ["Le savon ne sort pas. / Comment faire marcher le distributeur ?", "Regarder à l’intérieur", "Une plaque d’essai est une plaque qui permet de réaliser un circuit électronique sans soudure. / une LED / un capteur / Je pense que c’est un fil qui est coupé. / On a fait le test avec la plaque. La cause : un fil coupé. / Si le moteur ne tourne pas, alors c’est peut-être un fil coupé. / Si un fil est coupé, alors le moteur tourne moins vite.", "Si la lampe ne marche pas, alors il faut en acheter une neuve. / Si la lampe ne s’allume pas, alors je regarde s’il y a un fil coupé. / Pour trouver une panne il faut faire des hypothèses et les vérifier.", " ; plus des cases cochées, des lettres entourées ou des traits"]], "mbot": [["", "Il s’arrete devant le morceau de bois sans que personne le touche. Donc il « voit » quelque chose. / le robot sait quand il doit tourner ? / Cacher le capteur avec la main et regarder ce qu’il fait / engrenages / courroie / chenille / C’est le chemin de l’info : le robot mesure, la carte décide et elle donne l’ordre. / des capteurs, la carte et ; plus des cases cochées, des lettres entourées ou des traits", "ultrasons (il écoute le bruit des obstacles), lumière, ligne / les moteurs / engrenage ; plus des cases cochées, des lettres entourées ou des traits", "le robot / avance / ultrasons / carte mCore / Le A. La roue tourne moins vite mais le moteur force moins. / Le capteur ne fait pas avancer le robot ! Il prévient la carte. C’est la carte qui laisse passer le courant ou pas. ; plus des cases cochées, des lettres entourées ou des traits", "300 / Entre l’obscurité et la moyenne. Comme ca elle s’allume avant qu’il fasse tout noir. / A décider quoi faire. L’energie, elle, sert a agir.", " ; plus des cases cochées, des lettres entourées ou des traits"], ["", "Le robot roule et il a des lumières. / le robot se déplace-t-il ? / Regarder la vidéo / engrenages / courroie / chaîne / C’est un ensemble de composants qui traite l’information. / capteurs, microcontroleur, actionneurs ; plus des cases cochées, des lettres entourées ou des traits", "ultrasons, suiveur de ligne, lumière, bouton / moteurs, led, buzzer / engrenages ; plus des cases cochées, des lettres entourées ou des traits", "engrenages / les roues / tournent / ultrasons / bouton / suiveur / microcontroleur / led / fil / J’ai pris le A parce que l’engrenage de la roue est plus gros, donc plus fort. ; plus des cases cochées, des lettres entourées ou des traits", "200 / J’ai mis 200 parce que plus le chiffre est petit, plus il y a de lumière. / Faire tourner les roues. / engrenage, courroie, chaîne / A faire marcher les capteurs. / capteurs, microcontroleur, actionneurs", " ; plus des cases cochées, des lettres entourées ou des traits"], ["", "Le robot avance tout seul et évite les obstacles. Il a des capteurs, une carte et des roues. / fonctionne le robot mBot ? / Regarder la notice et démonter le robot. / engrenages / poulie, courroie / chaîne, pignon / C’est l’ensemble des éléments qui acquièrent, traitent et communiquent l’information. / De capteurs, d’un microcontrôleur et d’actionneurs. ; plus des cases cochées, des lettres entourées ou des traits", "capteur à ultrasons, suiveur de ligne, capteur de lumière, LED / moteurs, buzzer / engrenages ; plus des cases cochées, des lettres entourées ou des traits", "engrenages / les roues / tournent / ultrasons / bouton / suiveur / microcontrôleur / LED / câble / Le B, parce que le grand engrenage du moteur fait tourner la roue plus vite, donc le robot a plus de force pour porter la charge. ; plus des cases cochées, des lettres entourées ou des traits", "120 / Dans le tableau, 120 c’est l’obscurité. Donc la LED s’allume quand il fait noir. / Il sert à transmettre un mouvement. / Des engrenages, des courroies et des chaînes. / À envoyer l’énergie des capteurs jusqu’aux moteurs. / De capteurs, d’un microcontrôleur et d’actionneurs.", " ; plus des cases cochées, des lettres entourées ou des traits"]], "livreur": [["Le capteur est devant et il est pas protégé.", "Comment protéger le capteur sans le cacher ? / - Un boîtier en métal ou en plastique / Plastiques / PVC, PMMA / Légers / Céramiques / verre / Dur mais fragile / Organiques naturels / bois, cuir / Biodégradables / Composites / béton armé / Solide", "extraction, fabrication, transport, utilisation, recyclage / la résistance / il ne doit pas rouiller / les UV / le poids / Oui, parce que certains matériaux polluent plus que d’autres. ; plus des cases cochées, des lettres entourées ou des traits", "Léger : utile, pour ne pas alourdir Pluie : utile Soleil : utile Transparent : pas utile Isolant : pas utile Recyclable : utile, pour la planète / PMMA : il casse. Découpe laser. / Aluminium : solide. Découpe laser. / Aluminium et pliage, parce que c’est solide et recyclable. Je sacrifie le prix.", "Non, le robot n’est pas 100 % écologique car tout pollue. / On regarde s’il est solide, léger et écologique. / Parce que la machine doit pouvoir le travailler. / Non, tout pollue.", " ; plus des cases cochées, des lettres entourées ou des traits"], ["Le capteur est à l’avant du robot et rien ne le protège.", "Il risque de s’abîmer avec la pluie et les chocs. / Comment protéger le capteur du robot ? / - Mettre un capot en plastique - Imprimer une pièce en 3D / Plastiques / PVC, verre / Légers, isolants / Céramiques / terre cuite / Dures mais fragiles / Organiques naturels / bois, coton / Renouvelables, biodégradables / Composites / fibre de carbone / Plusieurs matières assemblées", "extraction, fabrication, transport, utilisation, fin de vie / la dureté / la résistance à l’eau / la résistance aux UV / la masse volumique (faible) / Oui. Surtout à l’extraction, à la fabrication et à la fin de vie. ; plus des cases cochées, des lettres entourées ou des traits", "Léger : utile, le robot doit rester léger. Résiste à la pluie : utile, il est dehors. Résiste au soleil : utile, il est dehors. Transparent : utile, comme ça le capteur peut voir à travers. Isolant électrique : pas utile. Recyclable : utile pour l’environnement. / PMMA : il se fissure au choc. Procédé : découpe laser. / Aluminium : il résiste au choc. Procédé : pliage. / Je choisis le PMMA avec la découpe laser parce qu’il est léger,", "qu’il résiste à la pluie et au soleil et qu’il est transparent. Mon choix ne sacrifie rien. / Non, car la fabrication et la fin de vie polluent toujours un peu. / On regarde ses propriétés et on prend le meilleur matériau. / Parce qu’on ne peut pas tout découper au laser. / Non, il y a toujours un impact sur l’environnement.", " ; plus des cases cochées, des lettres entourées ou des traits"], ["Dehors il va prendre des coups.", "Mais si on le ferme trop il voit plus rien. / Comment le protéger sans l’empecher de voir ? / une casquette en métal, ouverte devant / plastique / PVC / léger / verre / vitre / se casse", "extraction, fabrication, utilisation, poubelle / la resistance, faut pas que ca casse / pas de rouille / etre léger ; plus des cases cochées, des lettres entourées ou des traits", "leger : oui transparent : non, il voit avec des ultrasons, pas avec la lumière isolant : non, y a pas de courant dans la piece / PMMA : fissuré au choc. laser / alu : il a tenu. plié / Alu plié, en casquette, avec une ouverture devant les 2 yeux.", "Ca tient mieux un coup de caddie. Ce que je perd : c’est plus lourd (2,7 kg au lieu de 1,2) et l’eau peut rentrer par devant. J’accepte. / Ca depend de ce que la piece doit supporter. Y a pas un meilleur partout.", " ; plus des cases cochées, des lettres entourées ou des traits"]], "telephone": [["Les téléphones sont devenus plus petits et beaucoup plus modernes.", "Comment les téléphones ont évolué ? / Regarder les vidéos et chercher sur Internet. / 1 / 2 ; plus des cases cochées, des lettres entourées ou des traits", "2 / 1 / Une invention, c’est quelque chose qui n’existait pas avant. Une innovation, c’est quand on améliore une invention. Exemple : en 1876, Bell a fait une innovation avec le premier téléphone. ; plus des cases cochées, des lettres entourées ou des traits", "Une lignée d’OST, ce sont des objets qui se suivent dans le temps et qui ont la même fonction. Le smartphone, le téléphone fixe et le talkie-walkie servent tous à communiquer à distance. / coque en bambou / biomatériau / moins de plastique / mesure du stress / capteurs / être en bonne santé", "Le smartphone est une rupture parce qu’il est beaucoup plus moderne que les autres objets.", " ; plus des cases cochées, des lettres entourées ou des traits", "150 ANS DE COMMUNICATION : 1837 Télégraphe, transmission électrique, communiquer rapidement sur de longues distances ; 1876 Téléphone fixe, transmission vocale analogique, discuter en temps réel sans se déplacer ; 1966 Fax, numérisation des documents, transmettre des documents rapidement ; 1983 Téléphone mobile, miniaturisation et ondes radio, communiquer en se déplaçant ; 2007 Smartphone, écran tactile et applications, accéder à internet et aux services numériques"], ["Les objets ont beaucoup changé.", "Comment les moyens de communication ont évolué ? / Faire une frise. / 1 / 2 ; plus des cases cochées, des lettres entourées ou des traits", "2 / 1 / Une invention est une nouvelle idée ou un nouveau principe technique ; une innovation est sa mise sur le marché avec succès auprès des utilisateurs. ; plus des cases cochées, des lettres entourées ou des traits", "Une lignée est une suite d’objets : chaque nouvel objet remplace l’ancien, qui disparaît. Le smartphone est de la même famille que le fixe et le talkie-walkie parce qu’il sert à communiquer à distance. / recharge solaire / cellule solaire / moins d’électricité / détecter une chute / capteur / sauver des vies", "Les objets évoluent pour répondre aux besoins de la société.", " ; plus des cases cochées, des lettres entourées ou des traits", "LES MOYENS DE COMMUNICATION : 1837 Télégraphe, transmission électrique, communiquer rapidement sur de longues distances ; 1876 Téléphone fixe, transmission vocale analogique, discuter en temps réel sans se déplacer ; 1966 Fax, numérisation des documents, transmettre des documents rapidement ; 1983 Téléphone mobile, miniaturisation et ondes radio, communiquer en se déplaçant ; 2007 Smartphone, écran tactile et applications, accéder à internet et aux services numériques"], ["Avant on appelait une maison. Maintenant on appelle une personne.", "Comment le telephone a changé la vie des gens ? / Demander a mes grands-parents comment ils faisaient avant / 1 / 2 ; plus des cases cochées, des lettres entourées ou des traits", "2 / 1 / L’invention c’est une idée ou un principe nouveau. L’innovation c’est quand les gens l’utilisent vraiment. Exemple : le 1er portable date de 1973 mais presque personne en avait. C’est devenu une innovation quand les gens en ont acheté. ; plus des cases cochées, des lettres entourées ou des traits", "Une lignée c’est une famille c’est les objets qui se suivent, du plus ancien au plus récent. Le fixe, le talkie et le smartphone servent tous a se parler a distance : meme famille. Le talkie et le smartphone passent par les satellites. / batterie qu’on change soi-meme", "Avec les ondes radio on appelle une personne et plus une maison. Du coup on ne se donne plus rendez-vous pareil, on peut prevenir au dernier moment.", " ; plus des cases cochées, des lettres entourées ou des traits", "LE TELEPHONE A TRAVERS LE TEMPS : 1837 Télégraphe, transmission électrique, communiquer rapidement sur de longues distances ; 1976 Téléphone fixe, transmission vocale analogique, discuter en temps réel sans se déplacer ; 1983 Téléphone mobile, miniaturisation et ondes radio, communiquer en se déplaçant ; sans date Fax, vide ; sans date Smartphone, vide"]]};
