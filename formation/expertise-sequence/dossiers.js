/* Atelier « Ils ont fini. Ont-ils appris ? » : contenu des quatre dossiers et des six repères.
   Pour changer de séance, modifier ce fichier seulement.
   Les consignes sont résumées : le document de l'académie de Bordeaux fait foi.
   Les traces d'élèves sont construites pour la formation. */
window.ATELIER={
 page:'https://ent2d.ac-bordeaux.fr/disciplines/sti-college/2026/06/19/exemples-de-sequences-3eme/',
 dossiers:[
 {id:'savon',rendu:"une fiche remplie, avec une panne trouvée",test:"« Une lampe solaire ne s’allume plus. Écris une hypothèse, le test que tu ferais, et ce que tu verrais si ton hypothèse était fausse. »","obstacle": "Pour l’élève, une hypothèse est souvent une réponse à confirmer. Il cherche à avoir raison, pas à départager plusieurs causes.", "variable": "Avec une seule panne et des photos, on valide. Avec deux causes possibles aux mêmes effets (piles vides ou fil coupé) et sans photos, il faut choisir un test qui les sépare.", "regul": "« Si le moteur est bon mais que le fil est coupé, que verras-tu avec ton branchement ? »", "noter": "« Un test est utile si son résultat change selon que l’hypothèse est vraie ou fausse. »", "concepts": [["topaze", "Les photos de branchement donnent la réponse sous forme d’aide. Le test est bien réalisé, mais ce n’est plus l’élève qui le choisit."], ["contrat", "Inès a compris qu’il fallait écrire « si… alors… ». Elle respecte la règle du jeu scolaire, pas encore le raisonnement."], ["variable", "Le nombre de causes possibles est le levier le plus puissant : avec deux causes, la stratégie d’Inès ne suffit plus."], ["performance", "« Panne trouvée » mesure ce qui se passe ce jour-là. La lampe de poche, puis la lampe solaire, commencent à mesurer ce qui reste."]],titre:'Le distributeur de savon en panne',ref:'Séquence 7 · séance 1 · 1 h',
  fiche:'https://docs.google.com/document/d/1O_2t9OqS8PAu4QQWFCEHmC06NR4JZiZP/edit',docs:'https://drive.google.com/drive/folders/12iKWQwOEO4BRTaki_B_YXhC07M5sVzPP',
  situation:'Un distributeur automatique tout neuf, piles et savon en place, ne délivre rien. Les élèves cherchent la panne.',
  taches:['Dire ce qu’est une plaque d’essai et citer deux composants qu’on y branche, après une vidéo.','Formuler une hypothèse sur la panne.','Chercher la cause avec un document ressource : des photos montrent les branchements à faire.','Expliquer sa recherche avec « si… alors… », puis refaire la démarche par écrit pour une lampe de poche.'],
  savoir:'Formuler une hypothèse et choisir le test qui permet de la trancher.',
  pari:'devant un autre objet en panne, sauront proposer une hypothèse et le test qui la tranche',
  eleves:[
   {n:'Inès',etat:'Fiche terminée',t:['« Si le savon ne coule pas, alors c’est le moteur. »','« J’ai fait les branchements des photos. Le moteur ne tourne pas. Donc la panne vient du moteur. »','Lampe de poche : « Si la lampe ne s’allume pas, alors c’est l’ampoule. »'],
    l:'Elle relie un symptôme à une cause, sans prévoir de résultat. Un moteur qui ne tourne pas peut aussi être mal alimenté : son test ne tranche pas. La forme « si… alors… » est là, le raisonnement n’y est pas encore.'},
   {n:'Marc',etat:'Fiche inachevée',t:['« Si c’est les piles, alors le voltmètre sera presque à 0. J’ai lu 5,9 V pour les quatre piles : ce n’est pas les piles. »','« Ensuite je veux tester le mo »','Lampe de poche : (rien)'],
    l:'Il annonce un résultat avant de mesurer, puis élimine une cause. C’est le savoir visé, sur une seule hypothèse. Il manque la preuve sur un autre objet.'},
   {n:'Lina',etat:'Cause trouvée',t:['« La panne : un fil coupé. »','Lampe de poche : « Je regarde s’il y a un fil coupé. »'],
    l:'La cause est la bonne, mais rien ne dit comment elle l’a trouvée : test, coup d’œil ou voisin de table. On ne peut pas conclure. Question possible : « Qu’est-ce qui t’aurait fait changer d’avis ? »'}],
  permis:'Les photos de branchement choisissent le test à la place de l’élève. La séance 2 donne ensuite la cause à toute la classe dès son introduction.',
  garder:'La lampe de poche en fin de séance et l’évaluation sur une lampe solaire : le changement d’objet est déjà prévu.'},
 {id:'mbot',rendu:"les deux chaînes complétées",test:"« Le capteur de présence d’une porte de garage automatique tombe en panne. Qu’est-ce qui peut encore fonctionner ? Qu’est-ce que la porte ne sait plus faire ? Explique. »","obstacle": "Tout ce qui est relié par un fil semble transporter la même chose. Le capteur paraît alors « faire marcher » le robot.", "variable": "Compléter un schéma juste se fait par repérage. Corriger un schéma où une erreur est glissée, ou prévoir l’effet d’un composant retiré, oblige à raisonner.", "regul": "« Débranche le capteur en pensée. Qu’est-ce qui marche encore ? Que manque-t-il à la carte pour décider ? »", "noter": "« La chaîne d’information permet de décider ; la chaîne d’énergie permet d’agir. La carte fait le lien entre les deux. »", "concepts": [["theoreme", "« Plus gros, donc plus fort » : Adam raisonne avec une règle qu’il ne formule pas d’habitude. Elle marche ici, elle échouera ailleurs. Mieux vaut la faire dire que la corriger."], ["jourdain", "Devant le schéma parfait de Yanis, il est tentant de reconnaître un savoir. Sa réponse sur le capteur montre qu’il s’agissait de repérage."], ["variable", "Passer de « compléter » à « corriger » change la stratégie gagnante, pour la même durée."], ["tache", "La fiche demande de compléter. L’activité réelle peut être de chercher des mots dans la notice."]],titre:'Les secrets du mBot',ref:'Séquence 4a · séance 1 · 1 h 30',
  fiche:'https://docs.google.com/document/d/1Co9T_BE7fMKzv0x48azEcPjD7QFhs-wQ/edit',docs:'https://drive.google.com/drive/folders/17UxmbowU5oa3OYxURPq5ccaXwmJ0WHwz',
  situation:'Le robot détecte son environnement et se déplace seul. Les élèves cherchent comment une information devient un mouvement.',
  taches:['Nommer trois mécanismes de transmission et dire de quoi se compose une chaîne d’information, après deux vidéos.','Repérer dans la notice les capteurs et les actionneurs.','Compléter les éléments manquants de la chaîne d’énergie et de la chaîne d’information.','Le robot chargé peine à avancer : choisir un engrenage parmi trois et expliquer. Compléter une ligne de code qui allume une DEL quand il fait sombre.'],
  savoir:'Distinguer ce qui transporte l’énergie de ce qui transporte l’information, et dire comment l’une commande l’autre.',
  pari:'devant une porte de garage automatique, sauront dire ce qui fonctionne encore si le capteur tombe en panne',
  eleves:[
   {n:'Chloé',etat:'Schéma inachevé, raturé',t:['Chaîne d’énergie : deux cases sur quatre.','Dans la marge : « Le capteur ne fait pas avancer le robot. Il prévient la carte. C’est la carte qui laisse passer le courant ou pas. »'],
    l:'Elle sépare information et énergie et dit où elles se rejoignent : la carte. Le vocabulaire et le schéma restent à stabiliser.'},
   {n:'Adam',etat:'Bon engrenage choisi',t:['Il a entouré le bon engrenage.','« J’ai pris celui-là parce qu’il est plus gros, donc plus fort. »'],
    l:'Le choix est juste, la raison est fragile : a-t-il compris la réduction de vitesse, ou comparé des tailles ? On ne peut pas conclure. Question possible : « Que gagne le robot avec cet engrenage, et que perd-il ? »'},
   {n:'Yanis',etat:'Schéma complet et propre',t:['Alimenter : batterie. Distribuer : carte mCore. Convertir : moteur. Transmettre : engrenages.','Le professeur demande : « Et si on débranche le capteur à ultrasons ? » Il répond : « Le robot n’a plus d’énergie, il s’arrête. »'],
    l:'Le schéma est exact, mais il confond encore les deux chaînes. Sans la question orale, le schéma complet aurait suffi à le croire à l’aise.'}],
  permis:'Compléter des cases à partir de la notice peut se faire par repérage. Rien n’oblige à dire ce que chaque chaîne transporte.',
  garder:'L’évaluation sur une porte de garage, avec une personne détectée pendant la fermeture : elle demande le rôle de chaque composant. À discuter : la synthèse élève range les actionneurs dans la chaîne d’information.'},
 {id:'livreur',rendu:"un matériau et un procédé choisis",test:"« Choisis un matériau pour une coque de téléphone. Justifie ton choix et dis ce que tu acceptes de perdre. »","obstacle": "L’élève pense souvent qu’il existe un meilleur matériau, valable partout. L’idée de compromis va contre cette évidence.", "variable": "Si l’application élimine, l’élève constate. S’il classe d’abord les contraintes, puis se sert de l’application pour vérifier, c’est lui qui décide.", "regul": "« L’autre matériau, qu’est-ce qu’il faisait mieux que le tien ? »", "noter": "« Choisir un matériau, c’est dire quelle contrainte passe avant les autres, et ce qu’on accepte de perdre. »", "concepts": [["etayage", "L’application réduit le nombre de choix : c’est une aide utile. Mais elle reste ouverte jusqu’au bout et finit par choisir."], ["reference", "En bureau d’études, on défend un compromis devant un client. La dernière consigne s’en approche ; les étapes guidées s’en éloignent."], ["charge", "Deux vidéos, un vocabulaire nouveau et une application à plusieurs onglets : quelle part de l’effort va réellement au compromis ?"], ["devolution", "Tant que l’application a la réponse, le problème reste celui du professeur. Il devient celui de l’élève quand son choix peut être contesté."]],titre:'Le robot livreur : protéger le capteur',ref:'Séquence 4b · séance 4 · 1 h 30',
  fiche:'https://docs.google.com/document/d/1oMX-MzAY45e7Co6xqG2RY3ig1sijf4CF/edit',docs:'https://drive.google.com/drive/folders/1c21BrRitfh-Z1hjlLaeygZhxLlWNAZtY',
  situation:'Le capteur du robot de livraison est exposé à la pluie, au soleil et aux coups. Les élèves choisissent un matériau et un procédé pour l’abriter sans l’aveugler.',
  taches:['Associer familles de matériaux et propriétés, nommer les étapes du cycle de vie, après deux vidéos.','Pour chaque contrainte (chocs, pluie, soleil, masse), dire quelle propriété regarder.','Dans une application, cocher les critères utiles et écarter les pièges. Il reste deux matériaux, à tester au choc.','Choisir un couple matériau et procédé, le justifier et dire ce que ce choix sacrifie.'],
  savoir:'Justifier un compromis entre matériau, procédé et contraintes.',
  pari:'devant une coque de téléphone, sauront choisir un matériau en disant ce qu’ils acceptent de perdre',
  eleves:[
   {n:'Emma',etat:'Choix possible',t:['« Aluminium et pliage, parce que c’est solide et recyclable. »','« Le robot n’est pas 100 % écologique, car tout pollue. »'],
    l:'Le choix fait partie des réponses acceptables, mais « tout pollue » peut être un slogan. On ne peut pas conclure. Question possible : « À quelle étape de sa vie l’aluminium coûte-t-il le plus à l’environnement ? »'},
   {n:'Sofia',etat:'Fiche terminée',t:['« Avec léger, pluie et soleil, il reste le PMMA et l’aluminium. J’ai pris le PMMA avec la découpe laser. »','« Ce que je sacrifie : rien. »'],
    l:'L’application a fait le tri, elle a pris l’un des deux. « Rien » montre que l’idée de compromis n’est pas encore construite.'},
   {n:'Rayan',etat:'Tableau à moitié vide',t:['« Aluminium plié : il encaisse mieux un coup de caddie. »','« Il faut une ouverture devant les deux yeux du capteur. L’eau peut entrer par là. Je l’accepte. »'],
    l:'Il relie une contrainte, un matériau et une forme, et nomme ce qu’il accepte de perdre. C’est le savoir visé, malgré un tableau incomplet.'}],
  permis:'Une fois les bons filtres cochés, l’application élimine les autres matériaux : l’élève peut arriver à la dernière étape sans avoir comparé.',
  garder:'La dernière consigne : deux réponses acceptées et un sacrifice à nommer. C’est elle qui sépare Sofia de Rayan. Ici, la marge de progrès est en amont.'},
 {id:'telephone',rendu:"une frise complète",test:"« Bougie, lampe à huile, ampoule à filament, DEL : quelle évolution est une rupture ? Qu’a-t-elle changé dans la vie des gens ? »","obstacle": "« Nouveau » et « moderne » suffisent souvent à expliquer un progrès. L’effet sur les usages n’est pas cherché.", "variable": "Cinq objets et deux listes de cinq permettent l’élimination. Un intrus dans chaque liste, ou le lien à rédiger, rend cette stratégie insuffisante.", "regul": "« Qu’est-ce que les gens ne pouvaient pas faire avant, et qu’ils font tous après ? »", "noter": "« Une amélioration fait mieux la même chose ; une rupture change le principe technique et ce que les gens peuvent faire. »", "concepts": [["malentendu", "Pour Tom, la consigne est peut-être « faire une belle frise ». Pour le professeur, c’est « expliquer une évolution ». Tous deux sont de bonne foi."], ["jourdain", "Les associations justes de Noé peuvent passer pour de la compréhension. L’élimination les explique tout aussi bien."], ["motivation", "Choisir les couleurs et les images donne une autonomie de forme. Choisir ce qui fait rupture donnerait une autonomie de pensée."], ["variable", "Ajouter un intrus dans chaque liste coûte deux lignes et change toute la stratégie."]],titre:'Du téléphone au smartphone',ref:'Séquence 1a · séance 2 · 1 h 30',
  fiche:'https://docs.google.com/document/d/18B5Enpmk1aNkJJinsGn0sIlGHMlRu0c3/edit',docs:'https://drive.google.com/drive/folders/10zo28u2X26D2flRhpdbPXgCOfIPsP2zw',
  situation:'Le collège prépare une exposition sur l’évolution des moyens de communication. Les élèves expliquent pourquoi les objets ont changé.',
  taches:['Distinguer invention et innovation, reconnaître une lignée d’objets, après des vidéos.','Expliquer cette différence avec un exemple.','Construire une frise de cinq objets, du télégraphe au smartphone : date, innovation et besoin, à choisir dans deux listes fournies.','Imaginer la fiche technique d’un smartphone de 2030 répondant à trois enjeux.'],
  savoir:'Relier un besoin, une innovation et son effet sur les usages ; reconnaître une rupture.',
  pari:'devant l’histoire de l’éclairage, sauront dire quelle évolution est une rupture et ce qu’elle a changé',
  eleves:[
   {n:'Tom',etat:'Frise complète et soignée',t:['Cinq objets, dates renseignées, images, couleurs.','« Le smartphone est une rupture parce qu’il est beaucoup plus moderne que les autres. »'],
    l:'La frise est réussie. « Plus moderne » ne dit ni ce qui change techniquement, ni ce qui change dans les usages : la notion de rupture reste à construire.'},
   {n:'Noé',etat:'Associations toutes justes',t:['« Fax : numérisation des documents ; transmettre des documents rapidement. »','Même forme pour les quatre autres objets.'],
    l:'Les associations sont toutes justes, mais cinq objets et deux listes de cinq se prêtent à l’élimination. On ne peut pas conclure. Question possible : « Qu’est-ce que le fax a changé pour ceux qui l’utilisaient ? »'},
   {n:'Jade',etat:'Frise inachevée, trois objets sur cinq',t:['« Avant, on appelait une maison. Avec les ondes radio, on appelle une personne. »','« Du coup, on ne se donne plus rendez-vous pareil. »'],
    l:'Elle relie une innovation à un changement d’usage : c’est le savoir visé. La frise, elle, n’est pas finie.'}],
  permis:'Les innovations et les besoins sont fournis en listes : l’association peut se faire par élimination, sans relier l’un à l’autre.',
  garder:'L’évaluation demande un argumentaire court sur les effets d’un objet, puis passe à l’ampoule électrique : l’élève doit y formuler lui-même le lien.'}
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

/* Copies complètes des élèves, construites pour la formation. Pour utiliser de vraies copies anonymes, remplacer ces textes. */
ATELIER.copies={
"savon": [
[
[
"q",
"1 · Plaque d’essai : à quoi sert-elle ? Deux composants à brancher",
"Elle sert à souder les composants facilement. On peut brancher une DEL et une résistance."
],
[
"q",
"2 · Mon hypothèse",
"Si le savon ne coule pas, alors c’est le moteur."
],
[
"table",
"3 · Mon investigation et la cause trouvée",
[
"Branchement",
"Ce que je vois"
],
[
[
"Photo 1 : les piles",
"5,9 A"
],
[
"Photo 2 : le moteur avec ses fils",
"il ne tourne pas"
]
]
],
[
"q",
"",
"J’ai fait les branchements des photos. Le moteur tourne pas. Donc la panne vient du moteur."
],
[
"q",
"4 · Ma recherche avec « si… alors… »",
"Si on branche et que ça ne tourne pas, alors c’est en panne."
],
[
"q",
"4 · Même démarche pour une lampe de poche",
"Si la lampe ne s’allume pas, alors c’est l’ampoule."
]
],
[
[
"q",
"1 · Plaque d’essai : à quoi sert-elle ? Deux composants à brancher",
"On branche sans souder. DEL, moteur. Il faut 4 piles de 1,5 V, donc 5 V en tout."
],
[
"q",
"2 · Mon hypothèse",
"Si c’est les piles, alors le voltmètre sera presque à 0, parce qu’une pile usée affiche 0 V."
],
[
"table",
"3 · Mon investigation et la cause trouvée",
[
"Branchement",
"Ce que je vois"
],
[
[
"Les quatre piles",
"5,9 V"
],
[
"Le moteur",
""
]
]
],
[
"q",
"",
"J’ai lu 5,9 V pour les quatre piles : ce n’est pas les piles. Ensuite je veux tester le mo"
],
[
"q",
"4 · Ma recherche avec « si… alors… »",
""
],
[
"q",
"4 · Même démarche pour une lampe de poche",
""
]
],
[
[
"q",
"1 · Plaque d’essai : à quoi sert-elle ? Deux composants à brancher",
"Une plaque pour faire des circuits. DEL et fils."
],
[
"q",
"2 · Mon hypothèse",
"Il y a un problème électrique."
],
[
"q",
"3 · Mon investigation et la cause trouvée",
"La panne : un fil coupé."
],
[
"q",
"4 · Ma recherche avec « si… alors… »",
"Si le fil est coupé, alors sa marche pas. Normalement le courant va au moteur, et il en revient moins à la pile parce que le moteur en a utilisé."
],
[
"q",
"4 · Même démarche pour une lampe de poche",
"Je regarde s’il y a un fil coupé."
]
]
],
"mbot": [
[
[
"q",
"1 · Trois mécanismes de transmission. De quoi se compose la chaîne d’information ?",
"Engrenage, courroie, … L’information : ce qui capte et ce qui décide."
],
[
"q",
"2 · Capteurs et actionneurs trouvés dans la notice",
"Capteurs : ultrasons, lumière, ligne. Le capteur à ultrasons capte le bruit que fait l’obstacle. Actionneurs : les moteurs et la pile."
],
[
"chaine",
"3 · La chaîne d’énergie",
[
[
"Alimenter",
"batterie"
],
[
"Distribuer",
""
],
[
"Convertir",
"moteur"
],
[
"Transmettre",
""
]
]
],
[
"chaine",
"3 · La chaîne d’information",
[
[
"Acquérir",
"capteur à ultrasons"
],
[
"Traiter",
"carte"
],
[
"Communiquer",
""
]
]
],
[
"q",
"Dans la marge",
"Le capteur ne fait pas avancer le robot. Il prévient la carte. C’est la carte qui laisse passer le courant ou pas."
],
[
"q",
"4 · Le robot chargé : quel engrenage, et pourquoi ?",
""
],
[
"q",
"4 · La ligne de code pour la DEL",
""
]
],
[
[
"q",
"1 · Trois mécanismes de transmission. De quoi se compose la chaîne d’information ?",
"Engrenages, courroies, chaînes. Capteur, carte, actionneur."
],
[
"q",
"2 · Capteurs et actionneurs trouvés dans la notice",
"Capteurs : ultrasons, suiveur de ligne, lumière, DEL. Actionneurs : les deux moteurs."
],
[
"chaine",
"3 · La chaîne d’énergie",
[
[
"Alimenter",
"batterie"
],
[
"Distribuer",
"carte mCore"
],
[
"Convertir",
"moteur"
],
[
"Transmettre",
"les roues"
]
]
],
[
"chaine",
"3 · La chaîne d’information",
[
[
"Acquérir",
"capteur"
],
[
"Traiter",
"carte"
],
[
"Communiquer",
"DEL"
]
]
],
[
"q",
"4 · Le robot chargé : quel engrenage, et pourquoi ?",
"L’engrenage C. J’ai pris celui-là parce qu’il est plus gros, donc plus fort."
],
[
"q",
"4 · La ligne de code pour la DEL",
"si lumière > 200 alors allumer la DEL. Parce qu’il fait sombre."
]
],
[
[
"q",
"1 · Trois mécanismes de transmission. De quoi se compose la chaîne d’information ?",
"Engrenages, courroies, chaînes. Elle se compose de capteurs, d’une carte et d’actionneurs."
],
[
"q",
"2 · Capteurs et actionneurs trouvés dans la notice",
"Capteurs : ultrasons, suiveur de ligne, lumière. Actionneurs : les deux moteurs. Un moteur transforme l’énergie mécanique en énergie électrique."
],
[
"chaine",
"3 · La chaîne d’énergie",
[
[
"Alimenter",
"batterie"
],
[
"Distribuer",
"carte mCore"
],
[
"Convertir",
"moteur"
],
[
"Transmettre",
"engrenages"
]
]
],
[
"chaine",
"3 · La chaîne d’information",
[
[
"Acquérir",
"capteur à ultrasons"
],
[
"Traiter",
"carte mCore"
],
[
"Communiquer",
"DEL et buzzer"
]
]
],
[
"q",
"4 · Le robot chargé : quel engrenage, et pourquoi ?",
"L’engrenage C, il est fait pour les charges."
],
[
"q",
"4 · La ligne de code pour la DEL",
"si lumière < 200 alors allumer la DEL. J’ai mis le même nombre que dans l’exemple."
],
[
"q",
"Question posée à l’oral : « Et si on débranche le capteur à ultrasons ? »",
"Le robot n’a plus d’énergie, il s’arrête."
]
]
],
"livreur": [
[
[
"table",
"1 · Les familles de matériaux",
[
"Famille",
"Exemple",
"Caractéristique"
],
[
[
"Métaux",
"aluminium",
"solide"
],
[
"Plastiques",
"PMMA",
"léger, transparent"
],
[
"Bois",
"contreplaqué",
"facile à découper"
]
]
],
[
"q",
"1 · Les étapes du cycle de vie",
"Extraction, fabrication, transport, utilisation, fin de vie."
],
[
"table",
"2 · Quelle propriété regarder pour chaque contrainte ?",
[
"Contrainte",
"Propriété"
],
[
[
"Chocs",
"dureté"
],
[
"Pluie",
"résiste à l’eau"
],
[
"Soleil",
"résiste aux UV"
],
[
"Masse",
"masse volumique"
]
]
],
[
"q",
"3 · Les critères que j’ai cochés",
"Léger, pluie, soleil. Il reste le PMMA et l’aluminium."
],
[
"q",
"4 · Mon matériau et mon procédé, et pourquoi",
"Aluminium et pliage, parce que c’est solide, recyclable et plus léger que le PMMA."
],
[
"q",
"4 · Ce que mon choix sacrifie",
"Le prix."
],
[
"q",
"4 · « Robot 100 % écologique » : vrai ?",
"Le robot n’est pas 100 % écologique, car tout pollue. Mais l’aluminium se recycle, donc lui ne pollue presque pas."
]
],
[
[
"table",
"1 · Les familles de matériaux",
[
"Famille",
"Exemple",
"Caractéristique"
],
[
[
"Métaux",
"acier, verre",
"résistants"
],
[
"Plastiques",
"PLA, PMMA",
"légers"
],
[
"Bois",
"contreplaqué",
"naturel"
]
]
],
[
"q",
"1 · Les étapes du cycle de vie",
"Extraction, traitement, fabrication, assemblage, transport, utilisation, fin de vie."
],
[
"table",
"2 · Quelle propriété regarder pour chaque contrainte ?",
[
"Contrainte",
"Propriété"
],
[
[
"Chocs",
"résistance"
],
[
"Pluie",
"résiste à l’eau"
],
[
"Soleil",
"résiste aux UV"
],
[
"Masse",
"masse volumique"
]
]
],
[
"q",
"3 · Les critères que j’ai cochés",
"Avec léger, pluie et soleil, il reste le PMMA et l’aluminium."
],
[
"q",
"4 · Mon matériau et mon procédé, et pourquoi",
"J’ai pris le PMMA avec la découpe laser. Il est transparent, donc le capteur pourra voir à travers."
],
[
"q",
"4 · Ce que mon choix sacrifie",
"Rien."
],
[
"q",
"4 · « Robot 100 % écologique » : vrai ?",
"Non, parce qu’il y a la fabrication."
]
],
[
[
"table",
"1 · Les familles de matériaux",
[
"Famille",
"Exemple",
"Caractéristique"
],
[
[
"Métaux",
"aluminium",
"solide, léger pour un métal"
],
[
"Plastiques",
"",
""
],
[
"Bois",
"",
""
]
]
],
[
"q",
"1 · Les étapes du cycle de vie",
"Extraction, fabrication,"
],
[
"table",
"2 · Quelle propriété regarder pour chaque contrainte ?",
[
"Contrainte",
"Propriété"
],
[
[
"Chocs",
"résistance aux chocs"
],
[
"Pluie",
""
],
[
"Soleil",
""
],
[
"Masse",
"masse volumique, en kg"
]
]
],
[
"q",
"3 · Les critères que j’ai cochés",
"Léger, pluie, soleil. Transparent ne sert à rien ici : le capteur envoie du son."
],
[
"q",
"4 · Mon matériau et mon procédé, et pourquoi",
"Aluminium plié : il encaisse mieux un coup de caddie. Je le découpe au laser du labo, puis je le plie."
],
[
"q",
"4 · Ce que mon choix sacrifie",
"Il faut une ouverture devant les deux yeux du capteur. L’eau peut entrer par là. Je l’accepte."
],
[
"q",
"4 · « Robot 100 % écologique » : vrai ?",
""
]
]
],
"telephone": [
[
[
"q",
"1 · Quelle différence entre invention et innovation ?",
"Une invention, c’est nouveau. Une innovation, c’est une invention améliorée."
],
[
"q",
"2 · Un exemple dans l’histoire du téléphone",
"Le téléphone est une invention, le smartphone est une innovation."
],
[
"frise",
"3 · Ma frise pour l’exposition",
[
[
"1837",
"Télégraphe",
"transmission électrique",
"communiquer rapidement sur de longues distances"
],
[
"1976",
"Téléphone fixe",
"transmission vocale analogique",
"discuter en temps réel sans se déplacer"
],
[
"1964",
"Fax",
"numérisation des documents",
"transmettre des documents rapidement"
],
[
"1973",
"Téléphone mobile",
"miniaturisation et ondes radio",
"communiquer en se déplaçant"
],
[
"2007",
"Smartphone",
"écran tactile et applications",
"accéder à internet et aux services"
]
]
],
[
"q",
"Ma phrase pour les visiteurs",
"Le smartphone est une rupture parce qu’il est beaucoup plus moderne que les autres."
],
[
"q",
"4 · Mon smartphone de 2030",
"Écran pliable, batterie qui dure une semaine, coque recyclée."
]
],
[
[
"q",
"1 · Quelle différence entre invention et innovation ?",
"Une innovation est une invention qui a réussi sur le marché."
],
[
"q",
"2 · Un exemple dans l’histoire du téléphone",
"Le premier téléphone de Bell, en 1876 : c’est une innovation."
],
[
"frise",
"3 · Ma frise pour l’exposition",
[
[
"1837",
"Télégraphe",
"transmission électrique",
"communiquer rapidement sur de longues distances"
],
[
"1876",
"Téléphone fixe",
"transmission vocale analogique",
"discuter en temps réel sans se déplacer"
],
[
"1964",
"Fax",
"numérisation des documents",
"transmettre des documents rapidement"
],
[
"1973",
"Téléphone mobile",
"miniaturisation et ondes radio",
"communiquer en se déplaçant"
],
[
"2007",
"Smartphone",
"écran tactile et applications",
"accéder à internet et aux services"
]
]
],
[
"q",
"Ma phrase pour les visiteurs",
"À chaque fois, le nouvel objet a remplacé celui d’avant."
],
[
"q",
"4 · Mon smartphone de 2030",
"Recyclé, réparable et dans ma couleur préférée."
]
],
[
[
"q",
"1 · Quelle différence entre invention et innovation ?",
"Invention : une idée nouvelle. Innovation : quand les gens s’en servent vraiment."
],
[
"q",
"2 · Un exemple dans l’histoire du téléphone",
""
],
[
"frise",
"3 · Ma frise pour l’exposition",
[
[
"1876",
"Téléphone fixe",
"transmission vocale analogique",
"discuter en temps réel sans se déplacer"
],
[
"",
"Fax",
"",
""
],
[
"1973",
"Téléphone mobile",
"ondes radio",
"appeler quelqu’un, pas un lieu"
],
[
"2017",
"Smartphone",
"écran tactile",
"internet partout"
],
[
"",
"Télégraphe",
"",
""
]
]
],
[
"q",
"Ma phrase pour les visiteurs",
"Avant, on appelait une maison. Avec les ondes radio, qui passent par les satellites, on appelle une personne. Du coup, on ne se donne plus rendez-vous pareil."
],
[
"q",
"4 · Mon smartphone de 2030",
""
]
]
]
};
ATELIER.erreurs={
"savon": [
[
[
"f",
0,
"« Elle sert à souder » : une plaque d’essai sert justement à relier des composants sans soudure."
],
[
"f",
0,
"« 5,9 A » : une tension se mesure en volts. L’ampère est l’unité de l’intensité."
],
[
"d",
1,
"« Si le savon ne coule pas, alors c’est le moteur » : la forme est bonne, mais la phrase ne prévoit aucun résultat de test. Même chose pour la lampe."
],
[
"d",
1,
"« Le moteur ne tourne pas, donc la panne vient du moteur » : le moteur est testé avec ses fils. Un fil coupé donnerait le même résultat."
]
],
[
[
"f",
0,
"« 4 piles de 1,5 V, donc 5 V » : quatre piles en série donnent 6 V."
],
[
"d",
0,
"« Une pile usée affiche 0 V » : usée, elle affiche souvent encore 1 V ou plus quand rien n’est branché. Le raisonnement de Marc est bon, sa valeur de référence ne l’est pas."
]
],
[
[
"f",
1,
"« Il y a un problème électrique » : ce n’est pas une hypothèse, aucun test précis n’en découle."
],
[
"d",
0,
"« Il en revient moins à la pile » : dans une boucle simple, l’intensité est la même avant et après le moteur. Le moteur convertit de l’énergie, il ne consomme pas le courant."
],
[
"d",
1,
"« Je regarde s’il y a un fil coupé » : elle réutilise la solution du distributeur, pas la démarche."
]
]
],
"mbot": [
[
[
"f",
0,
"« Actionneurs : les moteurs et la pile » : la pile alimente, elle n’agit pas."
],
[
"d",
0,
"« Le capteur capte le bruit que fait l’obstacle » : il émet lui-même des ultrasons et mesure le temps de retour de l’écho."
]
],
[
[
"f",
0,
"La DEL est rangée parmi les capteurs : elle communique une information, elle n’en acquiert pas."
],
[
"d",
1,
"« Transmettre : les roues » : ce sont les engrenages qui transmettent. Les roues reçoivent le mouvement."
],
[
"d",
1,
"« si lumière > 200 » : le signe est inversé. La DEL s’allumerait quand il fait clair, alors que la justification est juste."
],
[
"d",
0,
"« Plus gros, donc plus fort » : le choix est bon, mais c’est le rapport entre les deux engrenages qui compte, pas la taille d’un seul."
]
],
[
[
"f",
1,
"« Le robot n’a plus d’énergie » : le capteur ne fournit pas l’énergie. Débranché, il prive la carte d’une information."
],
[
"d",
1,
"« Énergie mécanique en énergie électrique » : la phrase est à l’envers, et elle se lit très facilement sans qu’on le voie."
],
[
"d",
0,
"« Il est fait pour les charges » : cela répète la question sans expliquer."
],
[
"d",
0,
"« Le même nombre que dans l’exemple » : le code marche peut-être, mais le seuil n’est pas choisi à partir d’une mesure."
]
]
],
"livreur": [
[
[
"f",
1,
"« Plus léger que le PMMA » : c’est l’inverse. Environ 2,7 g/cm³ pour l’aluminium, 1,2 pour le PMMA."
],
[
"d",
1,
"« Chocs : dureté » : la dureté est la résistance à la rayure et à l’enfoncement. Un matériau dur peut casser net sous un choc."
],
[
"d",
0,
"« Il se recycle, donc il ne pollue presque pas » : l’extraction et la première fabrication de l’aluminium demandent beaucoup d’énergie."
]
],
[
[
"f",
0,
"Le verre est rangé parmi les métaux."
],
[
"d",
1,
"« Transparent, donc le capteur pourra voir à travers » : le capteur à ultrasons envoie du son. Une plaque de PMMA l’arrête, il faut une ouverture."
],
[
"d",
1,
"« Ce que je sacrifie : rien » : le PMMA résiste moins bien aux chocs. Tout choix a une contrepartie."
]
],
[
[
"f",
0,
"« Masse volumique, en kg » : l’unité est le kg/m³ (ou le g/cm³). Le kilogramme mesure une masse."
],
[
"d",
1,
"« Je découpe l’aluminium au laser du labo » : les découpes laser habituelles d’un collège ne coupent pas ce métal. Le choix du matériau est défendu, celui du procédé ne tient pas."
]
]
],
"telephone": [
[
[
"f",
0,
"« 1976, téléphone fixe » : c’est 1876. Sur sa frise, le fixe serait alors plus récent que le fax et le mobile."
],
[
"d",
1,
"« Une innovation est une invention améliorée » : une innovation est une nouveauté adoptée par les utilisateurs."
],
[
"d",
1,
"« Une rupture parce que plus moderne » : il ne dit ni ce qui change techniquement, ni ce qui change dans les usages."
]
],
[
[
"f",
0,
"« Dans ma couleur préférée » : c’est un goût personnel, pas un enjeu de société."
],
[
"d",
1,
"« Le premier téléphone de Bell est une innovation » : sa définition, à la ligne du dessus, est juste, mais son exemple est celui d’une invention."
],
[
"d",
1,
"« Le nouvel objet a remplacé celui d’avant » : le fixe, le fax et le mobile ont coexisté pendant des années."
]
],
[
[
"f",
0,
"« 2017, smartphone » : les smartphones à écran tactile se répandent dix ans plus tôt, à partir de 2007."
],
[
"d",
0,
"« Les ondes radio, qui passent par les satellites » : le téléphone mobile communique avec des antennes-relais au sol. L’idée est très répandue."
]
]
]
};
ATELIER.eleveDirect={telephone:'https://docs.google.com/document/d/1c8zJEXUhINtYY9Mtq1s1NySV_e-Yy_jW/edit'};
