# tokens

Les tokens du design system au format DTCG. Figma est la source des couleurs et des dimensions : ces fichiers-là ne s'éditent pas à la main.

| Fichier                        | Collection Figma                 | Rôle                                                                                                                                          |
| ------------------------------ | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `primitives.tokens.json`       | `Primitives`                     | Valeurs brutes. Jamais utilisées directement dans un composant                                                                                |
| `semantic.norauto.tokens.json` | `Semantic`, mode `norauto`       | Tokens d'intention de la marque, alias vers les primitives                                                                                    |
| `icon.tokens.json`             | `Components`, variables `icon/*` | Épaisseurs de trait des icônes par taille                                                                                                     |
| `styles.tokens.json`           | Styles Figma (effets, texte)     | Anneaux de focus, relief des boutons, typographie. Les styles Figma ne sont pas des variables : ce fichier est recopié et n'a pas d'empreinte |
| `figma.lock.json`              |                                  | Nombre de tokens et empreinte de chaque export Figma                                                                                          |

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
