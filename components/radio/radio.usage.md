## Quand l'utiliser

Pour un seul choix parmi deux à cinq, quand tous gagnent à rester visibles : le lieu d'une prestation, un mode de paiement. Le groupe a toujours une question, visible au-dessus ou portée par `ariaLabel`.

## Quand ne pas l'utiliser

Au-delà de cinq choix, prendre une liste déroulante. Pour des choix qui se cumulent, prendre des Checkbox. Pour filtrer une liste, prendre un FilterSelect.

## Le texte

Chaque choix a un libellé court, et au besoin une description d'une ligne. Le texte se place après le bouton, ou avant lui (`labelPosition="start"`) dans une liste de réglages.

## La forme

`card` est la forme de base : chaque choix est une carte, toute la surface se clique, la cible est large, et la carte du choix fait se teinte. `row` est une ligne légère de liste : elle se teinte au survol et quand le choix est fait, et peut porter un compteur (`count`) en bout de ligne. C'est la forme des choix d'un filtre. `plain` ne garde que le bouton et son texte, pour un formulaire dense. `fill` étire le groupe sur la largeur de son parent.

## L'erreur

`invalid` passe les boutons en rouge tant qu'aucun choix n'est fait. Le message qui explique l'erreur s'écrit à côté du groupe.

## La taille

`md` (20 px) par défaut. `sm` (16 px) dans une liste dense ou un filtre, `lg` (24 px) quand le choix est le sujet de l'écran.
