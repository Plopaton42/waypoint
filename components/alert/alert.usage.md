# Alert

L'Alert pose un message dans la page, là où il s'applique. Elle dit ce qui se passe et ce que la personne peut faire.

## Quand l'utiliser

Pour un problème, un risque ou un résultat qui doit rester visible tant qu'il compte : un pont en retard, un paiement refusé, une pièce non livrée.

Avant, un texte rouge sous un titre : on ne sait ni si c'est grave, ni quoi faire.

Après, une alerte au-dessus du bloc concerné : le fait en titre, la solution dessous, l'action à côté.

## Quand ne pas l'utiliser

Pour un statut en un mot, prendre un Tag. Pour l'erreur d'un champ, prendre le message d'erreur du champ. Jamais plus de deux alertes à la fois : au-delà, plus aucune ne se lit.

## Le sens

`warning` prévient d'un risque encore évitable, `danger` dit qu'il faut agir. Une bonne nouvelle passagère n'a pas besoin d'une alerte.

## L'action

L'emplacement `actions` reçoit l'action qui règle le problème : « Placer au pont 3 », pas « OK ». Un bouton `outlined` ou `tertiary` garde l'action principale de l'écran devant.

## La fermeture

`showClose` convient à un message qu'on peut ignorer. Un problème toujours là ne se ferme pas : l'alerte part quand il est réglé. Piloter l'arrivée avec `v-model:open` : elle s'anime et s'annonce.
