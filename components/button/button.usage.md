## Quand l'utiliser

Pour déclencher une action dans la page (enregistrer, valider, supprimer) ou pour une navigation qui doit ressortir comme un appel à l'action. Pour un simple lien dans un texte, utiliser un lien. Pour une action sans libellé, utiliser IconButton.

## Choisir la variante

| Besoin                                                                    | Variante    |
| ------------------------------------------------------------------------- | ----------- |
| L'action principale de l'écran, une seule par vue                         | `primary`   |
| Une action importante à côté de la principale                             | `secondary` |
| Une action courante, sans emphase                                         | `tertiary`  |
| Une action secondaire sur un fond déjà coloré ou chargé                   | `outlined`  |
| Une action discrète, dans une barre d'outils ou une ligne de tableau      | `ghost`     |
| Une action sur un fond clair qui doit trancher, hors hiérarchie de marque | `inverted`  |

## Choisir l'intent

`default` dans presque tous les cas. `destructive` quand l'action supprime ou ne peut pas être annulée : il existe en `primary` et `secondary` seulement. `alternative` pour une mise en avant commerciale ou de marque : il existe en `primary`, `secondary` et `tertiary`.

## À faire, à éviter

| À faire                                                             | À éviter                                                   |
| ------------------------------------------------------------------- | ---------------------------------------------------------- |
| Un verbe d'action : « Enregistrer », « Prendre rendez-vous »        | « OK », « Cliquez ici », « Oui »                           |
| Un seul bouton `primary` par vue                                    | Deux `primary` côte à côte                                 |
| `destructive` avec un libellé explicite : « Supprimer le véhicule » | `destructive` pour une action réversible comme « Annuler » |
| Une icône qui renforce le libellé, avant le texte                   | Une icône seule sans libellé : c'est IconButton            |
| `disabled` avec une explication visible à côté                      | Un bouton désactivé sans que l'utilisateur sache pourquoi  |
| `href` quand le bouton mène à une autre page                        | Un `<button>` avec une redirection en JavaScript           |

## Ergonomie

Le bouton principal se place à droite d'un groupe d'actions, l'action d'annulation à sa gauche. Dans un formulaire, le bouton d'envoi utilise `type="submit"`. La taille `md` convient aux interfaces de bureau, `lg` et au-delà aux écrans tactiles et aux parcours grand public. Un libellé tient sur une ligne : au-delà de trois mots, reformuler.
