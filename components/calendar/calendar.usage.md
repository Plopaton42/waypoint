# Calendar

Le calendrier fait choisir une date ou une période dans une grille. Il s'utilise seul, posé dans une page, ou s'ouvre depuis le date nav.

## Quand l'utiliser

Pour choisir une date qu'on veut situer dans son mois : un rendez-vous en atelier, une date de livraison, les deux bornes d'un rapport.

Avant, trois listes déroulantes jour, mois, année : rien ne montre que le 15 tombe un samedi, ni quels jours sont fermés.

Après, un calendrier : le jour de la semaine se lit dans la colonne, les dates indisponibles sont grisées.

## Quand ne pas l'utiliser

Pour une date connue par cœur et lointaine (une date de naissance), un champ de saisie va plus vite. Pour choisir parmi trois à cinq jours proches, prendre le day strip. Pour avancer d'un jour à la fois, prendre le date nav, qui ouvre ce calendrier quand il faut sauter loin.

## La valeur

`v-model` porte la date au format ISO (`2026-08-18`). En `selection="range"`, `v-model` porte le début et `v-model:end` la fin : le premier clic pose le début, le second la fin, dans l'ordre du calendrier quel que soit l'ordre des clics. Un troisième clic recommence.

`granularity` dit ce qu'on choisit. En `month` ou en `year`, la valeur rendue est le premier jour du mois ou de l'année.

## Se déplacer

Les flèches de l'en-tête changent de mois. Le titre remonte : un clic sur « Août 2026 » affiche les douze mois, un clic sur « 2026 » affiche douze années. On redescend en choisissant.

## Les bornes

`min` et `max` désactivent les dates hors plage et bloquent la navigation au-delà. Pour interdire le passé, `min` reçoit la date du jour. Une date désactivée reste visible : on comprend qu'elle existe et qu'elle n'est pas disponible.

`today` marque la date du jour d'un point. Elle ne limite rien : c'est un repère.

## La taille

`md` est la taille par défaut, pour un calendrier posé dans une page. `sm` resserre le cadre autour de la grille, pour un calque ou un panneau étroit : les dates gardent la même taille et les mêmes cibles, seul le retrait diminue.
