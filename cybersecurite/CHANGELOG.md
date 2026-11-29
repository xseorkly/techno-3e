# Formation cybersécurité — journal des modifications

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
