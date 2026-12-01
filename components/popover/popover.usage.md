# Popover

Le popover ouvre au clic un panneau flottant de contenu libre, ancré à son déclencheur.

## Quand l'utiliser

Pour un contenu secondaire qu'on consulte ou qu'on règle sans quitter la page : des filtres, un sélecteur de date, le détail d'une ligne, un court formulaire.

Avant, des filtres toujours affichés qui repoussent la liste sous la ligne de flottaison.

Après, un bouton « Filtrer » qui ouvre les filtres dans un popover : la liste garde sa place.

## Quand ne pas l'utiliser

Pour une précision d'une phrase, prendre un Tooltip. Pour une décision qui bloque la suite (confirmer une suppression), prendre une fenêtre modale : un popover se ferme au premier clic en dehors, la décision serait perdue. Pour un contenu long ou qui demande de la concentration, prendre une page ou un panneau latéral.

## Seul ou ancré

Le composant est le panneau, comme dans Figma. Avec un bouton dans le slot `trigger`, le panneau s'ancre à lui et s'ouvre au clic : c'est l'usage courant. Le libellé du bouton dit ce qui va s'ouvrir, « Filtrer », « Changer la date », et le panneau ne s'ouvre jamais au survol.

```vue
<Popover aria-label="Actions sur l'événement">
  <template #trigger><Button label="Actions" variant="tertiary" /></template>
  <MenuActions />
</Popover>
```

Sans `trigger`, le panneau est rendu seul, là où on le pose : pour une maquette, une capture ou un placement géré à la main.

## Le contenu

Le slot par défaut reçoit le contenu : un menu d'actions (cinq entrées au plus, l'action destructive en dernier, séparée par un filet) ou quelques réglages appliqués tout de suite. Au-delà d'une dizaine de lignes ou de quatre champs, le panneau déborde sur mobile : prendre une page ou une fenêtre modale. Un titre en tête du contenu nomme le panneau ; sans titre, renseigner `ariaLabel`.

## Le placement

`side` nomme le côté du panneau qui porte le pointeur, comme dans Figma. Le pointeur fait face au déclencheur : `side="top"`, le réglage par défaut, place le pointeur en haut du panneau, donc le panneau sous le déclencheur. Il bascule seul quand la place manque. `align="start"` cale le pointeur au début du panneau : c'est le bon réglage sous un bouton placé en début de ligne. `align="end"` sert sous un bouton placé en fin de ligne, pour que le panneau ne sorte pas de l'écran.
