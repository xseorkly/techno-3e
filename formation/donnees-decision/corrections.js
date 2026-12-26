/* Corrections du module. Les textes peuvent contenir du HTML. */
const CORR={
 "seance-1.html": [
  [
   "Exercice 1",
   "374 est un nombre fourni par le convertisseur. Ce n’est pas une température.<div class=\"tableau\"><table><tr><th>Mot</th><th>Ici</th></tr><tr><th>Grandeur physique</th><td>La température de la salle</td></tr><tr><th>Signal</th><td>La tension du capteur, environ 1,21 V</td></tr><tr><th>Donnée</th><td>Le nombre 374</td></tr><tr><th>Information</th><td>« Il fait environ 35 °C : c’est trop chaud. »</td></tr></table></div>",
   "Le capteur transforme la température en tension. Le convertisseur transforme la tension en nombre. Le programme transforme le nombre en information.",
   "Vos élèves confondront souvent la grandeur, le signal et la donnée. Faites nommer les quatre mots sur chaque nouvel exemple.",
   "À quelle étape la température est-elle remplacée par une tension, puis par un nombre ?"
  ],
  [
   "Exercice 2",
   "3,3 V ÷ 1023 ≈ 0,0032 V. Un pas vaut donc environ <b>3,2 mV</b>.",
   "Entre 0 et 1023, il y a 1023 pas. C’est la plus petite variation de tension que la carte peut distinguer.",
   "Un petit pas ne garantit pas une mesure juste : le capteur a lui aussi ses erreurs.",
   "Deux tensions très proches peuvent-elles donner le même nombre ?"
  ],
  [
   "Exercice 3",
   "Oui. Le capteur varie de 2 V pour 100 °C, soit 20 mV par degré. Un pas vaut 3,2 mV. Un pas correspond donc à 3,2 ÷ 20 ≈ <b>0,16 °C</b>. Deux températures plus proches que cela peuvent donner le même nombre.",
   "La température varie de façon continue. Le nombre, lui, avance par pas.",
   "Un affichage avec beaucoup de chiffres après la virgule n’est pas forcément plus juste.",
   "Que se passe-t-il si la température monte de 0,05 °C ?"
  ],
  [
   "Exercice 4",
   "1) Du nombre à la tension : 374 × 3,3 ÷ 1023 ≈ 1,21 V.<br>2) De la tension à la température : (1,21 − 0,50) ÷ 0,020 ≈ <b>35 °C</b>.",
   "On refait le chemin à l’envers : nombre → tension → température.",
   "C’est une estimation. L’arrondi, le pas du convertisseur et la précision du capteur limitent le résultat.",
   "Pouvez-vous écrire le chemin dans les deux sens ?"
  ]
 ],
 "seance-2.html": [
  [
   "Exercice 1",
   "Le programme n’est pas faux : il applique la règle. Mais la mesure varie un peu autour de 28 °C, donc la réponse change à chaque fois.",
   "Le problème vient de l’association de deux choses : une mesure qui varie et un seuil unique.",
   "Vos élèves chercheront d’abord une erreur dans le programme. Faites-les relire les mesures.",
   "Que répond le programme pour 27,9 ? Et pour 28,1 ?"
  ],
  [
   "Exercice 2",
   "On allume à 28 °C et on éteint à 26 °C.<div class=\"diagram\"><svg viewBox=\"0 0 1060 170\" role=\"img\" aria-label=\"Les deux seuils\" font-family=\"Arial,Helvetica,sans-serif\"><defs><marker id=\"m19b\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#2f5d8c\"/></marker><marker id=\"m19r\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#b3164f\"/></marker><marker id=\"m19k\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#14262b\"/></marker><marker id=\"m19t\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#0e6e6b\"/></marker></defs><path d=\"M40,85 L1020,85\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.5\" marker-end=\"url(#m19k)\"/><rect x=\"380\" y=\"60\" width=\"300\" height=\"50\" fill=\"#fff4d6\" stroke=\"#9a6900\" stroke-width=\"2\"/><text x=\"380\" y=\"45\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">26 °C</text><text x=\"680\" y=\"45\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">28 °C</text><text x=\"210\" y=\"135\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\">ventilateur à l’arrêt</text><text x=\"850\" y=\"135\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\">ventilateur en marche</text><text x=\"530\" y=\"91\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">l’état ne change pas</text><text x=\"1000\" y=\"70\" font-size=\"14\" fill=\"#51646a\" text-anchor=\"middle\">température</text></svg></div><div class=\"tableau\"><table><tr><th>Mesure (°C)</th><th>27,9</th><th>28,1</th><th>27,8</th><th>28,2</th><th>27,9</th><th>28,1</th></tr><tr><th>Un seuil</th><td>arrêt</td><td>marche</td><td>arrêt</td><td>marche</td><td>arrêt</td><td>marche</td></tr><tr><th>Deux seuils</th><td>arrêt</td><td>marche</td><td>marche</td><td>marche</td><td>marche</td><td>marche</td></tr></table></div>Un seuil : cinq changements d’état. Deux seuils : un seul.<pre class=\"codebox\">SI température ≥ 28 ALORS\n    ventilateur ← MARCHE\nSINON SI température ≤ 26 ALORS\n    ventilateur ← ARRÊT\nFIN SI</pre>",
   "Entre 26 et 28 °C, le programme ne change rien : le ventilateur garde son état.",
   "Pour l’enseignant : ce fonctionnement s’appelle l’hystérésis. Le mot n’est pas nécessaire en classe.",
   "Que fait le ventilateur si la mesure passe de 28,1 à 27 °C ?"
  ],
  [
   "Exercice 3",
   "Non, pas ici. Les moyennes de trois mesures sont 27,93 ; 28,03 ; 27,97 et 28,07 °C. Elles restent de part et d’autre de 28 °C : le ventilateur change encore d’état à chaque fois.",
   "La moyenne réduit les écarts, mais ne les supprime pas. Elle ajoute aussi un retard : le programme réagit moins vite.",
   "Une moyenne ne corrige pas un capteur mal réglé.",
   "Calculez la moyenne des trois premières mesures. Le ventilateur est-il en marche ou à l’arrêt ?"
  ],
  [
   "Exercice 4",
   "Deux seuils. Le ventilateur démarre dès 28 °C, donc avant la limite de 29 °C, et il ne change plus d’état sans arrêt. Il reste à vérifier par un essai que le ventilateur refroidit assez la salle.",
   "Un délai limiterait le nombre de changements, mais le ventilateur pourrait rester à l’arrêt alors que la salle dépasse 29 °C.",
   "Il n’y a pas de « meilleure solution » sans critère.",
   "Quel critère du cahier des charges votre solution risque-t-elle de ne pas respecter ?"
  ]
 ],
 "seance-3.html": [
  [
   "Exercice 1",
   "9 900 ÷ 10 000 = <b>99 %</b>. Pourtant, ce détecteur ne sert à rien : il ne sonne jamais.",
   "Les situations sans incendie sont très nombreuses. Il suffit de répondre toujours « pas d’incendie » pour obtenir 99 %.",
   "Un taux de réussite élevé rassure trop vite.",
   "Sur les 10 000 situations, combien contiennent vraiment un incendie ?"
  ],
  [
   "Exercice 2",
   "Il manque les 100 incendies. Aucun n’est détecté.",
   "Le taux mélange toutes les réponses. Il ne dit pas lesquelles sont fausses.",
   "Un très bon taux peut cacher une erreur très grave.",
   "Quelle erreur coûte le plus cher : une évacuation pour rien ou un incendie manqué ?"
  ],
  [
   "Exercice 3",
   "<div class=\"tableau\"><table><tr><th>Détecteur A</th><th>Il y a un incendie</th><th>Il n’y en a pas</th></tr><tr><th>L’alarme sonne</th><td>alerte juste : 0</td><td>fausse alerte : 0</td></tr><tr><th>L’alarme ne sonne pas</th><td>incendie manqué : 100</td><td>silence justifié : 9 900</td></tr></table></div>",
   "Chaque situation entre dans une seule case. Le total fait 10 000.",
   "En 3e, on compte des situations. Les formules de statistiques ne sont pas utiles.",
   "Quelle case regardez-vous en premier pour un détecteur d’incendie ?"
  ],
  [
   "Exercice 4",
   "<div class=\"tableau\"><table><tr><th>Détecteur B</th><th>Il y a un incendie</th><th>Il n’y en a pas</th></tr><tr><th>L’alarme sonne</th><td>alerte juste : 90</td><td>fausse alerte : 495</td></tr><tr><th>L’alarme ne sonne pas</th><td>incendie manqué : 10</td><td>silence justifié : 9 405</td></tr></table></div>B donne 90 + 9 405 = 9 495 bonnes réponses, soit environ <b>95 %</b>. Son taux est plus faible que celui de A, mais il détecte 90 incendies sur 100. On choisit B si l’on veut protéger les personnes.",
   "Le critère compte plus que le taux. Une fausse alerte dérange ; un incendie manqué met des vies en danger.",
   "B n’est pas parfait : 495 fausses alertes, c’est beaucoup. Il faut le dire.",
   "Qui doit fixer le nombre de fausses alertes acceptable ?"
  ],
  [
   "Exercice 5",
   "Si on teste B avec les images déjà vues, on mesure sa <b>mémoire</b>. Avec des images nouvelles, on vérifie qu’il reconnaît un feu qu’il n’a jamais vu.",
   "Dans la réalité, chaque incendie est nouveau. Le test doit donc l’être aussi.",
   "Autre risque : si B n’a appris qu’avec des feux de jour, il peut manquer un feu de nuit. On parle alors de <b>biais</b>.",
   "Quelles images faut-il ajouter pour que le détecteur marche aussi la nuit ?"
  ]
 ],
 "seance-4.html": [
  [
   "Exercice 1",
   "Ce sont les personnes qui ont écrit le cahier des charges. Le capteur fournit une information. Le programme applique la règle.",
   "La machine exécute un choix fait par des personnes : quelles informations utiliser, et dans quel cas ouvrir.",
   "Attention à l’expression « la porte a décidé » : elle cache les responsables.",
   "Qui a choisi que la porte s’ouvre en cas d’urgence ?"
  ],
  [
   "Exercice 2",
   "OUVRIR = <b>Urgence OU (Présence ET Badge valide ET Horaire autorisé ET NON Alarme intrusion)</b>",
   "L’urgence est placée seule, devant le OU : elle suffit à ouvrir la porte. Les quatre autres conditions doivent être vraies en même temps.",
   "Vos élèves écriront parfois une règle où l’urgence dépend du badge. Des personnes resteraient alors bloquées.",
   "Une personne sans badge peut-elle sortir en cas d’urgence ?"
  ],
  [
   "Exercice 3",
   "<b>Cas A : la porte reste fermée</b>, car l’horaire n’est pas autorisé. Elle s’ouvre si « horaire autorisé » devient vrai, ou si « urgence » devient vrai.<br><b>Cas B : la porte s’ouvre</b>, car l’urgence est vraie. Les autres informations ne comptent plus.",
   "On vérifie d’abord l’urgence. Si elle est fausse, on vérifie les quatre autres conditions une par une.",
   "« Alarme intrusion » signale une entrée interdite. Ce n’est pas l’alarme incendie, qui correspond ici à l’urgence.",
   "Dans le cas B, que se passe-t-il si l’urgence devient fausse ?"
  ],
  [
   "Exercice 4",
   "On lui donne un cas nouveau, et on lui demande de prévoir le résultat, de l’expliquer, puis de changer une condition.",
   "Expliquer et prévoir demande de comprendre la règle. Recopier une réponse, non.",
   "Réussir aujourd’hui ne prouve pas que l’élève saura refaire demain.",
   "Pouvez-vous inventer un cas où la porte reste fermée à cause d’une seule condition ?"
  ],
  [
   "Groupes A et B",
   "On ne peut pas le savoir aujourd’hui. Il faut proposer aux deux groupes, quelques jours plus tard et sans aide, une porte avec une règle différente.",
   "Le groupe A a suivi une procédure détaillée : sa réussite montre peut-être seulement qu’il a su la suivre.",
   "Le groupe B n’a pas forcément mieux appris : seul l’exercice donné plus tard permet de le dire.",
   "Quelle règle nouvelle donneriez-vous aux deux groupes ?"
  ]
 ]
};
const MIRROR={
 "seance-1.html": "Faites nommer les quatre mots, grandeur, signal, donnée et information, avant d’écrire la moindre formule.",
 "seance-2.html": "La difficulté utile est le seuil qui fait hésiter le ventilateur. N’ajoutez pas en même temps un logiciel inconnu ou un câblage.",
 "seance-3.html": "Faites noter le premier choix avant de donner la répartition des cas. C’est l’écart entre les deux qui fait réfléchir.",
 "seance-4.html": "Faites expliquer la décision, puis changer une seule condition. Vous verrez si la règle est comprise."
};
function renderCorrection(){const root=document.getElementById('correction-root');if(!root)return;const key=location.pathname.split('/').pop();const rows=CORR[key]||[];root.innerHTML=`<section class="section"><div class="card"><span class="kicker">Correction de la séance</span><h2>Comparez votre raisonnement</h2><p>La correction est volontairement détaillée : réponse attendue, justification, point de vigilance et relance possible.</p><details class="corr-acc"><summary style="cursor:pointer;font-weight:700;padding:10px 14px;border:1px solid #d2dede;border-radius:10px;background:#f4f8f8;margin:8px 0">Afficher la correction détaillée</summary><div id="corr-content" class="corr-content open" style="display:block">${rows.map(r=>`<div class="corr-item"><h3>${r[0]}</h3><div><strong>Réponse attendue.</strong><br>${r[1]}</div><p><strong>Pourquoi ?</strong> ${r[2]}</p><div class="watch"><strong>Point de vigilance.</strong> ${r[3]}</div><div class="relance"><strong>Relance possible.</strong> ${r[4]}</div></div>`).join('')}<div class="corr-item"><h3>Retour sur votre scénarisation</h3><p>${MIRROR[key]||''}</p></div></div></details></div></section>`;}
document.addEventListener('DOMContentLoaded',renderCorrection);