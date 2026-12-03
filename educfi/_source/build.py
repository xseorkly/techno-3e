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
CSS_VERSION = "5"  # à augmenter à chaque modification de style.css (force le rechargement)

MODULES = {
    "budget": ("Budget", "Prévoir ses ressources et ses dépenses, distinguer besoins et envies, comparer les prix et le coût total d'un achat."),
    "compte": ("Compte bancaire", "Comprendre à quoi sert un compte, lire un relevé, suivre son solde, connaître ses droits."),
    "epargne": ("Épargne", "Mettre de côté pour un projet ou un imprévu ; comprendre l'effet du temps, de l'inflation et du risque."),
    "credit": ("Crédit", "Emprunter coûte : calculer le coût total, vérifier sa capacité à rembourser chaque mois."),
    "paiement": ("Moyens de paiement", "Espèces, carte, virement, téléphone : fonctionnement, frais, plafonds et sécurité."),
    "arnaques": ("Arnaques", "Reconnaître l'hameçonnage et les fausses promesses de gain, protéger ses données, savoir où signaler."),
}
NIVEAUX = ["Cycle 2", "Cycle 3", "Cycle 4", "Lycée général et technologique", "Voie professionnelle"]
NIVEAU_INFO = {
    "Cycle 2": ("CP – CE2", "n2"), "Cycle 3": ("CM1 – 6e", "n3"), "Cycle 4": ("5e – 3e", "n4"),
    "Lycée général et technologique": ("2de – Tle", "n5"), "Voie professionnelle": ("CAP – bac pro", "n6"),
}
FAMILLES = ["Mathématiques", "Français", "Langues vivantes", "Histoire-géographie et EMC",
            "Physique-chimie et SVT", "Technologie, SNT et NSI", "Documentation et EMI",
            "Économie, gestion et SES", "Prévention santé environnement", "Arts", "EPS"]

ICONS = {
    "budget": '<rect x="3" y="6.5" width="18" height="13" rx="3"/><path d="M16 11.5h5v4h-5a2 2 0 0 1 0-4z"/><path d="M6 6.5l9-3.5 2 3.5"/>',
    "compte": '<path d="M3 10l9-6 9 6"/><path d="M5.5 10v8M10 10v8M14 10v8M18.5 10v8"/><path d="M3 20.5h18"/>',
    "epargne": '<path d="M4.5 12a7.5 6.5 0 0 1 13.5-3.5h2.5v4.5l-2 .8-1 3.2h-3v-2h-4v2h-3l-1.2-3.2A6 6 0 0 1 4.5 12z"/><path d="M9.5 6.5h4"/><circle cx="15.5" cy="10.5" r="1" fill="currentColor" stroke="none"/>',
    "credit": '<rect x="3" y="5" width="18" height="15.5" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7.5 14h3M7.5 17h6"/>',
    "paiement": '<rect x="2" y="6.5" width="14.5" height="11" rx="2.2"/><path d="M2 10.5h14.5"/><path d="M19 9a4.5 4.5 0 0 1 0 6M21.6 6.8a8 8 0 0 1 0 10.4"/>',
    "arnaques": '<path d="M12 2.8l8 3v6.2c0 5-3.4 8.2-8 9.2-4.6-1-8-4.2-8-9.2V5.8z"/><path d="M12 8v5"/><circle cx="12" cy="16.2" r="1.1" fill="currentColor" stroke="none"/>',
    "book": '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5z"/><path d="M12 6.5v13"/>',
    "print": '<path d="M7 9V3.5h10V9"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
    "link": '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    "check": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    "mic": '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    "stop": '<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
    "warn": '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none"/>',
    "target": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
    "bulb": '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
}


def icon(name, cls="ico"):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>'


UMAMI = '<script defer src="https://cloud.umami.is/script.js" data-website-id="09bb50e4-e5cd-47d4-b231-1551e99b2df5" data-domains="xseorkly.github.io"></script>'
FONTS = '<link rel="preconnect" href="https://fonts.bunny.net"><link rel="stylesheet" href="https://fonts.bunny.net/css?family=baloo-2:600,700,800|atkinson-hyperlegible:400,400i,700&display=swap">'
NAV = [("index", "Accueil"), ("demarche", "La démarche"), ("strategies", "Stratégies"), ("fiches", "Fiches séances"),
       ("passeport", "Passeport 4e"), ("ressources", "Ressources"), ("organiser", "Organiser")]


def load_fiches():
    fiches = []
    for name in ["fiches-ecole.json", "fiches-college.json", "fiches-lycee.json",
                 "fiches-college-2.json", "fiches-college-3.json", "fiches-arts-eps.json", "fiches-lycee-2.json"]:
        fiches += json.loads((SRC / name).read_text(encoding="utf-8"))
    peda = {}
    for name in ["pedagogie-ecole.json", "pedagogie-college.json", "pedagogie-lycee.json"]:
        peda.update(json.loads((SRC / name).read_text(encoding="utf-8")))
    fiches.sort(key=lambda f: (NIVEAUX.index(f["niveau"]), FAMILLES.index(f["famille"])))
    slugs = [f["slug"] for f in fiches]
    assert len(slugs) == len(set(slugs)), "slug en double"
    for f in fiches:
        f.update(peda.get(f["slug"], {}))
        for k in ["levier", "gestes", "erreurs", "evaluer", "eleve", "corrige", "ressources", "aefe"]:
            assert k in f, (f["slug"], k)
        assert len(f["gestes"]) == len(f["deroule"]), f["slug"]
        assert f["module"] in MODULES, f["slug"]
        assert f["famille"] in FAMILLES, f["slug"]
    return fiches


def ext(url):
    return "" if url.startswith("../") else ' target="_blank" rel="noopener"'


def page(title, active, body, prefix="", description=""):
    cur = ' class="on" aria-current="page"'
    nav = "".join(f'<a href="{prefix}{key}.html"{cur if key == active else ""}>{E(label)}</a>' for key, label in NAV)
    desc = E(description or "Fiches séances prêtes à l'emploi pour travailler l'éducation financière dans sa discipline, de l'école au lycée.")
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)} – EDUCFI dans les disciplines</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#1d2b53">
{FONTS}
<link rel="stylesheet" href="{prefix}style.css?v={CSS_VERSION}">
{UMAMI}
</head>
<body>
<a class="skip" href="#main">Aller au contenu</a>
<header class="top">
  <div class="top-in">
    <a class="logo" href="{prefix}index.html"><span class="coin" aria-hidden="true">€</span><span class="logo-txt">EDUCFI<small>dans les disciplines</small></span></a>
    <nav class="menu" aria-label="Navigation principale">{nav}</nav>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="foot">
  <div class="foot-in">
    <p><strong>EF2D Technologie Fehmi KLABI – Groupe EducFi AEFE</strong></p>
    <p>Toutes les données des fiches sont fictives. Aucun produit commercial, aucun conseil de placement.</p>
  </div>
</footer>
</body>
</html>
"""


def card(f, prefix=""):
    label = MODULES[f["module"]][0]
    return f"""<a class="fcard m-{f['module']}" href="{prefix}fiches/{f['slug']}.html" data-niveau="{E(f['niveau'])}" data-famille="{E(f['famille'])}" data-module="{f['module']}">
  <span class="fcard-top"><span class="badge">{icon(f['module'])}</span><span class="fcard-mod">{E(label)}</span><span class="fcard-time">{E(f['duree'])}</span></span>
  <span class="fcard-title">{E(f['titre'])}</span>
  <span class="fcard-q">« {E(f['question'])} »</span>
  <span class="fcard-meta"><span class="pill-s">{E(f['classe'])}</span><span class="pill-s">{E(f['discipline'])}</span></span>
</a>"""


def steps(items):
    return '<ol class="steps">' + "".join(f"<li>{E(i)}</li>" for i in items) + "</ol>"


def steps_detail(deroule, gestes):
    out = '<ol class="steps steps-detail">'
    for d, g in zip(deroule, gestes):
        out += (f'<li><p class="step-name">{E(d)}</p><div class="step-grid">'
                f'<div><b>Le professeur</b>{E(g["prof"])}</div>'
                f'<div><b>Les élèves</b>{E(g["eleves"])}</div>'
                f'<div class="relance"><b>Question de relance</b>{E(g["relance"])}</div></div></li>')
    return out + "</ol>"


def lst(items, cls="", ordered=False):
    t = "ol" if ordered else "ul"
    c = f' class="{cls}"' if cls else ""
    return f"<{t}{c}>" + "".join(f"<li>{E(i)}</li>" for i in items) + f"</{t}>"


def fiche_page(f, prev, nxt):
    mod_label = MODULES[f["module"]][0]
    disc = f["discipline"] if f["discipline"].isupper() else f["discipline"][0].lower() + f["discipline"][1:]
    el = f["eleve"]
    eleve = f'<p class="sit">{E(el["situation"])}</p>'
    if "donnees" in el:
        eleve += lst(el["donnees"], "data")
    if "tableau" in el:
        t = el["tableau"]
        eleve += '<div class="scroll"><table><thead><tr>' + "".join(f"<th>{E(h)}</th>" for h in t["entetes"]) + "</tr></thead><tbody>"
        eleve += "".join("<tr>" + "".join(f"<td>{E(c)}</td>" for c in row) + "</tr>" for row in t["lignes"]) + "</tbody></table></div>"
    eleve += "<h3>Consignes</h3>" + lst(el["consignes"], "consignes", ordered=True)
    res = "".join(f'<li><a href="{E(r["url"])}"{ext(r["url"])}>{icon("link", "ico-s")}<span>{E(r["titre"])}<small>{E(r["source"])}</small></span></a></li>' for r in f["ressources"])
    errs = "".join(f'<div class="err"><p class="err-q">{E(x["erreur"])}</p><p class="err-a">{E(x["reponse"])}</p></div>' for x in f["erreurs"])
    pager = '<nav class="pager" aria-label="Autres fiches">'
    pager += f'<a class="prev" href="{prev["slug"]}.html"><small>Fiche précédente</small>{E(prev["titre"])}</a>' if prev else "<span></span>"
    pager += f'<a class="next" href="{nxt["slug"]}.html"><small>Fiche suivante</small>{E(nxt["titre"])}</a>' if nxt else "<span></span>"
    pager += "</nav>"
    body = f"""<div class="fiche m-{f['module']}">
<section class="fiche-hero">
  <a class="back no-print" href="../fiches.html">Toutes les fiches</a>
  <div class="fiche-tags"><span class="mod-chip">{icon(f['module'], 'ico-s')}{E(mod_label)}</span><span class="pill-s">{E(f['niveau'])}</span><span class="pill-s">{E(f['classe'])}</span><span class="pill-s">{E(f['discipline'])}</span><span class="pill-s">{E(f['duree'])}</span></div>
  <h1>{E(f['titre'])}</h1>
  <p class="bubble">« {E(f['question'])} »</p>
  <div class="actions no-print">
    <button type="button" class="btn btn-light" onclick="openAll();window.print()">{icon('print', 'ico-s')}Imprimer la fiche</button>
    <button type="button" class="btn btn-light" onclick="document.documentElement.classList.add('only-eleve');window.print()">{icon('print', 'ico-s')}Imprimer le document élève</button>
  </div>
</section>
<div class="fiche-body">
  <div class="duo">
    <section class="learn learn-disc"><h2>{icon('book', 'ico-s')}En {E(disc)}, l'élève apprend à…</h2><p>{E(f['en_discipline'])}</p></section>
    <section class="learn learn-money"><h2>{icon(f['module'], 'ico-s')}Sur l'argent, il comprend que…</h2><p>{E(f['sur_argent'])}</p></section>
  </div>
  <section class="levier"><h2>{icon('mic', 'ico-s')}Le levier : comment lancer la séance</h2>
    <div class="levier-grid"><div class="say"><b>À dire aux élèves</b><p>{E(f['levier']['dire'])}</p></div><div class="avoid"><b>{icon('stop', 'ico-s')}À éviter</b><p>{E(f['levier']['eviter'])}</p></div></div>
  </section>
  <section class="block"><h2>Déroulé : ce que fait le professeur à chaque étape</h2>{steps_detail(f['deroule'], f['gestes'])}</section>
  <section id="eleve" class="paper"><h2>Document élève</h2><p class="print-only">{E(f['titre'])} – {E(f['classe'])}</p>{eleve}</section>
  <details class="answer"><summary>Afficher le corrigé</summary>{lst(f['corrige'], 'check')}</details>
  <section class="block"><h2>{icon('warn', 'ico-s')}Erreurs fréquentes et comment réagir</h2><div class="errs">{errs}</div></section>
  <section class="block"><h2>{icon('target', 'ico-s')}Évaluer</h2><div class="duo eval"><div><h3>Dans la discipline</h3>{lst(f['evaluer']['discipline'], 'check')}</div><div><h3>Sur la décision financière</h3>{lst(f['evaluer']['decision'], 'check')}</div></div></section>
  <section class="memo">{icon('bulb', 'ico-m')}<div><h2>À retenir</h2><p>{E(f['retenir'])}</p></div></section>
  <div class="duo">
    <section class="block small"><h2>Pour simplifier</h2><p>{E(f['simplifier'])}</p></section>
    <section class="block small"><h2>Pour approfondir</h2><p>{E(f['approfondir'])}</p></section>
  </div>
  <section class="block"><h2>Pour aller plus loin</h2><ul class="res">{res}</ul></section>
  <section class="abroad">{icon('globe', 'ico-m')}<div><h2>Dans un établissement à l'étranger</h2><p>{E(f['aefe'])}</p></div></section>
</div>
</div>
{pager}
<script>
function openAll(){{document.querySelectorAll('details').forEach(function(d){{d.open=true}})}}
window.addEventListener('beforeprint',function(){{if(!document.documentElement.classList.contains('only-eleve'))openAll()}});
window.addEventListener('afterprint',function(){{document.documentElement.classList.remove('only-eleve')}});
</script>"""
    return page(f["titre"], "fiches", body, prefix="../", description=f["question"])


def board():
    tiles = "".join(
        f'<a class="tile m-{k}" href="passeport.html#{k}">{icon(k, "ico-l")}<span>{E(v[0])}</span></a>'
        for k, v in MODULES.items())
    return f'<div class="board" aria-label="Les six modules du passeport EDUCFI">{tiles}</div>'


def index_page(fiches):
    by = {f["slug"]: f for f in fiches}
    une = "".join(card(by[s]) for s in ["smartphone-quatre-ans", "faux-sms", "comptant-ou-douze-fois"])
    niv = "".join(
        f'<a class="lvl {NIVEAU_INFO[n][1]}" href="fiches.html?niveau={E(n)}"><b>{E(n)}</b><span>{E(NIVEAU_INFO[n][0])}</span><em>{sum(f["niveau"] == n for f in fiches)} fiches</em></a>'
        for n in NIVEAUX)
    fam = "".join(
        f'<a class="tagp" href="fiches.html?famille={E(n)}">{E(n)}<b>{sum(f["famille"] == n for f in fiches)}</b></a>'
        for n in FAMILLES if any(f["famille"] == n for f in fiches))
    body = f"""<section class="hero">
  <div class="hero-txt">
    <h1>L'éducation financière dans votre discipline</h1>
    <p class="lead">Votre discipline sait déjà répondre à une question d'argent. Ce site vous aide à la poser.</p>
    <p>Chaque fiche part d'une notion de votre programme et se termine par une vraie décision : acheter ou non, réparer ou remplacer, payer comptant ou à crédit, cliquer ou non.</p>
    <div class="cta">
      <a class="btn btn-sun" href="fiches.html">Voir les {len(fiches)} fiches séances</a>
      <a class="btn btn-light" href="demarche.html">Comprendre la démarche</a>
    </div>
  </div>
  {board()}
</section>

<section class="sec">
  <h2>Choisir un niveau</h2>
  <div class="levels">{niv}</div>
</section>

<section class="sec">
  <h2>Choisir une discipline</h2>
  <div class="tags-wrap">{fam}</div>
</section>

<section class="sun-box">
  <div>
    <h2>Le passeport EDUCFI, pour tous les élèves de 4e depuis la rentrée 2026</h2>
    <p>Six modules, environ trois heures, aucune discipline désignée : chaque professeur peut en porter une partie. Les cases colorées du plateau ci-dessus vous mènent aux fiches de chaque module.</p>
  </div>
  <a class="btn btn-ink" href="passeport.html">Voir le passeport</a>
</section>

<section class="sec">
  <h2>Faire de l'éducation financière sans en faire un cours</h2>
  <div class="trio">
    <a class="note n-mint linkbox" href="strategies.html"><h3>La posture</h3><p>Partir de votre objectif, faire décider, ne jamais faire la morale.</p></a>
    <a class="note n-sky linkbox" href="strategies.html"><h3>Transformer ma séance</h3><p>Cinq questions pour transformer une séance que vous faites déjà.</p></a>
    <a class="note n-lilac linkbox" href="strategies.html"><h3>Huit leviers</h3><p>Situation-problème, jeu de rôle, document trompeur, défi sous contrainte…</p></a>
  </div>
</section>

<section class="sec">
  <h2>Trois fiches pour commencer</h2>
  <div class="cards">{une}</div>
</section>

<section class="sec">
  <h2>Ce que vous trouverez dans chaque fiche</h2>
  <ul class="features">
    <li>{icon('book')}<span><b>Une notion de votre programme</b>L'argent est le contexte, pas un cours en plus.</span></li>
    <li>{icon('check')}<span><b>Une vraie décision</b>L'élève choisit et justifie à partir de ses calculs ou de son analyse.</span></li>
    <li>{icon('print')}<span><b>Pas à pas</b>La phrase pour lancer la séance, les gestes du professeur, les erreurs d'élèves, l'évaluation.</span></li>
    <li>{icon('globe')}<span><b>Adaptable à l'étranger</b>Monnaie, prix et règles du pays d'accueil : chaque fiche dit quoi changer.</span></li>
  </ul>
</section>"""
    return page("Accueil", "index", body)


def demarche_page():
    chk = icon("check")
    body = f"""<section class="page-head">
<h1>La démarche</h1>
<p class="lead">Partir d'une question que l'élève peut se poser dans sa vie. Pour y répondre, il utilise ce que votre discipline lui apprend. La décision financière est le résultat de ce travail, pas un prétexte.</p>
</section>
<ol class="path">
  <li><b>Se poser une question</b><span>Une situation concrète, avec les mots de l'élève : « Ai-je assez pour le goûter ? »</span></li>
  <li><b>Mobiliser la discipline</b><span>Calculer, mesurer, lire, analyser une image, argumenter, modéliser.</span></li>
  <li><b>Décider</b><span>Comparer les solutions et justifier un choix.</span></li>
  <li><b>Transférer</b><span>Retenir une règle simple, réutilisable face à une autre décision.</span></li>
</ol>
<section class="sun-box">
  <div><h2>Un exemple en technologie</h2>
  <p>L'objectif reste disciplinaire : comparer des solutions techniques et lire un indice de réparabilité. On ajoute des prix et une durée de quatre ans, et l'élève découvre que le téléphone le moins cher à l'achat n'est pas le moins cher à garder.</p></div>
  <a class="btn btn-ink" href="fiches/smartphone-quatre-ans.html">Ouvrir la fiche</a>
</section>
<section class="sec">
<h2>Trois façons de faire le lien</h2>
<div class="trio">
  <div class="note n-mint"><h3>Le lien existe déjà</h3><p>La notion est financière par nature : pourcentages, prix au kilo, relevé de compte.</p></div>
  <div class="note n-sky"><h3>On prolonge</h3><p>Une question ou une donnée en plus suffit : un tarif d'électricité après le calcul de E = P × t.</p></div>
  <div class="note n-lilac"><h3>On change le contexte</h3><p>On garde l'objectif et on change le support : une publicité de crédit pour travailler l'argumentation.</p></div>
</div>
</section>
<section class="sec">
<h2>Une progression de l'école au lycée</h2>
<div class="scroll"><table>
<thead><tr><th>Niveau</th><th>L'élève apprend à…</th><th>Exemple de question</th></tr></thead>
<tbody>
<tr><td><b>Avant 6 ans</b></td><td>Échanger, compter une petite quantité, choisir, attendre. Ce sont des prérequis, pas encore de l'éducation financière.</td><td>« J'ai trois jetons : quel panier puis-je prendre ? »</td></tr>
<tr><td><b>Cycle 2</b></td><td>Utiliser euros et centimes, respecter une somme, vérifier la monnaie.</td><td>« Ai-je assez pour le goûter ? »</td></tr>
<tr><td><b>Cycle 3</b></td><td>Comparer des prix, épargner vers un objectif, distinguer besoin et envie.</td><td>« Quel paquet est le moins cher au kilo ? »</td></tr>
<tr><td><b>Cycle 4</b></td><td>Les six modules du passeport : budget, compte, épargne, crédit, paiements, arnaques.</td><td>« Comptant ou en 12 fois ? »</td></tr>
<tr><td><b>Lycée</b></td><td>Inflation, risque et rendement, sécurité en ligne, gestion d'un projet.</td><td>« Mon salaire augmente : suis-je plus riche ? »</td></tr>
<tr><td><b>Voie professionnelle</b></td><td>Salaire, premier logement, prix et factures, imprévus.</td><td>« Comment payer mon premier logement ? »</td></tr>
</tbody></table></div>
</section>
<section class="sec">
<h2>Règles communes à toutes les fiches</h2>
<ul class="features">
<li>{chk}<span><b>Montants fictifs</b>On ne demande jamais aux élèves l'argent ou les revenus de leur famille.</span></li>
<li>{chk}<span><b>Neutralité</b>Aucun produit, aucune marque réelle mise en avant, aucun conseil de placement.</span></li>
<li>{chk}<span><b>Règles françaises signalées</b>Droit au compte, TVA, numéro de signalement… Chaque fiche dit quoi adapter à l'étranger.</span></li>
</ul>
<div class="cta"><a class="btn btn-sun" href="strategies.html">Voir les stratégies pédagogiques</a><a class="btn btn-light" href="fiches.html">Voir les fiches séances</a></div>
</section>"""
    return page("La démarche", "demarche", body)


def strategies_page():
    leviers = [
        ("La situation-problème", "Un personnage fictif doit prendre une décision. Les élèves l'aident avec les outils de la discipline.",
         "Pour lancer un chapitre ou donner du sens à une notion abstraite.",
         "Mathématiques : Lina économise pour un ballon. SVT : composer un repas équilibré avec un budget donné.", "tirelire-objectif", "Combien de semaines pour mon ballon ?"),
        ("Le vote avant, le vote après", "Les élèves votent d'instinct, font le travail disciplinaire, puis revotent. L'écart montre ce qu'ils ont appris.",
         "Quand l'intuition des élèves est fausse : prix affiché, coût d'usage, pourcentages.",
         "Technologie : quel téléphone coûte le moins cher sur quatre ans ? Mathématiques : quel paquet est le moins cher au kilo ?", "smartphone-quatre-ans", "Le téléphone le moins cher à garder"),
        ("Le jeu de rôle", "Les élèves jouent vendeur et client, conseiller et usager. La décision se prend dans l'échange.",
         "En langues vivantes, en cycle 2, en voie professionnelle : pour faire parler et vérifier.",
         "Langues vivantes : acheter un souvenir à l'étranger. Cycle 2 : la boutique de la classe et le rendu de monnaie.", "payer-a-l-etranger", "Payer en voyage scolaire"),
        ("Le document trompeur", "Les élèves analysent une publicité, un SMS, une offre « gratuite ». Ils cherchent ce que le document cache.",
         "En français, EMI, arts plastiques, SNT : l'analyse de documents est déjà au programme.",
         "Français : une publicité « payez plus tard ». Arts plastiques : les codes visuels d'une affiche. SNT : une fausse page de paiement.", "payer-plus-tard", "« Achetez maintenant, payez plus tard »"),
        ("Le défi sous contrainte", "Réaliser une production avec un budget limité. Le coût devient une contrainte du cahier des charges.",
         "En technologie, en arts, en EPS, dans tout projet qui utilise du matériel.",
         "Technologie : un prototype à 25 €. Arts plastiques : une œuvre avec une réserve limitée de matériaux. EPS : organiser un tournoi avec un budget.", "prototype-25-euros", "Le prototype à 25 €"),
        ("L'enquête comparative", "Comparer des offres ou des objets sur une base commune (même quantité, même durée, même service).",
         "Quand la notion disciplinaire permet de ramener des données à une même unité.",
         "Physique-chimie : deux lampes, E = P × t. Mathématiques : prix au kilo, taux de change.", "cout-appareil-electrique", "Combien coûte une lampe allumée ?"),
        ("Le débat réglé", "Une question sans réponse unique, des arguments appuyés sur des faits et des règles.",
         "En EMC, en SES, en français : quand la décision dépend aussi de valeurs.",
         "EMC : avoir un compte bancaire, est-ce un droit ? SES : faut-il épargner ou dépenser quand les prix montent ?", "droit-au-compte", "Avoir un compte bancaire : un droit ?"),
        ("La simulation", "Le tableur, le hasard ou la frise montrent l'effet du temps et du risque, impossible à percevoir autrement.",
         "En mathématiques, en SNT, en économie-gestion.",
         "Mathématiques : épargner chaque mois avec un tableur ; espérance d'un placement. Gestion : plan de trésorerie.", "risque-et-rendement", "Épargne : rendement ou sécurité ?"),
    ]
    lev = "".join(f"""<article class="lever"><h3>{E(t)}</h3><p>{E(pr)}</p><p class="when"><b>Quand l'utiliser :</b> {E(q)}</p><p class="ex"><b>Exemples :</b> {E(ex)}</p><a class="lever-link" href="fiches/{slug}.html">Voir la fiche : {E(ft)}</a></article>""" for t, pr, q, ex, slug, ft in leviers)
    body = f"""<section class="page-head">
<h1>Stratégies pédagogiques</h1>
<p class="lead">Faire de l'éducation financière sans faire de cours d'éducation financière : vous enseignez votre discipline, et l'argent devient le terrain où les élèves l'utilisent pour décider.</p>
</section>

<section class="sec">
<h2>La posture : faire de l'EDUCFI sans le dire</h2>
<ol class="path">
<li><b>Partez de votre objectif</b><span>Vous préparez une séance de proportionnalité, d'argumentation ou d'énergie. L'argent n'est jamais le point de départ, c'est le contexte.</span></li>
<li><b>Faites décider, ne faites pas la morale</b><span>Pas de « il ne faut pas acheter à crédit ». Plutôt : « Qu'est-ce que tu choisis, et pourquoi ? » La règle vient des élèves, après le calcul.</span></li>
<li><b>Protégez les familles</b><span>Personnages et montants fictifs. Jamais « chez vous, combien… ? ». Si un élève évoque sa situation, écoutez sans relancer.</span></li>
<li><b>Terminez par une phrase à retenir</b><span>Une règle courte, réutilisable dans la vie : « Avant d'acheter, je calcule ce que l'objet me coûtera pendant toute sa durée d'utilisation. »</span></li>
</ol>
<p class="aside">À la fin de la séance, vous pouvez dire aux élèves qu'ils ont aussi travaillé une compétence utile pour gérer leur argent. Au collège, notez-le : la séance compte pour un module du passeport EDUCFI.</p>
</section>

<section class="sec">
<h2>Transformer une séance que vous faites déjà</h2>
<div class="five">
<div><b>1</b><span>Quel est mon objectif disciplinaire ? <em>Je ne le change pas.</em></span></div>
<div><b>2</b><span>Dans la vie d'un élève de cet âge, où cette notion aide-t-elle à décider quelque chose qui coûte ?</span></div>
<div><b>3</b><span>Quelle question l'élève pourrait-il se poser lui-même, avec ses mots ?</span></div>
<div><b>4</b><span>Quelles données fictives dois-je fournir (prix, durées, taux) ?</span></div>
<div><b>5</b><span>Quelle décision l'élève prend-il à la fin, et comment la justifie-t-il ?</span></div>
</div>
<h3 class="sub">Trois exemples avant / après</h3>
<div class="ba-list">
<div class="ba"><span class="pill-s">Mathématiques, 4e</span><p class="before"><b>Avant</b>Calculer 15 % de 80.</p><p class="after"><b>Après</b>« Sur un article à 80 €, le magasin propose −15 % ou 10 € de remise. Laquelle choisir ? » Même calcul, plus une décision : 12 € contre 10 €.</p></div>
<div class="ba"><span class="pill-s">SVT, cycle 4</span><p class="before"><b>Avant</b>Composer un repas équilibré.</p><p class="after"><b>Après</b>« Composer un repas équilibré pour 4 € par personne, avec ces prix. » Les besoins nutritionnels restent l'objectif ; le budget oblige à choisir.</p></div>
<div class="ba"><span class="pill-s">Français, 3e</span><p class="before"><b>Avant</b>Analyser un texte argumentatif.</p><p class="after"><b>Après</b>Analyser une publicité « payez plus tard », puis la réécrire honnêtement. Les procédés de persuasion sont les mêmes ; les élèves découvrent un crédit déguisé.</p></div>
</div>
</section>

<section class="sec">
<h2>La boîte à leviers</h2>
<p>Huit façons de faire entrer une question d'argent dans votre cours. Chacune renvoie à une fiche qui l'utilise.</p>
<div class="levers">{lev}</div>
</section>

<section class="sec">
<h2>Un projet interdisciplinaire : organiser la sortie de fin d'année</h2>
<p class="lead">Cinq disciplines, une vraie décision collective : choisir entre deux destinations et présenter un budget au chef d'établissement. Pour une classe de 5e ou de 4e, sur deux à trois semaines.</p>
<div class="scroll"><table>
<thead><tr><th>Données fictives</th><th>Destination A : musée et parc</th><th>Destination B : ville voisine</th></tr></thead>
<tbody>
<tr><td>Transport (28 élèves, 3 accompagnateurs)</td><td>Car : 600 €</td><td>Train : 12 € par personne aller-retour</td></tr>
<tr><td>Entrée (gratuite pour les accompagnateurs)</td><td>8 € par élève</td><td>5 € par élève</td></tr>
<tr><td>Pique-nique fourni par la cantine</td><td>4 € par personne</td><td>4 € par personne</td></tr>
<tr><td>Durée du trajet</td><td>1 h 15 par trajet</td><td>2 h par trajet</td></tr>
<tr><td>Aide du foyer socio-éducatif</td><td>300 €</td><td>300 €</td></tr>
</tbody></table></div>
<ol class="steps steps-detail">
<li><p class="step-name">Mathématiques (2 h) : calculer les deux budgets et le coût par élève.</p><div class="step-grid"><div><b>Attendu</b>A : 600 + 224 + 124 = 948 €, soit 23,14 € par élève après l'aide. B : 372 + 140 + 124 = 636 €, soit 12 € par élève après l'aide.</div><div><b>Levier</b>Le vote avant, le vote après : quelle sortie est la moins chère ?</div></div></li>
<li><p class="step-name">Histoire-géographie (1 h) : situer les deux lieux, comparer distances et durées, présenter l'intérêt de chacun.</p><div class="step-grid"><div><b>Attendu</b>Une carte commentée et un argument par destination.</div><div><b>Levier</b>L'enquête comparative.</div></div></li>
<li><p class="step-name">EMC (1 h) : débattre des critères de choix. Comment faire pour qu'aucun élève ne renonce à la sortie pour une raison d'argent ?</p><div class="step-grid"><div><b>Attendu</b>Une liste de critères classés (coût, intérêt, temps de trajet, accessibilité) et une décision votée.</div><div><b>Levier</b>Le débat réglé.</div></div></li>
<li><p class="step-name">Technologie ou SNT (1 h) : construire le comparateur dans un tableur partagé, avec des formules.</p><div class="step-grid"><div><b>Attendu</b>Un tableur qui recalcule tout si un prix change.</div><div><b>Levier</b>La simulation : « Et si le car coûtait 700 € ? »</div></div></li>
<li><p class="step-name">Français (2 h) : rédiger la lettre aux familles qui présente la sortie et son coût.</p><div class="step-grid"><div><b>Attendu</b>Une lettre claire, qui informe sans pression et mentionne les aides possibles.</div><div><b>Levier</b>Le document trompeur, à l'envers : écrire un document honnête.</div></div></li>
</ol>
<div class="sun-box"><div><h2>Restitution</h2><p>Les élèves présentent leur choix au chef d'établissement ou au conseil de vie collégienne : budget, arguments, lettre aux familles. Au collège, le projet couvre le module « Budget » du passeport EDUCFI.</p></div></div>
</section>"""
    return page("Stratégies pédagogiques", "strategies", body)


def fiches_page(fiches):
    def group(key, label, values):
        btns = f'<button type="button" class="tog" data-key="{key}" data-v="" aria-pressed="true">Tous</button>'
        btns += "".join(f'<button type="button" class="tog" data-key="{key}" data-v="{E(v)}" aria-pressed="false">{E(lab)}</button>' for v, lab in values)
        return f'<div class="tog-group" role="group" aria-label="{E(label)}"><span class="tog-label">{E(label)}</span><div class="tog-row">{btns}</div></div>'
    fam = [(x, x) for x in FAMILLES if any(f["famille"] == x for f in fiches)]
    mods = [(k, v[0]) for k, v in MODULES.items()]
    cards = "".join(card(f) for f in fiches)
    body = f"""<section class="page-head">
<h1>Fiches séances</h1>
<p class="lead">{len(fiches)} séances complètes : question de l'élève, déroulé, document élève à imprimer, corrigé et pistes pour différencier.</p>
</section>
<div class="filters no-print">
  {group('niveau', 'Niveau', [(n, n) for n in NIVEAUX])}
  {group('module', 'Module du passeport', mods)}
  {group('famille', 'Discipline', fam)}
</div>
<p class="count" id="count" aria-live="polite"></p>
<div class="cards" id="cards">{cards}</div>
<p class="empty" id="empty" hidden>Aucune fiche ne correspond à ces choix. Retirez un filtre en cliquant sur « Tous ».</p>
<script>
(function(){{
  var state={{niveau:'',famille:'',module:''}},cards=[].slice.call(document.querySelectorAll('.fcard')),btns=[].slice.call(document.querySelectorAll('.tog'));
  var p=new URLSearchParams(location.search);Object.keys(state).forEach(function(k){{if(p.get(k))state[k]=p.get(k)}});
  function run(){{
    btns.forEach(function(b){{b.setAttribute('aria-pressed',String(state[b.dataset.key]===b.dataset.v))}});
    var n=0;cards.forEach(function(c){{var ok=Object.keys(state).every(function(k){{return !state[k]||c.dataset[k]===state[k]}});c.hidden=!ok;if(ok)n++}});
    document.getElementById('count').textContent=n+(n>1?' fiches':' fiche');
    document.getElementById('empty').hidden=n>0;
  }}
  btns.forEach(function(b){{b.addEventListener('click',function(){{state[b.dataset.key]=b.dataset.v;run()}})}});
  run();
}})();
</script>"""
    return page("Fiches séances", "fiches", body)


def passeport_page(fiches):
    blocks = ""
    for k, (label, desc) in MODULES.items():
        fs = [f for f in fiches if f["module"] == k]
        items = "".join(f'<li><a href="fiches/{f["slug"]}.html"><b>{E(f["titre"])}</b><span>{E(f["classe"])} – {E(f["discipline"])}</span></a></li>' for f in fs)
        blocks += f"""<section class="mod m-{k}" id="{k}"><div class="mod-head">{icon(k, 'ico-l')}<div><h2>{E(label)}</h2><p>{E(desc)}</p></div></div><ul class="mod-list">{items}</ul></section>"""
    body = f"""<section class="page-head">
<h1>Le passeport EDUCFI en 4e</h1>
<p class="lead">Depuis la rentrée 2026, le passeport concerne tous les élèves de 4e, de 4e SEGPA et de 3e prépa-métiers, ainsi que la voie professionnelle. Aucune discipline n'est désignée : chaque professeur peut porter une partie des modules.</p>
</section>
<div class="facts">
  <div><b>3 h</b><span>environ, quiz compris, réparties en plusieurs séances et entre plusieurs professeurs</span></div>
  <div><b>6</b><span>modules, à traiter dans l'ordre que l'on veut</span></div>
  <div><b>50 %</b><span>de bonnes réponses au quiz (10 ou 20 questions) pour valider le passeport</span></div>
</div>
<p class="refs">Textes de référence : <a href="https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2603225N" target="_blank" rel="noopener">note de service, BO n° 10 du 5 mars 2026</a> et <a href="https://eduscol.education.gouv.fr/sites/default/files/document/faq-passeport-educfi-college-128562.pdf" target="_blank" rel="noopener">FAQ du passeport au collège sur éduscol</a>.</p>
<section class="sec">
<h2>Les six modules et leurs fiches</h2>
<div class="mods">{blocks}</div>
</section>
<section class="abroad">{icon('globe', 'ico-m')}<div><h2>Dans un établissement à l'étranger</h2><p>L'inscription et la validation du passeport (plateforme, saisie dans SIECLE) sont prévues pour les établissements publics et privés sous contrat en France. Vérifiez auprès de votre service pédagogique les conditions applicables à votre établissement. Les fiches, elles, s'utilisent partout.</p></div></section>"""
    return page("Passeport EDUCFI en 4e", "passeport", body)


def ressources_page():
    def links(items):
        return '<ul class="res">' + "".join(
            f'<li><a href="{E(u)}"{ext(u)}>{icon("link", "ico-s")}<span>{E(t)}<small>{E(d)}</small></span></a></li>' for t, d, u in items) + "</ul>"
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
        ("Mes questions d'argent : l'espace enseignants", "Portail national, par cycle", "https://www.mesquestionsdargent.fr/enseignants"),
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
        ("La finance pour tous : l'espace enseignants", "Fiches par discipline, dont les mathématiques", "https://www.lafinancepourtous.com/enseignants/"),
        ("Ressources éduscol cycles 2 et 3 (sur La finance pour tous)", "École élémentaire", "https://lafinancepourtous.com/enseignants/elementaire/ressources-eduscol-cycles-2-et-3"),
        ("Budgetomania", "Jeu pour enfants : besoins, envies, épargne (Groupe EducFi AEFE)", "../budgetomania/"),
    ]
    body = f"""<section class="page-head">
<h1>Ressources</h1>
<p class="lead">Les ressources officielles d'abord, puis celles de la Banque de France et des partenaires. Les séquences académiques reprises dans les fiches sont citées sur chaque fiche.</p>
</section>
<div class="res-grid">
<section class="res-box r-ink"><h2>Textes et cadres officiels</h2>{links(officiels)}</section>
<section class="res-box r-sky"><h2>Ressources pédagogiques éduscol</h2>{links(eduscol)}</section>
<section class="res-box r-mint"><h2>Banque de France, opérateur national de l'EDUCFI</h2>{links(bdf)}</section>
<section class="res-box r-lilac"><h2>Autres ressources</h2>{links(autres)}</section>
</div>"""
    return page("Ressources", "ressources", body)


def organiser_page(fiches):
    rows = [
        ("budget", "Technologie ou physique-chimie", [("smartphone-quatre-ans", "Le téléphone le moins cher à garder"), ("cout-appareil-electrique", "Combien coûte une lampe allumée ?")]),
        ("compte", "Mathématiques et EMC", [("solde-releve-compte", "Combien me reste-t-il sur mon compte ?"), ("droit-au-compte", "Avoir un compte : un droit ?")]),
        ("epargne", "Mathématiques", [("epargne-tableur", "Mon vélo en combien de mois ?"), ("epargne-et-inflation", "Mon épargne perd-elle de la valeur ?")]),
        ("credit", "Mathématiques et français", [("comptant-ou-douze-fois", "Comptant ou en 12 fois ?"), ("payer-plus-tard", "« Achetez maintenant, payez plus tard »")]),
        ("paiement", "Technologie et langues vivantes", [("paiement-sans-contact", "Le paiement sans contact"), ("payer-a-l-etranger", "Payer en voyage scolaire")]),
        ("arnaques", "Professeur documentaliste et français", [("faux-sms", "Faux SMS et abonnements cachés"), ("doubler-son-argent", "« J'ai transformé 100 € en 2 000 € »")]),
    ]
    plan = "".join(
        f'<div class="plan-row m-{k}"><span class="mod-chip">{icon(k, "ico-s")}{E(MODULES[k][0])}</span><span class="who">{E(who)}</span><span class="links-inline">'
        + "".join(f'<a href="fiches/{s}.html">{E(t)}</a>' for s, t in fs) + "</span></div>"
        for k, who, fs in rows)
    body = f"""<section class="page-head">
<h1>Organiser en établissement</h1>
<p class="lead">L'éducation financière n'a pas d'horaire propre : elle avance quand plusieurs professeurs se répartissent les questions. Voici des repères pour l'organiser simplement.</p>
</section>
<section class="sec">
<h2>Se répartir les six modules en 4e</h2>
<div class="plan">{plan}</div>
</section>
<section class="sec">
<h2>Repères dans l'année</h2>
<ol class="path">
<li><b>Premier trimestre</b><span>L'équipe se répartit les modules et prévoit les séances.</span></li>
<li><b>Mars</b><span>La semaine de l'éducation financière : moment privilégié pour le quiz ou un temps fort commun.</span></li>
<li><b>Avant la fin de l'année</b><span>Validation du passeport selon les modalités prévues par les textes.</span></li>
</ol>
</section>
<section class="sec">
<h2>Valoriser le travail des élèves</h2>
<div class="trio">
<div class="note n-sun"><h3>Oral du DNB</h3><p>Un élève peut présenter un projet lié à l'éducation financière.</p></div>
<div class="note n-mint"><h3>Parcours citoyen</h3><p>Budget, endettement, prévention des arnaques, place de l'argent dans la société.</p></div>
<div class="note n-sky"><h3>Parcours Avenir</h3><p>Découverte des métiers de la banque, de l'assurance et de la gestion.</p></div>
<div class="note n-lilac"><h3>Éducation artistique et culturelle</h3><p>Histoire de la monnaie, l'argent dans les œuvres.</p></div>
</div>
</section>
<section class="abroad">{icon('globe', 'ico-m')}<div><h2>Dans un établissement à l'étranger : quoi vérifier</h2>
<ul class="check">
<li>Monnaie : remplacer les euros par la monnaie locale, ou travailler les deux (fiche <a href="fiches/payer-a-l-etranger.html">Payer en voyage scolaire</a>).</li>
<li>Règles : droit au compte, TVA, aides au logement, numéro de signalement sont français ; chercher l'équivalent local.</li>
<li>Interlocuteurs : banque centrale et autorité financière du pays, associations de consommateurs.</li>
<li>Passeport : vérifier les modalités applicables auprès du service pédagogique.</li>
</ul></div></section>
<section class="sun-box">
<div><h2>Proposer une fiche</h2>
<p>Vous avez testé une séance qui fonctionne ? Rédigez-la avec le gabarit et transmettez-la au Groupe EducFi AEFE. Elle est publiée si la notion disciplinaire est réelle, la décision financière explicite, le corrigé vérifié et la séance testée en classe ou relue par un collègue.</p></div>
<a class="btn btn-ink" href="gabarit-fiche.md">Télécharger le gabarit</a>
</section>"""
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
        "strategies.html": strategies_page(),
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
