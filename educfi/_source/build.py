#!/usr/bin/env python3
"""Génère le site EDUCFI à partir des fiches JSON.

Usage (depuis le dossier educfi/) :
    python3 _source/build.py

Les fiches sont dans _source/fiches-*.json. Le script écrit :
index.html, demarche.html, fiches.html, passeport.html, ressources.html,
organiser.html et une page par fiche dans fiches/.
"""
import html
import json
from pathlib import Path

SRC = Path(__file__).resolve().parent
OUT = SRC.parent
E = html.escape

MODULES = {
    "budget": ("Budget", "Prévoir ses ressources et ses dépenses, distinguer besoins et envies, comparer les prix et le coût total d'un achat."),
    "compte": ("Compte bancaire", "Comprendre à quoi sert un compte, lire un relevé, suivre son solde, connaître ses droits."),
    "epargne": ("Épargne", "Mettre de côté pour un projet ou un imprévu ; comprendre l'effet du temps, de l'inflation et du risque."),
    "credit": ("Crédit", "Emprunter coûte : calculer le coût total, vérifier sa capacité à rembourser chaque mois."),
    "paiement": ("Moyens de paiement", "Espèces, carte, virement, téléphone : fonctionnement, frais, plafonds et sécurité."),
    "arnaques": ("Arnaques", "Reconnaître l'hameçonnage et les fausses promesses de gain, protéger ses données, savoir où signaler."),
}
NIVEAUX = ["Cycle 2", "Cycle 3", "Cycle 4", "Lycée général et technologique", "Voie professionnelle"]
FAMILLES = ["Mathématiques", "Français", "Langues vivantes", "Histoire-géographie et EMC",
            "Physique-chimie et SVT", "Technologie, SNT et NSI", "Documentation et EMI",
            "Économie, gestion et SES", "Prévention santé environnement", "Arts"]

UMAMI = '<script defer src="https://cloud.umami.is/script.js" data-website-id="09bb50e4-e5cd-47d4-b231-1551e99b2df5" data-domains="xseorkly.github.io"></script>'
NAV = [("index", "Accueil"), ("demarche", "La démarche"), ("fiches", "Fiches séances"),
       ("passeport", "Passeport EDUCFI en 4e"), ("ressources", "Ressources"), ("organiser", "Organiser en établissement")]


def load_fiches():
    fiches = []
    for name in ["fiches-ecole.json", "fiches-college.json", "fiches-lycee.json"]:
        fiches += json.loads((SRC / name).read_text(encoding="utf-8"))
    fiches.sort(key=lambda f: NIVEAUX.index(f["niveau"]))
    for f in fiches:
        assert f["module"] in MODULES, f["slug"]
        assert f["famille"] in FAMILLES, f["slug"]
    return fiches


def page(title, active, body, prefix="", description=""):
    cur = ' class="active" aria-current="page"'
    nav = "".join(
        f'<a href="{prefix}{key}.html"{cur if key == active else ""}>{E(label)}</a>'
        for key, label in NAV)
    desc = E(description or "Fiches séances prêtes à l'emploi pour travailler l'éducation financière dans sa discipline, de l'école au lycée.")
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)} · EDUCFI dans les disciplines</title>
<meta name="description" content="{desc}">
<link rel="stylesheet" href="{prefix}style.css">
{UMAMI}
</head>
<body>
<header class="site">
  <div class="mast">
    <a class="brand" href="{prefix}index.html"><span class="mark" aria-hidden="true">€</span><span>EDUCFI dans les disciplines<small>L'éducation financière, de l'école au lycée</small></span></a>
  </div>
  <nav aria-label="Navigation principale">{nav}</nav>
</header>
<main id="main">
{body}
</main>
<footer class="site">
  <p>EF2D Technologie Fehmi KLABI – Groupe EducFi AEFE · Données des fiches fictives · Aucun conseil d'investissement ni produit commercial.</p>
</footer>
</body>
</html>
"""


def ext(url):
    return "" if url.startswith("../") else ' target="_blank" rel="noopener"'


def tag(text, cls=""):
    return f'<span class="tag {cls}">{E(text)}</span>'


def card(f, prefix=""):
    label = MODULES[f["module"]][0]
    return f"""<article class="card fiche-card" data-niveau="{E(f['niveau'])}" data-famille="{E(f['famille'])}" data-module="{f['module']}">
  <div class="tags">{tag(f['classe'])}{tag(f['discipline'])}{tag(label, 'mod mod-' + f['module'])}</div>
  <h3><a href="{prefix}fiches/{f['slug']}.html">{E(f['titre'])}</a></h3>
  <p class="q">« {E(f['question'])} »</p>
  <p class="muted">{E(f['niveau'])} · {E(f['duree'])}</p>
</article>"""


def lst(items, ordered=False):
    t = "ol" if ordered else "ul"
    return f"<{t}>" + "".join(f"<li>{E(i)}</li>" for i in items) + f"</{t}>"


def fiche_page(f, prev, nxt):
    mod_label = MODULES[f["module"]][0]
    disc = f["discipline"] if f["discipline"].isupper() else f["discipline"][0].lower() + f["discipline"][1:]
    el = f["eleve"]
    eleve = f'<p>{E(el["situation"])}</p>'
    if "donnees" in el:
        eleve += lst(el["donnees"])
    if "tableau" in el:
        t = el["tableau"]
        eleve += '<div class="scroll"><table><thead><tr>' + "".join(f"<th>{E(h)}</th>" for h in t["entetes"]) + "</tr></thead><tbody>"
        eleve += "".join("<tr>" + "".join(f"<td>{E(c)}</td>" for c in row) + "</tr>" for row in t["lignes"]) + "</tbody></table></div>"
    eleve += "<h3>Consignes</h3>" + lst(el["consignes"], ordered=True)
    res = "".join(
        f'<li><a href="{E(r["url"])}"{ext(r["url"])}>{E(r["titre"])}</a> <span class="muted">· {E(r["source"])}</span></li>'
        for r in f["ressources"])
    pager = '<nav class="pager" aria-label="Autres fiches">'
    pager += f'<a href="{prev["slug"]}.html">← {E(prev["titre"])}</a>' if prev else "<span></span>"
    pager += f'<a href="{nxt["slug"]}.html">{E(nxt["titre"])} →</a>' if nxt else "<span></span>"
    pager += "</nav>"
    body = f"""<p class="crumbs no-print"><a href="../fiches.html">Fiches séances</a> › {E(f['niveau'])}</p>
<article class="fiche">
  <div class="tags">{tag(f['niveau'])}{tag(f['classe'])}{tag(f['discipline'])}{tag(f['duree'])}{tag('Module : ' + mod_label, 'mod mod-' + f['module'])}{tag('Domaine UE-OCDE : ' + f['domaine'])}</div>
  <h1>{E(f['titre'])}</h1>
  <p class="question">« {E(f['question'])} »</p>
  <div class="actions no-print"><button type="button" onclick="window.print()">Imprimer la fiche</button><button type="button" onclick="document.documentElement.classList.add('only-eleve');window.print()">Imprimer le document élève</button></div>
  <div class="two">
    <section class="box disc"><h2>Ce que l'élève apprend en {E(disc)}</h2><p>{E(f['en_discipline'])}</p></section>
    <section class="box money"><h2>Ce que l'élève apprend sur l'argent</h2><p>{E(f['sur_argent'])}</p></section>
  </div>
  <section><h2>Déroulé</h2>{lst(f['deroule'], ordered=True)}</section>
  <section id="eleve" class="eleve"><h2>Document élève</h2><p class="print-only muted">{E(f['titre'])} · {E(f['classe'])}</p>{eleve}</section>
  <section class="corrige"><h2>Corrigé</h2>{lst(f['corrige'])}</section>
  <section class="retenir"><h2>À retenir</h2><p>{E(f['retenir'])}</p></section>
  <section class="two">
    <div class="box"><h2>Pour simplifier</h2><p>{E(f['simplifier'])}</p></div>
    <div class="box"><h2>Pour approfondir</h2><p>{E(f['approfondir'])}</p></div>
  </section>
  <section><h2>Pour aller plus loin</h2><ul class="links">{res}</ul></section>
  <section class="box aefe"><h2>Dans un établissement à l'étranger</h2><p>{E(f['aefe'])}</p></section>
</article>
{pager}
<script>window.addEventListener('afterprint',function(){{document.documentElement.classList.remove('only-eleve')}});</script>"""
    return page(f["titre"], "fiches", body, prefix="../", description=f["question"])


def index_page(fiches):
    by = {f["slug"]: f for f in fiches}
    une = "".join(card(by[s]) for s in ["smartphone-quatre-ans", "faux-sms", "comptant-ou-douze-fois"])
    niv = "".join(f'<a class="chip" href="fiches.html?niveau={E(n)}">{E(n)} <b>{sum(f["niveau"] == n for f in fiches)}</b></a>' for n in NIVEAUX)
    fam = "".join(f'<a class="chip" href="fiches.html?famille={E(n)}">{E(n)} <b>{sum(f["famille"] == n for f in fiches)}</b></a>' for n in FAMILLES if any(f["famille"] == n for f in fiches))
    mod = "".join(f'<a class="chip" href="passeport.html#{k}">{E(v[0])}</a>' for k, v in MODULES.items())
    body = f"""<section class="hero">
  <p class="eyebrow">Pour les enseignants, de l'école au lycée</p>
  <h1>L'éducation financière dans votre discipline</h1>
  <p class="lead">Votre discipline sait déjà répondre à une question d'argent. Ce site vous aide à la poser.</p>
  <p>Chaque fiche part d'une notion de votre programme (proportionnalité, énergie, argumentation, réseaux…) et se termine par une vraie décision : acheter ou non, réparer ou remplacer, payer comptant ou à crédit, cliquer ou non. Pas de cours en plus : une séance que vous faites déjà, mise en situation.</p>
  <p><a class="action" href="fiches.html">Voir les {len(fiches)} fiches séances</a> <a class="action alt" href="demarche.html">Comprendre la démarche</a></p>
</section>
<section>
  <h2>Trouver une fiche</h2>
  <div class="entries">
    <div><h3>Par niveau</h3><div class="chips">{niv}</div></div>
    <div><h3>Par discipline</h3><div class="chips">{fam}</div></div>
    <div><h3>Par module du passeport</h3><div class="chips">{mod}</div></div>
  </div>
</section>
<section class="notice">
  <h2>Depuis la rentrée 2026, tous les élèves de 4e passent le passeport EDUCFI</h2>
  <p>Six modules (budget, compte bancaire, épargne, crédit, moyens de paiement, arnaques), environ 3 heures, aucune discipline désignée : chaque professeur peut en porter une partie. <a href="passeport.html">Voir quelles fiches couvrent chaque module</a>.</p>
</section>
<section>
  <h2>À la une</h2>
  <div class="grid">{une}</div>
</section>
<section>
  <h2>Quatre principes</h2>
  <div class="grid four">
    <div class="box"><h3>La discipline d'abord</h3><p>Chaque fiche enseigne une notion du programme. L'argent est le contexte, pas un cours en plus.</p></div>
    <div class="box"><h3>Une vraie décision</h3><p>L'élève choisit et justifie, à partir de ses calculs ou de son analyse.</p></div>
    <div class="box"><h3>Prêt à l'emploi</h3><p>Déroulé, document élève, corrigé, différenciation : tout est sur la fiche.</p></div>
    <div class="box"><h3>Neutre et prudent</h3><p>Données fictives, aucune question sur l'argent des familles, aucun produit ni conseil de placement.</p></div>
  </div>
</section>"""
    return page("Accueil", "index", body)


def demarche_page():
    body = """<h1>La démarche</h1>
<p class="lead">Partir d'une question que l'élève peut se poser dans sa vie. Pour y répondre, il doit utiliser ce que votre discipline lui apprend. La décision financière est le résultat de ce travail, pas un prétexte.</p>
<div class="steps">
  <div><b>1 · Se poser une question</b>Une situation concrète, formulée avec les mots de l'élève : « Ai-je assez pour le goûter ? »</div>
  <div><b>2 · Mobiliser la discipline</b>Calculer, mesurer, lire, analyser une image, argumenter, modéliser.</div>
  <div><b>3 · Décider</b>Comparer les solutions et justifier un choix.</div>
  <div><b>4 · Transférer</b>Retenir une règle simple, réutilisable face à une autre décision.</div>
</div>
<section class="box example">
  <h2>Un exemple en technologie</h2>
  <p>L'objectif reste disciplinaire : comparer des solutions techniques et lire un indice de réparabilité. On ajoute des prix et une durée de quatre ans : l'élève découvre que le téléphone le moins cher à l'achat n'est pas le moins cher à garder. <a href="fiches/smartphone-quatre-ans.html">Voir la fiche</a>.</p>
</section>
<h2>Trois façons de faire le lien</h2>
<div class="grid three">
  <div class="box"><h3>Le lien existe déjà</h3><p>La notion est financière par nature : pourcentages, proportionnalité des prix, relevé de compte.</p></div>
  <div class="box"><h3>On prolonge</h3><p>Une question ou une donnée en plus suffit : un tarif d'électricité après le calcul de E = P × t.</p></div>
  <div class="box"><h3>On change le contexte</h3><p>On garde l'objectif disciplinaire et on change le support : une publicité de crédit pour travailler l'argumentation.</p></div>
</div>
<h2>Une progression de l'école au lycée</h2>
<div class="scroll"><table>
<thead><tr><th>Niveau</th><th>L'élève apprend à…</th><th>Exemple de question</th></tr></thead>
<tbody>
<tr><td>Avant 6 ans</td><td>Échanger, compter une petite quantité, choisir, attendre. Ce sont des prérequis, pas encore de l'éducation financière.</td><td>« J'ai trois jetons : quel panier puis-je prendre ? »</td></tr>
<tr><td>Cycle 2</td><td>Utiliser euros et centimes, respecter une somme, vérifier la monnaie.</td><td>« Ai-je assez pour le goûter ? »</td></tr>
<tr><td>Cycle 3</td><td>Comparer des prix, épargner vers un objectif, distinguer besoin et envie.</td><td>« Quel paquet est le moins cher au kilo ? »</td></tr>
<tr><td>Cycle 4</td><td>Les six modules du passeport : budget, compte, épargne, crédit, paiements, arnaques.</td><td>« Comptant ou en 12 fois ? »</td></tr>
<tr><td>Lycée</td><td>Inflation, risque et rendement, sécurité en ligne, gestion d'un projet.</td><td>« Mon salaire augmente : suis-je plus riche ? »</td></tr>
<tr><td>Voie professionnelle</td><td>Salaire, premier logement, prix et factures, imprévus.</td><td>« Comment payer mon premier logement ? »</td></tr>
</tbody></table></div>
<h2>Règles communes à toutes les fiches</h2>
<ul>
<li>Les montants sont fictifs. On ne demande jamais aux élèves l'argent ou les revenus de leur famille.</li>
<li>Aucun produit, aucune marque réelle mise en avant, aucun conseil de placement.</li>
<li>Les règles citées (droit au compte, TVA, numéro de signalement…) sont françaises. Dans un établissement à l'étranger, chaque fiche indique ce qu'il faut adapter.</li>
</ul>
<p><a class="action" href="fiches.html">Voir les fiches séances</a></p>"""
    return page("La démarche", "demarche", body)


def fiches_page(fiches):
    opts = lambda vals: "".join(f'<option value="{E(v)}">{E(v)}</option>' for v in vals)
    fam = [x for x in FAMILLES if any(f["famille"] == x for f in fiches)]
    mods = "".join(f'<option value="{k}">{E(v[0])}</option>' for k, v in MODULES.items())
    cards = "".join(card(f) for f in fiches)
    body = f"""<h1>Fiches séances</h1>
<p class="lead">{len(fiches)} séances complètes : question de l'élève, déroulé, document élève imprimable, corrigé et pistes de différenciation.</p>
<form class="filters no-print" id="filters">
  <label>Niveau<select name="niveau"><option value="">Tous</option>{opts(NIVEAUX)}</select></label>
  <label>Discipline<select name="famille"><option value="">Toutes</option>{opts(fam)}</select></label>
  <label>Module du passeport<select name="module"><option value="">Tous</option>{mods}</select></label>
</form>
<p class="muted" id="count" aria-live="polite"></p>
<div class="grid" id="cards">{cards}</div>
<script>
(function(){{
  var form=document.getElementById('filters'),cards=[].slice.call(document.querySelectorAll('.fiche-card'));
  var p=new URLSearchParams(location.search);
  ['niveau','famille','module'].forEach(function(k){{if(p.get(k))form[k].value=p.get(k)}});
  function run(){{
    var n=0;
    cards.forEach(function(c){{
      var ok=['niveau','famille','module'].every(function(k){{return !form[k].value||c.dataset[k]===form[k].value}});
      c.hidden=!ok;if(ok)n++;
    }});
    document.getElementById('count').textContent=n+(n>1?' fiches':' fiche');
  }}
  form.addEventListener('change',run);run();
}})();
</script>"""
    return page("Fiches séances", "fiches", body)


def passeport_page(fiches):
    blocks = ""
    for k, (label, desc) in MODULES.items():
        fs = [f for f in fiches if f["module"] == k]
        items = "".join(f'<li><a href="fiches/{f["slug"]}.html">{E(f["titre"])}</a> <span class="muted">· {E(f["classe"])} · {E(f["discipline"])}</span></li>' for f in fs)
        blocks += f"""<section class="module" id="{k}"><h2><span class="tag mod mod-{k}">{E(label)}</span></h2><p>{E(desc)}</p><ul>{items}</ul></section>"""
    body = f"""<h1>Le passeport EDUCFI en 4e</h1>
<p class="lead">Depuis la rentrée 2026, le passeport EDUCFI concerne tous les élèves de 4e, de 4e SEGPA et de 3e prépa-métiers, ainsi que la voie professionnelle. Aucune discipline n'est désignée : chaque professeur peut porter une partie des modules.</p>
<div class="grid three facts">
  <div class="box"><h3>Environ 3 heures</h3><p>Quiz compris. Il est conseillé de répartir le travail en plusieurs séances, éventuellement entre plusieurs professeurs.</p></div>
  <div class="box"><h3>Six modules</h3><p>Budget, compte bancaire, épargne, crédit, moyens de paiement, arnaques. Ils se traitent dans l'ordre que l'on veut.</p></div>
  <div class="box"><h3>Un quiz de validation</h3><p>10 ou 20 questions. Le passeport est validé quand l'élève répond juste à au moins la moitié des questions.</p></div>
</div>
<p>Texte de référence : <a href="https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2603225N" target="_blank" rel="noopener">note de service, BO n° 10 du 5 mars 2026</a> · <a href="https://eduscol.education.gouv.fr/sites/default/files/document/faq-passeport-educfi-college-128562.pdf" target="_blank" rel="noopener">FAQ du passeport au collège (éduscol)</a>.</p>
<h2>Les six modules et les fiches qui les portent</h2>
<p>Chaque module est relié aux fiches de ce site, toutes disciplines confondues. Une équipe peut ainsi se répartir les modules : un en mathématiques, un en technologie, un en français…</p>
{blocks}
<section class="box aefe"><h2>Dans un établissement à l'étranger</h2><p>Les modalités d'inscription et de validation du passeport (plateforme, saisie dans SIECLE) sont prévues pour les établissements publics et privés sous contrat en France. Vérifiez auprès de votre service pédagogique les conditions applicables à votre établissement. Les fiches, elles, s'utilisent partout.</p></section>"""
    return page("Passeport EDUCFI en 4e", "passeport", body)


def ressources_page():
    def links(items):
        return '<ul class="links">' + "".join(
            f'<li><a href="{E(u)}"{ext(u)}>{E(t)}</a> <span class="muted">· {E(d)}</span></li>' for t, d, u in items) + "</ul>"
    officiels = [
        ("Note de service sur le passeport EDUCFI, BO n° 10 du 5 mars 2026", "Texte de référence", "https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2603225N"),
        ("FAQ du passeport EDUCFI au collège, rentrée 2026", "éduscol", "https://eduscol.education.gouv.fr/sites/default/files/document/faq-passeport-educfi-college-128562.pdf"),
        ("FAQ du passeport EDUCFI en voie professionnelle", "éduscol", "https://eduscol.education.gouv.fr/sites/default/files/document/faq-passeport-educfi-voie-professionnelle-128565.pdf"),
        ("Page éduscol de l'éducation économique, budgétaire et financière", "Toutes les ressources nationales", "https://eduscol.education.gouv.fr/4686/education-economique-budgetaire-et-financiere-educfi"),
        ("L'éducation économique, budgétaire et financière", "Ministère de l'Éducation nationale", "https://www.education.gouv.fr/l-education-economique-budgetaire-et-financiere-educfi-380313"),
        ("Cadre de compétences financières pour les enfants et les jeunes (UE-OCDE, 2023)", "4 domaines, 3 tranches d'âge", "https://finance.ec.europa.eu/system/files/2023-12/230927-financial-competence-framework-children-youth_fr.pdf"),
    ]
    eduscol = [
        ("L'EDUCFI au cœur des enseignements (collège)", "Liens avec chaque programme disciplinaire", "https://www.pedagogie.ac-nice.fr/mathematiques/wp-content/uploads/sites/30/2025/04/RA24_Educfi_College_AuCoeurEnseignements.pdf"),
        ("Éducation financière au cycle 4 : programmes et compétences disciplinaires", "éduscol", "https://eduscol.education.fr/document/12679/download"),
        ("Séquence « Gérer son budget : un vrai dilemme ! » (français et mathématiques)", "éduscol, cycle 4", "https://eduscol.education.fr/document/12682/download"),
        ("Carnet de bord de l'organisation du passeport en établissement", "éduscol", "https://eduscol.education.fr/document/12673/download"),
        ("Fiche d'activités optionnelles EDUCFI", "éduscol", "https://eduscol.education.gouv.fr/sites/default/files/document/fiche-activites-optionnelles-educfi-126434.pdf"),
    ]
    bdf = [
        ("Mes questions d'argent – espace enseignants", "Portail national, par cycle", "https://www.mesquestionsdargent.fr/enseignants"),
        ("Ressources pour les cycles 2 et 3", "Mes questions d'argent", "https://www.mesquestionsdargent.fr/enseignants/pour-les-cycles-2-et-3"),
        ("Ressources pour le cycle 4", "Mes questions d'argent", "https://www.mesquestionsdargent.fr/enseignants/pour-le-cycle-4"),
        ("Ressources pour le lycée", "Mes questions d'argent", "https://www.mesquestionsdargent.fr/enseignants/pour-le-lycee"),
        ("Mon cahier financier (6-10, 11-15, 16-25 ans)", "Cahiers d'activités", "https://www.mesquestionsdargent.fr/budget/mes-questions-d%E2%80%99argent-mon-cahier-financier"),
        ("Mes questions d'argent : le jeu", "Jeu de plateau à télécharger", "https://www.mesquestionsdargent.fr/budget/mes-questions-d-argent-le-jeu"),
        ("La Minute Cash !", "Websérie pour les jeunes", "https://www.mesquestionsdargent.fr/jeunes/webserie-la-minute-cash"),
        ("ABC de l'économie", "Culture économique : fiches, jeux, vidéos", "https://abc-economie.banque-france.fr/"),
        ("#Aventure Entrepreneur", "Jeu sur la création d'entreprise", "https://www.mesquestionsdentrepreneur.fr/creer-entreprise/mes-besoins-de-formation/aventure-entrepreneur"),
        ("Label EDUCFI", "Partenaires et contenus labellisés", "https://www.mesquestionsdargent.fr/label-educfi"),
    ]
    autres = [
        ("La finance pour tous – espace enseignants", "Fiches par discipline, dont les mathématiques", "https://www.lafinancepourtous.com/enseignants/"),
        ("Ressources éduscol cycles 2 et 3 (sur La finance pour tous)", "École élémentaire", "https://lafinancepourtous.com/enseignants/elementaire/ressources-eduscol-cycles-2-et-3"),
        ("Budgetomania", "Jeu pour enfants : besoins, envies, épargne (Groupe EducFi AEFE)", "../budgetomania/"),
    ]
    body = f"""<h1>Ressources</h1>
<p class="lead">Les ressources officielles d'abord, puis les supports de la Banque de France et des partenaires. Les séquences académiques reprises dans les fiches sont citées sur chaque fiche, rubrique « Pour aller plus loin ».</p>
<section><h2>Textes et cadres officiels</h2>{links(officiels)}</section>
<section><h2>Ressources pédagogiques éduscol</h2>{links(eduscol)}</section>
<section><h2>Banque de France, opérateur national de l'EDUCFI</h2>{links(bdf)}</section>
<section><h2>Autres ressources</h2>{links(autres)}</section>"""
    return page("Ressources", "ressources", body)


def organiser_page(fiches):
    body = """<h1>Organiser en établissement</h1>
<p class="lead">L'éducation financière n'a pas d'horaire propre : elle avance quand plusieurs professeurs se répartissent les questions. Voici des repères pour l'organiser simplement.</p>
<h2>Se répartir les modules du passeport en 4e</h2>
<div class="scroll"><table>
<thead><tr><th>Module</th><th>Une proposition de répartition</th><th>Fiches</th></tr></thead>
<tbody>
<tr><td>Budget</td><td>Technologie ou physique-chimie</td><td><a href="fiches/smartphone-quatre-ans.html">Le téléphone le moins cher à garder</a>, <a href="fiches/cout-appareil-electrique.html">Combien coûte une lampe allumée ?</a></td></tr>
<tr><td>Compte bancaire</td><td>Mathématiques et EMC</td><td><a href="fiches/solde-releve-compte.html">Combien me reste-t-il ?</a>, <a href="fiches/droit-au-compte.html">Avoir un compte : un droit ?</a></td></tr>
<tr><td>Épargne</td><td>Mathématiques</td><td><a href="fiches/epargne-tableur.html">Mon vélo en combien de mois ?</a>, <a href="fiches/epargne-et-inflation.html">Mon épargne perd-elle de la valeur ?</a></td></tr>
<tr><td>Crédit</td><td>Mathématiques et français</td><td><a href="fiches/comptant-ou-douze-fois.html">Comptant ou en 12 fois ?</a>, <a href="fiches/payer-plus-tard.html">« Achetez maintenant, payez plus tard »</a></td></tr>
<tr><td>Moyens de paiement</td><td>Technologie et langues vivantes</td><td><a href="fiches/paiement-sans-contact.html">Le paiement sans contact</a>, <a href="fiches/payer-a-l-etranger.html">Payer en voyage scolaire</a></td></tr>
<tr><td>Arnaques</td><td>Professeur documentaliste et français</td><td><a href="fiches/faux-sms.html">Faux SMS</a>, <a href="fiches/doubler-son-argent.html">« J'ai transformé 100 € en 2 000 € »</a></td></tr>
</tbody></table></div>
<h2>Repères dans l'année</h2>
<ul>
<li><b>Premier trimestre :</b> l'équipe se répartit les modules et prévoit les séances.</li>
<li><b>Mars :</b> la semaine de l'éducation financière est un moment privilégié pour la passation du quiz ou un temps fort commun.</li>
<li><b>Avant la fin de l'année :</b> validation du passeport selon les modalités prévues par les textes.</li>
</ul>
<h2>Valoriser le travail des élèves</h2>
<ul>
<li><b>Oral du DNB :</b> un élève peut présenter un projet lié à l'éducation financière.</li>
<li><b>Parcours citoyen :</b> budget, endettement, prévention des arnaques, place de l'argent dans la société.</li>
<li><b>Parcours Avenir :</b> découverte des métiers de la banque, de l'assurance, de la gestion.</li>
<li><b>Parcours d'éducation artistique et culturelle :</b> histoire de la monnaie, l'argent dans les œuvres.</li>
</ul>
<h2>Dans un établissement à l'étranger : la liste à vérifier</h2>
<ul class="check">
<li>Monnaie : remplacer les euros par la monnaie locale, ou travailler les deux (voir la fiche <a href="fiches/payer-a-l-etranger.html">Payer en voyage scolaire</a>).</li>
<li>Règles : droit au compte, TVA, aides au logement, numéro de signalement sont français ; chercher l'équivalent local.</li>
<li>Interlocuteurs : banque centrale et autorité financière du pays, associations de consommateurs.</li>
<li>Passeport : vérifier les modalités applicables auprès du service pédagogique.</li>
</ul>
<h2>Proposer une fiche</h2>
<p>Vous avez testé une séance qui fonctionne ? Rédigez-la avec le <a href="gabarit-fiche.md">gabarit de fiche</a> et transmettez-la au Groupe EducFi AEFE. Une fiche est publiée si : la notion disciplinaire est réelle, la décision financière est explicite, le corrigé est vérifié et la séance a été testée en classe ou relue par un collègue de la discipline.</p>"""
    return page("Organiser en établissement", "organiser", body)


def main():
    fiches = load_fiches()
    (OUT / "fiches").mkdir(exist_ok=True)
    for i, f in enumerate(fiches):
        prev = fiches[i - 1] if i > 0 else None
        nxt = fiches[i + 1] if i < len(fiches) - 1 else None
        (OUT / "fiches" / f"{f['slug']}.html").write_text(fiche_page(f, prev, nxt), encoding="utf-8")
    pages = {
        "index.html": index_page(fiches),
        "demarche.html": demarche_page(),
        "fiches.html": fiches_page(fiches),
        "passeport.html": passeport_page(fiches),
        "ressources.html": ressources_page(),
        "organiser.html": organiser_page(fiches),
    }
    for name, content in pages.items():
        (OUT / name).write_text(content, encoding="utf-8")
    print(f"{len(fiches)} fiches et {len(pages)} pages générées.")


if __name__ == "__main__":
    main()
