# EDUCFI dans les disciplines – mode d'emploi du dépôt

Site : https://xseorkly.github.io/techno-3e/educfi/

Ce dossier `_source` n'est pas publié sur le site (GitHub Pages ignore les dossiers qui commencent par `_`).
Il contient les fiches, le générateur et les données de travail.

## Organisation

```
educfi/
├── index.html, demarche.html, fiches.html,
│   passeport.html, ressources.html, organiser.html   ← pages générées
├── fiches/<nom-de-la-fiche>.html                     ← une page par fiche (générée)
├── style.css                                         ← feuille de style unique
├── gabarit-fiche.md                                  ← gabarit pour proposer une fiche
├── situations.html, laboratoires.html, …             ← anciennes adresses, redirigées
└── _source/
    ├── fiches-ecole.json     ← fiches cycles 2 et 3
    ├── fiches-college.json   ← fiches cycle 4
    ├── fiches-lycee.json     ← fiches lycée et voie professionnelle
    ├── build.py              ← générateur
    └── archive/              ← données de travail de la première version (matrice de 168 situations, catalogues)
```

## Modifier ou ajouter une fiche

1. Ouvrir le fichier JSON du bon niveau et modifier ou copier une fiche existante.
   Le champ `module` vaut : `budget`, `compte`, `epargne`, `credit`, `paiement` ou `arnaques`.
   Le champ `famille` doit reprendre exactement une des familles listées dans `build.py`.
2. Depuis le dossier `educfi`, lancer : `python3 _source/build.py`
3. Vérifier la page dans `fiches/`, puis publier (commit et push).

Les pages d'accueil, de filtres et du passeport se mettent à jour automatiquement.

## Archive

`archive/` conserve la matrice de travail de la première version (168 situations, statut de vérification,
force du lien, codes A01-D07) et les catalogues de ressources. Elle sert de réserve de pistes :
une piste devient une fiche publiée quand elle est rédigée au gabarit complet et vérifiée.
