# Tooltip

Le tooltip donne le nom ou une précision courte sur un élément, au survol et au focus clavier.

## Quand l'utiliser

Pour nommer un bouton qui n'a qu'une icône, donner un raccourci clavier, ou afficher en entier un texte tronqué.

Avant, un bouton icône seul dans une barre d'outils : l'utilisateur devine.

Après, le même bouton avec un tooltip « Dupliquer la ligne » : le nom apparaît au survol et au focus.

## Quand ne pas l'utiliser

Le tooltip ne porte jamais une information nécessaire pour agir : il est invisible sur un écran tactile et tant qu'on ne survole rien. Une consigne de saisie va sous le champ, une erreur va dans le message d'erreur. Un contenu avec un lien ou un bouton relève du Popover : on ne peut pas cliquer dans un tooltip.

## Seule ou ancrée

Le composant est la bulle, comme dans Figma. Avec un élément dans le slot `trigger`, la bulle s'ancre à lui et s'ouvre au survol et au focus : c'est l'usage courant.

```vue
<Tooltip label="Dupliquer la ligne">
  <template #trigger><Button icon-only :leading-icon="Copy" label="Dupliquer" /></template>
</Tooltip>
```

Sans `trigger`, la bulle est rendue seule, là où on la pose : pour une maquette, une capture ou un placement géré à la main.

## Le texte

Une phrase courte, sans point final, qui ne répète pas le libellé visible. Avant : un bouton « Enregistrer » avec le tooltip « Enregistrer ». Après : pas de tooltip, ou « Enregistre le brouillon sans l'envoyer ».

Le slot par défaut sert à mettre en forme ce texte (un raccourci en gras, deux lignes), pas à y loger une interface.

## Le placement

`side` nomme le côté de la bulle qui porte le pointeur, comme dans Figma. Le pointeur fait face au déclencheur : `side="bottom"`, le réglage par défaut, place le pointeur en bas de la bulle, donc la bulle au-dessus du déclencheur. La bulle bascule seule quand la place manque. On change `side` quand la bulle masquerait ce que l'utilisateur regarde : dans une liste verticale, `side="left"` l'ouvre à droite de la ligne plutôt qu'au-dessus de la ligne précédente. `align` place le pointeur au début, au centre ou à la fin de ce côté, pour un déclencheur proche d'un bord.

## Le délai

La bulle attend 300 ms avant de s'ouvrir au survol, pour ne pas clignoter quand le pointeur traverse l'écran. Au focus clavier elle s'ouvre tout de suite.
