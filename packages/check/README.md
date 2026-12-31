# @plopaton42/waypoint-check

Le contrôle Roadtrip d'une application. Il se lance en local, dans une CI ou par un agent, et dit quoi écrire à la place.

```bash
npx waypoint-check src
npx waypoint-check src --url http://localhost:4173/
```

| Contrôle                                                                                                                                       | Où                                                             |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Couleur, dimension, durée ou courbe en dur, avec le token à prendre                                                                            | `.css`, `.scss`, `.less`, `<style>`, `style`, classes Tailwind |
| Token `--rt-*` inexistant ou primitif                                                                                                          | Les mêmes, `.ts` et `.js`                                      |
| Prop inconnue, valeur hors contrat, combinaison sans style, prop obligatoire oubliée, événement qui n'existe pas ou qui ne donne pas la valeur | `<template>` des fichiers `.vue`                               |
| Accessibilité (axe, WCAG 2.2 A et AA), focus invisible, piège au clavier, débordement, erreur JavaScript, tokens ou fonte absents              | Chaque `--url`, à 390 et à 1366 px                             |

Une largeur, une hauteur ou une position en dur donne un avis : la mise en page n'a pas toujours de token. Tout le reste est une erreur.

- **Sortie** : 0 sans erreur, 1 avec au moins une erreur, 2 si le contrôle n'a pas pu tourner.
- **Formats** : `--format text`, `json` pour un agent, `github` pour annoter une PR (choisi tout seul dans GitHub Actions).
- **Dispense** : `/* waypoint-ignore: carte Leaflet */` sur la ligne ou juste au-dessus. Sans raison écrite, elle ne compte pas.
- **`--global`** reconnaît les composants à leur nom, quand ils sont enregistrés pour toute l'application ou réexportés par un fichier à vous.
- **`--url`** se sert du Playwright de l'application : `npm install -D playwright`.

## Ce qu'il ne voit pas

- Un rendu écrit en JSX ou avec `h()`, un nom de composant calculé, une valeur de prop connue seulement à l'exécution.
- Un template Pug, un style Sass indenté ou Stylus : la commande donne un avis « non contrôlé ».
- Une page qui demande une connexion, le contenu d'une iframe, et ce qui suit le 150e élément au clavier.
- Un focus invisible sur une page qui bouge seule (vidéo, lecteur audio, carrousel) : l'écran change, donc le focus paraît visible.

Un contrôle automatique d'accessibilité ne remplace pas un essai au clavier et au lecteur d'écran.
