# Écran 1 : choisir un créneau de rendez-vous

Application mobile Norauto (390 × 844). Le client a choisi sa prestation et son centre ; il choisit maintenant le jour et l'heure.

Contenu, de haut en bas :

1. Une barre d'en-tête avec un bouton retour et le titre « Prendre rendez-vous ».
2. Un rappel de la prestation choisie : nom, durée, prix, centre (`data.json` : `prestation`, `centre`).
3. Le choix du jour parmi les jours de `jours` (aujourd'hui : `today`). Le jour choisi par défaut est le premier.
4. Le choix d'un créneau parmi `creneaux`, un seul choix possible, avec l'heure et son détail. La question est « À quelle heure ? ».
5. Un bouton principal « Continuer », toujours visible en bas de l'écran, désactivé tant qu'aucun créneau n'est choisi.

Attributs obligatoires, utilisés par la mesure :

- `data-bench="day-picker"` sur le conteneur du choix du jour ;
- `data-bench="slot-group"` sur le conteneur du choix du créneau ;
- `data-bench="primary-action"` sur le bouton « Continuer » lui-même (l'élément cliquable).
