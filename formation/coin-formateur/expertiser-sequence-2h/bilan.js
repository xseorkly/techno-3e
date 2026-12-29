/* Bilan de l’atelier : ce que montrent les trois fiches et une consigne transformée, séance par séance.
   avant : consigne de la fiche officielle ; apres : exemple écrit pour la formation.
   Le reste du bilan (permis, obstacle, variable, noter, test) vient de dossiers.js. */
ATELIER.bilan={
 savon:{fiches:[['non','Elle recopie le modèle « si… alors » en changeant le nom de la pièce. Elle n’annonce aucun test.'],['oui','Il garde deux causes possibles, le moteur ou son fil, et invente le test qui les sépare.'],['nsp','Elle donne la bonne cause, sans dire comment elle l’a trouvée.']],
  n:'N3b',avant:'« En utilisant le document ressource, mener une investigation technologique avec l’aide d’un prototypage électronique et proposer une cause au dysfonctionnement de l’objet. »',
  apres:'« Deux pannes sont possibles : le moteur est cassé, ou son câble est coupé. Écris le test qui permet de savoir laquelle est la bonne, et ce que tu verras dans chaque cas. Fais ensuite ton test et conclus. »',
  gain:'L’élève choisit le test et prévoit les deux résultats. Suivre la photo ou recopier le modèle ne suffit plus.'},
 mbot:{fiches:[['oui','Elle écrit dans la marge que le capteur prévient la carte, et que c’est la carte qui commande.'],['nsp','Il choisit le bon engrenage parce qu’il est « plus gros, donc plus fort ». A-t-il compris, ou comparé des tailles ?'],['non','Ses deux chaînes sont exactes, mais il écrit que les capteurs envoient l’énergie aux moteurs.']],
  n:'N3c',avant:'« Complète la chaîne d’information du moteur mbot. »',
  apres:'« On débranche le capteur à ultrasons. Écris ce que le robot peut encore faire et ce qu’il ne sait plus faire. Explique en disant ce que transporte chaque chaîne : énergie ou information. »',
  gain:'L’élève doit dire à quoi sert chaque chaîne. Placer des mots par élimination ne suffit plus.'},
 livreur:{fiches:[['nsp','Son choix est possible, mais elle écrit « Je sacrifie le prix » sans expliquer pourquoi.'],['non','Elle écrit que son choix ne sacrifie rien, alors qu’elle a noté que ce matériau se fissure au choc.'],['oui','Il justifie son matériau par ce que la pièce doit supporter, et dit ce qu’il accepte de perdre.']],
  n:'N3a',avant:'« Dans l’onglet Comparer, coche uniquement les critères qui comptent pour protéger le capteur dehors. Pour chaque filtre proposé, dis s’il est utile ou non, et pourquoi. »',
  apres:'« Avant d’ouvrir la Matériauthèque, classe les contraintes de la pièce, de la plus importante à la moins importante. Choisis ensuite un matériau, compare-le à un autre et écris ce que l’autre faisait mieux. »',
  gain:'L’élève décide avant l’application, puis s’en sert pour vérifier. Cocher des filtres ne suffit plus.'},
 telephone:{fiches:[['non','Pour lui, le smartphone est une rupture parce qu’il est « beaucoup plus moderne ».'],['nsp','Ses associations sont toutes justes, mais il a pu les trouver par élimination.'],['oui','Elle relie les ondes radio à un changement de vie : on appelle une personne, plus une maison.']],
  n:'N3',avant:'« Créer une frise chronologique pour l’exposition en plaçant 5 objets de communication. »',
  apres:'« Place cinq objets sur la frise. Désigne celui qui marque une rupture. Écris ce que les gens ne pouvaient pas faire avant lui, et ce qu’ils ont pu faire après. »',
  gain:'L’élève rédige lui-même le lien entre l’objet et les usages. Piocher dans les deux listes imprimées ne suffit plus.'}
};
/* Les cinq questions du bilan : question, donnée de la séance, phrase d’introduction, concept */
ATELIER.chaine=[
 ['L’élève remplit la fiche. Que fait-il vraiment ?','permis','','tache'],
 ['Quelle idée le gêne ?','obstacle','','obstacle'],
 ['Quel petit changement l’oblige à réfléchir ?','variable','','variable'],
 ['Que doit garder toute la classe ?','noter','La phrase à écrire ensemble, valable pour un autre objet : ','institution'],
 ['Comment savoir s’il a appris ?','test','Une seule fiche ne suffit pas, même celle de {oui}. À demander une semaine plus tard, sans cahier et sur un autre objet : ','performance']
];
/* Bilan commun aux quatre séances : une phrase courte par question et par séance.
   Les questions 4 et 5 reprennent « noter » et « test » de dossiers.js. */
ATELIER.commun={
 permis:{savon:'Il suit les photos et recopie la phrase modèle : le test est déjà choisi pour lui.',mbot:'Il complète des schémas en cherchant les mots qui manquent, parfois par élimination.',livreur:'Il coche des filtres, et l’application élimine les matériaux à sa place.',telephone:'Il associe des objets à deux listes déjà imprimées, parfois par élimination.'},
 obstacle:{savon:'Une hypothèse serait la bonne réponse à trouver, pas une idée à tester.',mbot:'Tout ce qui est relié par un fil transporterait la même chose.',livreur:'Il existerait un meilleur matériau, valable partout.',telephone:'« Plus moderne » suffirait à expliquer un progrès.'},
 variable:{savon:'Donner deux causes possibles et retirer la photo : il doit choisir le test.',mbot:'Débrancher un composant ou glisser une erreur dans le schéma : il doit raisonner.',livreur:'Faire classer les contraintes avant d’ouvrir l’application : c’est lui qui décide.',telephone:'Faire rédiger le lien, ou ajouter un intrus dans chaque liste : éliminer ne suffit plus.'}
};
/* Diaporama du bilan : versions très courtes, à projeter. */
ATELIER.diapo={
 fini:{savon:'recopie la phrase modèle',mbot:'confond énergie et information',livreur:'dit que son choix ne sacrifie rien',telephone:'explique par « plus moderne »'},
 compris:{savon:'invente le test qui sépare deux causes',mbot:'dit que le capteur prévient et que la carte commande',livreur:'dit ce qu’il accepte de perdre',telephone:'relie l’objet à ce qu’il change dans la vie des gens'},
 test:{savon:'Une lampe solaire en panne : une hypothèse, un test, et ce que l’on verrait si elle était fausse.',mbot:'Une porte de garage, capteur en panne : que peut-elle encore faire ? Que ne sait-elle plus faire ?',livreur:'Une coque de téléphone : quel matériau choisir, et qu’accepte-t-on de perdre ?',telephone:'De la bougie à la DEL : quelle évolution est une rupture ? Qu’a-t-elle changé ?'},
 consigne:{savon:['Suivre la photo du test','Choisir le test qui sépare deux pannes'],mbot:['Compléter le schéma','Prévoir ce que le robot ne sait plus faire sans son capteur'],livreur:['Cocher des filtres','Classer les contraintes, puis choisir et comparer'],telephone:['Placer cinq objets sur une frise','Désigner la rupture et dire ce qu’elle a changé']}
};
