# Badge

Le badge affiche un nombre à côté d'un libellé : des éléments à traiter, des résultats, des choix posés. Il ne se clique pas et ne s'utilise jamais seul.

## Quand l'utiliser

Pour donner une quantité sans allonger le libellé : le nombre de bons affectés à un technicien, de demandes en attente dans une entrée de menu, de résultats derrière un filtre.

Avant, une entrée de menu « Bons à affecter (4 nouveaux) » : le libellé change de longueur à chaque mise à jour.

Après, « Bons à affecter » suivi d'un badge `4` : le libellé reste stable, le nombre se lit d'un coup d'œil.

## Quand ne pas l'utiliser

Pour un statut écrit (« En cours », « Validé »), prendre un Tag : un badge ne porte qu'un nombre. Pour un compteur à zéro, ne rien afficher : un `0` attire l'œil sur rien.

## La couleur

Par défaut le badge est neutre, pour une simple quantité. `info` le détache du texte sans alerter. `success`, `warning` et `danger` portent un jugement : on les réserve aux nombres qui demandent une réaction, des retards ou des refus par exemple. `special`, en violet, n'est pas un statut : il distingue ce qui sort du lot, une nouveauté ou un contenu généré, et se garde rare pour le rester. Le sens ne repose jamais sur la couleur seule : le libellé voisin dit ce que le nombre compte.

## Le poids

`soft`, un fond pâle, convient presque partout. `solid`, un fond plein, sert quand le compteur doit se voir de loin. `inverted`, un fond de surface, se pose sur un élément déjà teinté, où un fond pâle disparaîtrait.

## La taille et le plafond

Quatre tailles, de 16 à 28 px : le badge suit la taille du composant qui le porte. Au-delà de `max` (99 par défaut), il affiche « 99+ » : passé ce seuil, le nombre exact n'aide plus à décider.
