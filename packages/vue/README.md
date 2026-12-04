# @plopaton42/waypoint-vue

Les composants Vue 3 de Roadtrip. Ils posent les classes `.rt-*` du package `@plopaton42/waypoint-css` et ajoutent la structure et le comportement : le style n'est pas dans ce package.

```ts
import { Button, TabBar } from "@plopaton42/waypoint-vue"
import "@plopaton42/waypoint-tokens/tokens.css"
import "@plopaton42/waypoint-css/roadtrip.css"
```

`tools/vue/build.mjs` génère l'entrée (un export par dossier de `components/` qui a un contrat), construit la bibliothèque ES (`dist/index.js`) et écrit les déclarations de types (`dist/types`). `vue` est une dépendance du projet hôte ; `reka-ui` et `@internationalized/date` sont des dépendances du package.
