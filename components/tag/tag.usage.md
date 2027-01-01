# Tag

Le tag est une étiquette courte qui qualifie un élément : un statut, une catégorie, un attribut. Il se lit, il ne se clique pas.

## Quand l'utiliser

Pour qualifier une ligne, une carte ou un titre : « En stock », « Promotion », « Rendez-vous confirmé ».

Avant, le statut d'un rendez-vous écrit en gris dans la ligne : il se perd parmi les autres textes.

Après, un tag `success` « Confirmé » en fin de ligne : le statut se repère d'un coup d'œil, et se lit sans la couleur.

## Quand ne pas l'utiliser

Pour filtrer une liste ou retirer un critère, prendre un FilterSelect : le tag n'est pas interactif. Pour un compteur, prendre un Badge. Un message qui demande une action s'écrit en phrase dans la page, avec son bouton : un tag ne suffit pas.

## Le sens

`intent` porte le sens, jamais la décoration : `success` pour ce qui est fait ou disponible, `warning` pour ce qui demande de l'attention, `danger` pour ce qui bloque ou échoue, `info` pour une information neutre mise en avant, `default` pour une catégorie sans jugement. Le texte dit toujours le statut : la couleur le double, elle ne le remplace pas.

## L'emphase

`soft` est le réglage par défaut, lisible sans crier. `solid` attire l'œil : un seul par zone, pour le statut qui compte. `outlined` convient sur un fond déjà teinté, où `soft` se confondrait. `ghost` retire le fond, pour une étiquette dans un tableau dense.

## Le texte

Un à trois mots, sans point, avec une majuscule initiale. Un tag qui a besoin d'une phrase n'est pas un tag.

## La taille

`xs` (20 px) dans les tableaux et les listes denses, `sm` (24 px) dans les cartes, `md` (28 px) à côté d'un titre.
