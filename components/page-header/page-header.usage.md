# PageHeader

Le PageHeader est le bloc de titre d'un écran : il dit ce qu'on y fait, donne une phrase de contexte, et porte les actions de l'écran.

## Quand l'utiliser

En tête de chaque écran, sous la barre d'application sur mobile, en haut de la zone de contenu sur grand écran.

Avant, un titre posé à la main sur chaque écran : la taille, la marge et la place du sous-titre changent d'un écran à l'autre.

Après, le même bloc partout : le titre, son sous-titre et ses actions tombent toujours au même endroit.

## Quand ne pas l'utiliser

Pour le nom de la rubrique dans la barre du haut, prendre une AppBar. Pour le titre d'une carte ou d'un bloc dans la page, un simple titre suffit : le PageHeader est celui de l'écran.

## Le texte

Le `title` dit ce qu'on fait sur l'écran. Le `subtitle` ajoute une phrase de contexte, pas une consigne longue. L'`overline` situe l'écran : la rubrique, ou l'étape d'un parcours (« Étape 2 sur 4 »).

## La taille

`md` est la forme mobile : titre de 24 px, marges serrées. `lg` est la forme des grands écrans : titre de 32 px, marges larges, et les actions s'alignent à droite du titre. Le choix suit la largeur de la zone de contenu.

Le bloc porte ses propres marges (20 px sur les côtés en `md`, 32 px en `lg`) : le contenu placé dessous reprend les mêmes pour s'aligner sur le titre. Il porte aussi son fond, `color/scene/default/surface` : sur une page d'une autre couleur, il se voit comme une bande, à étendre sur toute la largeur.

## Les actions

L'emplacement `actions` reçoit l'action principale de l'écran et, au plus, une action secondaire. Sur une zone étroite, elles passent sous le texte.

## Le niveau

`level` vaut 1 : c'est le titre de l'écran. Pour le titre d'une grande section à l'intérieur d'un écran, descendre d'un niveau.
