# Composer un écran Roadtrip

> Refusées par Simon le 31 décembre 2026 : les écrans qu'elles donnent ressemblent à des concepts, sans navigation ni repères. En réécriture à partir de la liste de pneus (`composition/screens/tire-list`). Ne pas appliquer.

Les composants règlent les détails. Ces règles disent comment les assembler pour que l'écran ait un point de vue. À appliquer dans l'ordre.

## 1. Trouver la question

Écrire en une phrase la question de la personne qui ouvre l'écran, puis sa réponse. « Quand est-ce que je récupère ma voiture ? 15 h 30. » L'écran entier sert cette réponse. S'il y en a deux, il y a deux écrans.

## 2. Un seul point focal

La réponse est l'élément le plus grand, et de loin : au moins 3 fois le texte courant, 3,5 fois sur un écran large, avec un style `fluid-display-*`. Le plus grand style fait 75 px : c'est le bon choix sur un écran large. Rien d'autre n'approche cette taille, et le reste s'aligne sur lui : même ligne de base ou même bord que la colonne voisine. Le texte courant reste à 16 px ; on ne le réduit pas pour gonfler le rapport.

- Avant : un titre de page « Suivi », quatre cartes, l'heure en 16 px dans la troisième.
- Après : « 15 h 30 » en très grand, le reste autour en 16 px.

Test : plisser les yeux. Si aucun élément ne ressort, recommencer ici.

## 3. Montrer avant de dire

Une donnée qui a une forme se dessine : une durée est une frise, une usure est une épaisseur, un choix de lieu est une carte, une étape est une position. Le dessin est à l'échelle de la donnée réelle et occupe une vraie place, au moins un tiers de la largeur.

- La plus grande forme porte ce que le titre affirme. Si le titre parle du coût par an, les barres mesurent le coût par an, pas la durée.
- Une échelle se cadre sur la période utile (de 13 h à 19 h s'il est 14 h 10), et ses repères se lisent sur chaque ligne.
- Un élément concret du métier apparaît quand il aide à décider : la pièce, le véhicule, le produit.

Pas d'illustration décorative, pas d'icône géante dans un rond, pas de dégradé d'ambiance.

## 4. Pas de pile de cartes

Une carte se justifie quand on peut la choisir, l'ouvrir ou la déplacer d'un bloc. Le reste est une rangée avec un filet, ou du texte posé sur le fond. Jamais plus de deux blocs voisins de même taille et de même style, sauf pour une liste d'objets de même nature. Jamais une carte dans une carte. Ce qui se choisit se choisit sur toute sa surface, avec un seul style de choix par écran.

- Avant : véhicule, rendez-vous, travaux et total dans quatre cartes blanches identiques.
- Après : le véhicule en une ligne en haut, l'heure et sa frise sur le fond, les travaux en rangées, le total à côté de l'action.

## 5. Des écarts contrastés

L'écart entre deux groupes vaut au moins le double de l'écart à l'intérieur d'un groupe : 4 à 8 px entre un libellé et sa valeur, 16 à 24 px dans un groupe, 48 px et plus entre deux groupes sur un écran large, 32 px sur mobile. Un même écart partout efface la hiérarchie. Un titre est collé à ce qu'il annonce.

## 6. Occuper la largeur

Sur un écran large, le contenu tient sur la largeur utile, avec 64 px de marge : une composition en deux zones inégales (7 et 5 colonnes, 8 et 4) ou pleine largeur. Jamais une colonne de mobile centrée au milieu du vide. Sur mobile, 20 px de marge, une seule colonne, et l'action principale reste atteignable en bas, sans répéter ce que l'écran montre déjà. Les styles de texte ont une taille fixe : prendre un style plus petit sous 700 px (`fluid-*-sm-*`).

Sur un outil de travail dense, l'espace va à la donnée : le point focal est la décision à prendre maintenant, en une ligne au-dessus du tableau ou du planning, et les rangées descendent à 14 px.

## 7. La couleur a un métier

- Le bleu plein va à une seule action principale, et à ce que la personne vient de choisir.
- Les autres boutons sont `secondary` ou `tertiary`.
- L'orange et le rouge veulent dire urgent ou en erreur, le vert veut dire réussi. Jamais pour décorer, ni pour distinguer deux séries.
- Le fond est `scene/default/surface` ou une teinte `scene/ambient`, uni. Un bandeau blanc sur un fond teinté est un défaut : mettre l'en-tête sur la même couleur que la page.

## 8. Un geste a une conséquence visible

Quand la personne choisit, ce qui en dépend bouge devant elle : le total roule, l'heure se décale, le bloc prend sa place. Ce qui n'a plus lieu d'être disparaît (une proposition déjà acceptée, un « placer ici »), et l'écran montre la tâche suivante avec son bouton. Une seule animation principale par geste, avec les durées et les courbes de `motion`, et rien quand la personne demande moins de mouvement. Pas d'apparition en cascade au chargement.

## 9. Des mots justes

Un titre parle à la personne et dit un fait : « Votre 208 est sur le pont », pas « Suivi atelier ». Il se comprend seul : « Prévenir le client de la C3 », pas « C3 à 15 h 30 ». Un texte suit l'état : une fois les plaquettes acceptées, « À faire maintenant » disparaît. Le bouton dit ce qui va se passer. Pas de sur-titre en capitales, pas de slogan, pas de phrase qui explique l'interface.

## 10. Regarder le résultat

Ouvrir l'écran à 1440 et à 390 px, dans son état de départ et après une action. Rien n'est coupé, rien ne se chevauche, aucune zone vide de plus d'un tiers d'écran, et la question de l'étape 1 trouve sa réponse en deux secondes. Corriger, puis regarder encore.

`node tools/composition/render.mjs <url>` mesure ce qui se mesure : débordement, texte trop petit ou coupé, rapport entre le point focal et le texte courant, nombre d'actions principales, largeur occupée, blocs identiques.
