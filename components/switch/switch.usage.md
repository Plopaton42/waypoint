# Switch

Le switch active ou désactive un réglage, et l'effet est immédiat : pas de bouton « Enregistrer » derrière.

## Quand l'utiliser

Pour un réglage binaire qui s'applique tout de suite : activer les notifications, afficher les prix TTC, passer une liste en vue compacte.

Avant, une case à cocher dont l'effet est immédiat : l'utilisateur cherche le bouton de validation.

Après, un switch : la position du curseur dit l'état, le changement se voit aussitôt.

## Quand ne pas l'utiliser

Dans un formulaire qui se valide à la fin, prendre une case à cocher : le switch promet un effet immédiat qu'il ne tiendrait pas. Pour choisir entre plus de deux options, prendre des boutons radio. Pour déclencher une action, prendre un bouton.

## Le libellé

Le libellé nomme le réglage, pas l'action : « Notifications par e-mail », pas « Activer les notifications ». Il reste vrai dans les deux positions. Il se place après le contrôle par défaut ; avant (`labelPosition="start"`) quand les switches s'alignent à droite d'une liste de réglages. `boldLabel` sert quand le switch est le titre de sa ligne et qu'une description suit.

Le libellé peut être masqué (`showLabel="false"`) si un texte voisin nomme déjà le réglage, par exemple dans une ligne de tableau. Il reste obligatoire : c'est lui que lit le lecteur d'écran.

## La taille

La taille suit la densité de l'interface. `sm` (32 px) est la taille par défaut, dans une page de réglages. `xs` (28 px) et `xxs` (24 px) servent dans les listes denses, les barres d'outils et les cellules de tableau.

## L'icône

La coche et la croix doublent la couleur : l'état reste lisible pour une personne qui ne distingue pas le bleu du gris. Ne la masquer (`showIcon="false"`) que si la place manque vraiment.
