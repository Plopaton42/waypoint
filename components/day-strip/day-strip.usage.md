# DayStrip

Le day strip propose quelques dates voisines côte à côte : on en choisit une, les autres restent visibles.

## Quand l'utiliser

Pour choisir un jour proche parmi ceux qui comptent : le jour d'un rendez-vous en atelier dans la semaine, le mois d'un relevé, l'année d'un bilan.

Avant, une liste déroulante de dates : il faut l'ouvrir pour savoir ce qui existe, et rien ne dit que demain est libre.

Après, un day strip : aujourd'hui, demain et les jours suivants sont lisibles d'un coup d'œil, avec le nombre de créneaux de chacun.

## Quand ne pas l'utiliser

Pour une date lointaine ou quelconque, prendre un champ de date. Pour avancer jour après jour sans voir les voisins, prendre le date nav : il tient en une ligne courte. Pour basculer entre des vues qui ne sont pas des dates, prendre la tab bar.

## Les dates

Le composant calcule tout depuis des dates ISO : `start` donne la première, `count` leur nombre, `v-model` la date active. On ne lui passe ni libellés ni jours déjà écrits : `locale` règle la langue.

Sur grand écran, trois à cinq dates tiennent à l'aise ; sur un téléphone, deux ou trois. Au-delà, la bande défile à l'horizontale et la date active revient au centre.

`format` règle à la fois ce qu'on lit et le pas : des jours (`day/month/year`, ou `day/month` quand l'année est évidente), des mois (`month/year`) ou des années (`year`). En mois ou en années, le `v-model` renvoie le premier jour de la période.

## Les repères

Le sous-libellé situe chaque date par rapport à `today` : « Aujourd'hui », « Demain », « Dans 3 jours ». Il aide tant que les dates sont proches ; sur un historique long, on le masque (`showSublabel`).

Le compteur (`showBadge`, avec `items`) annonce ce que la date contient : un nombre de créneaux, de rendez-vous. C'est un nombre court, pas un texte. Une date sans rien de disponible se déclare `disabled` dans `items` : elle reste visible et grisée.

## La largeur

En espace étroit, `numeric` écrit les dates en chiffres et retire le jour de la semaine. `fill` partage la largeur entre les dates : c'est le réglage du mobile, sous un en-tête.
