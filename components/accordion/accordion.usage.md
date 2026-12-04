# Accordion

L'accordéon replie un contenu secondaire sous un titre cliquable : l'utilisateur ne déplie que ce qui le concerne.

## Quand l'utiliser

Pour un contenu utile à certains et pas à tous : le détail d'une garantie, les conditions d'une offre, une FAQ, les options avancées d'un formulaire.

Avant, les conditions d'une prestation affichées en entier sous le prix : la page double de longueur et le bouton de réservation sort de l'écran.

Après, un accordéon « Conditions de la prestation » replié : le prix et le bouton restent visibles, le détail est à un clic.

## Quand ne pas l'utiliser

Un contenu que tout le monde doit lire ne se replie pas : un prix, une mention légale obligatoire, une erreur. Pour basculer entre des vues de même niveau, prendre une TabBar. Pour une hiérarchie à plusieurs niveaux, prendre un TreeView.

## Le titre et la description

Le titre annonce le contenu sans le déplier : « Conditions de garantie », pas « En savoir plus ». La description ajoute une précision courte sous le titre ; elle ne répète pas le contenu.

## La variante

`outlined` est le bloc par défaut, avec contour. `secondary` teinte l'en-tête, pour un accordéon qui porte une information à ne pas manquer. `ghost` retire le contour : il sert dans une liste d'accordéons empilés, où des contours répétés alourdiraient la page.

## La taille

`sm` pour une liste dense ou un panneau latéral, `lg` pour un bloc isolé dans une page de contenu.

## Le contenu

Le slot reçoit le contenu. `showDivider` trace un filet sous l'en-tête quand le contenu commence par un texte qui se confondrait avec le titre. `tintedBody` teinte le fond du contenu quand l'accordéon est posé sur une page blanche et que le contenu doit se lire comme un bloc.

## L'ouverture

`v-model:expanded` pilote l'ouverture. Un accordéon s'ouvre replié, sauf si son contenu est la raison de la visite.
