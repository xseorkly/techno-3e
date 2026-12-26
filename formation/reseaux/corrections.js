/* Corrections du module. Les textes peuvent contenir du HTML.
   L’enregistrement des réponses se fait uniquement dans la page de séance. */
const CORR={
 "seance-1.html": [
  [
   "Exercice 1",
   "Les deux postes sont dans le même réseau et ont la même passerelle. La différence est le DNS : le poste 1 connaît le serveur 192.168.1.10, le poste 2 n’en connaît aucun.",
   "Le poste 2 communique avec ses voisins : son câble et son adresse IP sont donc bons. Le problème apparaît seulement quand on utilise un nom de site.",
   "Sans DNS, un poste n’est pas coupé de tout : il peut encore joindre un appareil dont il connaît l’adresse IP.",
   "Quel réglage est différent entre les deux postes ?"
  ],
  [
   "Exercice 2",
   "Le poste 2 ne connaît aucun serveur DNS. Il ne peut donc pas obtenir l’adresse IP du site.",
   "Le câble n’est pas débranché puisque le poste communique localement ; le site existe puisqu’il fonctionne sur l’autre poste.",
   "Le DNS n’est pas Internet : c’est un service qui aide à trouver une adresse.",
   "Quelle hypothèse explique « serveur introuvable » sans contredire les autres indices ?"
  ],
  [
   "Exercice 3",
   "La page peut s’ouvrir. Avec l’adresse IP, le poste sait déjà quel serveur joindre : il n’a plus besoin du DNS.",
   "C’est un bon test. Si la page s’ouvre avec l’adresse IP et pas avec le nom, la panne vient du DNS.",
   "En réalité, beaucoup de sites refusent cet accès. Un même serveur héberge souvent plusieurs sites : sans le nom, il ne sait pas lequel envoyer.",
   "De quel service n’a-t-on plus besoin quand on saisit directement l’adresse IP ?"
  ],
  [
   "Exercice 4",
   "Le serveur de noms de domaine (DNS) indique au poste l’adresse IP qui correspond au nom du site.",
   "Le poste connaît un nom. Pour envoyer sa demande, il lui faut une adresse.",
   "Le DNS ne transporte pas la page. Notion de culture pour l’enseignant : elle figure en STI2D.",
   "Que cherche le poste lorsqu’il connaît le nom du site, mais pas son adresse ?"
  ],
  [
   "Exercice 5",
   "<b>Non, Internet n’est pas coupé.</b> Le message part, donc l’accès à Internet fonctionne. Seul le Web est touché, ou bien la recherche des adresses des sites.<br>Les services qui utilisent Internet sans être le Web : courriel, visioconférence, jeu en ligne, DNS.",
   "Internet transporte les données. Le Web n’est qu’un des services qui l’utilisent.",
   "Le Wi-Fi n’est pas Internet non plus : il relie seulement l’appareil au réseau du lieu.",
   "Citez un service qui fonctionne sans navigateur."
  ],
  [
   "Exercice 6",
   "Internet est un ensemble de réseaux reliés entre eux dans le monde entier. Le Web est l’ensemble des pages que l’on consulte avec un navigateur ; il utilise Internet.",
   "Internet est le réseau qui transporte. Le Web est un des services transportés, comme le courriel.",
   "Cherchez une formulation courte et réutilisable avec vos élèves.",
   "Si le Web ne fonctionne plus, quelles autres activités Internet peuvent encore fonctionner ?"
  ],
  [
   "Exercice 7",
   "<div class=\"tableau\"><table><tr><th>Morceau</th><th>Son nom</th><th>La question à laquelle il répond</th></tr><tr><th><code>https://</code></th><td>Le protocole</td><td>Avec quelles règles échanger ? Ici, les échanges sont chiffrés : une autre personne ne peut pas les lire.</td></tr><tr><th><code>www.musee-exemple.fr</code></th><td>Le nom du site</td><td>Quel site ? C’est ce nom que le poste envoie au DNS pour obtenir une adresse IP.</td></tr><tr><th><code>/horaires</code></th><td>La page demandée</td><td>Quelle page de ce site ? Le serveur du musée cherche la page « horaires » et l’envoie.</td></tr></table></div>",
   "Le navigateur utilise les morceaux l’un après l’autre : il trouve le serveur grâce au nom, puis il lui demande la page, en suivant les règles du protocole.",
   "Ne pas confondre l’URL et l’adresse IP. L’URL désigne une page, avec des mots. L’adresse IP désigne un appareil, avec des nombres.",
   "Dans https://www.meteo-exemple.fr/vienne/demain, quel est le nom du site ? Quelle est la page demandée ?"
  ],
  [
   "Exercice 8",
   "C’est le <b>nom du site</b>, www.musee-exemple.fr. Sans DNS, le poste 2 ne peut pas trouver l’adresse IP correspondante.",
   "« https:// » est une règle déjà connue du navigateur. « /horaires » ne sert qu’une fois le serveur trouvé : le poste 2 n’arrive pas jusque-là.",
   "Le poste 2 peut quand même échanger des fichiers avec les appareils voisins : il utilise alors leurs adresses, sans passer par un nom de site.",
   "Quel réglage faut-il ajouter au poste 2 pour que la page s’ouvre ?"
  ]
 ],
 "seance-2.html": [
  [
   "Exercice 1",
   "Il manque le fragment <b>DEMAIN</b>. Le destinataire ne s’en rend pas compte, car « RENDEZ-VOUS À 10 H » a un sens. Deuxième problème : les fragments sont arrivés dans le désordre.",
   "Rien, sur les enveloppes, n’indique combien il devait y en avoir, ni leur ordre.",
   "Un message incomplet n’est pas forcément bizarre : c’est ce qui rend l’erreur dangereuse.",
   "Le destinataire viendra-t-il le bon jour ? Comment pourrait-il se rendre compte de l’erreur ?"
  ],
  [
   "Exercice 2",
   "L’adresse du destinataire et un numéro du type « 2 sur 4 ». On peut ajouter l’adresse de l’expéditeur, pour qu’il puisse renvoyer un fragment perdu.",
   "L’adresse sert à livrer. Le numéro sert à remettre en ordre et à voir ce qui manque.",
   "Dans un vrai réseau, ces informations sont placées au début de chaque paquet : c’est l’en-tête.",
   "Que faut-il écrire pour savoir où va l’enveloppe ? Et pour connaître sa place dans le message ?"
  ],
  [
   "Exercice 3",
   "On numérote les fragments et on indique le total. Ici arrivent les numéros 4, 1 et 3, sur 4 : le fragment 2 manque.",
   "Le destinataire peut alors demander que l’on renvoie le fragment 2.",
   "C’est le rôle du protocole TCP, quand il est utilisé. Le protocole IP seul ne vérifie rien.",
   "Comment savoir combien de fragments on devait recevoir ?"
  ],
  [
   "Exercice 4",
   "Non. Ce qui compte, c’est que les deux enveloppes arrivent à la bonne adresse.",
   "Chaque paquet voyage séparément. Les routeurs peuvent leur faire suivre des chemins différents.",
   "Un message ne suit donc pas toujours un trajet unique. C’est aussi pour cela que l’ordre d’arrivée peut changer.",
   "Le destinataire a-t-il besoin de connaître le chemin suivi ?"
  ],
  [
   "Exercice 5",
   "Savoir où envoyer et choisir un chemin : <b>IP</b>. Vérifier que tout est arrivé et remettre dans l’ordre : <b>TCP</b>, quand il est utilisé.",
   "IP s’occupe du trajet. TCP s’occupe du message complet, entre l’expéditeur et le destinataire.",
   "TCP n’est pas toujours utilisé. Pour un appel vidéo, on préfère souvent perdre une image plutôt que d’attendre.",
   "Quelles tâches concernent le trajet ? Lesquelles concernent le message complet ?"
  ],
  [
   "Exercice 6",
   "IP : l’adresse de départ, l’adresse d’arrivée et l’acheminement. TCP : la numérotation, le contrôle de ce qui manque, le renvoi et la remise en ordre.",
   "Les deux protocoles travaillent ensemble, mais chacun a son rôle.",
   "On lit souvent « TCP/IP » : ce sont bien deux protocoles, pas un seul.",
   "Lequel aide à livrer ? Lequel aide à retrouver le message complet ?"
  ],
  [
   "Exercice 7",
   "Par exemple : un paquet n’est pas un objet ; il est recopié d’un routeur à l’autre. Un routeur traite des milliers de paquets par seconde, un facteur non. Une lettre perdue n’est pas renvoyée automatiquement.",
   "Une comparaison aide à comprendre une idée. Elle devient trompeuse si on la prend au mot.",
   "Annoncez toujours à vos élèves au moins une limite de la comparaison.",
   "Quel détail de la comparaison pourrait faire croire quelque chose de faux ?"
  ]
 ],
 "seance-3.html": [
  [
   "Exercice 1",
   "PC1, PC2 et le smartphone sont dans le réseau 192.168.10. PC3 et le serveur Web sont dans le réseau 192.168.20. À l’intérieur de chaque réseau, les appareils communiquent sans le routeur.",
   "Les trois premiers nombres de l’adresse désignent ici le réseau : on les compare.",
   "Le commutateur est bien traversé, mais il ne fait que relier les appareils d’un même réseau.",
   "Quels nombres comparez-vous pour savoir si deux appareils sont dans le même réseau ?"
  ],
  [
   "Exercice 2",
   "Les trois premiers nombres désignent le réseau. Le dernier désigne l’appareil. Pour PC1 : réseau 192.168.10, appareil 21.",
   "Dans le masque, 255 veut dire « cette partie désigne le réseau » et 0 veut dire « cette partie désigne l’appareil ».",
   "Au lycée, on écrit aussi « /24 » : les 24 premiers bits de l’adresse désignent le réseau.",
   "Dans 192.168.20.50, quelle partie désigne le réseau ?"
  ],
  [
   "Exercice 3",
   "Sur PC3 : <code>ping 192.168.10.21</code>. L’essai échoue.",
   "La commande envoie un petit message et attend une réponse.",
   "Une absence de réponse ne prouve pas que l’appareil est en panne : il peut être réglé pour ne pas répondre.",
   "Quel autre appareil testeriez-vous depuis PC3 pour vérifier que PC3 fonctionne ?"
  ],
  [
   "Exercice 4",
   "Le <b>routeur</b> relie les deux réseaux. Il possède une adresse dans chacun : 192.168.10.1 et 192.168.20.1.",
   "Chaque appareil doit avoir comme passerelle l’adresse du routeur située dans son propre réseau.",
   "Le routeur seul ne suffit pas : sans passerelle, l’appareil ne sait pas à qui confier son message.",
   "Quelle adresse du routeur PC1 utilise-t-il ? Et le serveur Web ?"
  ],
  [
   "Exercice 5",
   "Il leur manque la <b>passerelle</b>.<div class=\"tableau\"><table><tr><th>Appareil</th><th>Passerelle à saisir</th></tr><tr><th>Smartphone</th><td>192.168.10.1</td></tr><tr><th>PC3</th><td>192.168.20.1</td></tr></table></div>Sans elle, un appareil ne peut pas sortir de son réseau.",
   "Le smartphone joint PC1, qui est dans son réseau, mais pas le serveur Web, qui est dans l’autre. PC3 joint le serveur Web, mais pas PC1.",
   "L’échange doit fonctionner dans les deux sens : même si PC1 envoie un message à PC3, la réponse de PC3 ne peut pas revenir.",
   "L’appareil à joindre est-il dans le même réseau ? Sinon, à qui faut-il confier le message ?"
  ],
  [
   "Exercice 6",
   "PC1 → commutateur 1 → routeur → commutateur 2 → serveur Web. La réponse suit le chemin inverse.",
   "Le serveur est dans l’autre réseau : le message passe forcément par le routeur.",
   "Si vous utilisez Packet Tracer, comparez cette réponse avec ce que montre le mode « Simulation ».",
   "Quels équipements traverse un message de PC1 à PC2 ?"
  ],
  [
   "Exercice 7",
   "Elle oblige à observer, à faire une hypothèse et à la tester. L’élève pourra la réutiliser pour une autre panne.",
   "Une suite de clics ne marche que pour une seule panne.",
   "Une procédure écrite reste utile pour manipuler le logiciel, pas pour trouver la panne à la place de l’élève.",
   "Si la panne change demain, que peut-on réutiliser : la suite de clics ou la démarche ?"
  ]
 ],
 "seance-4.html": [
  [
   "Exercice 1",
   "Exemple : B-A-C-F coûte 6 + 5 + 3 = <b>14</b>.",
   "B n’est relié qu’à A : tous les chemins commencent par B-A.",
   "On additionne les coûts. On ne compte pas les liaisons.",
   "Par quelle liaison faut-il forcément commencer ?"
  ],
  [
   "Exercice 2",
   "<div class=\"tableau\"><table><tr><th>Chemin</th><th>Calcul</th><th>Coût total</th><th>Liaisons</th></tr><tr><th>B-A-D-C-F</th><td>6 + 3 + 1 + 3</td><td><b>13</b></td><td>4</td></tr><tr><th>B-A-C-F</th><td>6 + 5 + 3</td><td>14</td><td>3</td></tr><tr><th>B-A-D-F</th><td>6 + 3 + 8</td><td>17</td><td>3</td></tr><tr><th>B-A-C-D-F</th><td>6 + 5 + 1 + 8</td><td>20</td><td>4</td></tr></table></div>Le moins coûteux est B-A-D-C-F.",
   "Il existe quatre chemins sans repasser deux fois par le même routeur.",
   "Passer par C pour aller de D à F semble un détour, mais ce détour coûte moins cher.",
   "Avez-vous essayé de passer par D, puis par C ?"
  ],
  [
   "Exercice 3",
   "Le chemin le moins coûteux, B-A-D-C-F (13), traverse plus de routeurs que B-A-C-F (14). La règle est donc fausse ici.",
   "Une liaison rapide a un petit coût. Deux liaisons rapides peuvent coûter moins qu’une liaison lente.",
   "La règle serait juste si toutes les liaisons avaient le même coût.",
   "Que représente le nombre écrit sur chaque liaison ?"
  ],
  [
   "Exercice 4",
   "B-A-D-F coûte maintenant 6 + 3 + 2 = <b>11</b>. C’est le nouveau meilleur chemin : <b>le chemin change</b>.",
   "Une seule liaison modifiée suffit à changer la meilleure route.",
   "B-A-D-C-F coûte toujours 13 : il n’est plus le meilleur.",
   "Quels chemins faut-il recalculer quand D-F change ?"
  ],
  [
   "Exercice 5",
   "Il y aurait beaucoup trop de chemins à comparer, et les coûts changent sans arrêt. Il faut que les routeurs fassent ce travail eux-mêmes, avec des règles communes : un <b>protocole de routage</b>.",
   "C’est l’attendu de 3e : justifier la nécessité d’un protocole de routage.",
   "On ne demande pas à l’élève de connaître la méthode de calcul des routeurs.",
   "Qui prévient les autres routeurs quand une liaison tombe en panne ?"
  ],
  [
   "Exercice 6",
   "On voit tout de suite quels routeurs sont reliés, et par combien de chemins on peut passer.",
   "Le schéma ne garde que l’utile : les routeurs, les liaisons et les coûts.",
   "La longueur d’un trait sur le dessin ne donne pas le coût.",
   "Si l’on déplace les routeurs sur la feuille, les coûts changent-ils ?"
  ],
  [
   "Exercice 7",
   "<div class=\"tableau\"><table><tr><th>Destination</th><th>Prochain routeur</th><th>Coût total</th></tr><tr><th>B</th><td>B</td><td>6</td></tr><tr><th>C</th><td>D</td><td>4</td></tr><tr><th>D</th><td>D</td><td>3</td></tr><tr><th>E</th><td>D</td><td>11</td></tr><tr><th>F</th><td>D</td><td>7</td></tr></table></div>",
   "Pour C : passer par D coûte 3 + 1 = 4, alors que la liaison directe A-C coûte 5. Pour F : 3 + 1 + 3 = 7. Pour E : 3 + 1 + 7 = 11.",
   "La table n’indique que le prochain routeur, pas tout le chemin.",
   "Pourquoi A n’envoie-t-il pas directement à C les paquets destinés à C ?"
  ],
  [
   "Exercice 8",
   "Seule la ligne <b>F</b> change : prochain routeur D, coût 3 + 2 = <b>5</b>.",
   "Le prochain routeur reste D, mais D enverra désormais le paquet directement à F.",
   "Si la table n’est pas mise à jour, le paquet suit une route moins bonne, ou se perd.",
   "La ligne « C » change-t-elle aussi ? Pourquoi ?"
  ],
  [
   "Exercice 9",
   "Par exemple : « Compare le chemin direct de A à C et le chemin qui passe par D. Que remarques-tu ? » Ou : « La liaison A-D passe à 10 : que devient la ligne C ? »",
   "L’élève doit expliquer un choix ou prévoir un changement. Recopier une table ne suffit pas.",
   "Une table juste peut avoir été copiée sur un voisin.",
   "Si A-D passe à 10, quel est le nouveau prochain routeur vers C ?"
  ]
 ]
};
const MIRROR={
 "seance-1.html": "Aide minimale : faites comparer les indices et demandez « Qu’est-ce qui fonctionne encore ? Qu’est-ce qui ne fonctionne plus ? » avant d’introduire le vocabulaire.",
 "seance-2.html": "La difficulté utile consiste à inventer une règle : écrire une adresse, un numéro, un total. Donner cette règle dès le départ supprimerait la recherche.",
 "seance-3.html": "A : demandez-lui d’annoncer ce qui va se passer avant chaque clic. B : donnez-lui la liste des étapes du diagnostic, pas la procédure complète. C : faites-lui surligner les trois premiers nombres de chaque adresse. D : demandez-lui d’expliquer une panne voisine.",
 "seance-4.html": "En 3e : comparer deux ou trois chemins, remplir une table de routage, puis expliquer pourquoi elle doit être mise à jour."
};
function renderCorrection(){const root=document.getElementById('correction-root');if(!root)return;const key=location.pathname.split('/').pop();const rows=CORR[key]||[];root.innerHTML=`<section class="section"><div class="card correction"><span class="kicker">Correction de la séance</span><h2>Vérifiez votre raisonnement</h2><p>Vous trouverez ici une correction détaillée de chaque exercice : réponse attendue, raisonnement, point de vigilance et relance possible. Cherchez d’abord, puis utilisez la correction pour comparer votre raisonnement.</p><details class="corr-acc"><summary style="cursor:pointer;font-weight:700;padding:10px 14px;border:1px solid #d2dede;border-radius:10px;background:#f4f8f8;margin:8px 0">Afficher la correction détaillée</summary><div id="corr-content" class="corr-content open" style="display:block">${rows.map(r=>`<div class="corr-item"><h3>${r[0]}</h3><div><strong>Réponse attendue.</strong><br>${r[1]}</div><p class="why"><strong>Pourquoi ?</strong> ${r[2]}</p><div class="watch"><strong>Point de vigilance.</strong> ${r[3]}</div><div class="relance"><strong>Relance possible.</strong> ${r[4]}</div></div>`).join('')}<div class="corr-item"><h3>Éléments pour votre miroir didactique</h3><p>${MIRROR[key]||''}</p></div></div></details></div></section>`;}

document.addEventListener('DOMContentLoaded',renderCorrection);
