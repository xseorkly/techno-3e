/* Corrections propres aux ateliers didactiques (105 min), distinctes de celles des parcours de 8 h.
   rep : réponse ; why : pourquoi ; vig : point de vigilance ; rel : relance. Affichées après saisie du code du formateur. */
window.CORRECTIONS = {
 "reseaux": {
  "lunettes": {
   "obstacle": "L’élève range tout dans une seule idée : « ça ne marche pas, donc il n’y a pas de réseau ». Il confond le réseau local, l’accès à Internet et le Web. Cela se voit quand il propose de changer le câble ou de redémarrer la box, alors que les postes échangent encore des fichiers.",
   "aide": "Première relance : « Qu’est-ce qui fonctionne encore ? Qu’est-ce qui ne fonctionne plus ? »<br>Si cela ne suffit pas : « Comparez les réglages des deux appareils, ligne par ligne. Quel réglage manque ? »",
   "differee": "« Chez vous, le téléphone capte le Wi-Fi de la box et l’imprimante répond, mais aucun site ne s’ouvre. Le Wi-Fi est-il en panne ? Comment le vérifiez-vous ? »",
   "preuve": "L’élève dit que le réseau local fonctionne, puisque l’imprimante répond. Il cherche donc la panne plus loin, dans l’accès à Internet ou dans le DNS, et propose un test, par exemple essayer un autre service ou un autre appareil."
  },
  "parties": [
   {
    "essentiel": "Le poste 2 communique avec ses voisins, mais il ne connaît aucun serveur DNS. Il ne peut donc pas obtenir l’adresse IP du site. Le DNS donne une adresse ; il ne transporte pas la page.",
    "ex": [
     {
      "rep": "<b>Identiques :</b> le réseau (192.168.1) et la passerelle (192.168.1.1).<br><b>Différents :</b> l’adresse IP, 192.168.1.24 et 192.168.1.25, et le DNS : 192.168.1.10 pour le poste 1, non renseigné pour le poste 2.",
      "why": "Une seule de ces deux différences est anormale. Deux appareils d’un même réseau ont toujours des adresses IP différentes. En revanche, sans DNS, le poste 2 ne peut pas retrouver l’adresse d’un site à partir de son nom.",
      "vig": "Vos élèves désigneront souvent l’adresse IP, parce que c’est la première différence visible.",
      "rel": "« Deux postes du même réseau peuvent-ils avoir la même adresse IP ? »"
     },
     {
      "rep": "L’hypothèse 2 : <b>le poste 2 ne connaît aucun serveur DNS</b>, il ne peut pas demander l’adresse IP du site.",
      "why": "Le câble n’est pas débranché, puisque le poste 2 échange des fichiers avec le poste 1. Le site existe, puisqu’il s’ouvre sur le poste 1. Seule l’hypothèse 2 est compatible avec tous les indices.",
      "vig": "Choisir la bonne hypothèse ne suffit pas : la justification doit aussi écarter les deux autres.",
      "rel": "« Quel indice du texte prouve que le câble est branché ? »"
     },
     {
      "rep": "La page <b>peut</b> s’ouvrir : le poste 2 connaît déjà l’adresse à joindre, il n’a plus besoin du DNS.",
      "why": "C’est un bon test. Si le serveur répond quand on utilise son adresse IP, mais pas quand on utilise son nom, le réseau fonctionne et la panne vient de la recherche de l’adresse.",
      "vig": "Dans la réalité, le résultat est souvent moins net. Un même serveur héberge souvent plusieurs sites et ne sait pas lequel envoyer sans le nom. En https, le navigateur affiche aussi un avertissement, car le certificat de sécurité est établi au nom du site.",
      "rel": "« De quel service n’a-t-on plus besoin quand on connaît déjà l’adresse IP ? »"
     },
     {
      "rep": "Une formulation possible : <b>le DNS indique au poste l’adresse IP qui correspond au nom du site.</b>",
      "why": "L’utilisateur saisit un nom, mais les messages voyagent d’une adresse IP à une autre. Il faut donc trouver l’adresse avant d’envoyer la demande.",
      "vig": "Écartez les réponses qui font du DNS un transporteur (« il envoie la page », « il connecte au site »). Une fois l’adresse donnée, il n’intervient plus.",
      "rel": "« Une fois l’adresse connue, le DNS sert-il encore à quelque chose pour cette page ? »"
     },
     {
      "rep": "<b>Non, Internet n’est pas coupé :</b> le message est parti. C’est le Web qui ne répond pas, ou la recherche des adresses des sites.<br><b>Services qui utilisent Internet sans être le Web :</b> courriel, visioconférence, jeu en ligne, DNS. La page Web, elle, est le Web.",
      "why": "Internet transporte les données de nombreux services. Le Web n’est que l’un d’eux.",
      "vig": "Deux nuances utiles. Sur un téléphone, vérifiez que les données mobiles sont coupées : sinon, le message a pu partir sans le Wi-Fi. Et un courriel lu dans un navigateur passe, lui, par le Web.",
      "rel": "« Quel service avez-vous utilisé aujourd’hui sans ouvrir de navigateur ? »"
     },
     {
      "rep": "<b>Internet est</b> un ensemble de réseaux reliés entre eux dans le monde entier.<br><b>Le Web est</b> l’ensemble des pages que l’on consulte avec un navigateur ; il utilise Internet.",
      "why": "Internet est l’infrastructure qui transporte. Le Web est l’un des services transportés.",
      "vig": "Le Wi-Fi n’est ni l’un ni l’autre : il relie seulement l’appareil au réseau du lieu où l’on se trouve.",
      "rel": "« Si le Web disparaissait, que pourrait-on encore faire avec Internet ? »"
     },
     {
      "rep": "<div class=\"tableau\"><table><tr><th>Morceau</th><th>Son nom</th><th>La question à laquelle il répond</th></tr><tr><th><code>https://</code></th><td>Le protocole</td><td>Avec quelles règles échanger ?</td></tr><tr><th><code>www.musee-exemple.fr</code></th><td>Le nom du site</td><td>Quel site ?</td></tr><tr><th><code>/horaires</code></th><td>La page demandée</td><td>Quelle page de ce site ?</td></tr></table></div>",
      "why": "Le navigateur se sert du nom pour trouver le serveur, puis lui demande la page, en suivant les règles du protocole. Avec https, l’échange est chiffré.",
      "vig": "Ne pas confondre l’URL et l’adresse IP. L’URL désigne une page, avec des mots. L’adresse IP désigne un appareil sur le réseau, avec des nombres.",
      "rel": "« Dans https://www.meteo-exemple.fr/vienne/demain, quel est le nom du site ? Quelle est la page demandée ? »"
     },
     {
      "rep": "<b>Le nom du site</b>, www.musee-exemple.fr : sans DNS, le poste 2 ne peut pas trouver l’adresse IP correspondante.",
      "why": "« https:// » indique des règles que le navigateur connaît déjà. « /horaires » ne sert qu’une fois le serveur joint : le poste 2 n’arrive pas jusque-là.",
      "vig": "La réparation consiste à renseigner le DNS du poste 2, ici 192.168.1.10, comme sur le poste 1.",
      "rel": "« Quel réglage faut-il ajouter au poste 2 pour que la page s’ouvre ? »"
     }
    ],
    "tour2": [
     {
      "q": "À quel moment vos élèves risquent-ils de confondre « connexion au réseau », « accès à Internet » et « accès au Web » ?",
      "rep": "Dès la première situation, quand ils lisent « serveur introuvable » : beaucoup concluront que le poste n’est pas connecté, alors qu’il échange des fichiers. Puis à la question 5, parce que « Internet est coupé » est l’expression courante quand une page ne s’ouvre pas."
     },
     {
      "q": "Quelle aide minimale pourriez-vous proposer avant de donner la réponse ?",
      "rep": "Faire dresser deux listes : ce qui fonctionne encore, ce qui ne fonctionne plus. L’élève voit alors que le réseau local n’est pas en cause. On n’apporte le mot « DNS » qu’ensuite, quand il cherche ce qui manque au poste 2."
     }
    ],
    "tour3": []
   },
   {
    "essentiel": "Deux réseaux sont reliés par un routeur : 192.168.10 et 192.168.20. PC3 et le smartphone n’ont pas de passerelle : ils ne peuvent pas échanger avec l’autre réseau. Il faut saisir 192.168.20.1 pour PC3 et 192.168.10.1 pour le smartphone.",
    "ex": [
     {
      "rep": "<b>Premier réseau, 192.168.10 :</b> PC1, PC2 et le smartphone.<br><b>Second réseau, 192.168.20 :</b> PC3 et le serveur Web.<br>À l’intérieur de chaque réseau, les appareils communiquent sans passer par le routeur.",
      "why": "Avec le masque 255.255.255.0, on compare les trois premiers nombres de l’adresse. S’ils sont identiques, les deux appareils sont dans le même réseau.",
      "vig": "« Sans passer par le routeur » ne veut pas dire « directement » : les messages traversent le commutateur et, pour le smartphone, la borne Wi-Fi.",
      "rel": "« Quels nombres comparez-vous pour savoir si deux appareils sont dans le même réseau ? »"
     },
     {
      "rep": "Les <b>trois premiers nombres</b> désignent le réseau, le <b>dernier</b> désigne l’appareil. Pour PC1 : réseau 192.168.10, appareil 21.",
      "why": "Dans ce masque, 255 signale la partie « réseau » et 0 la partie « appareil ».",
      "vig": "C’est vrai pour ce masque, pas pour tous. Vos élèves retiennent vite « toujours les trois premiers nombres » : dites que c’est le masque qui le décide.",
      "rel": "« Dans 192.168.20.50, quelle partie désigne le réseau ? Qu’est-ce qui vous le dit ? »"
     },
     {
      "rep": "La commande <b>ping</b>. Sur PC3, on écrit : <code>ping 192.168.10.21</code>. Ici, l’essai échoue.",
      "why": "La commande envoie un petit message et attend une réponse. Elle utilise l’adresse IP et aucun nom : le DNS ne peut donc pas être en cause.",
      "vig": "Une absence de réponse ne prouve pas que PC1 est en panne : le message ou sa réponse ont pu se perdre en chemin, et certains appareils sont réglés pour ne pas répondre.",
      "rel": "« Quel appareil testeriez-vous d’abord depuis PC3 pour vérifier que PC3 fonctionne ? » (Le serveur Web, 192.168.20.50, qui est dans son réseau.)"
     },
     {
      "rep": "<b>Le routeur.</b> Il a deux adresses, 192.168.10.1 et 192.168.20.1, parce qu’il appartient aux deux réseaux : une adresse dans chacun.",
      "why": "Un appareil ne peut confier ses messages qu’à une adresse de son propre réseau. Le routeur doit donc en avoir une de chaque côté.",
      "vig": "Ne pas confondre avec le commutateur, qui relie les appareils d’un même réseau et ne fait pas passer d’un réseau à l’autre.",
      "rel": "« Quelle adresse du routeur PC1 utilise-t-il ? Et le serveur Web ? »"
     },
     {
      "rep": "Il leur manque <b>la passerelle</b>, c’est-à-dire l’adresse du routeur dans leur propre réseau.<div class=\"tableau\"><table><tr><th>Appareil</th><th>Passerelle à saisir</th></tr><tr><th>Smartphone</th><td>192.168.10.1</td></tr><tr><th>PC3</th><td>192.168.20.1</td></tr></table></div>",
      "why": "Pour joindre un appareil de l’autre réseau, il faut confier le message au routeur. Sans passerelle, l’appareil ne sait pas à qui le confier. Cela explique des pannes partielles : le smartphone joint PC1 mais pas le serveur Web ; PC3 joint le serveur Web mais pas PC1.",
      "vig": "Deux erreurs fréquentes. Donner la même passerelle aux deux appareils : elle doit être dans le réseau de chacun. Croire que PC1 peut joindre PC3 parce que PC1 est bien réglé : la réponse de PC3 ne peut pas revenir.",
      "rel": "« L’appareil à joindre est-il dans le même réseau ? Sinon, à qui faut-il confier le message ? »"
     },
     {
      "rep": "<b>PC1 → commutateur 1 → routeur → commutateur 2 → serveur Web.</b>",
      "why": "Le serveur est dans l’autre réseau : le message passe forcément par le routeur. La réponse suit le chemin inverse.",
      "vig": "Vos élèves oublieront souvent les commutateurs, parce qu’ils n’ont pas d’adresse dans le tableau.",
      "rel": "« Et de PC1 à PC2, quels équipements le message traverse-t-il ? » (Seulement le commutateur 1.)"
     },
     {
      "rep": "Elle oblige à observer, à formuler une hypothèse et à la tester avant de toucher aux réglages. On sait alors <b>pourquoi</b> la réparation fonctionne, et la démarche sert pour d’autres pannes.",
      "why": "Une suite de clics ne répare qu’une seule panne. Modifier sans diagnostic peut aussi en ajouter une seconde.",
      "vig": "Une procédure écrite reste utile pour manipuler le logiciel. Elle ne doit pas trouver la panne à la place de l’élève.",
      "rel": "« Si la panne change demain, que peut-on réutiliser : la suite de clics ou la démarche ? »"
     }
    ],
    "tour2": [
     {
      "q": "Quatre profils d’élèves : l’aide minimale pour chacun.",
      "rep": "<b>A, qui clique partout :</b> avant chaque clic, il annonce ce qu’il s’attend à observer.<br><b>B, qui attend la procédure :</b> donnez-lui les étapes du diagnostic, pas les réglages à saisir.<br><b>C, qui ne sait pas lire le masque :</b> indiquez-lui quelle partie de l’adresse désigne le réseau, puis laissez-le raisonner.<br><b>D, qui réussit sans expliquer :</b> demandez-lui d’expliquer la panne à un camarade, sans montrer l’écran."
     },
     {
      "q": "Quelle question poseriez-vous à D pour vérifier qu’il a compris ?",
      "rep": "Une question sur un cas nouveau. Par exemple : « Une tablette a l’adresse 192.168.20.60 et la passerelle 192.168.10.1. Que peut-elle joindre ? Pourquoi ? » Réponse : seulement les appareils de son réseau, comme PC3 et le serveur Web, car sa passerelle n’appartient pas à ce réseau."
     }
    ],
    "tour3": []
   }
  ]
 },
 "donnees-decision": {
  "lunettes": {
   "obstacle": "L’élève prend le nombre affiché pour la réalité, sans demander d’où il vient. « 374, c’est la température », « le programme est faux », « 99 %, c’est excellent » : c’est la même confiance dans un nombre.",
   "aide": "Première relance : « Ce nombre, qui l’a produit, et à partir de quoi ? »<br>Si cela ne suffit pas, donnez un point d’appui sur l’exercice en cours : « Quelle tension correspond à 374 ? », « Que répond le programme pour 27,9 ? Et pour 28,1 ? », « Sur les 100 incendies, combien sont détectés ? »",
   "differee": "« Un test de dépistage annonce 98 % de réussite pour une maladie qui touche une personne sur 100. Que voulez-vous savoir avant de lui faire confiance ? »",
   "preuve": "L’élève demande combien de malades sont détectés. Il peut ajouter qu’un test qui répondrait toujours « pas malade » aurait 99 % de réussite."
  },
  "parties": [
   {
    "essentiel": "374 est un nombre, pas une température. Il correspond à une tension d’environ 1,21 V, donc à une température d’environ 35 °C. Un pas du convertisseur vaut environ 3,2 mV, soit environ 0,16 °C.",
    "ex": [
     {
      "rep": "374 est un <b>nombre fourni par le convertisseur</b>. Ce n’est pas une température.<div class=\"tableau\"><table><tr><th>Mot</th><th>Dans cette situation</th></tr><tr><th>Grandeur physique</th><td>La température</td></tr><tr><th>Signal</th><td>La tension du capteur, environ 1,21 V</td></tr><tr><th>Donnée</th><td>Le nombre 374</td></tr><tr><th>Information</th><td>« Il fait environ 35 °C. »</td></tr></table></div>",
      "why": "Le capteur transforme la température en tension. Le convertisseur transforme la tension en nombre. Il faut encore un calcul, puis une interprétation, pour revenir à la température.",
      "vig": "374 dépend de la carte autant que de la température : avec un convertisseur sur 12 bits, la même température donnerait un nombre environ quatre fois plus grand.",
      "rel": "« À quelle étape la température devient-elle une tension ? À quelle étape la tension devient-elle un nombre ? »"
     },
     {
      "rep": "3,3 V ÷ 1023 ≈ 0,0032 V. Le pas vaut environ <b>3,2 mV</b>.",
      "why": "De 0 à 1023, il y a 1024 valeurs, mais 1023 intervalles. L’énoncé donne 3,3 V pour 1023 : on divise donc par 1023.",
      "vig": "Certaines documentations divisent par 1024. Le résultat arrondi est le même, 3,2 mV : acceptez les deux si l’élève sait justifier.",
      "rel": "« Entre 0 et 1023, combien de fois faut-il ajouter 1 ? »"
     },
     {
      "rep": "<b>Oui.</b> Le capteur passe de 0,50 V à 2,50 V pour 100 °C : 2 V ÷ 100 = 20 mV par degré. Un pas de 3,2 mV correspond donc à 3,2 ÷ 20 ≈ <b>0,16 °C</b>. Deux températures plus proches que cela peuvent donner le même nombre.",
      "why": "La température varie de façon continue, alors que le nombre avance par pas. Par exemple, 35,35 °C et 35,40 °C donnent toutes les deux 374.",
      "vig": "« Peuvent » et non « donnent toujours » : deux températures très proches peuvent tomber de part et d’autre d’un changement de nombre.",
      "rel": "« Si la température monte de 0,05 °C, le nombre change-t-il à coup sûr ? »"
     },
     {
      "rep": "<b>Du nombre à la tension :</b> 374 × 3,3 ÷ 1023 ≈ 1,21 V.<br><b>De la tension à la température :</b> (1,21 − 0,50) ÷ 0,020 ≈ <b>35 °C</b>.",
      "why": "On refait le chemin à l’envers. À l’aller : température → tension → nombre. Au retour : nombre → tension → température.",
      "vig": "Il faut retirer 0,50 V avant de diviser, car le capteur fournit déjà 0,50 V à 0 °C. Sans cela, on trouve environ 60 °C : c’est une erreur fréquente.",
      "rel": "« Quelle tension le capteur fournit-il à 0 °C ? Qu’en faites-vous dans le calcul ? »"
     }
    ],
    "tour2": [
     {
      "q": "À quel moment un élève hésitera-t-il ? De quelle connaissance aura-t-il besoin pour continuer ?",
      "rep": "À la question 2, au moment de relier le nombre et la tension. Il doit savoir qu’un convertisseur découpe une plage de tension en intervalles égaux. Il hésitera encore à la question 4, à cause des 0,50 V à 0 °C : il doit reconnaître une relation affine, et non une proportionnalité."
     },
     {
      "q": "Qu’est-ce qui rendrait la tâche inutilement lourde pour un élève de 3e ?",
      "rep": "Calculer avec les puissances de 2, travailler en binaire, enchaîner les conversions entre volts et millivolts sans aide, ou devoir câbler et programmer en même temps. L’idée à apprendre est que le nombre lu n’est pas la grandeur mesurée. On peut donner le pas et garder le raisonnement."
     }
    ],
    "tour3": [
     {
      "q": "Quelle situation-problème proposeriez-vous avant toute formule ?",
      "rep": "Une carte affiche 374 dans une salle où le thermomètre indique 35 °C. « La carte est-elle en panne ? » L’écart suffit à lancer la recherche, sans aucun calcul."
     },
     {
      "q": "Quelle information cacheriez-vous volontairement au départ ?",
      "rep": "Les caractéristiques du capteur : 0,50 V à 0 °C et 2,50 V à 100 °C. Les élèves découvrent qu’ils ne peuvent pas revenir à la température sans elles, et les demandent. Vous les donnez à ce moment-là."
     },
     {
      "q": "À quel moment institutionnaliseriez-vous « grandeur / signal / donnée / information » ?",
      "rep": "Après la mise en commun, quand les élèves ont décrit les étapes avec leurs mots. On place alors les quatre mots sur leur propre schéma, puis on les fait réutiliser aussitôt sur un autre capteur."
     },
     {
      "q": "Comment vérifieriez-vous la compréhension sur un cas nouveau ?",
      "rep": "Avec un autre capteur et sans refaire le même calcul : « Un capteur de lumière affiche 812. Que peut-on dire ? Que manque-t-il pour conclure ? » L’élève qui a compris répond que 812 est une donnée, et demande à quoi elle correspond."
     }
    ]
   },
   {
    "essentiel": "Le programme applique la règle : c’est la mesure qui varie autour d’un seuil unique. Avec deux seuils, par exemple 28 °C et 26 °C, on passe de cinq changements d’état à un seul. Une moyenne de trois mesures ne suffit pas ici.",
    "ex": [
     {
      "rep": "<b>Non, le programme n’est pas faux :</b> il fait exactement ce qui est écrit. La mesure passe sans cesse d’un côté à l’autre de 28 °C, donc la commande change à chaque mesure.",
      "why": "Le problème vient de la rencontre de deux choses : une mesure qui varie un peu et un seuil unique. Il se situe dans le choix de la règle, pas dans une erreur de programmation.",
      "vig": "Vos élèves chercheront d’abord une faute dans le programme, ou accuseront le capteur. Faites-leur appliquer la règle, mesure par mesure.",
      "rel": "« Que répond le programme pour 27,9 ? Et pour 28,1 ? »"
     },
     {
      "rep": "Par exemple, on allume à 28 °C ou plus, et on n’éteint qu’à 26 °C ou moins. Au départ, le ventilateur est à l’arrêt.<div class=\"diagram\"><svg viewBox=\"0 0 1060 170\" role=\"img\" aria-label=\"Les deux seuils\" font-family=\"Arial,Helvetica,sans-serif\"><defs><marker id=\"c0m19b\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#2f5d8c\"/></marker><marker id=\"c0m19r\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#b3164f\"/></marker><marker id=\"c0m19k\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#14262b\"/></marker><marker id=\"c0m19t\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#0e6e6b\"/></marker></defs><path d=\"M40,85 L1020,85\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.5\" marker-end=\"url(#c0m19k)\"/><rect x=\"380\" y=\"60\" width=\"300\" height=\"50\" fill=\"#fff4d6\" stroke=\"#9a6900\" stroke-width=\"2\"/><text x=\"380\" y=\"45\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">26 °C</text><text x=\"680\" y=\"45\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">28 °C</text><text x=\"210\" y=\"135\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\">ventilateur à l’arrêt</text><text x=\"850\" y=\"135\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\">ventilateur en marche</text><text x=\"530\" y=\"91\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">l’état ne change pas</text><text x=\"1000\" y=\"70\" font-size=\"14\" fill=\"#51646a\" text-anchor=\"middle\">température</text></svg></div><div class=\"tableau\"><table><tr><th>Mesure (°C)</th><th>27,9</th><th>28,1</th><th>27,8</th><th>28,2</th><th>27,9</th><th>28,1</th></tr><tr><th>Un seuil</th><td>arrêt</td><td>marche</td><td>arrêt</td><td>marche</td><td>arrêt</td><td>marche</td></tr><tr><th>Deux seuils</th><td>arrêt</td><td>marche</td><td>marche</td><td>marche</td><td>marche</td><td>marche</td></tr></table></div><b>Un seuil : cinq changements d’état. Deux seuils : un seul.</b><pre class=\"codebox\">SI température ≥ 28 ALORS\n    ventilateur ← MARCHE\nSINON SI température ≤ 26 ALORS\n    ventilateur ← ARRÊT\nFIN SI</pre>",
      "why": "Entre 26 et 28 °C, le programme ne donne aucun ordre : le ventilateur garde son état.",
      "vig": "26 °C est un choix, pas la seule bonne réponse. D’autres seuils conviennent si celui de l’arrêt est nettement sous les variations de la mesure et si celui de la marche reste sous 29 °C. Pour l’enseignant, ce fonctionnement s’appelle l’hystérésis.",
      "rel": "« Que fait le ventilateur si la mesure passe de 28,1 à 27 °C ? »"
     },
     {
      "rep": "<b>Non, pas avec ces mesures.</b><div class=\"tableau\"><table><tr><th>Trois dernières mesures</th><th>Moyenne</th><th>Ventilateur</th></tr><tr><th>27,9 ; 28,1 ; 27,8</th><td>27,93 °C</td><td>arrêt</td></tr><tr><th>28,1 ; 27,8 ; 28,2</th><td>28,03 °C</td><td>marche</td></tr><tr><th>27,8 ; 28,2 ; 27,9</th><td>27,97 °C</td><td>arrêt</td></tr><tr><th>28,2 ; 27,9 ; 28,1</th><td>28,07 °C</td><td>marche</td></tr></table></div>",
      "why": "La moyenne réduit les écarts, mais les résultats restent de part et d’autre de 28 °C : la commande change encore à chaque calcul.",
      "vig": "Une moyenne retarde aussi la réaction, puisqu’elle tient compte de mesures passées. Et elle ne corrige pas un capteur mal réglé.",
      "rel": "« La moyenne supprime-t-elle les variations, ou les rend-elle seulement plus petites ? »"
     },
     {
      "rep": "<b>Deux seuils</b>, avec un essai pour vérifier.<div class=\"tableau\"><table><tr><th>Solution</th><th>Salle à 29 °C au plus</th><th>4 changements par heure au plus</th></tr><tr><th>Deux seuils (28 et 26 °C)</th><td>Le ventilateur démarre avant la limite</td><td>Beaucoup moins de changements ; le nombre exact se mesure</td></tr><tr><th>Moyenne de trois mesures</th><td>Réaction un peu retardée</td><td>Non : les changements continuent</td></tr><tr><th>Délai minimal de 15 minutes</th><td>Risque : le ventilateur peut rester à l’arrêt alors que la salle chauffe</td><td>Oui, garanti (60 ÷ 15 = 4)</td></tr></table></div>",
      "why": "On choisit en regardant les deux critères ensemble. Les deux seuils font démarrer le ventilateur au bon moment et suppriment les changements dus aux petites variations.",
      "vig": "Rien n’est prouvé sans essai : il faut vérifier que le ventilateur suffit à garder la salle sous 29 °C, et compter les changements pendant une heure. Une réponse qui associe deux seuils et un délai court est également recevable si elle est justifiée.",
      "rel": "« Quel critère du cahier des charges votre solution risque-t-elle de ne pas respecter ? »"
     }
    ],
    "tour2": [
     {
      "q": "Quelle difficulté poussera vos élèves à chercher une autre solution ?",
      "rep": "Constater que le programme est juste et que le résultat ne convient pas. Tant qu’ils cherchent une faute de programmation, ils n’avancent pas : c’est ce qui les oblige à remettre en cause la règle elle-même."
     },
     {
      "q": "Quelle aide minimale aurait permis à un élève bloqué de repartir ?",
      "rep": "« Le ventilateur doit-il s’éteindre exactement à la température où il s’est allumé ? » La question ouvre la piste d’un second seuil sans la donner."
     },
     {
      "q": "Si vous ajoutiez en même temps un logiciel inconnu, un câblage complexe et des calculs, que se passerait-il ?",
      "rep": "L’élève consacrerait son attention à l’outil et au montage. Il n’en resterait plus pour l’idée à apprendre, et un échec ne dirait pas d’où il vient. Mieux vaut travailler d’abord sur la liste de mesures, puis passer à la carte."
     }
    ],
    "tour3": [
     {
      "q": "Quelle erreur souhaitez-vous volontairement faire apparaître ?",
      "rep": "« Le programme est faux. » Elle amène les élèves à appliquer la règle pas à pas et à découvrir que le programme obéit."
     },
     {
      "q": "Qu’allez-vous donner immédiatement ? Qu’allez-vous laisser à construire ?",
      "rep": "À donner : le programme, les six mesures et le cahier des charges. À construire : l’explication du phénomène, l’idée d’un second seuil et le choix de sa valeur."
     },
     {
      "q": "À quel signe saurez-vous qu’un élève comprend et ne suit pas seulement une recette ?",
      "rep": "Il prévoit l’état du ventilateur à 27 °C en demandant d’abord s’il était en marche ou à l’arrêt. Il peut aussi transposer l’idée à un autre système, comme un éclairage qui s’allume à la tombée du jour."
     }
    ]
   },
   {
    "essentiel": "Le détecteur A obtient 99 % de réussite sans détecter aucun incendie. Le détecteur B n’obtient qu’environ 95 %, mais il en détecte 90 sur 100. Le taux global ne dit pas quelle erreur est commise.",
    "prealable": "<b>Votre premier choix :</b> il n’y a pas de bonne réponse à ce stade. Beaucoup répondent « oui, je l’installe », parce que 99 % rassure. Une réponse prudente demande : « 99 % de quoi ? Quelles erreurs restent ? » Gardez ce choix, il sert à mesurer le chemin parcouru.",
    "ex": [
     {
      "rep": "9 900 ÷ 10 000 = <b>99 %</b>. Le calcul est exact, mais ce détecteur ne sert à rien : <b>il ne sonne jamais</b>.",
      "why": "Les situations sans incendie sont très nombreuses. Répondre toujours « pas d’incendie » suffit donc à obtenir 99 %.",
      "vig": "Le taux annoncé n’est pas un mensonge : c’est un nombre juste qui répond à une autre question que la nôtre.",
      "rel": "« Sur les 10 000 situations, combien contiennent vraiment un incendie ? »"
     },
     {
      "rep": "<b>Les 100 incendies sont tous manqués.</b>",
      "why": "Le taux de réussite mélange toutes les réponses. Il ne dit ni combien d’erreurs concernent les incendies, ni ce qu’elles coûtent.",
      "vig": "1 % d’erreur paraît peu. Ici, ce 1 % contient tout ce que le détecteur devait trouver.",
      "rel": "« Où se trouvent les 1 % d’erreurs ? »"
     },
     {
      "rep": "<div class=\"tableau\"><table><tr><th>Détecteur A</th><th>Il y a un incendie</th><th>Il n’y en a pas</th></tr><tr><th>L’alarme sonne</th><td>alerte juste : 0</td><td>fausse alerte : 0</td></tr><tr><th>L’alarme ne sonne pas</th><td>incendie manqué : 100</td><td>silence justifié : 9 900</td></tr></table></div>",
      "why": "Chaque situation entre dans une seule case. Les colonnes donnent 100 et 9 900, et le total fait bien 10 000.",
      "vig": "En 3e, on compte des situations, sans formule de statistiques. Faites vérifier le total : c’est un bon moyen de repérer une erreur.",
      "rel": "« Pour un détecteur d’incendie, quelle case regardez-vous en premier ? »"
     },
     {
      "rep": "<div class=\"tableau\"><table><tr><th>Détecteur B</th><th>Il y a un incendie</th><th>Il n’y en a pas</th></tr><tr><th>L’alarme sonne</th><td>alerte juste : 90</td><td>fausse alerte : 495</td></tr><tr><th>L’alarme ne sonne pas</th><td>incendie manqué : 10</td><td>silence justifié : 9 405</td></tr></table></div>90 + 9 405 = 9 495 bonnes réponses sur 10 000, soit environ <b>95 %</b>. On choisit <b>B</b> si le critère est la protection des personnes : il détecte 90 incendies sur 100, A n’en détecte aucun.",
      "why": "On compare ce que coûte chaque erreur : une fausse alerte provoque une évacuation inutile, un incendie manqué met des vies en danger.",
      "vig": "B n’est pas parfait. Sur 585 alertes, 495 sont fausses, soit environ 85 %. À force d’alertes inutiles, plus personne ne réagit : ce point doit être discuté.",
      "rel": "« Qui doit fixer le nombre de fausses alertes acceptable : le programme, le fabricant ou le collège ? »"
     },
     {
      "rep": "Avec les images déjà vues, on mesurerait surtout sa <b>mémoire</b>. Avec des images nouvelles, on vérifie qu’il sait reconnaître un feu qu’il n’a jamais vu.",
      "why": "Dans la réalité, chaque incendie est nouveau. Le test doit donc l’être aussi.",
      "vig": "Des images nouvelles ne suffisent pas si elles se ressemblent toutes. Un détecteur entraîné seulement avec des feux de jour risque de manquer un feu de nuit : on parle de biais.",
      "rel": "« Quelles images faut-il ajouter pour vérifier que le détecteur fonctionne aussi la nuit ? »"
     }
    ],
    "tour2": [
     {
      "q": "Que répondront vos élèves en voyant « 99 % », avant de connaître la répartition des cas ?",
      "rep": "La plupart diront que c’est excellent, par comparaison avec une note : 99 sur 100. Certains demanderont ce qui se passe dans le 1 % restant : appuyez-vous sur eux pour la suite."
     },
     {
      "q": "Comment faire apparaître ce réflexe sans les mettre en défaut ?",
      "rep": "Faites écrire le premier choix individuellement, sans le faire lire à voix haute. Annoncez que beaucoup d’adultes répondent la même chose. Après la révélation, demandez « Qu’est-ce qui vous a fait changer d’avis ? » plutôt que « Qui s’est trompé ? »"
     }
    ],
    "tour3": [
     {
      "q": "À quel moment révéleriez-vous la répartition 9 900 / 100 ? Pourquoi pas dès le début ?",
      "rep": "Après que chacun a écrit son choix et sa raison. Donnée dès le début, elle ôte la surprise : l’élève fait un calcul, mais ne découvre pas que le taux l’avait convaincu à tort."
     },
     {
      "q": "Quelle question de transfert proposeriez-vous avec un autre contexte ?",
      "rep": "Contrôle qualité : « Sur 1 000 pièces, 10 sont défectueuses. Une machine déclare toutes les pièces bonnes. Quel est son taux de réussite ? L’achèteriez-vous ? » Réponse : 99 %, et non, elle ne repère aucune pièce défectueuse."
     },
     {
      "q": "Comment éviter de transformer la séance en cours de statistiques ?",
      "rep": "Raisonner sur des nombres de situations, pas sur des formules. Limiter les pourcentages au taux de réussite. Garder comme question centrale : « Quelle erreur est la plus grave ? »"
     }
    ]
   }
  ]
 },
 "visseuse-sysml": {
  "lunettes": {
   "obstacle": "L’élève nomme les pièces quand on lui demande une fonction : « la visseuse, c’est un moteur et une batterie ». L’objet est familier, il pense donc déjà savoir l’expliquer.",
   "aide": "Première relance : « Si je remplace le moteur par une autre solution, votre phrase reste-t-elle vraie ? »<br>Si cela ne suffit pas : « Dites ce que l’objet permet de faire, sans nommer aucune pièce. »",
   "differee": "« Pour un sèche-cheveux, classez : “sortir les cheveux secs sans attendre”, “le sèche-cheveux permet de sécher les cheveux”, “chauffer l’air et le mettre en mouvement”, “une résistance et un ventilateur”. »",
   "preuve": "L’élève répond, dans l’ordre : besoin, fonction d’usage, fonction technique, solution technique. Il justifie avec le test du remplacement, sans réciter les définitions."
  },
  "parties": [
   {
    "essentiel": "A est un besoin, B la fonction d’usage, C une fonction technique, D une solution technique. Les deux services à trouver sont dévisser et recharger la batterie.",
    "ex": [
     {
      "rep": "<div class=\"tableau\"><table><tr><th>Affirmation</th><th>Classement</th><th>Pourquoi</th></tr><tr><th>A</th><td><b>Besoin</b></td><td>Elle parle d’une personne et de son problème.</td></tr><tr><th>B</th><td><b>Fonction d’usage</b></td><td>Elle dit le service rendu par l’objet.</td></tr><tr><th>C</th><td><b>Fonction technique</b></td><td>Elle dit ce qui se passe à l’intérieur pour rendre ce service.</td></tr><tr><th>D</th><td><b>Solution technique</b></td><td>Elle nomme les pièces choisies.</td></tr></table></div>",
      "why": "Faites le test du remplacement. Avec une visseuse pneumatique, qui fonctionne à l’air comprimé, A et B restent vraies. C et D deviennent fausses.",
      "vig": "Vos élèves confondront surtout B et C. B se comprend sans ouvrir l’objet ; C oblige à regarder à l’intérieur.",
      "rel": "« Cette phrase dit-elle pourquoi l’objet existe, ce qu’il permet de faire, ou comment il le fait ? »"
     },
     {
      "rep": "Une formulation possible : <b>« Une personne doit serrer ou desserrer de nombreuses vis, sans se fatiguer et loin d’une prise. »</b>",
      "why": "La phrase dit qui a le besoin, ce qu’il faut faire et dans quelles conditions. Elle ne dit pas comment.",
      "vig": "Relisez votre phrase : « batterie », « moteur », « électrique » ou « mandrin » sont déjà des solutions. « Sans fil » est à discuter ; « loin d’une prise » exprime mieux le besoin.",
      "rel": "« Votre phrase reste-t-elle vraie si l’on invente demain une autre visseuse, très différente ? »"
     },
     {
      "rep": "Par exemple : <b>l’utilisateur, l’embout, la vis, les pièces à assembler, le chargeur</b> branché au secteur.",
      "why": "La limite est fixée par l’énoncé : la batterie et le mandrin sont à l’intérieur, l’embout et la vis à l’extérieur. Avec une autre limite, la liste changerait : il faut toujours l’annoncer.",
      "vig": "Seul l’embout touche la visseuse ; la vis et les pièces reçoivent son action par son intermédiaire. On peut ajouter l’air ambiant, pour la poussière et la température. Une norme n’échange rien avec la visseuse : c’est une contrainte.",
      "rel": "« Qu’est-ce que cet élément donne à la visseuse, ou reçoit d’elle ? »"
     },
     {
      "rep": "Un diagramme complété possible :<div class=\"diagram\"><svg viewBox=\"0 0 940 400\" role=\"img\" aria-label=\"Diagramme de contexte corrigé\" font-family=\"Arial,Helvetica,sans-serif\"><defs><marker id=\"c1m1b\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#2f5d8c\"/></marker><marker id=\"c1m1r\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#b3164f\"/></marker><marker id=\"c1m1k\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#14262b\"/></marker><marker id=\"c1m1t\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#0e6e6b\"/></marker></defs><path d=\"M235,75 L375,165\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><path d=\"M705,75 L565,165\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><path d=\"M235,325 L375,235\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><path d=\"M705,325 L565,235\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><rect x=\"355\" y=\"145\" width=\"230\" height=\"110\" rx=\"8\" fill=\"#e2efee\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"470.0\" y=\"183.3\" font-size=\"18\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Visseuse sans fil</text><text x=\"470.0\" y=\"205.8\" font-size=\"16.5\" fill=\"#51646a\" text-anchor=\"middle\">système étudié</text><text x=\"470.0\" y=\"228.3\" font-size=\"16.5\" fill=\"#51646a\" text-anchor=\"middle\">(batterie comprise)</text><rect x=\"35\" y=\"40\" width=\"200\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"135.0\" y=\"80.5\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\">Utilisateur</text><rect x=\"705\" y=\"40\" width=\"200\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"805.0\" y=\"80.5\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\">Embout et vis</text><rect x=\"35\" y=\"290\" width=\"200\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"135.0\" y=\"319.9\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\">Chargeur</text><text x=\"135.0\" y=\"341.1\" font-size=\"15.5\" fill=\"#51646a\" text-anchor=\"middle\">branché au secteur</text><rect x=\"705\" y=\"290\" width=\"200\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"805.0\" y=\"330.5\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\">Pièces à assembler</text><text x=\"262\" y=\"28\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"start\">appui, choix du sens, réglage</text><text x=\"262\" y=\"46\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"start\">du couple / effort et bruit ressentis</text><text x=\"690\" y=\"132\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#fff\" stroke-width=\"5\" stroke-linejoin=\"round\">rotation et couple</text><text x=\"275\" y=\"322\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"start\">énergie électrique (recharge)</text><text x=\"690\" y=\"275\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#fff\" stroke-width=\"5\" stroke-linejoin=\"round\">appui, maintien</text></svg></div>",
      "why": "On décrit la visseuse de l’extérieur : avec quoi elle échange, et ce qui est échangé. Les trois « ? » sont le chargeur, l’embout avec la vis, et les pièces à assembler. Leur position n’a pas d’importance.",
      "vig": "Aucune pièce interne ne doit apparaître. Chaque trait porte un échange : un trait sans mot n’apprend rien. Pour l’enseignant : ce diagramme de contexte est un usage courant en classe, il ne figure pas parmi les neuf diagrammes officiels de SysML.",
      "rel": "« Que transporte ce trait : une action, de l’énergie, une rotation, une information ? »"
     },
     {
      "rep": "<b>Dévisser</b> et <b>recharger la batterie</b>.<div class=\"diagram\"><svg viewBox=\"0 0 940 400\" role=\"img\" aria-label=\"Diagramme des cas d’utilisation corrigé\" font-family=\"Arial,Helvetica,sans-serif\"><defs><marker id=\"c2m2b\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#2f5d8c\"/></marker><marker id=\"c2m2r\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#b3164f\"/></marker><marker id=\"c2m2k\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#14262b\"/></marker><marker id=\"c2m2t\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#0e6e6b\"/></marker></defs><rect x=\"230\" y=\"25\" width=\"480\" height=\"350\" rx=\"8\" fill=\"#fafcfd\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"470.0\" y=\"204.9\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\"></text><text x=\"470\" y=\"55\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Visseuse sans fil</text><g stroke=\"#14262b\" stroke-width=\"2.4\" fill=\"none\"><circle cx=\"95\" cy=\"130\" r=\"20\"/><path d=\"M95,150 v55 M63,168 h64 M95,205 l-24,42 M95,205 l24,42\"/></g><text x=\"95\" y=\"272\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\">Utilisateur</text><g stroke=\"#14262b\" stroke-width=\"2.4\" fill=\"none\"><circle cx=\"845\" cy=\"205\" r=\"20\"/><path d=\"M845,225 v55 M813,243 h64 M845,280 l-24,42 M845,280 l24,42\"/></g><text x=\"845\" y=\"347\" font-size=\"16\" fill=\"#14262b\" text-anchor=\"middle\">Chargeur</text><text x=\"845\" y=\"365\" font-size=\"13\" fill=\"#51646a\" text-anchor=\"middle\">(acteur secondaire)</text><path d=\"M127,168 L342,115\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><path d=\"M127,168 L342,210\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><path d=\"M127,168 L342,305\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><path d=\"M813,243 L598,305\" fill=\"none\" stroke=\"#14262b\" stroke-width=\"2.2\"/><ellipse cx=\"470\" cy=\"110\" rx=\"130\" ry=\"36\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"470\" y=\"116\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\">Visser</text><ellipse cx=\"470\" cy=\"207\" rx=\"130\" ry=\"36\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"470\" y=\"213\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\">Dévisser</text><ellipse cx=\"470\" cy=\"305\" rx=\"130\" ry=\"36\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"470\" y=\"311\" font-size=\"17\" fill=\"#14262b\" text-anchor=\"middle\">Recharger la batterie</text></svg></div>",
      "why": "Un cas d’utilisation est un service complet que l’utilisateur veut obtenir. Le chargeur participe à la recharge : on l’appelle un acteur secondaire.",
      "vig": "« Changer l’embout » est une étape pour bien visser, pas un service. « Stocker l’énergie » est une fonction technique, que l’utilisateur ne demande pas. « Percer » est recevable seulement si l’on étudie une perceuse-visseuse.",
      "rel": "« Un utilisateur dirait-il : “Je veux…” devant ce que vous avez écrit ? »"
     },
     {
      "rep": "Par exemple :<br><b>Services :</b> « visser », « dévisser », « recharger la batterie ».<br><b>Déjà des solutions :</b> « utiliser un moteur », « avoir un réducteur », « contenir une batterie au lithium ».",
      "why": "Un service se dit avec un verbe et du point de vue de l’utilisateur. Une solution nomme une pièce ou une technologie.",
      "vig": "« Recharger la batterie » nomme une pièce et reste pourtant un service : l’utilisateur doit pouvoir le faire. Le test porte sur ce que veut l’utilisateur, pas sur la présence d’un nom de pièce.",
      "rel": "« Pourrait-on répondre à la même attente avec une autre solution technique ? »"
     }
    ],
    "tour2": [
     {
      "q": "Que citeront vos élèves en premier : le service rendu ou les composants ? Pourquoi ?",
      "rep": "Les composants, parce qu’ils sont visibles et qu’ils connaissent déjà leurs noms. Le service leur semble trop évident pour être dit. Citer des pièces leur donne aussi le sentiment d’une réponse plus technique."
     },
     {
      "q": "Quelle question simple utiliseriez-vous pour les empêcher de confondre fonction et solution ?",
      "rep": "« Si je change cette pièce, l’objet rend-il toujours le même service ? » Si la réponse est oui, la pièce est une solution. La question se réutilise sur n’importe quel objet."
     }
    ],
    "tour3": [
     {
      "q": "Vous disposez de 20 minutes pour faire émerger la distinction fonction / solution. Que montrez-vous d’abord ? Que cachez-vous ? Quelle erreur souhaitez-vous faire apparaître ?",
      "rep": "<b>Montrer d’abord</b> deux objets qui rendent le même service avec des solutions différentes, par exemple un tournevis et une visseuse.<br><b>Cacher</b> les mots « fonction » et « solution », et l’intérieur de la visseuse.<br><b>Faire apparaître</b> la réponse « la fonction, c’est faire tourner un moteur » : le tournevis, sans moteur, la met en défaut.<br><b>Terminer</b> en nommant les deux idées, puis en les réutilisant aussitôt sur un troisième objet."
     }
    ]
   },
   {
    "essentiel": "Énergie : batterie, variateur, moteur, réducteur, limiteur de couple, mandrin. Information : gâchette et sélecteur de sens, carte de commande, ordre au variateur. Le bloc retiré est le sélecteur de sens.",
    "ex": [
     {
      "rep": "<div class=\"tableau\"><table><tr><th>Repère</th><th>Pièce</th><th>Fonction</th></tr><tr><th>A</th><td>Carte de commande et variateur</td><td>Traiter la consigne et distribuer l’énergie</td></tr><tr><th>B</th><td>Limiteur de couple</td><td>Limiter le couple</td></tr><tr><th>C</th><td>Sélecteur de sens</td><td>Acquérir le sens voulu</td></tr><tr><th>D</th><td>Moteur</td><td>Convertir l’énergie</td></tr><tr><th>E</th><td>Gâchette</td><td>Acquérir la vitesse voulue</td></tr><tr><th>F</th><td>Mandrin</td><td>Transmettre la rotation à l’embout</td></tr><tr><th>G</th><td>Réducteur</td><td>Adapter la vitesse et le couple</td></tr><tr><th>H</th><td>Batterie</td><td>Stocker l’énergie</td></tr></table></div>",
      "why": "Sur l’axe, on suit l’énergie du moteur vers la vis : D, G, B, F. Dans la poignée se trouvent ce que l’on commande, C et E, et ce qui traite la consigne, A.",
      "vig": "Le repère A regroupe deux éléments, que les diagrammes suivants séparent : la carte de commande, qui traite l’information, et le variateur, qui distribue l’énergie.",
      "rel": "« Si cette pièce disparaît, quelle fonction n’est plus assurée ? »"
     },
     {
      "rep": "<div class=\"tableau\"><table><tr><th>Étape</th><th>L’énergie</th><th>La vitesse et le couple</th></tr><tr><th>Batterie</th><td>Stockée sous forme chimique, fournie sous forme électrique</td><td>Pas encore de rotation</td></tr><tr><th>Variateur</th><td>Reste électrique, fournie en quantité plus ou moins grande</td><td>Pas encore de rotation</td></tr><tr><th>Moteur</th><td><b>Électrique → mécanique</b></td><td>Vitesse élevée, couple faible</td></tr><tr><th>Réducteur</th><td>Reste mécanique</td><td><b>Vitesse diminuée, couple augmenté</b></td></tr><tr><th>Limiteur de couple</th><td>Reste mécanique</td><td>Inchangés, tant que le couple réglé n’est pas atteint ; ensuite, il débraye</td></tr><tr><th>Mandrin</th><td>Reste mécanique</td><td>Inchangés : il entraîne l’embout, donc la vis</td></tr></table></div>",
      "why": "Le moteur tourne vite avec un couple faible, alors que la vis demande l’inverse. Le réducteur fait cette adaptation.",
      "vig": "Le réducteur ne crée pas d’énergie : ce que l’on gagne en couple, on le perd en vitesse. Une petite partie de l’énergie est perdue en chaleur à chaque étape.",
      "rel": "« À quel endroit l’énergie change-t-elle de forme après la batterie ? »"
     },
     {
      "rep": "L’utilisateur appuie sur la <b>gâchette</b> (vitesse voulue) et place le <b>sélecteur</b> (sens voulu) : ces deux pièces acquièrent la consigne. La <b>carte de commande</b> la traite. Elle envoie un ordre au <b>variateur</b>, qui règle l’énergie fournie au moteur.",
      "why": "L’information ne fait pas tourner la vis : elle décide de la façon dont l’énergie est distribuée. Les deux chaînes se rejoignent au variateur.",
      "vig": "La gâchette donne la vitesse voulue, pas le sens. Vos élèves oublieront souvent le sélecteur : c’est justement le bloc retiré à la question 5.",
      "rel": "« Quelle information change quand vous appuyez davantage sur la gâchette ? »"
     },
     {
      "rep": "<b>Il apprend</b> de quoi la visseuse est composée : neuf blocs, dont plusieurs sont invisibles sur la photo.<br><b>Il n’apprend pas</b> comment ces blocs sont reliés, ni ce qui circule entre eux.",
      "why": "Le losange plein se lit « est composé de ». Pour savoir ce qui circule, il faut le diagramme de blocs internes.",
      "vig": "Un bloc n’est pas toujours une seule pièce : le réducteur contient plusieurs engrenages. Et l’ordre des blocs, de gauche à droite, n’indique pas un trajet.",
      "rel": "« Avec ce seul diagramme, pouvez-vous dire quel bloc alimente le moteur ? »"
     },
     {
      "rep": "Il manque le <b>sélecteur de sens</b>. Le service « dévisser », trouvé dans la partie 1, n’est plus possible : il exige deux sens de rotation. On ajoute le bloc à côté de la gâchette ; il envoie l’information « sens voulu » à la carte de commande.<div class=\"diagram\"><svg viewBox=\"0 0 1180 430\" role=\"img\" aria-label=\"Diagramme de blocs internes corrigé\" font-family=\"Arial,Helvetica,sans-serif\"><defs><marker id=\"c3m5b\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#2f5d8c\"/></marker><marker id=\"c3m5r\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#b3164f\"/></marker><marker id=\"c3m5k\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#14262b\"/></marker><marker id=\"c3m5t\" markerUnits=\"userSpaceOnUse\" markerWidth=\"13\" markerHeight=\"12\" refX=\"12\" refY=\"6\" orient=\"auto\"><path d=\"M0,1 L12,6 L0,11 z\" fill=\"#0e6e6b\"/></marker></defs><rect x=\"150\" y=\"20\" width=\"870\" height=\"390\" rx=\"8\" fill=\"#fafcfd\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"585.0\" y=\"219.9\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\"></text><text x=\"165\" y=\"45\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"start\" font-weight=\"700\">Blocs internes de la visseuse sans fil</text><rect x=\"165\" y=\"280\" width=\"122\" height=\"78\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"226.0\" y=\"314.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Batterie</text><text x=\"226.0\" y=\"333.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">stocker</text><rect x=\"309\" y=\"280\" width=\"122\" height=\"78\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"370.0\" y=\"314.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Variateur</text><text x=\"370.0\" y=\"333.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">distribuer</text><rect x=\"453\" y=\"280\" width=\"122\" height=\"78\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"514.0\" y=\"314.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Moteur</text><text x=\"514.0\" y=\"333.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">convertir</text><rect x=\"597\" y=\"280\" width=\"122\" height=\"78\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"658.0\" y=\"314.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Réducteur</text><text x=\"658.0\" y=\"333.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">transmettre</text><rect x=\"741\" y=\"280\" width=\"122\" height=\"78\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"802.0\" y=\"314.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Limiteur</text><text x=\"802.0\" y=\"333.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">limiter</text><rect x=\"885\" y=\"280\" width=\"122\" height=\"78\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"946.0\" y=\"314.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Mandrin</text><text x=\"946.0\" y=\"333.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">transmettre</text><path d=\"M287,319 L308,319\" fill=\"none\" stroke=\"#2f5d8c\" stroke-width=\"3.4\" marker-end=\"url(#c3m5b)\"/><path d=\"M431,319 L452,319\" fill=\"none\" stroke=\"#2f5d8c\" stroke-width=\"3.4\" marker-end=\"url(#c3m5b)\"/><path d=\"M575,319 L596,319\" fill=\"none\" stroke=\"#2f5d8c\" stroke-width=\"3.4\" marker-end=\"url(#c3m5b)\"/><path d=\"M719,319 L740,319\" fill=\"none\" stroke=\"#2f5d8c\" stroke-width=\"3.4\" marker-end=\"url(#c3m5b)\"/><path d=\"M863,319 L884,319\" fill=\"none\" stroke=\"#2f5d8c\" stroke-width=\"3.4\" marker-end=\"url(#c3m5b)\"/><path d=\"M1007,319 L1054,319\" fill=\"none\" stroke=\"#2f5d8c\" stroke-width=\"3.4\" marker-end=\"url(#c3m5b)\"/><text x=\"298\" y=\"385\" font-size=\"14\" fill=\"#2f5d8c\" text-anchor=\"middle\">énergie électrique</text><text x=\"442\" y=\"385\" font-size=\"14\" fill=\"#2f5d8c\" text-anchor=\"middle\">énergie électrique</text><text x=\"810\" y=\"385\" font-size=\"14\" fill=\"#2f5d8c\" text-anchor=\"middle\">énergie mécanique de rotation</text><path d=\"M240,367 h260 M580,367 h430\" stroke=\"#2f5d8c\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"70\" width=\"122\" height=\"62\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"226.0\" y=\"96.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Gâchette</text><text x=\"226.0\" y=\"115.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">acquérir</text><rect x=\"165\" y=\"170\" width=\"122\" height=\"62\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"226.0\" y=\"196.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Sélecteur</text><text x=\"226.0\" y=\"215.2\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">acquérir</text><rect x=\"400\" y=\"112\" width=\"150\" height=\"78\" rx=\"8\" fill=\"#fff\" stroke=\"#0e6e6b\" stroke-width=\"2\"/><text x=\"475.0\" y=\"137.1\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">Carte de</text><text x=\"475.0\" y=\"155.9\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\" font-weight=\"700\">commande</text><text x=\"475.0\" y=\"174.6\" font-size=\"13.5\" fill=\"#51646a\" text-anchor=\"middle\">traiter</text><path d=\"M287,101 L345,101 L345,137 L399,137\" fill=\"none\" stroke=\"#b3164f\" stroke-width=\"2.2\" stroke-dasharray=\"7 5\" marker-end=\"url(#c3m5r)\"/><path d=\"M287,201 L345,201 L345,165 L399,165\" fill=\"none\" stroke=\"#b3164f\" stroke-width=\"2.2\" stroke-dasharray=\"7 5\" marker-end=\"url(#c3m5r)\"/><path d=\"M475,190 L475,240 L370,240 L370,279\" fill=\"none\" stroke=\"#b3164f\" stroke-width=\"2.2\" stroke-dasharray=\"7 5\" marker-end=\"url(#c3m5r)\"/><text x=\"293\" y=\"92\" font-size=\"13.5\" fill=\"#b3164f\" text-anchor=\"start\">vitesse voulue</text><text x=\"293\" y=\"221\" font-size=\"13.5\" fill=\"#b3164f\" text-anchor=\"start\">sens voulu</text><text x=\"485\" y=\"230\" font-size=\"13.5\" fill=\"#b3164f\" text-anchor=\"start\">ordre : sens et vitesse</text><rect x=\"5\" y=\"112\" width=\"108\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"59.0\" y=\"151.9\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\">Utilisateur</text><path d=\"M113,130 L133,130 L133,101 L164,101\" fill=\"none\" stroke=\"#b3164f\" stroke-width=\"2.2\" stroke-dasharray=\"7 5\" marker-end=\"url(#c3m5r)\"/><path d=\"M113,165 L133,165 L133,201 L164,201\" fill=\"none\" stroke=\"#b3164f\" stroke-width=\"2.2\" stroke-dasharray=\"7 5\" marker-end=\"url(#c3m5r)\"/><rect x=\"1055\" y=\"284\" width=\"118\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><text x=\"1114.0\" y=\"314.5\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\">Embout</text><text x=\"1114.0\" y=\"333.2\" font-size=\"15\" fill=\"#14262b\" text-anchor=\"middle\">et vis</text><rect x=\"145\" y=\"96\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#b3164f\" stroke-width=\"2\"/><rect x=\"145\" y=\"196\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#b3164f\" stroke-width=\"2\"/><rect x=\"1015\" y=\"314\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#2f5d8c\" stroke-width=\"2\"/><path d=\"M640,92 L690,92\" fill=\"none\" stroke=\"#b3164f\" stroke-width=\"2.2\" stroke-dasharray=\"7 5\" marker-end=\"url(#c3m5r)\"/><text x=\"700\" y=\"97\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"start\">flux d’information</text><path d=\"M640,122 L690,122\" fill=\"none\" stroke=\"#2f5d8c\" stroke-width=\"3.4\" marker-end=\"url(#c3m5b)\"/><text x=\"700\" y=\"127\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"start\">flux d’énergie</text><rect x=\"660\" y=\"145\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#14262b\" stroke-width=\"2\"/><text x=\"700\" y=\"155\" font-size=\"14\" fill=\"#14262b\" text-anchor=\"start\">port : point d’échange avec l’extérieur</text></svg></div>",
      "why": "On compare les deux diagrammes, bloc par bloc : neuf dans le premier, huit dans le second. Puis on cherche quel service dépend du bloc manquant.",
      "vig": "Un diagramme peut être soigné et pourtant incomplet. Le trait à ajouter porte une information, en pointillés, et non de l’énergie.",
      "rel": "« D’où vient l’information “sens voulu”, et quel bloc la reçoit ? »"
     },
     {
      "rep": "Le diagramme de définition de blocs dit <b>de quoi</b> le système est composé. Le diagramme de blocs internes dit <b>comment</b> ces éléments sont reliés et <b>ce qui circule</b> entre eux.",
      "why": "Les deux montrent les mêmes blocs, mais répondent à deux questions différentes.",
      "vig": "« L’un est plus détaillé que l’autre » ne suffit pas : ce n’est pas une question de détail, mais de question posée.",
      "rel": "« Le moteur ne reçoit plus d’énergie : quel diagramme vous aide à chercher la panne ? »"
     }
    ],
    "tour2": [
     {
      "q": "Quelle représentation aidera le plus vos élèves à raisonner ? Que rend-elle visible ?",
      "rep": "Cela dépend de la question posée. Pour comprendre où se trouvent les éléments, le schéma de principe. Pour suivre l’énergie et l’information, le diagramme de blocs internes : il rend visible ce qui circule. En 3e, le schéma de principe complété par des flèches de couleur est souvent le meilleur point de départ."
     },
     {
      "q": "Comment éviter que l’élève doive en même temps comprendre le système et apprendre tous les symboles ?",
      "rep": "Séparer les deux. Faire d’abord raisonner sur l’objet et sur le schéma, avec des mots simples. Introduire ensuite un seul diagramme, déjà presque complet, avec sa légende sous les yeux. Le nom et la notation arrivent une fois l’idée comprise."
     }
    ],
    "tour3": [
     {
      "q": "Vous avez 55 minutes. Dans quel ordre utiliseriez-vous photo, objet réel, schéma de principe et diagrammes ? Justifiez chaque transition.",
      "rep": "Un ordre possible :<ol><li><b>Objet réel</b>, 10 min : on l’utilise et on dit ce qu’il permet de faire. On part du service.</li><li><b>Photo</b>, 5 min : on repère ce que l’on voit et ce que l’on ne voit pas. Le besoin de regarder à l’intérieur apparaît.</li><li><b>Schéma de principe</b>, 15 min : on associe pièces et fonctions, puis on suit l’énergie.</li><li><b>Diagramme de blocs internes</b> à compléter, 15 min : on ajoute l’information et on cherche le bloc manquant.</li><li><b>Mise en commun et trace écrite</b>, 10 min.</li></ol>Le diagramme de définition de blocs peut attendre une autre séance : en 3e, une liste des éléments suffit d’abord."
     }
    ]
   }
  ]
 }
};
