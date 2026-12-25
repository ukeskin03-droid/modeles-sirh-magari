# Modèle de cas de test

Mise en page : `modele-cas-de-test.xlsx`, onglets Mode d'emploi, Synthèse, Relecture, Points ouverts, Cas de test, Matrice, Historique. C'est une structure standard : si l'utilisateur a un modèle, utiliser le sien et y ajouter seulement les colonnes manquantes ci-dessous.

Garder un seul classeur par projet et le compléter au fil des étapes : Points ouverts à l'étape RÉDIGER, Relecture à l'étape RELIRE, Cas de test et Matrice à l'étape TESTER. Retirer les onglets encore vides. Les onglets bleus se partagent avec le client et les testeurs ; les gris servent au consultant.

## Onglet « Cas de test » : une ligne par étape

| Colonne | Contenu |
| --- | --- |
| Scénario | Processus testé, commun à plusieurs cas |
| Identifiant | CT-001, continu sur tout le projet, jamais réattribué |
| Cas de test | Objectif du cas. Pour un cas de type habilitation, commencer par « Accès refusé » ou « Accès autorisé » : la matrice compte ces mots. |
| Exigence | Une seule par cas |
| Critères ou règles couverts | CA-01, HAB-01 ; plusieurs possibles, séparés par « ; » |
| Type | nominal, alternatif, limite, erreur ou habilitation |
| Profil | Profil qui déroule l'étape |
| Préconditions | Sur la première étape du cas |
| Jeu de données fictif | Sur la première étape du cas |
| Code étape | CT-001.1, CT-001.2… |
| Chemin d'accès | Écran ou menu, si la documentation le donne ; sinon « à préciser avec l'éditeur » ou « à préciser avec l'équipe de développement » |
| Action | Une seule action |
| Résultat attendu | Ce que le testeur voit, sans « OK » ni « conforme » |
| Criticité | 1 - Essentiel, 2 - Standard ou 3 - Complet |
| Statuts, résultat obtenu, date, testeur, réf. anomalie, commentaire | Vides. Seul « Statut retenu » est une formule. |

Répéter scénario, identifiant, cas, exigence, critères, type, profil et criticité sur chaque ligne, pour que les filtres fonctionnent.

## Choisir les cas

- **nominal** : le parcours attendu, de bout en bout.
- **alternatif** : un autre chemin permis (refus, annulation, autre canal).
- **limite** : la valeur juste avant, à et juste après un seuil ou un délai.
- **erreur** : donnée absente ou invalide, service indisponible, doublon.
- **habilitation** : la même action avec un profil non autorisé. L'accès autorisé est prouvé par le cas nominal, à condition de citer la règle (« CA-01 ; HAB-01 »). N'écrire un cas « Accès autorisé » que si aucun cas nominal n'utilise ce profil.

**Rester court.** Repère : 2 à 3 cas par exigence, 1 à 3 étapes par cas.

- Regrouper les critères vérifiés par le même parcours : « refuser » et « le salarié est prévenu » peuvent se suivre dans un seul cas si l'exigence est la même.
- Des populations traitées de la même façon : un seul cas, les variantes dans le jeu de données.
- Ne pas créer de cas qui n'apporte aucune couverture nouvelle à la matrice.
- Un seul cas par trou réel. S'il en faut plus, le dire et expliquer pourquoi.

Pour un délai, préciser comment le tester sans attendre : date simulée, donnée antidatée ou paramètre réduit, « à confirmer avec l'éditeur ».

**Jeu de données** : inventé et reconnaissable. Exemple : « Salarié Test 01 », matricule T0001, `salarie.test01@example.com`. Jamais de nom plausible, de numéro de sécurité sociale ni d'IBAN crédible.

**Projet non informatique** : un cas de test devient une vérification. « Chemin d'accès » contient le lieu, le document ou l'étape ; « Action » ce que fait le vérificateur ; « Résultat attendu » ce qu'il constate. Les cinq types restent valables : une habilitation se vérifie en demandant l'accès ou la signature à une personne non autorisée.

## Exemple fictif (extrait)

| Identifiant | Cas de test | Exigence | Couvre | Type | Profil | Code étape | Action | Résultat attendu |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CT-001 | Annuler une demande en attente | EX-ABS-001 | CA-01 | nominal | Salarié | CT-001.1 | Ouvrir la demande « En attente » et choisir Annuler | La demande affiche le statut « Annulée » |
| CT-001 | Annuler une demande en attente | EX-ABS-001 | CA-01 | nominal | Manager | CT-001.2 | Ouvrir la liste des demandes à valider | La demande n'y figure plus |
| CT-002 | Accès refusé : annuler la demande d'un collègue | EX-ABS-001 | HAB-01 | habilitation | Salarié | CT-002.1 | Rechercher la demande de « Salarié Test 02 » | La demande n'est pas affichée |

## Onglet « Points ouverts »

La liste complète du projet, y compris les points fermés avec leur décision. Le CDCF n'en reprend que les décisions attendues du client, sous le même numéro. Trier par gravité. Les tests ajoutent leurs questions à la suite. À l'étape RELIRE, ne pas y recopier les défauts : les questions sont déjà dans « Relecture ».

## Onglet « Matrice »

Une ligne par critère et par règle d'habilitation, pour **toutes** les exigences du CDCF, y compris non validées et abandonnées. Remplir les colonnes A à F ; les colonnes G à L sont des formules à recopier. La cellule A3 compte les lignes à couvrir et les tests sans exigence validée : reprendre ces deux nombres dans la réponse.

## Onglet « Synthèse »

Une ligne par scénario, au libellé strictement identique à celui de « Cas de test », puis la ligne Total.

## Remplir le modèle Excel

Avec `openpyxl` : les données commencent en ligne 6, qui sert de modèle de style.

```python
from copy import copy
from openpyxl import load_workbook
from openpyxl.formula.translate import Translator
wb = load_workbook("references/modele-cas-de-test.xlsx")

def remplir(ws, lignes, formules=()):     # formules : colonnes calculées à recopier de la ligne 6
    base = [(c.column, c.column_letter, c._style, c.value) for c in ws[6]]
    for n, valeurs in enumerate(lignes):
        r = 6 + n
        for (col, lettre, style, origine) in base:
            c = ws.cell(r, col); c._style = copy(style)
            if lettre in formules:
                c.value = Translator(origine, f"{lettre}6").translate_formula(f"{lettre}{r}")
            else:
                c.value = valeurs[col - 1] if col <= len(valeurs) else None
    if ws.auto_filter.ref: ws.auto_filter.ref = f"A5:{base[-1][1]}{5 + len(lignes)}"

remplir(wb["Cas de test"], etapes, formules=("Q",))      # 14 valeurs par ligne
remplir(wb["Matrice"], criteres, formules=tuple("GHIJKL"))  # 6 valeurs par ligne
# remplir(wb["Points ouverts"], points)              # 7 valeurs par ligne
```

Dans « Synthèse », déplacer la ligne Total sous le dernier scénario et corriger ses plages. Mettre à jour les compteurs du sous-titre (cellule A2).

Recalculer avec LibreOffice si possible, puis lire la colonne « Couverture » : chaque ligne d'une exigence validée affiche « Couvert », ou le manque est expliqué dans la réponse. Sans recalcul, compter la couverture par script et préciser que les formules se calculeront à l'ouverture dans Excel.
