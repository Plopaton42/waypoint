# BottomNav

La BottomNav est la barre de navigation du bas d'un écran mobile : elle donne accès aux rubriques principales de l'application, d'un pouce.

## Quand l'utiliser

Pour passer d'une rubrique principale à l'autre, sur mobile, quand l'application en compte trois à cinq.

Avant, les rubriques rangées dans un menu en haut de l'écran : il faut l'ouvrir pour savoir où l'on peut aller.

Après, les rubriques toujours visibles en bas : on voit où l'on est, et on change de rubrique en un geste.

## Quand ne pas l'utiliser

Pour basculer entre les vues d'un même écran, prendre une TabBar : la BottomNav change d'écran, la TabBar change de vue. Avec deux rubriques ou moins, ou plus de cinq, prendre un autre schéma de navigation. Sur grand écran, la navigation passe dans une barre latérale.

## Les destinations

Trois à cinq, dans un ordre qui ne change pas d'un écran à l'autre. Chaque destination a une icône et un libellé d'un mot. La destination active se reconnaît à son repère, à sa couleur et à sa graisse. Le repère glisse d'une destination à l'autre : on voit d'où l'on vient.

## La barre flottante

`floating` détache la barre des bords : une pilule portée par une ombre, sous laquelle le contenu défile. À prendre quand l'écran est une surface continue (une carte, un fil, une galerie). La barre pleine reste le cas général : elle sépare nettement le contenu de la navigation.

## Le libellé

Le libellé reste affiché : une icône seule se devine mal. `showLabel` à `false` est réservé aux barres dont les icônes sont évidentes ; le libellé reste alors le nom lu par un lecteur d'écran.

## Le compteur

`badge` accroche un compteur à l'icône : les messages non lus, les rendez-vous à venir. À garder pour ce qui demande une action, pas pour décorer.
