# Fiche outil : UKG HRSD

**Statut de cette fiche** : vocabulaire relevé dans deux cahiers de recette fictifs (Document Manager et People Assist). Ce n'est pas une documentation éditeur. Elle aide à poser les bonnes questions, elle ne prouve aucune fonctionnalité : la présence d'un module chez un client dépend de son contrat, de sa version et de son paramétrage. Écrire « à vérifier auprès de l'éditeur » tant qu'aucune documentation n'est fournie.

## Codes de module proposés

| Code | Domaine | Nom rencontré dans l'outil |
| --- | --- | --- |
| DOS | Dossier salarié, dépôt et classement des documents | Document Manager |
| COF | Coffre-fort numérique du salarié | Employee Vault |
| GEN | Génération de documents | Document Generation |
| SIG | Signature électronique | Signatures |
| DIS | Distribution de documents aux salariés | Distributions |
| RET | Conservation et expiration des documents | Politiques de rétention |
| DEM | Demandes des salariés, formulaires et règles | People Assist, Request Manager |
| PRO | Processus et tâches | People Assist, Process Manager |
| ART | Articles et base de connaissance | People Assist |
| SYN | Synchronisation des salariés, organisations et gestionnaires | Imports, SFTP, API |
| DRO | Rôles, périmètres et restrictions d'accès | Administration |

Profils rencontrés : salarié, manager, gestionnaire, administrateur, signataire, testeur technique, intégrateur. Le nom exact des rôles est propre à chaque client.

## Questions de cadrage à ajouter

- Quels modules sont souscrits, et dans quelle version ?
- Quel système est la source des données salariés, et par quel flux arrivent-elles ?
- Comment l'accès des gestionnaires est-il limité : rôle, organisation, champ personnalisé ?
- Le salarié a-t-il activé son coffre-fort ? Que devient le document s'il ne l'a pas fait, s'il a refusé la dématérialisation ou s'il a quitté l'entreprise ?
- Où le document est-il classé côté employeur, sous quel type et pour quelle durée ?
- Une demande et le document qu'elle produit sont-ils dans le même module ? Qui fait le lien ?
- Quelles notifications partent, vers qui et avec quel contenu ?
- La connexion passe-t-elle par une authentification unique (SSO) ?

## Points souvent oubliés en recette

Salarié sans coffre-fort activé, salarié sorti, salarié avec plusieurs matricules, changement d'organisation, refus de signature, document déposé sous le mauvais type, ligne en erreur dans un import, écart de codes entre recette et production.

Pour une recette du paramétrage standard (écrans, menus, imports) sans CDCF, un skill dédié à UKG HRSD est plus adapté s'il est installé.

## Ajouter un autre outil

Créer `outil-<nom>.md` avec les mêmes rubriques : statut et sources, codes de module, profils, questions, points oubliés. Citer pour chaque affirmation le document et sa version. Ne mettre aucun nom de client, aucune adresse de serveur ni aucun identifiant.
