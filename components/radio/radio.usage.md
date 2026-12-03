## Quand l'utiliser

Pour un seul choix parmi deux à cinq, quand tous gagnent à rester visibles : le lieu d'une prestation, un mode de paiement. Le groupe a toujours une question, visible au-dessus ou portée par `ariaLabel`.

## Quand ne pas l'utiliser

Au-delà de cinq choix, prendre une liste déroulante. Pour des choix qui se cumulent, prendre des Checkbox. Pour filtrer une liste, prendre un FilterSelect.

## Le texte

Chaque choix a un libellé court, et au besoin une description d'une ligne. Le texte se place après le bouton, ou avant lui (`labelPosition="start"`) dans une liste de réglages.

## Le cadre

Chaque choix est une carte : c'est la forme de base. Toute la surface se clique, la cible est large, et la carte du choix fait se teinte. `:contained="false"` retire le cadre, pour une liste dense où les cartes pèseraient trop. `fill` étire le groupe sur la largeur de son parent : dans un formulaire, les cartes s'alignent sur les autres champs.

## L'erreur

`invalid` passe les boutons en rouge tant qu'aucun choix n'est fait. Le message qui explique l'erreur s'écrit à côté du groupe.

## La taille

`md` (20 px) par défaut. `sm` (16 px) dans une liste dense ou un filtre, `lg` (24 px) quand le choix est le sujet de l'écran.
