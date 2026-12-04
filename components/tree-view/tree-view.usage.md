# TreeView

Le tree view présente une arborescence : chaque nœud se déplie pour montrer ses enfants, et les traits de liaison disent qui dépend de qui.

## Quand l'utiliser

Pour un contenu réellement hiérarchique que l'utilisateur parcourt par branches : un catalogue de prestations par famille, une structure de dossiers, les rubriques d'une aide.

Avant, une liste plate de quarante prestations triées par ordre alphabétique : il faut tout lire pour trouver « Vidange ».

Après, un tree view à trois racines (Entretien, Pneus, Batterie) : on ouvre la famille, on choisit la prestation.

## Quand ne pas l'utiliser

Pour une navigation à un seul niveau, prendre une liste ou une tab bar. Pour replier un bloc de texte, prendre un accordion : un accordion cache du contenu, un tree view range des éléments de même nature. Au-delà de trois niveaux, chercher à aplatir ou à segmenter l'arbre : l'indentation écrase les libellés contre le bord.

## Les nœuds

Chaque nœud a un `id` unique dans tout l'arbre et un libellé de quelques mots. `showDescription` affiche la description sous le libellé : elle précise le libellé quand il ne suffit pas, et rend les lignes plus hautes, donc on la réserve aux contenus qui en ont besoin. L'icône (`showIcon`) double le libellé, elle ne le remplace pas.

Une ligne qui a des enfants se déplie au clic et porte un chevron : sans lui (`showChevron` à faux), rien n'indique qu'on peut déplier. Une ligne indisponible reste visible et grisée quand l'utilisateur doit savoir qu'elle existe.

## L'ouverture de départ

Sans rien préciser, l'arbre arrive replié sur ses racines. `expanded` le déplie à l'affichage, jusqu'au nombre de niveaux donné par `level` : `level="2"` montre les racines et leurs enfants, `level="3"` ouvre en plus la première branche. L'utilisateur ouvre et ferme ensuite chaque nœud à sa guise. Une racine dépliée se teinte, pour qu'on voie d'un coup d'œil quelle branche est ouverte.

## Choisir une ligne

Quand l'arbre sert à choisir (une prestation, un dossier de destination), `v-model` reçoit l'`id` de la ligne sans enfant sur laquelle on clique, et cette ligne se teinte. Sans `v-model`, l'arbre ne fait que se déplier.

## Le contour

`outlined` entoure chaque ligne : c'est le réglage d'un arbre posé sur une page. Sans contour, l'arbre convient à une colonne latérale ou à un panneau déjà bordé.
