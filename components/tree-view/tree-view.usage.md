# TreeView

Le tree view présente une arborescence : chaque nœud se déplie pour montrer ses enfants, et les traits de liaison disent qui dépend de qui.

## Quand l'utiliser

Pour un contenu réellement hiérarchique que l'utilisateur parcourt par branches : un catalogue de prestations par famille, une structure de dossiers, les rubriques d'une aide.

Avant, une liste plate de quarante prestations triées par ordre alphabétique : il faut tout lire pour trouver « Vidange ».

Après, un tree view à trois racines (Entretien, Pneus, Batterie) : on ouvre la famille, on choisit la prestation.

## Quand ne pas l'utiliser

Pour une navigation à un seul niveau, prendre une liste ou une tab bar. Pour replier un bloc de texte, prendre un accordion : un accordion cache du contenu, un tree view range des éléments de même nature. Au-delà de trois niveaux, chercher à aplatir : l'indentation écrase les libellés contre le bord.

## Les nœuds

Chaque nœud a un `id` unique dans tout l'arbre et un libellé de quelques mots. La description précise le libellé quand il ne suffit pas ; si elle n'apporte rien, on ne la remplit pas : les lignes restent basses et l'arbre plus dense. L'icône double le libellé, elle ne le remplace pas.

Une ligne qui a des enfants se déplie au clic et porte un chevron. Une ligne sans enfant se choisit : `v-model` reçoit son `id`. Une ligne indisponible reste visible et grisée quand l'utilisateur doit savoir qu'elle existe.

## L'ouverture de départ

Sans rien préciser, l'arbre arrive replié sur ses racines. `expanded` le déplie à l'affichage, sur le nombre de niveaux d'enfants donné par `level` : `level="1"` montre les racines et leurs enfants, `level="2"` ajoute les petits-enfants. L'utilisateur ouvre et ferme ensuite chaque nœud à sa guise. Une racine dépliée prend la teinte de la ligne choisie, pour qu'on voie d'un coup d'œil quelle branche est ouverte.

## Le contour

`outlined` entoure chaque ligne : c'est le réglage d'un arbre posé sur une page. Sans contour, l'arbre convient à une colonne latérale ou à un panneau déjà bordé.
