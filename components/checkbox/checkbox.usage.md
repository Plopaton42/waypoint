## Quand l'utiliser

Pour une option qui s'active ou non, indépendamment des autres : accepter un rappel, garder une prestation dans un devis. Plusieurs cases se cumulent, chacune avec sa réponse.

## Quand ne pas l'utiliser

Pour un seul choix parmi plusieurs, prendre un Radio. Pour un réglage qui s'applique tout de suite, sans bouton de validation, prendre un Switch.

## Les états

Cochée, non cochée, et « en partie » (`indeterminate`) pour une case qui résume des choix dont certains seulement sont cochés, comme « Tout sélectionner » au-dessus d'une liste.

## Le texte

Le libellé dit ce qui est accepté, à l'affirmative. La description précise, en une ligne. Le texte se place après la case, ou avant elle (`labelPosition="start"`) dans une liste de réglages où les cases s'alignent à droite.

## La forme

`card` est la forme de base : la case est dans une carte, toute la surface se clique, la cible est large, et la carte se teinte une fois cochée. `row` est une ligne légère de liste : elle se teinte au survol et une fois cochée, et peut porter un compteur (`count`) en bout de ligne. C'est la forme des choix d'un filtre. `plain` ne garde que la case et son texte, pour un tableau ou un formulaire dense. `fill` étire la case sur la largeur de son parent.

## L'erreur

`invalid` passe la case en rouge tant qu'elle n'est pas cochée, et `errorMessage` dit quoi faire. Le message porte le sens, pas la couleur seule.

## La taille

`md` (20 px) par défaut. `sm` (16 px) dans une liste dense ou un filtre, `lg` (24 px) quand la case est le sujet de l'écran.
