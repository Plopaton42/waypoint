# Popover

Le popover ouvre au clic un panneau flottant de contenu libre, ancré à son déclencheur.

## Quand l'utiliser

Pour un contenu secondaire qu'on consulte ou qu'on règle sans quitter la page : des filtres, un sélecteur de date, le détail d'une ligne, un court formulaire.

Avant, des filtres toujours affichés qui repoussent la liste sous la ligne de flottaison.

Après, un bouton « Filtrer » qui ouvre les filtres dans un popover : la liste garde sa place.

## Quand ne pas l'utiliser

Pour une précision d'une phrase, prendre un Tooltip. Pour une décision qui bloque la suite (confirmer une suppression), prendre une fenêtre modale : un popover se ferme au premier clic en dehors, la décision serait perdue. Pour un contenu long ou qui demande de la concentration, prendre une page ou un panneau latéral.

## Le déclencheur

Le déclencheur est un bouton, et son libellé dit ce qui va s'ouvrir : « Filtrer », « Changer la date ». Le popover ne s'ouvre jamais au survol.

## Le contenu

Le slot `content` reçoit le contenu. Il reste court : au-delà d'une dizaine de lignes ou de quatre champs, le panneau déborde sur mobile. Un titre en tête du contenu nomme le panneau ; sans titre, renseigner `ariaLabel`.

## Le placement

`side` nomme le côté du panneau qui porte le pointeur, comme dans Figma. Le pointeur fait face au déclencheur : `side="top"`, le réglage par défaut, place le pointeur en haut du panneau, donc le panneau sous le déclencheur. Il bascule seul quand la place manque. `align="start"` cale le pointeur au début du panneau : c'est le bon réglage sous un bouton placé en début de ligne. `align="end"` sert sous un bouton placé en fin de ligne, pour que le panneau ne sorte pas de l'écran.
