/* La séquence entière de chaque dossier, d’après la fiche de présentation de l’académie de Bordeaux.
   seances : [nom, durée, ce que l’élève y fait, évaluation sur un autre objet]. loupe : rang de la séance étudiée de près.
   solide, renforcer, ameliorer : une lecture possible, écrite pour la formation. [repère, indice] */
ATELIER.sequences={
 savon:{nom:'En panne !',titre:'En panne ! Diagnostique, répare, fabrique la pièce manquante',question:'Comment trouver une panne, la réparer, puis refaire une pièce cassée ?',loupe:0,
  seances:[['Séance 1 · En panne !','1 h','Formuler une hypothèse et la tester','une lampe solaire en panne'],['Séance 2 · On répare !','1 h','Relier un fil coupé en sécurité','une lampe DEL au fil sectionné'],['Séance 3 · On fabrique !','1 h','Mesurer, modéliser et imprimer une pièce','un bouchon de colle à reproduire']],
  solide:['Quelle preuve qu’il a appris ?','Chaque séance est évaluée sur un autre objet : lampe solaire, lampe DEL, bouchon de colle.'],
  renforcer:['Qui décide ?','En séance 1, le test est montré en photo. En séance 2, la réparation est démontrée. En séance 3, l’impression 3D est annoncée avant qu’on demande à l’élève si un autre procédé convient.'],
  ameliorer:'Laisser l’élève choisir le test en séance 1, puis le procédé en séance 3.',
  court:['Trois évaluations sur trois autres objets','L’élève décide peu : test, réparation et procédé sont donnés']},
 mbot:{nom:'Les secrets du mBot',titre:'Les secrets du mBot',question:'Comment fonctionnent tous ces objets ? Comment limiter l’accumulation des déchets ?',loupe:1,
  seances:[['Lancement','30 min','Poser le problème et deux pistes d’étude',''],['Séance 1 · Analyse fonctionnelle','1 h 30','Décrire la chaîne d’énergie et la chaîne d’information','une porte de garage'],['Séance 2 · Analyse environnementale','1 h 20','Justifier le choix d’un matériau','un robot tondeuse']],
  solide:['Quelle preuve qu’il a appris ?','L’évaluation du robot tondeuse demande de nuancer une affirmation : « Le meilleur choix est forcément l’aluminium ». L’élève doit raisonner sur un autre objet.'],
  renforcer:['Quand le savoir devient-il explicite ?','Le lancement pose deux questions, sur le fonctionnement et sur les déchets. Aucune séance ne revient à la fin pour y répondre ensemble.'],
  ameliorer:'Terminer par un court bilan où la classe répond aux deux questions du lancement.',
  court:['Une évaluation qui oblige à nuancer','Aucune séance ne revient aux questions du lancement']},
 livreur:{nom:'Le robot de livraison',titre:'Un robot de livraison autonome pour le dernier kilomètre',question:'Comment un robot de livraison autonome peut-il assurer le dernier kilomètre de façon sûre et responsable ?',loupe:3,
  seances:[['Lancement','30 min max.','Poser le problème et trois axes d’étude',''],['Séance 2 · Déplacement du robot','1 h 30','Construire la chaîne d’énergie','une trottinette électrique'],['Séance 3 · Détection des piétons','1 h 30','Construire la chaîne d’information','un arrosage automatique'],['Séance 4 · La protection du capteur','1 h 30','Choisir un matériau et un procédé','une coque de smartphone'],['Séance 5 · L’avis du bureau d’études','1 h','Rendre un avis qui réunit les trois productions','']],
  solide:['Quand le savoir devient-il explicite ?','La séance 5 réunit tout : l’élève rend un avis au conseil municipal, et chaque argument s’appuie sur une donnée relevée pendant les séances 2, 3 et 4.'],
  renforcer:['Qui décide ?','En séance 4, l’application élimine les matériaux à la place de l’élève. En séance 5, on lui demande pourtant de défendre ce choix.'],
  ameliorer:'Faire classer les contraintes avant d’ouvrir l’application, pour que le choix défendu en séance 5 soit vraiment le sien.',
  court:['Une dernière séance qui réunit tout','L’application choisit, puis l’élève doit défendre le choix']},
 telephone:{nom:'Le smartphone',titre:'Le smartphone : entre innovation et responsabilité',question:'Comment le téléphone, simple objet pour appeler à distance, est-il devenu un smartphone ?',loupe:1,
  seances:[['Séance 1 · Découverte du problème','30 min','Comparer le téléphone du grand-père et le smartphone',''],['Séance 2 · Du téléphone au smartphone','1 h 30','Identifier les innovations et les ruptures','l’ampoule électrique'],['Séance 3 · L’IA dans notre poche','1 h 30','Repérer des biais et débattre','un robot conversationnel d’orientation, l’attribution de logements']],
  solide:['Quelle preuve qu’il a appris ?','L’évaluation demande de rédiger un argumentaire court, puis de raisonner sur un autre objet : l’ampoule électrique.'],
  renforcer:['Où est le problème ?','« Identifier les innovations de rupture » est le premier objectif de la séance 2. Aucune consigne ne demande pourtant à l’élève de désigner une rupture.'],
  ameliorer:'Ajouter une consigne : désigner la rupture sur la frise et dire ce qu’elle a changé.',
  court:['Une évaluation où l’élève doit rédiger et argumenter','La rupture est l’objectif, mais aucune consigne ne la demande']}
};
