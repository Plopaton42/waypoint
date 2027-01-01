# Installer Roadtrip dans une application Vue

Le projet complet est dans [`examples/demarrer`](../examples/demarrer). `pnpm check:install` l'installe dans un dossier vide à chaque PR : cette page est donc testée.

## 1. Les packages

Ils ne sont pas encore sur un registre. On les prend en archives, depuis ce repo (commandes écrites pour bash ; sous Windows, utiliser Git Bash) :

```bash
pnpm install && pnpm build
for name in tokens css vue mcp check; do pnpm --dir packages/$name pack --pack-destination ~/roadtrip; done
```

Puis, dans l'application, qui a déjà Vue 3.5 :

```bash
npm install ~/roadtrip/plopaton42-waypoint-{tokens,css,vue}-*.tgz @fontsource/dm-sans
npm install -D ~/roadtrip/plopaton42-waypoint-{mcp,check}-*.tgz
```

## 2. Les styles et la fonte

Dans le point d'entrée. Sans DM Sans, le texte s'affiche avec une fonte de secours.

<!-- fichier: src/main.ts -->

```ts
import "@fontsource/dm-sans/400.css"
import "@fontsource/dm-sans/500.css"
import "@fontsource/dm-sans/600.css"
import "@fontsource/dm-sans/700.css"
import "@plopaton42/waypoint-tokens/tokens.css"
import "@plopaton42/waypoint-css/roadtrip.css"
import { createApp } from "vue"
import App from "./App.vue"

createApp(App).mount("#app")
```

## 3. La marque

`data-brand` se pose sur `<html>`. Norauto est la seule marque livrée, et la valeur par défaut.

```html
<html lang="fr" data-brand="norauto"></html>
```

## 4. Un premier écran

<!-- fichier: src/App.vue -->

```vue
<script setup lang="ts">
import { ref } from "vue"
import { Button, Checkbox } from "@plopaton42/waypoint-vue"

const reminder = ref(true)
const confirmed = ref(false)
</script>

<template>
  <main class="page">
    <h1 class="title">Votre rendez-vous</h1>
    <Checkbox v-model="reminder" label="Me rappeler la veille" />
    <Button label="Confirmer" @click="confirmed = true" />
    <p v-if="confirmed" role="status">Rendez-vous confirmé.</p>
  </main>
</template>

<style scoped>
.page {
  display: grid;
  justify-items: start;
  gap: var(--rt-dimension-gap-16);
  padding: var(--rt-dimension-padding-y-24) var(--rt-dimension-padding-x-24);
  color: var(--rt-color-scene-default-on-surface);
  font: var(--rt-text-body-400-body-medium);
}

.title {
  margin: 0;
  font: var(--rt-text-fluid-heading-sm-700-heading-04);
}
</style>
```

## 5. L'agent de code

Le serveur MCP donne à l'agent les composants, leurs props, les tokens et les règles d'usage. Pour Claude Code, à la racine de l'application :

```bash
claude mcp add roadtrip -- npx waypoint-mcp
```

## 6. Le contrôle

```bash
npx waypoint-check src
```

La commande sort en erreur si le code s'écarte de Roadtrip : elle suffit comme étape de CI. Avec `--url`, elle contrôle aussi une page ouverte. Avec `--usage`, elle compte les composants Roadtrip et les contrôles refaits à la main. Le détail est dans [le README du package](../packages/check/README.md), livré avec lui : `node_modules/@plopaton42/waypoint-check/README.md`.
