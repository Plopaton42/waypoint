# tokens

Les tokens du design system au format DTCG. Figma est la source des couleurs et des dimensions : ces fichiers-là ne s'éditent pas à la main.

| Fichier                        | Collection Figma                 | Rôle                                                                                                                               |
| ------------------------------ | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `primitives.tokens.json`       | `Primitives`                     | Valeurs brutes. Jamais utilisées directement dans un composant                                                                     |
| `semantic.norauto.tokens.json` | `Semantic`, mode `norauto`       | Tokens d'intention de la marque, alias vers les primitives                                                                         |
| `icon.tokens.json`             | `Components`, variables `icon/*` | Épaisseurs de trait des icônes par taille                                                                                          |
| `styles.tokens.json`           | Styles Figma (effets, texte)     | Le groupe `effect` est écrit par `tools/tokens/styles.mjs` depuis l'export des styles d'effet ; le groupe `typography` est recopié |
| `figma-styles.txt`             | Styles de texte et d'effet       | Export tel quel des styles Figma, verrouillé par `figma-styles.lock.json`. Donne `--rt-text-*`, `.rt-text-*` et le groupe `effect` |
| `figma.lock.json`              |                                  | Nombre de tokens et empreinte de chaque export Figma                                                                               |

Les tokens de niveau composant vivent avec leur composant, dans `components/<nom>/`.

## Mettre à jour depuis Figma

1. Un agent exporte la collection avec le script Figma (lignes `nom|T|valeur` et empreinte FNV-1a).
2. `node tools/tokens/import.mjs <fichier> <collection> <mode> <lignes.txt> <empreinte>` refuse l'import si l'empreinte ne correspond pas.
3. `pnpm check:tokens` vérifie à chaque CI que les fichiers correspondent encore à l'export.

## Ce que le build produit

`pnpm --filter @plopaton42/waypoint-tokens build` écrit dans `packages/tokens/dist/` :

- `primitives.css` : `--rt-color-blue-700: #0055ff;` sur `:root`
- `semantic.norauto.css` : `--rt-color-action-primary-surface: var(--rt-color-blue-700);` sur `:root, [data-brand="norauto"]`
- `motion.css` : `--rt-motion-duration-150: 150ms;` sur `:root`
- `tokens.css` : les trois

L'échelle `spacing` sort en pixels, l'opacité est convertie de 0-100 vers 0-1, les tokens texte (variantes Figma) ne sortent pas en CSS.

## Styles de texte et d'effet

Les styles Figma ne sont pas des variables : ils ont leur propre export. `tools/tokens/figma-styles-export.js` s'exécute dans Figma en lecture seule et renvoie une ligne par style avec une empreinte. Les styles `❖ core` (l'échelle brute qui sert à bâtir les autres) ne sont pas exportés, et un calque d'effet masqué dans Figma ne l'est pas non plus : il ne se voit pas dans le fichier, il ne se voit pas en code.

```
node tools/tokens/styles.mjs <lignes.txt> <empreinte>
```

L'import écrit `figma-styles.txt`, son verrou et le groupe `effect` de `styles.tokens.json`. `pnpm check:tokens` échoue si l'un des trois ne correspond plus à l'export. Le build en tire, pour chaque style de texte, une variable `--rt-text-<nom>` (raccourci `font`) et une classe `.rt-text-<nom>` qui ajoute interlettrage, casse et décoration : `body/700/body-medium` donne `--rt-text-body-700-body-medium` et `.rt-text-body-700-body-medium`. Les effets restent livrés en `--rt-effect-<nom>`.
