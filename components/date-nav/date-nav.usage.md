# DateNav

Le date nav fait défiler une date ou une période, un pas à la fois : deux flèches autour de la date affichée.

## Quand l'utiliser

Pour parcourir un contenu daté dans l'ordre : l'agenda d'un atelier jour après jour, un rapport mois par mois, un planning semaine par semaine.

Avant, un champ de date qu'il faut rouvrir à chaque fois pour passer au lendemain : trois clics pour un pas.

Après, un date nav : une flèche avance d'un jour, la date reste lisible entre les deux.

## Quand ne pas l'utiliser

Pour saisir une date précise dans un formulaire, prendre un champ de date. Pour choisir parmi quelques jours proches et visibles ensemble, prendre le day strip : il montre les jours, le date nav n'en montre qu'un. Pour sauter loin dans le temps, activer la date (`active`) : un clic dessus ouvre le calendrier.

## La valeur

`v-model` porte la date au format ISO (`2026-08-13`). Le composant formate lui-même selon `locale` : on ne lui passe jamais un texte déjà écrit. Pour une période, `v-model` porte le début et `v-model:end` la fin ; les flèches décalent alors la période entière de sa longueur, une semaine pour une semaine.

`granularity` règle à la fois le format et le pas : `day` avance d'un jour, `month` d'un mois, `year` d'une année. Un 31 janvier avancé d'un mois se pose sur le dernier jour de février.

## Le calendrier

Avec `active`, la date devient un bouton qui ouvre le calendrier du design system, à la bonne granularité et entre les mêmes bornes. Une date choisie ferme le calendrier ; une période ne sort qu'avec ses deux bornes. Pour brancher un autre sélecteur, `calendar` passe à `false` et l'événement `open` suffit.

## La saisie

Avec `editable`, la date se tape : `13/08/26`, les séparateurs se posent seuls, Entrée valide. C'est le plus rapide pour qui connaît sa date. La saisie n'existe qu'en chiffres (`numeric`) et sur un jour seul. Une date incomplète, inexistante ou hors bornes n'est pas retenue : le champ reprend la date en cours. Dans le champ, les flèches haut et bas avancent ou reculent d'un jour.

## Les bornes

`min` et `max` ferment la navigation : à la borne, la flèche se désactive d'elle-même. Une flèche active qui ne mène nulle part est un clic perdu.

## Les détails

`tag` situe la date (« Aujourd'hui », « Férié »), `badge` compte ce qu'elle contient (4 rendez-vous). Un seul des deux à la fois : le compteur l'emporte. L'étiquette ne répète pas la date.

## La largeur

En espace étroit, `numeric` écrit la date en chiffres (13/08/26) plutôt que de la laisser se couper. `fill` étire la barre sur toute la largeur, flèches aux bords : c'est le réglage du mobile. `bordered` l'entoure d'un cadre quand elle est posée seule sur un fond, hors d'une barre d'outils.
