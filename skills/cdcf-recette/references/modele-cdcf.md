# Modèle de CDCF

Deux fichiers Word, une seule méthode. Ce guide explique comment les remplir. C'est une structure standard : si l'utilisateur a un modèle, utiliser le sien et y placer les mêmes contenus. Signaler une section absente de son modèle, sans l'ajouter d'office.

## Choisir le modèle

| Modèle | Pour |
| --- | --- |
| `modele-cdcf.docx` | SIRH, autre logiciel, application, tout projet informatique |
| `modele-cdcf-projet.docx` | Organisation, service, déménagement, événement : tout projet sans informatique. Même plan, en mots courants. |

Un projet d'organisation qui comprend un outil prend le premier.

## Deux lecteurs, deux fichiers

| Le client lit le CDCF (Word) | Le consultant travaille dans le classeur (Excel) |
| --- | --- |
| Le besoin, les décisions à prendre, les exigences à valider | Tous les points ouverts, la relecture, les cas de test, la matrice |
| 5 pages jusqu'à 10 exigences | Sans limite, avec des filtres |

Le classeur est `modele-cas-de-test.xlsx`. À l'étape RÉDIGER, le livrer avec les onglets Mode d'emploi, Points ouverts et Historique.

**Version détaillée**, seulement si l'utilisateur la demande ou l'accepte : pour un intégrateur, des développeurs ou un appel d'offres. Même document, avec tous les points ouverts en fin de document et les annexes utiles. Pour une application, elle peut être en Markdown et décrit aussi les formats de données, les états possibles et les messages d'erreur.

## Plan

| Section | Contenu | Repère |
| --- | --- | --- |
| L'essentiel | Besoin, objectif et sa mesure, ce qui change, nombre d'exigences | 5 lignes |
| Décisions attendues | Points ouverts que seul le client peut fermer, bloquants d'abord, et ce que la réponse change | 10 lignes |
| Périmètre | Inclus, exclu | 1 tableau |
| Acteurs et droits | Profil, rôle, droits et limites | 1 ligne par profil |
| Fonctionnement cible | Étape, acteur, action, « sinon » | 1 ligne par étape |
| Exigences | Une fiche courte par exigence, fonctionnelle ou non (code module NFO) | 4 fiches par page |
| Données et échanges | Ce qui circule, d'où vers où, volume, conservation | Seulement ce qui est connu |
| Points à faire valider | Droit du travail, paie, RGPD, sécurité : sujet et personne compétente | 1 ligne par point |
| Recette | Qui teste, où, quand, condition d'acceptation | 3 lignes |
| Versions | Version, date, identifiants touchés, motif | 1 ligne par version |

**Une section sans contenu disparaît.** Ce qui manque et compte figure déjà dans « Décisions attendues » ; le reste est dans le classeur.

**Dire une fois.** Une règle vit dans la fiche de son exigence, pas en plus dans un tableau de règles. Une règle commune à plusieurs exigences (RGT-01) s'écrit une seule fois, avant les fiches. Un risque s'écrit dans « Ce que la réponse change ». Pas de tableau récapitulatif des exigences en dessous de 15.

## Annexes

N'en joindre une que si elle a un contenu décidé. Une annexe faite de points ouverts ou de déductions ne va pas au client.

| Annexe | Type de projet |
| --- | --- |
| Couverture par l'outil : standard, paramétrage, développement ou non couvert, avec la source | Implémentation |
| Parcours et écrans : but, contenu, actions, états vide, en chargement, en erreur, sans droit | Application |
| Choix techniques | Application, autre projet informatique |
| Bascule et retour arrière | Implémentation, autre projet informatique |
| Lots, jalons et budget | Tous |

## Questions de cadrage selon le projet

- **Implémentation** : outil et version, modules souscrits, reprise, paramétrage existant, bascule.
- **Application** : utilisateurs et appareils, parcours, hors ligne, langues, hébergement, qui maintient.
- **Autre projet informatique** : existant, dépendances, interruption permise, retour arrière, surveillance.
- **Non informatique** : livrables, responsables, jalons, budget, personnes concernées, critères de réussite. Le « système » est ce que le projet livre : écrire « Le service doit… » ou « L'accueil doit… ». Une habilitation (HAB-01) dit qui décide, qui accède, qui signe.

## Fiche d'exigence

Exemple fictif :

| EX-ABS-001 | Annuler une demande d'absence · Must · proposée |
| --- | --- |
| Exigence | Le système doit permettre au salarié d'annuler une demande d'absence non encore validée. |
| Règles et droits | RG-01 : seule une demande « En attente » s'annule.<br>HAB-01 : un salarié annule uniquement ses demandes. |
| Accepté si | CA-01 : Étant donné une demande « En attente », Quand le salarié l'annule, Alors elle passe à « Annulée » et quitte la liste à valider du manager.<br>CA-02 : Étant donné une demande « Validée », Quand le salarié l'ouvre, Alors l'annulation n'est pas proposée. |
| Origine | Responsable de l'administration du personnel, atelier 2 · Pour : salarié, manager · PO-004 |

Même format ailleurs :

- **Application** : « Le système doit enregistrer un brouillon de la note de frais quand le réseau est absent. »
- **Non informatique** : « Le service d'accueil doit remettre un badge à chaque nouvel arrivant le jour de son arrivée. »

Contrôler chaque fiche :

- Un seul « doit ». S'il faut un « et », faire deux exigences. À l'inverse, ne pas créer une exigence pour un simple cas de la précédente : c'est un critère.
- Chaque critère se vérifie par oui ou non, sans adjectif.
- 1 à 3 critères : le cas normal, puis les cas où le comportement change. Les populations traitées de la même façon tiennent dans un seul critère (« un salarié en CDI ou en CDD »).
- Une règle d'habilitation se teste directement : ne pas la répéter en critère.
- Chaque règle de gestion est couverte par un critère, sinon elle ne sera pas testée.
- L'énoncé dit le besoin, pas la solution ni l'écran d'un éditeur.
- Les priorités proposées par le skill portent « déduit ».
- Une exigence validée avant que ses critères soient écrits garde son statut, mais ses critères sont « à confirmer » : ouvrir un point ouvert et le rappeler avant de tester.

## Compléter un CDCF existant

Garder le plan, les identifiants et le texte d'origine. Ajouter ce qui manque (critères, sources, statuts) et lister les ajouts dans l'historique. Une source inconnue s'écrit « source à confirmer » et ouvre un point ouvert.

## Remplir le modèle Word

Avec `python-docx` : chaque tableau a une ligne d'en-tête et une ligne d'exemple entre crochets à dupliquer. La fiche d'exigence est le tableau dont la première cellule vaut « [EX-MODULE-001] ». Supprimer les paragraphes de style `Consigne`, puis chaque titre et tableau sans contenu.

```python
from copy import deepcopy
from docx import Document
d = Document("references/modele-cdcf.docx")   # ou modele-cdcf-projet.docx

def ecrire(cellule, texte):               # garde le style, une ligne par paragraphe
    lignes = str(texte).split("\n")
    p = cellule.paragraphs[0]
    p.runs[0].text = lignes[0]
    for l in lignes[1:]:
        q = deepcopy(p._p); cellule._tc.append(q)
        cellule.paragraphs[-1].runs[0].text = l

def remplir(tableau, lignes):             # tableaux à en-tête
    modele = tableau.rows[1]._tr
    vierges = [deepcopy(modele) for _ in lignes]
    for tr in vierges: tableau._tbl.append(tr)
    tableau._tbl.remove(modele)
    for row, valeurs in zip(tableau.rows[1:], lignes):
        for c, v in zip(row.cells, valeurs): ecrire(c, v)

def trouver(*entete):                     # tableau dont l'en-tête commence par ces libellés
    return next(t for t in d.tables if [c.text for c in t.rows[0].cells][:len(entete)] == list(entete))

def supprimer(titre):                     # retire une section : son titre et tout ce qui suit jusqu'au titre suivant
    h = next(p for p in d.paragraphs if p.style.name == "Heading 1" and p.text == titre)._p
    while True:
        suite = h.getnext(); h.getparent().remove(h); h = suite
        if h is None or h.tag.endswith("sectPr") or (h.pPr is not None and h.pPr.pStyle is not None and h.pPr.pStyle.val == "Heading1" if h.tag.endswith("}p") else False): break

fiche = trouver("[EX-MODULE-001]")
vierge, espace = deepcopy(fiche._tbl), fiche._tbl.getnext()
def ajouter_fiche(cinq_lignes):           # [(identifiant, titre · priorité · statut), ("Exigence", …), …]
    from docx.table import Table
    t = deepcopy(vierge); espace.addprevious(t); espace.addprevious(deepcopy(espace))
    for row, (a, b) in zip(list(Table(t, d).rows), cinq_lignes):
        if not b: t.remove(row._tr); continue
        ecrire(row.cells[0], a); ecrire(row.cells[1], b)
# après la dernière fiche : fiche._tbl.getparent().remove(fiche._tbl)

for p in [p for p in d.paragraphs if p.style.name == "Consigne"]: p._p.getparent().remove(p._p)
```

Compléter aussi le titre, l'en-tête de page et les paragraphes entre crochets. Convertir en PDF si possible : contrôler la mise en page et le nombre de pages. S'il dépasse le repère, fusionner et couper avant de livrer, ou dire pourquoi.
