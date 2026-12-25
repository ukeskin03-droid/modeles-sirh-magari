# Modèle de CDCF

Deux fichiers Word, une seule méthode. Ce guide explique comment les remplir. C'est une structure standard : si l'utilisateur a un modèle, utiliser le sien et y placer les mêmes contenus. Signaler une section absente de son modèle, sans l'ajouter d'office.

## Choisir le modèle

| Modèle | Pour | Particularités |
| --- | --- | --- |
| `modele-cdcf.docx` | SIRH, autre logiciel, application, tout projet informatique | Données, interfaces, habilitations, annexes A à E |
| `modele-cdcf-projet.docx` | Organisation, service, déménagement, événement, tout projet sans informatique | Plus court, sans vocabulaire informatique, une seule annexe (lots et jalons) |

Un projet d'organisation qui comprend un outil prend le premier. Les 14 sections gardent le même numéro et le même rôle dans les deux modèles : les règles, les identifiants et les tests ne changent pas.

## Adapter au type de projet

Les annexes répondent à ce dont l'équipe a besoin pour agir.

| Type de projet | Qui utilise le CDCF | Annexes | Questions à ajouter au cadrage |
| --- | --- | --- | --- |
| **Implémentation d'un outil** (SIRH, paie, autre progiciel) | Intégrateur, éditeur, équipe métier | A, D, E | Outil et version, modules souscrits, reprise, paramétrage existant, bascule |
| **Création d'une application** | Équipe ou outil de développement | B, C, E | Utilisateurs et appareils, parcours, états d'écran, hors ligne, langues, hébergement, qui maintient |
| **Autre projet informatique** (migration, interface, infrastructure) | Équipe technique, exploitation | C, D, E | Existant, dépendances, interruption permise, retour arrière, surveillance |
| **Projet non informatique** (organisation, service, déménagement, événement) | Responsable et contributeurs | Celle du modèle projet | Livrables, responsables, jalons, budget, personnes concernées, critères de réussite |

Un projet informatique peut combiner plusieurs types : prendre toutes les annexes utiles.

| Annexe | Contenu |
| --- | --- |
| A. Couverture par l'outil | Par exigence : standard, paramétrage, développement ou non couvert, avec la source. Sans source : « à vérifier auprès de l'éditeur ». |
| B. Parcours et écrans | Par écran : but, contenu, actions, exigences servies, et ses états vide, en chargement, en erreur et sans droit d'accès |
| C. Architecture et choix techniques | Composant, choix retenu ou à décider, raison, exigence concernée. Un choix que personne n'a fait devient un point ouvert. |
| D. Environnements, bascule et retour arrière | Étape, condition pour passer à la suite, responsable, retour arrière |
| E. Lots, jalons, responsabilités et budget | Lot, exigences incluses, date, responsable (fonction), dépendance, coût |

**Pour une application**, le CDCF sert souvent d'entrée directe au développement. Chaque exigence doit alors préciser, ou renvoyer en point ouvert : les données manipulées et leur format, les états possibles, les messages d'erreur, les droits. Un calcul est décrit avec sa formule, ses unités, ses arrondis et un exemple chiffré.

**Hors informatique**, le « système » est ce que le projet livre. Écrire « Le service doit… », « Le dispositif doit… » ou « L'organisation doit… ». Les règles d'habilitation (HAB-01) deviennent des autorisations : qui décide, qui accède, qui signe. Écrire « Sans objet » dans une section où rien ne s'applique.

## Plan

Titres du modèle informatique ; le modèle projet les reprend en mots courants.

| Section | Contenu attendu | Si l'information manque |
| --- | --- | --- |
| 1. Contexte, objectifs et périmètre | Besoin, objectifs avec indicateur, périmètre, hors périmètre | PO sur l'indicateur ou la limite |
| 2. Acteurs, profils et habilitations | Profils, rôle, population ; qui peut faire quoi, sur quel périmètre | PO par profil incertain |
| 3. Hypothèses, contraintes et dépendances | Ce qui est tenu pour vrai, imposé ou attendu d'un tiers | PO sur chaque hypothèse à vérifier |
| 4. Processus actuel et cible | Une ligne par étape, avec le cas d'échec | PO sur chaque refus ou absence de réponse non prévu |
| 5. Données, reprise et conservation | Donnée, source, sens, caractère personnel, reprise, durée. Projet : documents et matériel | PO, et section 10 si donnée personnelle |
| 6. Interfaces et volumes | Émetteur, destinataire, fréquence, volume, cas d'échec. Projet : échanges entre équipes | PO, jamais de volume estimé |
| 7. Règles de gestion transverses | Règles communes à plusieurs exigences (RGT-01) | – |
| 8. Exigences fonctionnelles | Récapitulatif, puis une fiche par exigence | – |
| 9. Exigences non fonctionnelles | Même fiche, code module NFO | PO, jamais de seuil inventé |
| 10. Conformité | Points à faire valider et par qui | Signaler, ne pas conclure |
| 11. Plan de recette | Critères d'entrée et de sortie, environnement, données, itérations | PO |
| 12. Risques | Risque, conséquence, mesure | – |
| 13. Points ouverts et décisions | Tous les PO, y compris fermés | – |
| 14. Historique des versions | Version, date, identifiants touchés, motif | – |

Garder toutes les sections. Une section sans contenu porte « Non traité à ce stade » et renvoie à un point ouvert : le vide doit se voir. Retirer du fichier les annexes sans lien avec le type de projet.

Les objectifs, priorités et risques proposés par le skill portent « déduit » jusqu'à confirmation.

## Fiche d'exigence

Exemple fictif (implémentation) :

| Champ | Contenu |
| --- | --- |
| Identifiant | EX-ABS-001 |
| Énoncé | Le système doit permettre au salarié d'annuler une demande d'absence non encore validée. |
| Source | Responsable de l'administration du personnel, atelier 2 (déclaré) |
| Priorité | Must (déclaré) |
| Profils concernés | Salarié, manager |
| Règles de gestion | RG-01 : seule une demande au statut « En attente » peut être annulée. |
| Règles d'habilitation | HAB-01 : un salarié annule uniquement ses propres demandes. |
| Critères d'acceptation | CA-01 : Étant donné une demande « En attente », Quand le salarié l'annule, Alors elle passe au statut « Annulée » et disparaît de la liste à valider du manager.<br>CA-02 : Étant donné une demande « Validée », Quand le salarié l'ouvre, Alors l'action d'annulation n'est pas proposée. |
| Points ouverts | PO-004 : le manager est-il prévenu de l'annulation ? |
| Statut | proposée |

Même format, autres projets (énoncé et premier critère) :

- **Application** : « Le système doit enregistrer un brouillon de la note de frais quand le réseau est absent. » CA-01 : Étant donné un téléphone hors ligne, Quand l'utilisateur enregistre une note, Alors elle figure dans la liste avec la mention « Non envoyée ».
- **Non informatique** : « Le service d'accueil doit remettre un badge à chaque nouvel arrivant le jour de son arrivée. » CA-01 : Étant donné un arrivant annoncé la veille avant 17 h, Quand il se présente à l'accueil, Alors un badge à son nom lui est remis et le registre porte la date et l'heure.

Contrôler chaque fiche :

- Un seul « doit ». S'il faut un « et », faire deux exigences.
- Chaque critère se vérifie par oui ou non, sans adjectif.
- Chaque règle de gestion est couverte par un critère, sinon elle ne sera pas testée.
- L'énoncé dit le besoin, pas la solution ni l'écran d'un éditeur.
- Le statut vaut « proposée » tant que l'utilisateur n'a pas validé cette exigence.
- Une exigence validée avant que ses critères soient écrits garde son statut, mais ses critères sont « à confirmer » : ouvrir un point ouvert et le rappeler avant de tester.

## Compléter un CDCF existant

Garder le plan, les identifiants et le texte d'origine. Ajouter ce qui manque (critères, sources, statuts) et lister les ajouts dans l'historique. Une source inconnue s'écrit « source à confirmer » et ouvre un point ouvert.

## Remplir le modèle Word

Avec `python-docx` : chaque tableau a une ligne d'en-tête et une ligne d'exemple entre crochets à dupliquer ; la fiche d'exigence est le tableau à deux colonnes dont la première cellule vaut « Identifiant ». Les paragraphes de style `Consigne` sont à supprimer.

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

fiche = next(t for t in d.tables if len(t.columns) == 2 and t.cell(0, 0).text == "Identifiant")
vierge = deepcopy(fiche._tbl)             # puis : insérer un titre « EX-… » et une copie par exigence

for p in [p for p in d.paragraphs if p.style.name == "Consigne"]: p._p.getparent().remove(p._p)
```

Compléter aussi le titre, l'en-tête de page et les paragraphes entre crochets. Convertir en PDF si possible pour contrôler la mise en page avant de livrer.
