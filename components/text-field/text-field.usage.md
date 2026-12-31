# TextField

Le TextField recueille une valeur courte sur une ligne : une plaque, un e-mail, un kilométrage.

## Quand l'utiliser

Quand la réponse ne peut pas se choisir dans une liste.

Avant, un champ avec « Immatriculation » en gris dedans : le nom disparaît dès la première lettre.

Après, le libellé au-dessus, l'aide qui dit où trouver la valeur, le champ dessous.

## Quand ne pas l'utiliser

Pour quelques réponses connues, prendre Radio. Pour une date, prendre DateNav ou Calendar.

## La taille

`lg` est la taille de base, au doigt. `md` va aux outils denses.

## L'erreur

Elle apparaît quand la personne quitte le champ, pas pendant qu'elle tape, et disparaît dès que la valeur est bonne. Elle dit comment corriger. Le composant ne valide rien : l'application pose `invalid` et `errorMessage`.

## Les attributs du navigateur

`autocomplete`, `inputmode`, `name` et `maxlength` se posent sur le composant et vont à l'`input`. `autocomplete="email"` évite une saisie entière.
