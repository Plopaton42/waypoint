# AppBar

La barre d'application coiffe un écran : elle dit où l'on est, permet de revenir en arrière, et porte les actions secondaires de l'écran.

## Quand l'utiliser

En haut de chaque écran d'une application mobile, et d'un panneau qui se parcourt en plusieurs étapes.

Avant, un écran de détail sans barre : on ne sait ni dans quelle rubrique on est, ni comment revenir.

Après, une barre avec le retour, le nom de la rubrique et une action : le repère est toujours au même endroit.

## Quand ne pas l'utiliser

Pour le titre d'un tiroir, le Drawer a déjà son en-tête. Pour le grand titre d'un écran et son sous-titre, prendre un PageHeader sous la barre. Pour passer d'une rubrique à l'autre, prendre une BottomNav.

## Le retour et le logo

Un écran racine (l'accueil d'une rubrique) montre le `logo`. Un écran de niveau inférieur montre le retour (`showBack`), qui prend la place du logo. Le retour émet `back` : c'est l'écran qui décide où il mène.

## Le titre

Un à trois mots, sur une ligne : le nom de la rubrique, pas une phrase. Le détail va dans le PageHeader. Quand l'écran n'a pas de PageHeader, `heading` fait du titre de la barre le titre de niveau 1.

## Les actions

L'emplacement `actions` reçoit une ou deux actions secondaires : un bouton en icône, un avatar, un menu. L'action principale de l'écran n'y va pas, elle reste dans le contenu.

## Le filet

`bordered` trace un filet sous la barre. À activer quand le contenu défile dessous, pour que la barre reste lisible.
