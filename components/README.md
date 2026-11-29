# components

Un composant = un dossier. Tout ce qui le concerne est ici, rien ailleurs.

```
components/button/
  button.contract.json   source : props, défauts, props Figma-only, tokens, a11y, clavier, motion, nœud Figma
  button.css             tout le style, classes .rt-button*, uniquement des var(--rt-*)
  Button.vue             structure et comportement, applique les classes du CSS
  button.test.ts         tests de rendu, clavier, accessibilité
  button.usage.md        règles d'usage, Do & Don't
```

`pnpm check:structure` échoue si un fichier manque ou si un dossier est mal nommé.
