# Formation cybersécurité — journal des modifications

## 25 décembre 2026 — plusieurs formateurs administrateurs

- Administration : liste des formateurs ayant accès (dernière connexion), ajout d'un formateur avec un mot de passe provisoire (générateur intégré), nouveau mot de passe provisoire, retrait d'un accès. Chaque formateur remplace ensuite son mot de passe lui-même.

## 25 décembre 2026 — effacement complet, auteurs des réponses, PDF

- Administration : bouton « Tout effacer et fermer la session » (participants, fiches, tables, réponses individuelles ; le code ne fonctionne plus), avec double confirmation et bilan de ce qui a été supprimé. Un nouveau code rouvre une session.
- Chaque réponse de table indique la dernière personne qui l'a modifiée et l'heure ; les stratégies individuelles des membres sont affichées sous leur table.
- Vue d'ensemble par séquence : les réponses de toutes les tables, question par question, et la moyenne des comparaisons de solutions.
- PDF : dossier complet de la formation, une séquence, toutes les fiches, toutes les feuilles de route ou celle d'un participant ; tableurs CSV (avec l'auteur et l'heure de chaque réponse).
- Page Présentation et pied de page : les données sont entièrement effacées à la fin de la formation (au plus tard trois mois après).

## 25 décembre 2026 — une page par séquence, menu fixe, étapes en onglets

- Chaque moment de la formation a sa page : Ouverture, Séquences 1 à 6, Bilan de la journée 1, Ma feuille de route, Clôture. Les pages « Journée 1 » et « Journée 2 » deviennent le programme de la journée.
- Flèches « Précédent / Suivant » en haut et en bas de chaque page ; menu de gauche toujours visible sur ordinateur (bouton « Sommaire » sur téléphone).
- Les 7 étapes de chaque séquence s'affichent une par une, en onglets, avec « Étape suivante » ; la dernière mène à la séquence suivante. L'impression montre toutes les étapes.
- Sans inscription : bandeau d'alerte en haut de chaque page et message au clic sur un champ verrouillé ; inscrit mais sans table : message qui renvoie au choix de la table.

## 25 décembre 2026 — formation allégée, travail en ligne par tables, administration

- Deux journées resserrées en six séquences et une consolidation (pages « Journée 1 » et « Journée 2 ») : menaces et risques ; droit, données et responsabilités ; parc et failles ; comptes, accès et IA ; réseau, sauvegardes et mode dégradé ; exercice de crise ; feuille de route présentée à une « direction ». Chaque séquence garde les 7 étapes, avec objectifs, déroulé minuté, cas réels récents, variante petit établissement, focus, démonstrations et matrice à 5 critères.
- Tout le reste passe dans « Pour aller plus loin », avec deux étiquettes : « Si le temps le permet » et « Prolonger dans votre établissement ». Les modules détaillés deviennent des pages d'approfondissement qui renvoient à leur séquence.
- Inscription par code de session (prénom, nom, établissement, sans adresse électronique) ; fiche d'identité technique partagée par établissement ; liste des inscrits.
- Travail par tables libres de 3 ou 4 établissements, recomposables à chaque séquence : les réponses de la table sont partagées entre ses membres (noms, prénoms et établissements affichés), la stratégie de chacun est personnelle et visible des autres membres.
- Feuille de route construite depuis le serveur, imprimable ; auto-positionnement avant, après et à trois mois ; avis de fin de formation.
- Espace d'administration réservé aux formateurs : tableau de bord, fiches, participants, tables et réponses, feuilles de route, exports CSV, code de session, mot de passe, suppression des données.
- Données hébergées dans l'Union européenne (Supabase, Paris), accessibles aux seuls formateurs, supprimées trois mois après la formation ; mention d'information ajoutée.
- Nouvelle page « Spécificités à l'étranger » (chaîne d'alerte à valider avec le RSSI, pays sensibles, restrictions locales, organisation).
- Corrections de l'audit : loi « Résilience » (NIS2) définitivement adoptée le 15/12/2026 ; Wazuh 5.0 (règles Sigma, démonstration 04 réécrite, fichier lab-wazuh-regle.yml, règle XML conservée pour la 4.14) ; 7 nouvelles fiches outils (clés d'accès et FIDO2, gestion des tablettes, filtrage DNS, sauvegarde Microsoft 365 et Google, surveillance des fuites, protection de la messagerie, exercice de crise) ; outils de démonstration et experts regroupés ; SensCyber et opération Cactus ; matrice lisible sur téléphone.

## 29 novembre 2026 — focus théorique dans chaque atelier

- L'étape 4 de chacun des 11 ateliers s'ouvre sur une carte « Focus · l'essentiel à retenir » en trois colonnes : côté technique, côté juridique (RGPD, Code pénal, obligations de déclaration…), pour l'établissement (qui décide, quelles preuves, quel argument pour la direction). Six points détaillés par colonne, en langage simple, avec des sources officielles.

## 29 novembre 2026 — refonte pédagogique : 22 établissements, 22 stratégies

- Fil conducteur « 22 établissements · 22 infrastructures · 22 stratégies · une méthodologie commune » affiché sur toutes les pages ; accueil réécrit (philosophie, rôle du formateur, charte d'intelligence collective, méthode en 7 étapes, productions, ce que l'on emporte).
- Les 11 ateliers (modules 01 à 10 et atelier pays) suivent la même démarche : situation, « Et vous, comment faites-vous dans votre établissement ? », réflexion collective, apports et solutions, comparaison et aide à la décision (grille de 9 critères pondérables), transposition (conserver, améliorer, remplacer, mettre en place), « Quelle stratégie pour mon établissement ? ». Déroulé indicatif : plus de la moitié du temps en échanges.
- Les cas Horizon et Azur deviennent des repères communs pour pratiquer la méthode, pas des modèles.
- Les laboratoires deviennent des démonstrations (10 à 15 min par le formateur) avec une grille « Et pour mon établissement ? » ; les procédures complètes sont conservées comme tutoriels pour expérimenter après la formation.
- Boîte à outils : chaque fiche reçoit une « fiche d'aide à la décision » (problèmes auxquels l'outil répond, autres solutions, selon l'infrastructure, maintenance, découvrir sans installer).
- Nouvelle page « Portrait des 22 établissements » : portrait de chaque établissement, export CSV et tableau des 22 pour le formateur (lecture locale des fichiers).
- Le carnet devient un document de synthèse individuel qui se remplit automatiquement (sauvegarde dans le navigateur) et assemble la feuille de route : court, moyen et long terme, indicateurs, argumentaire pour la direction ; impression PDF, sauvegarde et reprise sur un autre appareil.
- Évaluation finale alignée sur la feuille de route ; guide de test repositionné comme ressource pour après la formation.

## 29 novembre 2026 — textes simplifiés et glossaire

- Tous les textes réécrits en langage simple et explicite : accueil, modules 01 à 10, ateliers pratiques (00 à 08), boîte à outils, guide de test, école Azur, dossier Horizon, ressources, carnet, évaluation, page formateur.
- Boîte à outils : un encadré « En clair » en tête des 32 fiches (ce que fait l'outil en une phrase, et une image pour se le représenter) ; intitulés plus parlants (« À quoi ça sert au quotidien », « Ce qu'on obtient à la fin », « Ce que l'outil ne dit pas »…).
- Glossaire de 135 sigles et termes, avec explication au survol (ou au toucher) de la première occurrence de chaque sigle sur toutes les pages ; 27 entrées ajoutées (Secure Score, snapshot, WAPT, Sigma, KVM, 802.1X…).
- Le menu « Sommaire » fonctionne désormais aussi sur les pages Dossier Horizon et Recette technique.

## 29 novembre 2026 — nouveau web design éditorial

- Design repris du site « Alvéole e-nov » (Cédric Deanaz) : couverture photo plein écran avec dégradé magenta, titres en Georgia, bandeau de chiffres clés, sections numérotées en chiffres romains, bandeau citation, tableaux éditoriaux, pied de page sombre.
- Logos de l'IRF Europe du Sud Est / AEFE et d'e-nov (`img/logo-irf.png`, `img/logo-enov.png`) dans la couverture de chaque page.
- Images de couverture originales sur la cybersécurité, générées pour le site (`img/cyber-cover.jpg`, `img/cyber-bandeau.jpg`).
- Navigation : barre supérieure fixe et sommaire escamotable (bouton « Sommaire », touche Échap pour fermer).
- Palette déclinée en vert et bleu (vert émeraude #0A7D66, bleu #1E5A96, bleu nuit #0F1E2E, menthe #9BE7D0) ; images de couverture régénérées sans reflets violets.
- Page d'accueil réorganisée : public, charte, démarche, programme, deux études de cas, laboratoires, outils, recette, parcours expert.

## 28 novembre 2026 — application de l'audit du site

**Actualité des outils et du droit**
- Veille vulnérabilités : la NVD n'enrichit plus que les CVE prioritaires depuis le 15/04/2026. Ajout de l'EUVD (ENISA), de CVE.org et du CERT-FR dans les modules 05 et 06, le lab 03 et le catalogue.
- `lab-api-cve.ps1` interroge trois sources (NVD, CVE.org, EUVD), signale celle qui échoue sans bloquer les autres et indique si la NVD a enrichi la fiche.
- Mises à jour : loi « Résilience » (NIS2) et référentiel ReCyF, AI Act (IA à haut risque en éducation au 2/12/2027), ESU Windows 10 année 2, WSUS déprécié, licence de l'Extension Pack VirtualBox, GLPI 11, Wazuh 4.14, licence PingCastle (Netwrix), paliers du quickstart Wazuh, limites de `LastLogonDate` et `Get-HotFix`.

**Structure et cohérence**
- Une seule navigation sur toutes les pages ; le module 06 passe sur la page du jour 2.
- Page d'accueil : public cible clarifié (socle obligatoire + parcours expert facultatif), charte de travail unique, deux études de cas.
- Durées : module 01 de 30 à 45 min, module 04 de 2 h à 1 h 45 (total inchangé : 12 h).
- Blocs « Et dans votre établissement ? » repliables ; avertissements répétés regroupés dans la charte.
- Correction : 14 lots dans l'inventaire Horizon (et non 12). Balises `meta description` ajoutées.

**Nouveaux contenus**
- Étude de cas petit établissement « École française Azur » (`cas-petit-etablissement.html`, `inventaire-azur.csv`, `constats-azur.csv`) et encadré « Et dans un petit établissement ? » dans chaque module.
- Lab 08 : audit d'un tenant Microsoft 365 / Google Workspace (ScubaGear, ScubaGoggles, Maester) avec rapport fictif `lab-tenant-resultats.csv` ; volet « identités cloud » dans le module 07, inventaire cloud dans le module 04.
- 12 nouvelles fiches outils (32 au total) : audit du cloud, sauvegarde, sensibilisation, correctifs, messagerie (SPF/DKIM/DMARC), journalisation (Sysmon, Sigma), outils ANSSI, mots de passe, durcissement, réseau, chemins d'attaque AD. Section « Revue des outils ».
- Menaces réelles des établissements scolaires (module 01), base de fiches pays mutualisée, exercice de crise chronométré avec injects (module 10).
- Évaluation : 50 questions de quiz corrigées (`evaluation.html`) et production finale avec grille.

**Recette**
- Workflow GitHub Actions : correction de la lecture du PCAPNG par TShark (refus d'accès sur le runner), assertions adaptées aux trois sources CVE.

**Reste à faire par le formateur**
- Recette sur machines virtuelles (AD, PingCastle, Greenbone, Wazuh, tenant de formation).
- Relecture des modules 02-03 par le DPO de l'AEFE et du lab 08 par un administrateur Microsoft 365 du réseau.


### 29/11/2026 — Lecture progressive
- Accordéons natifs sur l’accueil, les dix modules et l’atelier transversal pays (7 étapes chacun), les démonstrations, le catalogue de 32 outils et les pages documentaires.
- Titres, durées et productions repérables ; boutons tout déplier/replier, liens profonds et impression intégrale.
- Contenus, champs et données existants conservés ; diaporama inchangé.
