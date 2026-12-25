# CDCF Absences - Boulangeries Morvan & Fils

Version 1.2. Contact client : Sophie Lemaire, responsable paie (s.lemaire@boulangeries-morvan.example, 06 00 00 00 00).

## Contexte
Boulangeries Morvan & Fils gère les absences sur papier. Exemple rencontré : Karim Haddad, matricule 48213, 2 950 € brut, arrêt maladie du 3 au 17 mars, a été payé deux fois.

## Exigences

| ID | Exigence | Priorité | Statut | Source |
| --- | --- | --- | --- | --- |
| F01 | Le système doit permettre au salarié de déposer une demande de congés payés. | Must | validée | Atelier 1 |
| F02 | Le système doit refuser une demande qui dépasse le solde disponible. | Must | validée | Atelier 1 |
| F03 | Le système doit informer le manager en cas d'absence longue. | Should | proposée | |
| F04 | Le système doit exporter les absences validées vers la paie chaque mois. | Must | proposée | Atelier 2 |
| F05 | Le système doit permettre la saisie par fax. | Could | abandonnée | Atelier 1 |

### F01
- CA-01 : Étant donné un salarié connecté, Quand il envoie une demande avec une date de début et une date de fin, Alors la demande apparaît au statut « En attente » dans sa liste.
- CA-02 : Étant donné une demande dont la date de fin précède la date de début, Quand le salarié l'envoie, Alors un message d'erreur s'affiche et aucune demande n'est créée.
- Habilitation HAB-01 : un manager voit uniquement les demandes de son équipe.

### F02
- CA-01 : Étant donné un solde de 5 jours, Quand le salarié demande 6 jours, Alors la demande est refusée et le solde affiché reste de 5 jours.
