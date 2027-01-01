# FilterSelect

Le filter select filtre une liste sur un critère. C'est une puce qui porte le nom du critère et ouvre un panneau de choix ; une fois le filtre posé, la puce se teinte et dit ce qui est choisi.

## Quand l'utiliser

Au-dessus d'une liste ou d'un tableau, pour réduire ce qu'on voit sur un critère qui a plusieurs valeurs : le statut d'une demande, une compagnie, une classe de voyage. Plusieurs filtres se posent côte à côte, un par critère.

Avant, quatre cases à cocher permanentes au-dessus du tableau pour le statut, puis six autres pour la compagnie : la barre de filtres prend plus de place que la liste.

Après, deux puces « Statut » et « Compagnie » : chacune ouvre ses choix, et se réduit à « Statut 2 » une fois posée.

## Quand ne pas l'utiliser

Pour un critère à deux états (afficher les archivés), prendre un switch. Pour choisir une valeur dans un formulaire, prendre une liste déroulante de formulaire : un filtre réduit une liste, il ne remplit pas un champ. Pour passer d'une vue à une autre, prendre une tab bar.

## Un choix ou plusieurs

Sans rien préciser, le filtre n'accepte qu'un choix : le clic l'applique et referme le panneau, et la puce affiche le choix à la place du nom du critère (« Économique »). Cliquer de nouveau sur le choix le retire.

Avec `multiple`, les choix se cumulent. Les cases se cochent dans le panneau sans rien changer à la liste, puis « Appliquer » pose le filtre d'un coup : la liste ne se recharge pas à chaque case. « Réinitialiser » décoche tout. Fermer le panneau sans appliquer ne change rien. La puce garde le nom du critère et compte les choix posés (« Statut 2 »).

## Un filtre sans panneau

Quand le critère n'a qu'un choix (« Urgent », « Mes bons »), il n'y a rien à dérouler : sans `items`, la puce perd son chevron et s'allume ou s'éteint au clic, et `v-model` porte un booléen. Elle garde l'apparence des autres filtres de la barre, posée ou non. Avec un seul élément dans `items`, le comportement est le même et `v-model` porte sa `value`.

## Retirer un filtre

Un filtre se retire toujours depuis son panneau, ou en recliquant sur une puce sans panneau. `dismissible` ajoute un raccourci : une croix sur le filtre posé. Sur un filtre à panneau, elle prend la place du chevron au survol et au clavier, et retire le filtre sans ouvrir le panneau. Sur un filtre sans panneau, elle reste affichée tant qu'il est allumé. On l'active quand retirer un filtre est un geste fréquent, dans une barre où plusieurs filtres se cumulent par exemple.

## Les choix

Chaque choix a un libellé court. Le compteur à droite annonce le nombre de résultats pour ce choix : il aide à ne pas poser un filtre qui vide la liste. S'il est renseigné sur un choix, il l'est sur tous. Un choix indisponible reste visible et grisé.

## Un nombre dans la puce

`badge` affiche un nombre dans la puce, posée ou non : le nombre de bons affectés derrière « Mes bons », de résultats derrière un critère. Il ne s'active que là où ce nombre aide à décider, pas sur tous les filtres d'une barre. `badgeIntent` règle sa couleur, bleue par défaut. En choix multiple, une fois le filtre posé, le compteur des choix cochés prend sa place : la puce ne porte jamais deux nombres.

## L'en-tête du panneau

`showHeader` ajoute le nom du critère, le total des compteurs et un bouton de fermeture. On le pose quand le panneau s'ouvre loin de sa puce ou la recouvre, sur mobile par exemple.

## La taille

Trois hauteurs : `sm` (28 px) par défaut, puis `md` (36 px) et `lg` (44 px) quand la cible doit être plus large, sur un écran tactile par exemple. L'icône, le chevron et la croix grandissent avec la puce, pour garder les mêmes proportions. Les choix du panneau suivent. Tous les filtres d'une même barre ont la même taille.

## Mobile et grand écran

La règle par défaut : sous 768 px de large, les choix s'ouvrent dans un tiroir en bas de l'écran ; au-delà, dans un panneau ancré au filtre. Sur mobile, un panneau ancré à une petite puce est étroit et loin du pouce, alors que le tiroir prend toute la largeur, donne des lignes de 44 px de haut et se referme en le tirant vers le bas. Il n'y a rien à écrire pour l'obtenir : `panel` vaut `auto`.

La largeur mesurée est celle de la fenêtre, ou celle de la zone qu'un parent borne avec `data-rt-boundary`. Le seuil de 768 px est provisoire, en attendant le point de rupture du design system.

Le développeur garde la main quand l'écran le demande : `panel="popover"` garde le panneau ancré partout, par exemple dans une barre de filtres d'un tableau dense affiché sur tablette ; `panel="drawer"` impose le tiroir partout, en bas sur mobile et à droite sur grand écran, par exemple pour un filtre aux choix nombreux.
