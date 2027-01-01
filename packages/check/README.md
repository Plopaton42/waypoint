# @plopaton42/waypoint-check

Le contrôle Roadtrip d'une application. Il se lance en local, dans une CI ou par un agent, et dit quoi écrire à la place.

```bash
npx waypoint-check src
npx waypoint-check src --url http://localhost:4173/
```

| Contrôle                                                                                                                                                                                                           | Où                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| Couleur, dimension, durée ou courbe en dur, avec le token à prendre                                                                                                                                                | `.css`, `.scss`, `.less`, `<style>`, `style`, classes Tailwind |
| Token `--rt-*` inexistant ou primitif                                                                                                                                                                              | Les mêmes, `.ts` et `.js`                                      |
| Prop inconnue, valeur hors contrat, combinaison sans style, prop obligatoire oubliée, champ manquant ou inconnu dans une liste (`items`) écrite en clair, événement qui n'existe pas ou qui ne donne pas la valeur | `<template>` des fichiers `.vue`                               |
| Accessibilité (axe, WCAG 2.2 A et AA), focus invisible, piège au clavier, débordement, erreur JavaScript, tokens ou fonte absents                                                                                  | Chaque `--url`, à 390 et à 1366 px                             |

Une largeur, une hauteur ou une position en dur donne un avis : la mise en page n'a pas toujours de token. Tout le reste est une erreur.

- **Sortie** : 0 sans erreur, 1 avec au moins une erreur, 2 si le contrôle n'a pas pu tourner.
- **Formats** : `--format text`, `json` pour un agent, `github` pour annoter une PR (choisi tout seul dans GitHub Actions).
- **Dispense** : `/* waypoint-ignore: carte Leaflet */` sur la ligne ou juste au-dessus. Sans raison écrite, elle ne compte pas.
- **`--global`** reconnaît les composants à leur nom, quand ils sont enregistrés pour toute l'application. Un composant réexporté par un fichier à vous (`src/ui/index.ts`) est suivi sans cette option, même renommé, si ce fichier est dans les chemins contrôlés.
- **`--url`** se sert du Playwright de l'application : `npm install -D playwright`.

## Mesurer l'usage

```bash
npx waypoint-check src --usage
npx waypoint-check src --usage --format json
```

```
Usage de Roadtrip : 75 % des contrôles (6 sur 8).
Fichiers avec au moins un composant Roadtrip : 3 sur 4.
Composants Roadtrip : Button 4, Checkbox 2, Drawer 1.

Refaits à la main, avec le composant à prendre :
  src/Devis.vue:42  <button>  Button
  src/Devis.vue:57  <div role=switch>  Switch
```

**Le pourcentage** compare ce qui est comparable. En haut, les Button, Checkbox, Radio, Switch, Accordion, TabBar, TreeView et Tooltip de Roadtrip. En bas, les mêmes, plus leurs équivalents écrits en HTML : `<button>`, `<input>` de type bouton, case ou radio, `<details>`, et les rôles ARIA `button`, `checkbox`, `radio`, `switch`, `tablist`, `tree`, `tooltip`.

**Il ne compte pas**, mais la commande liste à part :

- les champs que Roadtrip ne livre pas encore (`<input>` de texte, `<select>`, `<textarea>`, `<dialog>`) : c'est aussi la liste de ce qui manque aux équipes ;
- les `<button>` dont le contenu tient dans au moins trois éléments de texte, comme une ligne de liste cliquable : Button ne porte qu'un libellé. Un texte écrit directement dans le bouton reste un libellé, donc compté. Chaque bouton écarté est listé avec son fichier et sa ligne, pour être vérifié, et la commande donne le pourcentage qu'on aurait en les comptant ;
- les composants d'une autre bibliothèque, icônes comprises, et ceux sans import, dont l'origine est inconnue ;
- les autres composants Roadtrip (Drawer, Badge, PageHeader), sans équivalent HTML sûr.

**À savoir avant de comparer deux chiffres :**

- Une balise compte une fois, là où elle est écrite. Un bouton dans une boucle de cent lignes compte pour un, et un composant maison qui enveloppe Button compte pour un, quel que soit le nombre d'écrans où il sert.
- Une `<div @click>` sans rôle ne se voit pas : une application peu accessible paraît donc un peu mieux qu'elle n'est.
- Une dispense `waypoint-ignore` ne retire rien du compte.
- Un rendu en JSX ou avec `h()` n'est pas lu. Un fichier `.vue` sans template et un `.jsx` ou `.tsx` sont signalés « non lus ».
- Le chiffre mesure l'adoption, pas la qualité, le temps gagné ni ce que voit l'utilisateur. Il se suit dans le temps sur une même application, mieux qu'il ne compare deux applications.

La commande sort toujours en 0 quand elle a pu compter : elle informe, elle ne bloque pas une PR.

## Ce qu'il ne voit pas

- Un rendu écrit en JSX ou avec `h()`, un nom de composant calculé, une valeur de prop connue seulement à l'exécution, des props passées par un objet avec `v-bind`.
- Une couleur ou une dimension écrite dans une variable du script : seuls ses tokens sont contrôlés.
- Un template Pug, un style Sass indenté ou Stylus : la commande donne un avis « non contrôlé ».
- Une page qui demande une connexion, le contenu d'une iframe, et ce qui suit le 150e élément au clavier.
- Un focus invisible sur une page qui bouge seule (vidéo, lecteur audio, carrousel) : l'écran change, donc le focus paraît visible.

Un contrôle automatique d'accessibilité ne remplace pas un essai au clavier et au lecteur d'écran.
