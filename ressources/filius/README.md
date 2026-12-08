# Fichiers Filius — Séquence 2 · Activité 1 · Partie 3

Fichiers à ouvrir avec [Filius](https://www.lernsoftware-filius.de/Herunterladen) (version 2.x recommandée).
Sur chaque poste de ces fichiers, la **Ligne de commande** est déjà installée.

| Fichier | Pour qui | Contenu |
|---|---|---|
| `p3-depart-reseau-college.fls` | élèves (parcours accompagné, missions 3 à 6) | Les 4 salles, 10 postes, 4 switchs et le routeur à 4 interfaces, placés, nommés et câblés. Rien n'est configuré : adresses par défaut de Filius. |
| `p3-experience-masques.fls` | élèves (mission 4) | POSTE-A 192.168.10.1 et POSTE-B 192.168.20.1 sur un même switch, sans routeur. Masque /24 : le ping échoue. Masques passés en /16 sur les deux postes : le ping réussit. |
| `p3-ticket1-imprimante-cdi.fls` | élèves (mission 7) | Collège Lumière. IMP-CDI a l'adresse 192.168.12.50 au lieu de 192.168.2.50. |
| `p3-ticket2-adresse-en-double.fls` | élèves (mission 7) | TECHNO-02 a l'adresse 192.168.1.10, déjà prise par TECHNO-01 (attendu : 192.168.1.11). |
| `p3-ticket3-salle-des-profs.fls` | élèves (mission 7) | PROF-01, PROF-02 et IMP-PROF ont la passerelle 192.168.1.1 au lieu de 192.168.3.1. |
| `p3-ticket4-masque.fls` | élèves (mission 7) | TECHNO-01 a le masque 255.255.0.0 au lieu de 255.255.255.0. |
| `p3-ticket5-imprimante-techno.fls` | élèves (mission 7) | IMP-TECHNO n'est relié à aucun câble. |
| `p3-corrige-reseau-college.fls` | professeur | Réseau du collège entièrement configuré (plan d'adressage de la correction). |
| `p3-corrige-defi-administration.fls` | professeur | Corrigé du défi : 5e interface du routeur et espace administratif 192.168.50.0. |

Les deux corrigés ne sont liés que depuis la correction protégée de la page.

## Plans d'adressage

**Collège (fichiers de départ et corrigés)** — masque 255.255.255.0, routeur en .254

| Salle | Réseau | Postes | Imprimante | Routeur |
|---|---|---|---|---|
| Technologie | 192.168.10.0 | .1, .2 | .50 | .254 |
| CDI | 192.168.20.0 | .1, .2 | .50 | .254 |
| Professeurs | 192.168.30.0 | .1, .2 | .50 | .254 |
| Serveurs | 192.168.40.0 | SERVEUR .10 | — | .254 |

**Collège Lumière (tickets)** — masque 255.255.255.0, routeur en .1 ; postes .10 et .11, imprimante .50, serveur 192.168.4.10.
Ce plan est volontairement différent de celui du collège : les fichiers de tickets ne donnent pas les réponses des missions 3 et 5.

## Régénérer les fichiers

`gen_fls.py` produit tous les fichiers et vérifie, pour chacun, le résultat attendu des pings
(réseau corrigé : tout passe ; chaque ticket : le symptôme est présent et disparaît une fois la panne réparée).

```
python3 gen_fls.py ressources/filius
```
