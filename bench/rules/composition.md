# Règles de composition d'un écran Roadtrip

> Validées par Simon le 21 décembre 2026 pour le banc. Ces règles sont données à l'identique aux trois bras du banc : elles ne favorisent aucune approche.

- Une seule action principale par écran. Les autres actions sont secondaires ou tertiaires.
- Le texte courant ne descend jamais sous 14 px ; le 12 px est réservé aux légendes.
- Les titres utilisent les styles de texte `fluid-*`, le texte courant les styles `body-*`, les légendes `caption-*` (classes `.rt-text-*` ou variables `--rt-text-*`).
- Les espacements viennent des tokens `--rt-dimension-gap-*` et `--rt-dimension-padding-*` : 16 px de marge latérale sur mobile, 24 px entre deux blocs, 8 px entre un libellé et son contenu.
- Le fond d'écran et les blocs viennent des tokens `--rt-color-scene-*` : un fond d'écran légèrement teinté, des blocs de contenu en surface blanche arrondie posés dessus.
- Toute couleur, dimension, durée ou courbe vient d'une variable `--rt-*`. Aucune valeur en dur.
- Tout élément interactif a un nom accessible, un focus visible et se pilote au clavier.
