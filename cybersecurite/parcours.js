// Parcours « 22 établissements – 22 infrastructures – 22 stratégies – une méthodologie commune »
// Données des ateliers, rendu des étapes interactives, sauvegarde locale et document de synthèse.
// Tout reste dans le navigateur du stagiaire (localStorage) : rien n'est envoyé sur Internet.

const FIL22 = '22 établissements · 22 infrastructures · 22 stratégies · une méthodologie commune';

const ETAPES = [
  ['1', 'Situation et problématique'],
  ['2', 'Et vous, comment faites-vous ?'],
  ['3', 'Réflexion collective'],
  ['4', 'Apports et solutions'],
  ['5', 'Comparer et décider'],
  ['6', 'Transposer chez moi'],
  ['7', 'Quelle stratégie pour mon établissement ?']
];

const CRITERES = ['Efficacité', 'Sécurité', 'Coût', 'Complexité du déploiement', 'Maintenance', 'Ressources humaines', 'Évolutivité', 'Compatibilité avec l’existant', 'Conformité réglementaire'];

const TRANSPO = [
  ['conserver', 'Ce que je conserve', 'Ce qui marche déjà bien chez moi, et pourquoi.'],
  ['ameliorer', 'Ce que j’améliore', 'Ce que je fais déjà, mais que je peux renforcer.'],
  ['remplacer', 'Ce que je remplace', 'Ce qui ne convient plus (outil, habitude, contrat) et par quoi.'],
  ['creer', 'Ce que je mets en place', 'Ce qui n’existe pas encore chez moi.']
];

const STRATEGIE = [
  ['actions', 'Actions prioritaires à engager', 3],
  ['outils', 'Outils que je pourrais envisager de déployer', 2],
  ['humains', 'Moyens humains nécessaires (qui, combien de temps, prestataire ?)', 2],
  ['techniques', 'Moyens techniques nécessaires', 2],
  ['financiers', 'Moyens financiers (ordre de grandeur, licences, prestations)', 2],
  ['risques', 'Difficultés et risques éventuels', 2],
  ['court', 'Court terme (moins de 3 mois)', 2],
  ['moyen', 'Moyen terme (3 à 12 mois)', 2],
  ['long', 'Long terme (plus d’un an)', 2],
  ['indicateurs', 'Indicateurs pour mesurer l’efficacité', 2],
  ['direction', 'Arguments à présenter à mon équipe de direction', 3]
];

const COLL_CONSIGNE = 'Formez des groupes de 3 ou 4 établissements aux profils différents (grand et petit, annuaire sur place et tout en ligne, pays différents). En 15 minutes, identifiez ensemble : les risques, les besoins, les contraintes (techniques, humaines, budgétaires, réglementaires) et les pistes possibles. Partagez vos réussites, vos difficultés et les erreurs à éviter. Un rapporteur présente en 2 minutes ce qui rapproche et ce qui distingue vos établissements.';

const ATELIERS = {
  m1: {
    titre: '01 — Comprendre les cybermenaces', page: 'juridique.html',
    production: 'Cartographie des risques de mon établissement',
    pourquoi: ['Chacun part des menaces réellement vécues dans son établissement.', 'Le responsable sait quels risques traiter en premier, avec des arguments.', 'Une cartographie des risques propre à son établissement, prête à partager avec la direction.'],
    vous: ['Comment identifiez-vous aujourd’hui les risques prioritaires de votre établissement ?', 'Qui participe à l’évaluation : équipe informatique, direction, services, prestataires ?', 'Sur quoi vous appuyez-vous pour décider qu’un risque est prioritaire ? Comment notez-vous ce qui reste incertain ?'],
    coll: ['Quelles menaces avez-vous déjà rencontrées (faux courriels, vol de compte, rançongiciel, panne) et comment les avez-vous gérées ?', 'Quels services sont vraiment indispensables (examens, vie scolaire, paie, messagerie) ? Sont-ils les mêmes dans tous les établissements ?', 'Qu’est-ce qui rend un risque prioritaire chez vous et pas chez un autre (taille, cloud, pays, prestataire) ?', 'Une erreur d’évaluation que vous ne referiez pas ?'],
    solutions: [
      ['Liste de risques informelle (connaissance de l’équipe)', 'Rapide et gratuite, mais subjective, peu partagée et difficile à défendre devant la direction.'],
      ['Grille gravité × vraisemblance dans un tableur', 'Simple, partageable, compréhensible par la direction ; vaut ce que valent les preuves notées.'],
      ['Méthode EBIOS Risk Manager (ANSSI), version allégée', 'Reconnue et structurée ; demande du temps et la participation de la direction et des services.'],
      ['MonServiceSécurisé (ANSSI) pour un service en ligne', 'Gratuit et guidé, centré sur un service (site, ENT) ; vérifier que l’établissement y a droit.'],
      ['Analyse par un prestataire ou un audit externe', 'Regard extérieur et expertise ; coût, et dépendance si l’équipe ne s’approprie pas le résultat.']
    ],
    outils: ['anssi', 'calc', 'drawio']
  },
  m2: {
    titre: '02 — RGPD et conformité', page: 'juridique.html',
    production: 'Grille d’analyse de conformité d’un service numérique',
    pourquoi: ['Chaque établissement apporte ses cas réels de logiciels et de contrats.', 'Le responsable sait quoi vérifier avant d’accepter un nouveau service.', 'Une grille d’analyse réutilisable et une organisation claire avec le DPO.'],
    vous: ['Comment examinez-vous une nouvelle application avant son utilisation par les élèves ou les personnels ?', 'Qui valide les traitements de données et comment vérifiez-vous les contrats, les accès et les transferts ?', 'Quelles preuves gardez-vous ? Quels points vous posent encore question ?'],
    coll: ['Quels logiciels ou services en ligne posent le plus de questions (vie scolaire, IA, applications pédagogiques) ?', 'Comment s’organise le travail avec le DPO ou le référent données ? Qu’est-ce qui marche bien ?', 'Quelles différences selon le pays ou le statut de l’établissement ?', 'Un contrat ou une application que vous avez refusé ou fait modifier : comment avez-vous fait ?'],
    solutions: [
      ['Registre des traitements dans un tableur', 'Gratuit et simple ; risque d’être incomplet ou pas à jour sans routine de mise à jour.'],
      ['Outil PIA de la CNIL pour les analyses d’impact', 'Gratuit, suit la méthode officielle ; demande du temps pour chaque traitement important.'],
      ['Logiciel de gestion de la conformité (payant)', 'Suivi centralisé et rappels ; coût et prise en main, utile surtout pour un grand établissement.'],
      ['Homologation avec MonServiceSécurisé (ANSSI)', 'Relie sécurité et RGPD pour un service ; vérifier l’éligibilité de l’établissement.'],
      ['DPO mutualisé au niveau de la zone ou du réseau', 'Expertise partagée entre établissements ; disponibilité parfois limitée.']
    ],
    outils: ['anssi', 'calc']
  },
  m3: {
    titre: '03 — Responsabilité juridique', page: 'juridique.html',
    production: 'Tableau des rôles (RACI) et modèle de note d’alerte',
    pourquoi: ['Les stagiaires comparent la façon dont les décisions se prennent chez eux.', 'Le responsable sait comment alerter et faire décider la bonne personne.', 'Un modèle de note d’alerte et un tableau des rôles validable par sa direction.'],
    vous: ['Lorsque vous signalez un risque à la direction, comment formalisez-vous votre alerte ?', 'Qui décide de reporter une mise à jour ou d’accepter un risque ? Comment cette décision est-elle gardée par écrit ?', 'En cas d’incident, comment se répartissent les rôles entre le responsable informatique, la direction, le DPO et le prestataire ?'],
    coll: ['Comment vos alertes sont-elles reçues par la direction ? Qu’est-ce qui les rend convaincantes ?', 'Qui décide chez vous : direction, gestionnaire, comité de gestion, prestataire ?', 'Un incident où les rôles n’étaient pas clairs : qu’en avez-vous retenu ?'],
    solutions: [
      ['Alerte orale ou courriel informel', 'Rapide, mais aucune trace claire de la décision prise.'],
      ['Note d’alerte écrite type (risque, options, décision demandée)', 'Claire et traçable ; demande une petite discipline à chaque alerte.'],
      ['Tableau des rôles (RACI) validé par la direction', 'Chacun sait qui fait quoi ; à revoir à chaque changement d’équipe.'],
      ['Registre des décisions et des risques acceptés', 'Protège le responsable et l’établissement ; doit être tenu à jour.'],
      ['Clauses de responsabilité dans les contrats des prestataires', 'Clarifie les obligations ; à négocier au renouvellement des contrats.']
    ],
    outils: ['calc']
  },
  pays: {
    titre: 'Atelier transversal — Votre pays d’exercice', page: 'juridique.html',
    production: 'Fiche pays vérifiée',
    pourquoi: ['Chaque stagiaire est l’expert de son pays : c’est un vrai partage de connaissances.', 'Le responsable sait quelles règles locales s’ajoutent au RGPD.', 'Une fiche pays vérifiée et une liste de personnes à consulter.'],
    vous: ['Quels textes et autorités de protection des données ou de cybersécurité connaissez-vous dans votre pays ?', 'Comment vérifiez-vous qu’ils s’appliquent au statut de votre établissement ?', 'Comment vous tenez-vous informé et à qui demandez-vous une validation juridique ?'],
    coll: ['Quels textes et autorités s’appliquent dans vos pays ? Mettez-les en commun.', 'Quelles obligations locales vous ont surpris (lieu de stockage des données, déclaration d’incident, chiffrement) ?', 'Qui peut valider un point juridique (poste diplomatique, AEFE, avocat local, DPO) ?'],
    solutions: [
      ['Veille personnelle sur les sites officiels', 'Gratuite ; prend du temps et reste fragile si la personne change.'],
      ['Fiche pays mutualisée entre établissements de la zone', 'Travail partagé et mis à jour ensemble ; demande un responsable de la fiche.'],
      ['Validation par un juriste ou un avocat local', 'Fiable ; coûteux, à réserver aux questions importantes.'],
      ['Appui du DPO et des services de l’AEFE', 'Cohérent avec le réseau ; délais de réponse variables.'],
      ['Recherche assistée par IA, avec vérification des sources', 'Rapide pour défricher ; jamais suffisant sans source officielle.']
    ],
    outils: ['chatgpt-claude', 'anssi']
  },
  m4: {
    titre: '04 — Cartographier et inventorier', page: 'audit.html',
    production: 'Diagnostic et cartographie de mon infrastructure',
    pourquoi: ['On part des inventaires réels (ou de leur absence) dans chaque établissement.', 'Le responsable sait quel niveau d’inventaire viser selon sa taille et ses moyens.', 'Un diagnostic de son infrastructure et une liste de ce qu’il ne connaît pas encore.'],
    vous: ['Comment obtenez-vous aujourd’hui la liste des ordinateurs, serveurs, machines virtuelles et équipements réseau ?', 'Quels outils utilisez-vous et que faites-vous quand leurs chiffres ne sont pas les mêmes ?', 'Comment repérez-vous les appareils oubliés, ce qui dépend de quoi, et la date de vos informations ?'],
    coll: ['Quels outils d’inventaire utilisez-vous (GLPI, Intune, tableur, console antivirus…) ? Partagez forces et déceptions.', 'Comment repérez-vous les appareils oubliés (vieux ordinateurs, objets connectés, appareils personnels) ?', 'Quel niveau d’inventaire est raisonnable pour un petit établissement ? Pour un grand ?'],
    solutions: [
      ['Tableur partagé tenu à la main', 'Gratuit et immédiat ; vite périmé au-delà de quelques dizaines d’appareils.'],
      ['GLPI + GLPI Agent (libre)', 'Inventaire automatique et tickets ; serveur à héberger, à mettre à jour et à protéger.'],
      ['Console déjà disponible (Intune, outil de gestion des appareils, antivirus)', 'Souvent déjà payée ; ne voit que les appareils inscrits.'],
      ['Découverte réseau autorisée (Nmap) en complément', 'Révèle les appareils oubliés ; demande une autorisation et un cadre précis.'],
      ['Schéma d’architecture (diagrams.net)', 'Montre les dépendances ; doit être confronté à la réalité et mis à jour.']
    ],
    outils: ['glpi', 'intune-defender', 'nmap', 'drawio', 'calc', 'python']
  },
  m5: {
    titre: '05 — Détecter les vulnérabilités', page: 'audit.html',
    production: 'Processus de veille et de priorisation des failles',
    pourquoi: ['Les stagiaires comparent leurs façons de suivre les failles, outillées ou non.', 'Le responsable sait quel niveau d’outil correspond à son parc et à son équipe.', 'Un processus de veille et de priorisation adapté à son établissement.'],
    vous: ['Comment découvrez-vous aujourd’hui les failles de votre parc : veille, outil de recherche, avis des éditeurs, prestataire ?', 'Comment décidez-vous qu’une alerte vous concerne et qu’elle doit être traitée en priorité ?', 'Comment prouvez-vous qu’une mise à jour est bien installée et qu’elle n’a rien cassé ?'],
    coll: ['Comment êtes-vous informés des failles (CERT-FR, éditeur, prestataire, outil) ?', 'Qui a déjà utilisé un outil de recherche de failles ? Qu’est-ce que cela a vraiment apporté ? Quels pièges ?', 'Comment décidez-vous de ce qui passe en premier quand tout semble urgent ?'],
    solutions: [
      ['Abonnement aux alertes CERT-FR et des éditeurs (veille manuelle)', 'Gratuit et suffisant pour un petit parc ; dépend de la rigueur de la personne.'],
      ['Mises à jour automatiques sans outil de recherche (WAPT, Autopatch)', 'Traite la majorité des failles sans analyse ; il faut vérifier que les mises à jour s’installent.'],
      ['Greenbone / OpenVAS (libre, à héberger)', 'Vue détaillée des failles ; serveur à maintenir, fausses alertes à trier, autorisation nécessaire.'],
      ['Nessus ou outil commercial', 'Prise en main plus simple, assistance ; coût par nombre de machines.'],
      ['Rapports de la console existante (Defender, Intune)', 'Déjà inclus dans certaines licences ; couvre surtout les appareils gérés.'],
      ['Veille automatisée (CVE, EUVD, liste KEV)', 'Aide à prioriser ; demande un inventaire fiable pour savoir ce qui est concerné.']
    ],
    outils: ['greenbone', 'nessus', 'cve', 'intune-defender', 'wapt']
  },
  m6: {
    titre: '06 — Faire un audit avec l’aide de l’intelligence artificielle', page: 'proteger.html',
    production: 'Règles d’usage de l’IA pour l’équipe informatique',
    pourquoi: ['Chacun partage ses usages, ses réussites et ses inquiétudes face à l’IA.', 'Le responsable sait dans quels cas l’IA l’aide et dans quels cas elle est risquée.', 'Des règles d’usage de l’IA adaptées à son établissement.'],
    vous: ['Utilisez-vous déjà une IA pour analyser des rapports ou automatiser des tâches ? Pour quoi faire ?', 'Comment vérifiez-vous les résultats et les références qu’elle donne ?', 'Quelles règles appliquez-vous pour ne pas transmettre de données sensibles ? Comment distinguez-vous un fait d’une hypothèse ?'],
    coll: ['Quels usages de l’IA existent déjà dans vos équipes ? Lesquels vous inquiètent ?', 'Quelles règles avez-vous fixées (ou pas) sur les données envoyées à une IA ?', 'Une erreur ou une invention de l’IA que vous avez repérée : comment l’avez-vous vue ?'],
    solutions: [
      ['Pas d’IA pour l’analyse de sécurité', 'Aucun risque de fuite ; on se prive d’un gain de temps sur la rédaction.'],
      ['IA en ligne grand public, avec données inventées uniquement', 'Facile d’accès ; interdite pour toute donnée réelle de l’établissement.'],
      ['IA incluse dans le contrat de l’établissement (Copilot avec compte établissement)', 'Données mieux protégées ; vérifier le contrat avec le DPO.'],
      ['IA installée sur un ordinateur de l’établissement (Ollama, LM Studio)', 'Les données ne sortent pas ; demande un ordinateur puissant, et l’IA peut toujours se tromper.'],
      ['Calculs par programme (Python) + IA pour la rédaction', 'Chiffres fiables, IA limitée au texte ; demande un peu de programmation.']
    ],
    outils: ['ollama', 'chatgpt-claude', 'python']
  },
  m7: {
    titre: '07 — Protéger les comptes et les ordinateurs', page: 'proteger.html',
    production: 'Plan de protection des comptes et des postes',
    pourquoi: ['Les organisations des comptes sont très différentes d’un établissement à l’autre : on part de là.', 'Le responsable sait quelles mesures protègent le plus pour le moins d’effort.', 'Un plan de protection des comptes adapté à son annuaire (sur place, en ligne ou mixte).'],
    vous: ['Comment gérez-vous les comptes administrateurs, les droits et les comptes de service ?', 'Le travail de bureau et l’administration se font-ils avec des comptes séparés ? Comment retirez-vous les accès ?', 'Comment vérifiez-vous que les règles de sécurité des comptes s’appliquent vraiment, sans gêner les utilisateurs ?'],
    coll: ['Combien de personnes ont des droits d’administrateur chez vous ? Comparez grands et petits établissements.', 'Qui a déjà mis en place la double vérification (MFA) ? Comment les personnels l’ont-ils acceptée ?', 'Quelles difficultés avec les prestataires et les comptes partagés ?'],
    solutions: [
      ['Comptes d’administration séparés + double vérification (organisation)', 'Très efficace et presque gratuit ; demande de changer des habitudes.'],
      ['Windows LAPS (mot de passe administrateur différent par poste)', 'Gratuit, limite la propagation d’une attaque ; à déployer et vérifier.'],
      ['Bilan de l’annuaire (PingCastle, points de contrôle ANSSI)', 'Montre les faiblesses de l’annuaire ; licence PingCastle pour un autre établissement.'],
      ['Vérification du compte Microsoft 365 / Google (ScubaGear, Maester)', 'Gratuit, idéal sans serveur sur place ; certaines corrections demandent une licence.'],
      ['Intune / Defender si déjà sous licence', 'Gestion et protection intégrées ; dépend du contrat.'],
      ['Coffre-fort de mots de passe (Bitwarden, KeePassXC)', 'Fin des mots de passe sur papier ; le coffre doit être très bien protégé.']
    ],
    outils: ['pingcastle', 'powershell', 'scuba-maester', 'intune-defender', 'mots-de-passe', 'durcissement', 'bloodhound']
  },
  m8: {
    titre: '08 — Architecture réseau', page: 'proteger.html',
    production: 'Tableau des échanges réseau cible',
    pourquoi: ['Chaque réseau est unique : les stagiaires confrontent leurs choix de découpage.', 'Le responsable sait quel niveau de découpage viser selon son matériel et ses moyens.', 'Un tableau des échanges autorisés et une feuille de route de découpage du réseau.'],
    vous: ['Comment séparez-vous aujourd’hui les réseaux élèves, enseignants, administration, invités et serveurs ?', 'Comment notez-vous les échanges autorisés et les exceptions ?', 'Comment vérifiez-vous que les échanges interdits sont bien bloqués et que les services utiles marchent toujours ?'],
    coll: ['Comment vos réseaux sont-ils découpés aujourd’hui ?', 'Quel matériel utilisez-vous (box, pare-feu du marché, OPNsense…) et qui le gère ?', 'Un découpage qui a cassé un usage pédagogique : comment l’avez-vous réglé ?'],
    solutions: [
      ['Réseau à plat (aucun découpage)', 'Simple, mais une machine infectée peut atteindre toutes les autres.'],
      ['Wi-Fi séparé en 3 réseaux (personnels, élèves, invités)', 'Gain rapide, souvent possible avec le matériel existant.'],
      ['VLAN + pare-feu du marché avec assistance', 'Découpage complet et assistance ; coût du matériel et des licences.'],
      ['Pare-feu libre (OPNsense, pfSense)', 'Pas de licence ; demande des compétences et un suivi régulier.'],
      ['Connexion par compte personnel (802.1X, FreeRADIUS)', 'On sait qui se connecte ; plus complexe à mettre en place.'],
      ['Documentation du réseau (NetBox, diagrams.net)', 'Indispensable pour durer ; demande de la rigueur.']
    ],
    outils: ['reseau-libre', 'wireshark', 'nmap', 'drawio']
  },
  m9: {
    titre: '09 — Sauvegardes et continuité', page: 'proteger.html',
    production: 'Plan de sauvegarde et de reprise',
    pourquoi: ['Les pratiques de sauvegarde varient énormément : chacun apprend des réussites et des échecs des autres.', 'Le responsable sait si ses sauvegardes le protègent vraiment, et combien coûte une amélioration.', 'Un plan de sauvegarde et de reprise chiffré, avec un essai de restauration programmé.'],
    vous: ['Comment décidez-vous, avec les services, quelles données sauvegarder, combien de temps les garder et en combien de temps redémarrer ?', 'Quand avez-vous fait votre dernier essai de restauration et combien de temps a-t-il pris ?', 'Vos copies sont-elles séparées du reste (comptes, réseau, lieu) ? Savez-vous remettre en route ce dont elles dépendent ?'],
    coll: ['Quand avez-vous fait votre dernier essai de restauration ? Combien de temps a-t-il pris ?', 'Où sont vos copies ? Un rançongiciel pourrait-il les atteindre ?', 'Sauvegardez-vous Microsoft 365 ou Google ? Pourquoi, ou pourquoi pas ?'],
    solutions: [
      ['Copie sur un NAS dans l’établissement', 'Simple et rapide à restaurer ; ne protège ni du rançongiciel ni de l’incendie si c’est la seule copie.'],
      ['Veeam Community (gratuit jusqu’à 10 machines)', 'Complet et connu ; au-delà, licences payantes.'],
      ['Proxmox Backup Server, restic, BorgBackup (libres)', 'Gratuits et chiffrés ; demandent des compétences en ligne de commande.'],
      ['Sauvegarde en ligne chez un prestataire (abonnement)', 'Copie à l’extérieur sans effort ; coût récurrent et dépendance.'],
      ['Sauvegarde dédiée Microsoft 365 / Google', 'Protège contre les suppressions et les comptes piratés ; abonnement.'],
      ['Copie hors ligne sur disque débranché', 'Très résistante aux attaques ; demande une routine manuelle.']
    ],
    outils: ['veeam', 'pbs-restic', 'proxmox']
  },
  m10: {
    titre: '10 — Réagir à une attaque et faire son plan d’action', page: 'proteger.html',
    production: 'Fiche réflexe et feuille de route de mon établissement',
    pourquoi: ['Les incidents vécus par les uns deviennent l’expérience de tous.', 'Le responsable sait qui prévenir, quoi faire et quoi ne pas faire.', 'Une fiche réflexe et la feuille de route finale de son établissement.'],
    vous: ['Comment êtes-vous prévenu d’un incident et comment décidez-vous s’il est grave ?', 'Quels rôles et quelles procédures utilisez-vous pour décider, communiquer et garder les preuves ?', 'Comment évaluez-vous la reprise, et quelles leçons tirez-vous des incidents ou exercices passés ?'],
    coll: ['Racontez un incident vécu (sans détail qui permette de reconnaître l’établissement) : qu’est-ce qui a aidé, qu’est-ce qui a manqué ?', 'Qui prévenez-vous en premier, et dans quel ordre (direction, DPO, AEFE, autorités locales, assureur) ?', 'Comment surveillez-vous aujourd’hui : rien, console antivirus, Wazuh, prestataire ?'],
    solutions: [
      ['Fiche réflexe papier + annuaire de crise', 'Indispensable et gratuit ; à mettre à jour et à faire connaître.'],
      ['Exercice de crise sur table une fois par an', 'Révèle les failles d’organisation ; demande une demi-journée de la direction.'],
      ['Surveillance par la console existante (Defender, Google)', 'Déjà payée ; quelqu’un doit regarder les alertes.'],
      ['Wazuh (libre) + Sysmon', 'Surveillance complète sans licence ; serveur à maintenir et alertes à trier.'],
      ['Surveillance par un prestataire (SOC externalisé)', 'Surveillance permanente ; coût élevé, contrat à bien définir.'],
      ['Formation des personnels (SecNumacadémie, Cybermalveillance)', 'Réduit les erreurs humaines ; à renouveler chaque année.']
    ],
    outils: ['wazuh', 'sysmon', 'sensibilisation', 'anssi']
  }
};

const NOMS_OUTILS = {"glpi": "GLPI + GLPI Agent", "wazuh": "Wazuh", "greenbone": "Greenbone / OpenVAS Community", "powershell": "PowerShell / RSAT", "pingcastle": "PingCastle", "wireshark": "Wireshark / TShark", "nmap": "Nmap", "python": "Python", "drawio": "diagrams.net / draw.io", "cve": "CVE / NVD / EUVD / EPSS / CISA KEV", "ollama": "Ollama", "chatgpt-claude": "ChatGPT / Claude", "nessus": "Nessus Essentials", "github-actions": "GitHub Actions", "proxmox": "Proxmox VE", "virtualbox": "VirtualBox", "windows": "Windows Server 2025 / Windows 11 Enterprise", "linux": "Ubuntu Server / Debian", "calc": "LibreOffice Calc", "intune-defender": "Microsoft Intune / Defender for Endpoint", "scuba-maester": "ScubaGear / ScubaGoggles / Maester", "veeam": "Veeam Backup & Replication Community Edition", "pbs-restic": "Proxmox Backup Server / restic / BorgBackup", "sensibilisation": "SecNumacadémie / Cybermalveillance.gouv.fr / GoPhish", "wapt": "WAPT / winget / Windows Autopatch", "dmarc": "Tests SPF / DKIM / DMARC (internet.nl, MXToolbox)", "sysmon": "Sysmon / règles Sigma / Hayabusa", "anssi": "MonServiceSécurisé / guides ANSSI / ReCyF", "mots-de-passe": "Bitwarden / Vaultwarden / KeePassXC", "durcissement": "Microsoft Security Compliance Toolkit / CIS-CAT Lite / Lynis", "reseau-libre": "OPNsense / pfSense CE / FreeRADIUS / NetBox", "bloodhound": "BloodHound Community Edition / Purple Knight"};

// Démonstrations d'outils (page laboratoires) : rattachement aux ateliers
const DEMOS = {
  prep: 'formateur', ad: 'm7', tenant: 'm7', greenbone: 'm5', cve: 'm5', wazuh: 'm10', wireshark: 'm8', python: 'm6', recette: 'm10'
};

const OBSERVATION = [
  ['probleme', 'Quel problème de mon établissement cet outil pourrait-il résoudre ?'],
  ['prerequis', 'Ai-je les prérequis (serveur, licence, compétences, temps) ? Que me manque-t-il ?'],
  ['limites', 'Qu’est-ce que l’outil ne fait pas, ou ce qui me paraît risqué chez moi ?'],
  ['suite', 'Vais-je l’expérimenter après la formation ? Si oui, quand et avec qui ?']
];

// ---------- Sauvegarde locale ----------
const C22KEY = 'c22-donnees';
function c22Lire() { try { return JSON.parse(localStorage.getItem(C22KEY) || '{}') } catch (e) { return {} } }
function c22Ecrire(d) { try { localStorage.setItem(C22KEY, JSON.stringify(d)); return true } catch (e) { return false } }
function c22Set(k, v) { const d = c22Lire(); if (v === '' || v == null) delete d[k]; else d[k] = v; c22Ecrire(d) }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) }

function champ(k, label, rows, aide) {
  const id = 'c22-' + k.replace(/[^a-z0-9]/gi, '-');
  return `<label for="${id}">${esc(label)}</label>${aide ? `<p class="aide">${esc(aide)}</p>` : ''}<textarea id="${id}" data-c22="${esc(k)}" rows="${rows || 2}"></textarea>`;
}

function lierChamps(root) {
  const d = c22Lire();
  root.querySelectorAll('[data-c22]').forEach(el => {
    const k = el.dataset.c22;
    if (d[k] != null) el.value = d[k];
    const ev = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(ev, () => { c22Set(k, el.value); if (el.closest('.matrice')) calculMatrice(el.closest('.matrice')) });
  });
  root.querySelectorAll('.matrice').forEach(calculMatrice);
}

// ---------- Rendu des étapes ----------
function navEtapes(mod) {
  return `<nav class="etapes-nav" aria-label="Les 7 étapes de l’atelier">${ETAPES.map(([n, t]) => `<a href="#${mod}-e${n}"><b>${n}</b><span>${t}</span></a>`).join('')}</nav>`;
}

function blocPourquoi(a) {
  return `<details class="fold pourquoi"><summary>Pourquoi cet atelier ? (repères pour l’animateur)</summary><ul><li><b>Valoriser l’expérience :</b> ${esc(a.pourquoi[0])}</li><li><b>Aider à décider :</b> ${esc(a.pourquoi[1])}</li><li><b>Repartir avec :</b> ${esc(a.pourquoi[2])}</li></ul></details>`;
}

function etape2(mod, a) {
  return `<p class="consigne">Tour de table : chaque établissement présente en une minute son infrastructure, ses pratiques, ses outils, ses difficultés et les solutions déjà en place sur ce thème. Notez vos propres réponses : elles restent sur votre appareil et alimentent votre <a href="carnet-formation.html">document de synthèse</a>.</p>` +
    a.vous.map((q, i) => champ(`${mod}.vous.${i}`, (i + 1) + '. ' + q, 2)).join('');
}

function etape3(mod, a) {
  return `<p class="consigne">${esc(COLL_CONSIGNE)}</p><div class="questions-groupe"><b>Questions pour le groupe</b><ul>${a.coll.map(q => `<li>${esc(q)}</li>`).join('')}</ul></div>` +
    champ(`${mod}.coll.risques`, 'Risques, besoins et contraintes identifiés par le groupe', 2) +
    champ(`${mod}.coll.retenu`, 'Ce que je retiens des autres établissements (réussites, erreurs à éviter, idées)', 3);
}

function etape5(mod, a) {
  const tete = `<tr><th scope="col">Solution</th>${CRITERES.map((c, j) => `<th scope="col"><span>${esc(c)}</span><select data-c22="${mod}.mx.w.${j}" aria-label="Importance du critère ${esc(c)}" title="Importance pour mon établissement"><option value="">×1</option><option value="0">×0</option><option value="2">×2</option><option value="3">×3</option></select></th>`).join('')}<th scope="col">Score</th></tr>`;
  const lignes = a.solutions.map(([nom, rep], i) => `<tr data-i="${i}"><th scope="row"><b>${esc(nom)}</b><small>${esc(rep)}</small></th>${CRITERES.map((c, j) => `<td><select data-c22="${mod}.mx.${i}.${j}" aria-label="${esc(nom)} — ${esc(c)}"><option value=""></option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></td>`).join('')}<td class="score">–</td></tr>`).join('');
  const outils = (a.outils || []).map(id => `<a href="logiciels.html#${id}">${esc(NOMS_OUTILS[id] || id)}</a>`).join(' · ');
  return `<p class="consigne">Notez chaque solution <b>pour votre établissement</b> : 1 = défavorable, 2 = acceptable, 3 = favorable. Réglez l’importance de chaque critère (×0 à ×3) selon vos priorités. Le score n’impose rien : il aide à argumenter. Deux établissements peuvent légitimement arriver à des choix différents.</p>
  <div class="tablewrap"><table class="matrice" data-mod="${mod}">${tete}${lignes}</table></div>` +
    champ(`${mod}.mx.choix`, 'Ma décision et sa justification (pourquoi cette solution, pour mon contexte)', 3) +
    (outils ? `<p class="sub">Fiches détaillées des outils cités : ${outils}</p>` : '');
}

function calculMatrice(t) {
  const d = c22Lire(), mod = t.dataset.mod; let best = -1, bi = null;
  t.querySelectorAll('tr[data-i]').forEach(tr => {
    const i = tr.dataset.i; let s = 0, n = 0;
    CRITERES.forEach((c, j) => { const v = +d[`${mod}.mx.${i}.${j}`] || 0; const w = d[`${mod}.mx.w.${j}`] === undefined ? 1 : +d[`${mod}.mx.w.${j}`]; if (v) { s += v * w; n++ } });
    const cell = tr.querySelector('.score'); cell.textContent = n ? s : '–'; tr.classList.remove('meilleur');
    if (n && s > best) { best = s; bi = tr }
  });
  if (bi) bi.classList.add('meilleur');
}

function etape6(mod) {
  return `<p class="consigne">Au regard de votre infrastructure et de vos contraintes, que faites-vous de ce que vous avez entendu et découvert ?</p><div class="grille4">` +
    TRANSPO.map(([k, l, a]) => `<div>${champ(`${mod}.tr.${k}`, l, 3, a)}</div>`).join('') + '</div>';
}

function etape7(mod, a) {
  return `<p class="consigne">Terminez l’atelier en construisant <b>votre</b> stratégie sur ce thème. Elle alimente votre feuille de route finale (production : ${esc(a.production)}).</p><div class="grille2">` +
    STRATEGIE.map(([k, l, r]) => `<div>${champ(`${mod}.st.${k}`, l, r)}</div>`).join('') +
    `</div><p><a class="btn" href="carnet-formation.html#${mod}">Voir mon document de synthèse</a> <button class="btn" type="button" onclick="exportAtelier('${mod}')">Exporter cet atelier (CSV)</button></p>`;
}

function rendreEtapes() {
  document.querySelectorAll('[data-etapes-nav]').forEach(el => { el.outerHTML = navEtapes(el.dataset.etapesNav) });
  document.querySelectorAll('[data-pourquoi]').forEach(el => { const a = ATELIERS[el.dataset.pourquoi]; if (a) el.outerHTML = blocPourquoi(a) });
  document.querySelectorAll('.etape-zone').forEach(el => {
    const mod = el.dataset.mod, n = el.dataset.etape, a = ATELIERS[mod]; if (!a) return;
    el.innerHTML = n === '2' ? etape2(mod, a) : n === '3' ? etape3(mod, a) : n === '5' ? etape5(mod, a) : n === '6' ? etape6(mod) : n === '7' ? etape7(mod, a) : '';
  });
  document.querySelectorAll('.observation-zone').forEach(el => {
    const k = el.dataset.demo, mod = DEMOS[k];
    el.innerHTML = `<p class="consigne">Pendant la démonstration, observez avec les yeux de votre établissement. Ces notes alimentent votre document de synthèse${mod && ATELIERS[mod] ? ` (atelier ${esc(ATELIERS[mod].titre)})` : ''}.</p><div class="grille2">` +
      OBSERVATION.map(([q, l]) => `<div>${champ(`demo.${k}.${q}`, l, 2)}</div>`).join('') + '</div>';
  });
  lierChamps(document);
}

function exportAtelier(mod) {
  const d = c22Lire(), a = ATELIERS[mod]; const rows = [['Atelier', 'Étape', 'Question', 'Réponse']];
  a.vous.forEach((q, i) => rows.push([a.titre, '2 · Et vous ?', q, d[`${mod}.vous.${i}`] || '']));
  rows.push([a.titre, '3 · Réflexion collective', 'Risques, besoins, contraintes', d[`${mod}.coll.risques`] || '']);
  rows.push([a.titre, '3 · Réflexion collective', 'Ce que je retiens des autres', d[`${mod}.coll.retenu`] || '']);
  a.solutions.forEach(([nom], i) => rows.push([a.titre, '5 · Comparaison', nom, CRITERES.map((c, j) => c + ' ' + (d[`${mod}.mx.${i}.${j}`] || '-')).join(' | ')]));
  rows.push([a.titre, '5 · Comparaison', 'Décision', d[`${mod}.mx.choix`] || '']);
  TRANSPO.forEach(([k, l]) => rows.push([a.titre, '6 · Transposition', l, d[`${mod}.tr.${k}`] || '']));
  STRATEGIE.forEach(([k, l]) => rows.push([a.titre, '7 · Stratégie', l, d[`${mod}.st.${k}`] || '']));
  const protect = v => /^[\s]*[=+@-]/.test(v) ? "'" + v : v;
  download('atelier-' + mod + '.csv', csv(rows.map(r => r.map(protect))), 'text/csv;charset=utf-8');
}

// ---------- Portrait de l'établissement ----------
const PORTRAIT = [
  ['nom', 'Nom ou code de l’établissement', 'text'],
  ['pays', 'Pays et ville', 'text'],
  ['statut', 'Statut', ['', 'Gestion directe', 'Conventionné', 'Partenaire', 'Autre']],
  ['eleves', 'Nombre d’élèves', 'number'],
  ['personnels', 'Nombre de personnels', 'number'],
  ['postes', 'Nombre d’ordinateurs', 'number'],
  ['tablettes', 'Nombre de tablettes', 'number'],
  ['profil', 'Mon établissement ressemble plutôt à…', ['', 'Horizon (grand, serveurs sur place)', 'Azur (petit, tout en ligne)', 'Entre les deux']],
  ['comptes', 'Où sont gérés les comptes ?', ['', 'Active Directory sur place', 'Microsoft 365 (Entra ID)', 'Google Workspace', 'Mixte (sur place + en ligne)', 'Autre']],
  ['serveurs', 'Serveurs sur place (nombre, virtualisation)', 'text'],
  ['equipe', 'Équipe informatique (personnes, temps de travail)', 'text'],
  ['prestataire', 'Prestataire (rôle, fréquence)', 'text'],
  ['budget', 'Budget informatique annuel (ordre de grandeur)', ['', 'Très faible', 'Faible', 'Moyen', 'Confortable']],
  ['outils', 'Outils actuels (inventaire, protection, sauvegarde, surveillance, mises à jour)', 'area'],
  ['contraintes', 'Contraintes principales (techniques, humaines, budgétaires, réglementaires)', 'area'],
  ['forces', 'Trois forces de mon établissement', 'area'],
  ['fragilites', 'Trois fragilités de mon établissement', 'area'],
  ['attentes', 'Ce que j’attends de ces deux jours', 'area']
];

function rendrePortrait() {
  const z = document.getElementById('portrait-zone'); if (!z) return;
  z.innerHTML = '<div class="grille2">' + PORTRAIT.map(([k, l, t]) => {
    const id = 'c22-pf-' + k, key = 'pf.' + k;
    let f;
    if (Array.isArray(t)) f = `<select id="${id}" data-c22="${key}">${t.map(o => `<option>${esc(o)}</option>`).join('')}</select>`;
    else if (t === 'area') f = `<textarea id="${id}" data-c22="${key}" rows="3"></textarea>`;
    else f = `<input id="${id}" data-c22="${key}" type="${t}"${t === 'number' ? ' min="0"' : ''}>`;
    return `<div><label for="${id}">${esc(l)}</label>${f}</div>`;
  }).join('') + '</div>';
  z.querySelectorAll('input[data-c22]').forEach(el => { const d = c22Lire(); if (d[el.dataset.c22] != null) el.value = d[el.dataset.c22]; el.addEventListener('input', () => c22Set(el.dataset.c22, el.value)) });
  lierChamps(z);
}

function exportPortrait() {
  const d = c22Lire();
  const protect = v => /^[\s]*[=+@-]/.test(v) ? "'" + v : v;
  download('portrait-' + (d['pf.nom'] || 'etablissement').replace(/[^a-z0-9]+/gi, '-') + '.csv', csv([PORTRAIT.map(p => p[0]), PORTRAIT.map(p => protect(d['pf.' + p[0]] || ''))]), 'text/csv;charset=utf-8');
}

// Tableau des 22 établissements (formateur) : import local de plusieurs portraits CSV
function lireCSV(txt) {
  txt = txt.replace(/^﻿/, ''); const rows = []; let r = [], f = '', q = false;
  const sep = (txt.split('\n')[0].match(/;/g) || []).length >= (txt.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { f += '"'; i++ } else q = false } else f += c }
    else if (c === '"') q = true; else if (c === sep) { r.push(f); f = '' } else if (c === '\n') { r.push(f.replace(/\r$/, '')); rows.push(r); r = []; f = '' } else f += c;
  }
  if (f || r.length) { r.push(f); rows.push(r) }
  return rows.filter(x => x.some(v => v.trim()));
}

let PORTRAITS = [];
function importerPortraits(input) {
  const files = Array.from(input.files || []); let n = 0;
  files.forEach(file => {
    const rd = new FileReader();
    rd.onload = () => {
      const rows = lireCSV(rd.result);
      if (rows.length >= 2) { const h = rows[0]; rows.slice(1).forEach(r => { const o = {}; h.forEach((k, i) => o[k.trim()] = (r[i] || '').trim()); if (o.nom || o.pays) PORTRAITS.push(o) }) }
      if (++n === files.length) afficherPortraits();
    };
    rd.readAsText(file, 'utf-8');
  });
}
function ajouterMonPortrait() {
  const d = c22Lire(), o = {}; PORTRAIT.forEach(([k]) => o[k] = d['pf.' + k] || '');
  if (!o.nom && !o.pays) { alerteDouce('Remplissez d’abord votre portrait.'); return }
  PORTRAITS.push(o); afficherPortraits();
}
function alerteDouce(t) { const z = document.getElementById('mur-info'); if (z) z.textContent = t }
function afficherPortraits() {
  const z = document.getElementById('mur-zone'); if (!z) return;
  const compte = k => { const m = {}; PORTRAITS.forEach(p => { const v = p[k] || 'non renseigné'; m[v] = (m[v] || 0) + 1 }); return Object.entries(m).sort((a, b) => b[1] - a[1]) };
  const total = k => PORTRAITS.reduce((s, p) => s + (parseInt(p[k], 10) || 0), 0);
  const puces = k => compte(k).map(([v, n]) => `<span class="puce">${esc(v)} <b>${n}</b></span>`).join(' ');
  alerteDouce(PORTRAITS.length + ' établissement(s) affiché(s) sur 22.');
  z.innerHTML = `<div class="sommes mur-chiffres"><div class="grid5"><div class="somme"><b>${PORTRAITS.length}</b><i>établissements</i></div><div class="somme"><b>${total('eleves').toLocaleString('fr-FR')}</b><i>élèves</i></div><div class="somme"><b>${total('personnels').toLocaleString('fr-FR')}</b><i>personnels</i></div><div class="somme"><b>${total('postes').toLocaleString('fr-FR')}</b><i>ordinateurs</i></div><div class="somme"><b>${compte('pays').length}</b><i>pays</i></div></div></div>
  <h3>Profils</h3><p>${puces('profil')}</p><h3>Gestion des comptes</h3><p>${puces('comptes')}</p><h3>Budget</h3><p>${puces('budget')}</p>
  <div class="tablewrap"><table><thead><tr><th>Établissement</th><th>Pays</th><th>Profil</th><th>Comptes</th><th>Ordinateurs</th><th>Équipe</th><th>Forces</th><th>Fragilités</th></tr></thead><tbody>${PORTRAITS.map(p => `<tr><td>${esc(p.nom)}</td><td>${esc(p.pays)}</td><td>${esc(p.profil)}</td><td>${esc(p.comptes)}</td><td>${esc(p.postes)}</td><td>${esc(p.equipe)}</td><td>${esc(p.forces)}</td><td>${esc(p.fragilites)}</td></tr>`).join('')}</tbody></table></div>`;
}

// ---------- Document de synthèse ----------
function val(d, k) { return (d[k] || '').trim() }
function para(t) { return t ? `<p>${esc(t).replace(/\n/g, '<br>')}</p>` : '<p class="vide">Pas encore rempli.</p>' }

function rendreSynthese() {
  const z = document.getElementById('synthese-zone'); if (!z) return;
  const d = c22Lire(); let h = '';
  h += `<section class="synth" id="synth-portrait"><h2>Portrait de mon établissement</h2><dl class="dl2">${PORTRAIT.map(([k, l]) => `<dt>${esc(l)}</dt><dd>${esc(val(d, 'pf.' + k)) || '<span class="vide">—</span>'}</dd>`).join('')}</dl><p class="sub"><a href="etablissements.html#portrait">Compléter mon portrait</a></p></section>`;
  const horizons = { court: [], moyen: [], long: [] }, ind = [], dir = [];
  Object.entries(ATELIERS).forEach(([mod, a]) => {
    const choix = val(d, `${mod}.mx.choix`);
    ['court', 'moyen', 'long'].forEach(k => { const v = val(d, `${mod}.st.${k}`); if (v) horizons[k].push([a.titre, v]) });
    const vi = val(d, `${mod}.st.indicateurs`); if (vi) ind.push([a.titre, vi]);
    const vd = val(d, `${mod}.st.direction`); if (vd) dir.push([a.titre, vd]);
    const demos = Object.entries(DEMOS).filter(([, m]) => m === mod).map(([k]) => OBSERVATION.map(([q, l]) => [l, val(d, `demo.${k}.${q}`)]).filter(x => x[1]).map(([l, v]) => `<li><b>${esc(l)}</b> ${esc(v)}</li>`).join('')).join('');
    h += `<section class="synth" id="${mod}"><h2>${esc(a.titre)}</h2><p class="sub">Production : ${esc(a.production)} · <a href="${a.page}#${mod}">ouvrir l’atelier</a></p>
      <h3>Comment je fais aujourd’hui</h3>${a.vous.map((q, i) => val(d, `${mod}.vous.${i}`) ? `<p><b>${esc(q)}</b><br>${esc(val(d, `${mod}.vous.${i}`))}</p>` : '').join('') || para('')}
      <h3>Ce que j’ai retenu des autres établissements</h3>${para(val(d, `${mod}.coll.retenu`))}
      ${demos ? `<h3>Notes de démonstration</h3><ul>${demos}</ul>` : ''}
      <h3>Ma décision</h3>${para(choix)}
      <h3>Transposition</h3><dl class="dl2">${TRANSPO.map(([k, l]) => `<dt>${esc(l)}</dt><dd>${esc(val(d, `${mod}.tr.${k}`)) || '<span class="vide">—</span>'}</dd>`).join('')}</dl>
      <h3>Ma stratégie</h3><dl class="dl2">${STRATEGIE.map(([k, l]) => `<dt>${esc(l)}</dt><dd>${esc(val(d, `${mod}.st.${k}`)).replace(/\n/g, '<br>') || '<span class="vide">—</span>'}</dd>`).join('')}</dl></section>`;
  });
  const liste = arr => arr.length ? `<ul>${arr.map(([t, v]) => `<li><b>${esc(t)} :</b> ${esc(v).replace(/\n/g, '<br>')}</li>`).join('')}</ul>` : '<p class="vide">À compléter dans les ateliers (étape 7).</p>';
  h += `<section class="synth feuille" id="feuille-de-route"><h2>Ma feuille de route</h2><p class="sub">Rassemble automatiquement les étapes 7 de tous les ateliers.</p>
    <h3>Court terme (moins de 3 mois)</h3>${liste(horizons.court)}<h3>Moyen terme (3 à 12 mois)</h3>${liste(horizons.moyen)}<h3>Long terme (plus d’un an)</h3>${liste(horizons.long)}
    <h3>Indicateurs de suivi</h3>${liste(ind)}<h3>Argumentaire pour la direction</h3>${liste(dir)}</section>`;
  z.innerHTML = h;
  const n = Object.keys(d).length; const info = document.getElementById('synthese-info');
  if (info) info.textContent = n ? n + ' réponse(s) enregistrée(s) sur cet appareil.' : 'Aucune réponse enregistrée pour l’instant sur cet appareil.';
}

function exportSyntheseJSON() { download('ma-strategie-cyber.json', JSON.stringify({ version: 1, date: new Date().toISOString(), donnees: c22Lire() }, null, 1), 'application/json') }
function exportSyntheseCSV() {
  const d = c22Lire(); const protect = v => /^[\s]*[=+@-]/.test(v) ? "'" + v : v;
  download('ma-strategie-cyber.csv', csv([['Clé', 'Réponse'], ...Object.entries(d).sort().map(([k, v]) => [k, protect(v)])]), 'text/csv;charset=utf-8');
}
function importSynthese(input) {
  const f = input.files && input.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => { try { const o = JSON.parse(rd.result); if (!o.donnees) throw 0; c22Ecrire(Object.assign(c22Lire(), o.donnees)); rendreSynthese() } catch (e) { const i = document.getElementById('synthese-info'); if (i) i.textContent = 'Fichier non reconnu : utilisez un fichier exporté depuis cette page.' } };
  rd.readAsText(f, 'utf-8');
}
function effacerSynthese(btn) {
  if (btn.dataset.ok !== '1') { btn.dataset.ok = '1'; btn.textContent = 'Cliquer encore pour tout effacer'; setTimeout(() => { btn.dataset.ok = ''; btn.textContent = 'Tout effacer sur cet appareil' }, 4000); return }
  try { localStorage.removeItem(C22KEY) } catch (e) { }
  btn.dataset.ok = ''; btn.textContent = 'Tout effacer sur cet appareil'; rendreSynthese();
}

function initParcours() { rendreEtapes(); rendrePortrait(); rendreSynthese() }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initParcours); else initParcours();
