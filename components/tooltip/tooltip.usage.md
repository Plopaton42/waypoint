# Tooltip

Le tooltip donne le nom ou une précision courte sur un élément, au survol et au focus clavier.

## Quand l'utiliser

Pour nommer un bouton qui n'a qu'une icône, donner un raccourci clavier, ou afficher en entier un texte tronqué.

Avant, un bouton icône seul dans une barre d'outils : l'utilisateur devine.

Après, le même bouton avec un tooltip « Dupliquer la ligne » : le nom apparaît au survol et au focus.

## Quand ne pas l'utiliser

Le tooltip ne porte jamais une information nécessaire pour agir : il est invisible sur un écran tactile et tant qu'on ne survole rien. Une consigne de saisie va sous le champ, une erreur va dans le message d'erreur. Un contenu avec un lien ou un bouton relève du Popover : on ne peut pas cliquer dans un tooltip.

## Le texte

Une phrase courte, sans point final, qui ne répète pas le libellé visible. Avant : un bouton « Enregistrer » avec le tooltip « Enregistrer ». Après : pas de tooltip, ou « Enregistre le brouillon sans l'envoyer ».

Le slot `content` sert à mettre en forme ce texte (un raccourci en gras, deux lignes), pas à y loger une interface.

## Le placement

`side` choisit le côté d'ouverture, `top` par défaut. La bulle bascule seule du côté opposé quand la place manque. On change `side` quand la bulle masquerait ce que l'utilisateur regarde : dans une liste verticale, ouvrir à droite plutôt qu'au-dessus de la ligne précédente. `align` cale la bulle sur le début ou la fin du déclencheur quand celui-ci est large.

## Le délai

La bulle attend 300 ms avant de s'ouvrir au survol, pour ne pas clignoter quand le pointeur traverse l'écran. Au focus clavier elle s'ouvre tout de suite.
