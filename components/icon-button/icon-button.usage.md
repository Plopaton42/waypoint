# IconButton

L'icon button déclenche une action par une icône seule. C'est un Button sans libellé : mêmes variantes, mêmes tailles, mêmes états.

## Quand l'utiliser

Quand la place manque pour un libellé et que l'icône se lit sans aide : fermer, précédent, suivant, plus d'actions, dans une barre d'outils, un en-tête ou une ligne de tableau.

Avant, un Button « Suivant » répété sur chaque ligne d'un planning : les libellés mangent la largeur et se lisent dix fois.

Après, un icon button en chevron : l'action reste évidente, la ligne respire.

## Quand ne pas l'utiliser

Dès que l'icône demande d'être devinée, prendre un Button avec libellé et icône. L'action principale d'un écran garde son libellé. Pour un simple lien, prendre un lien.

## Le nom accessible

`ariaLabel` est obligatoire : c'est le seul nom du bouton. Il dit l'action par un verbe (« Fermer la fenêtre », « Mois suivant »), pas l'icône (« Croix », « Chevron »). Au survol, un tooltip avec le même texte aide aussi ceux qui voient l'icône sans la comprendre.

## La variante

`ghost` est le choix d'une barre d'outils : pas de fond, le relief n'apparaît qu'au survol. `outlined` et `secondary` marquent une action isolée. `primary` reste rare : une icône seule porte mal l'action principale.

## Dans Figma

Il n'y a pas de composant à part : c'est le Button avec `iconOnly` activé.
