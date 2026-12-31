# components

Un composant = un dossier. Tout ce qui le concerne est ici, rien ailleurs.

```
components/button/
  button.contract.json   source : props, défauts, props Figma-only, tokens, a11y, clavier, motion, nœud Figma
  button.css             tout le style, classes .rt-button*, uniquement des var(--rt-*)
  Button.vue             structure et comportement, applique les classes du CSS
  button.test.ts         tests de rendu, clavier, accessibilité
  button.usage.md        règles d'usage, Do & Don't
  button.docs.json       guide de choix interactif, paires à faire / à éviter, miniature
  Button.context.vue     scène « En contexte » de la vitrine (non livrée dans les packages)
  button.tokens.json     tokens de composant importés de Figma (si le composant en a)
  button.figma.js        script qui aligne le composant Figma sur le contrat, exécuté sur une branche Figma
  button.figma.json      instantané des props du composant Figma, relu après exécution
```

`pnpm check:structure` échoue si un fichier manque ou si un dossier est mal nommé.

## Le contrat

On écrit le contrat en premier, le reste en découle. Il déclare, dans cet ordre : l'identité (`name`, `title`, `status`, `category`, `summary`, et `keywords`, les autres noms sous lesquels on le cherche), les `props` avec leur plateforme (`both`, `vue` ou `figma`), les `slots`, les `events`, les `combinations` de props qui existent, les `tokens` consommés, l'accessibilité (`a11y` : élément, clavier, règles), le `motion` et le nœud `figma`.

Avant, une prop d'état exposée au dev :

```json
{
  "name": "state",
  "category": "state",
  "type": "enum",
  "values": ["default", "hover"],
  "platform": "both"
}
```

Après, l'état de prévisualisation reste dans Figma et le Vue utilise l'attribut natif :

```json
{ "name": "state", "category": "state", "type": "enum", "values": ["default", "hover", "focus", "active", "disabled"], "default": "default", "platform": "figma", "description": "Prévisualise les états." },
{ "name": "disabled", "category": "modifier", "type": "boolean", "default": false, "platform": "vue", "description": "Désactive l'action." }
```

`pnpm check:contracts` refuse la première forme. Le schéma complet est dans `tools/contract/contract.schema.json`.
