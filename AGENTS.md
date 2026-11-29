# Waypoint

Design system Roadtrip (marques Norauto et Auto5) en Vue 3, construit et contrôlé par des agents, consommable par des agents via un MCP. `waypoint` est le nom de code du repo et des packages ; le préfixe CSS est `rt-`.

## Stack

Vue 3, TypeScript strict, CSS natif avec variables de tokens, pnpm workspaces, Vitest, ESLint, Prettier, Changesets. Node 22.

## Structure

```
components/<nom>/     un composant = un dossier (voir components/README.md)
tokens/               JSON DTCG importé de Figma + tokens de motion (source : ce repo)
packages/tokens/      livrable : variables CSS par marque, thème Tailwind v4
packages/css/         livrable : classes .rt-*, construit depuis components/
packages/vue/         livrable : composants Vue, construit depuis components/
packages/mcp/         livrable : serveur MCP généré depuis les contrats
apps/docs/            vitrine générée depuis les contrats
tools/                scripts de contrôle et de build (tokens/, contract/, check-structure)
```

## Commandes

- `pnpm install`
- `pnpm verify` : format, lint, types, structure, tokens, contrats, tests, build. C'est exactement ce que lance la CI.
- `pnpm format` : corrige le formatage.
- `pnpm changeset` : déclare un changement de version.

## Tokens

Figma est la source des tokens. `tokens/*.tokens.json` ne s'édite jamais à la main : on exporte depuis Figma avec `tools/tokens/figma-export.js`, on importe avec `tools/tokens/import.mjs`, et `pnpm check:tokens` fait échouer la CI si un fichier ne correspond plus à l'export (voir `tokens/README.md`). Les variables CSS générées s'appellent `--rt-<chemin-du-token>` : `color/action/primary/surface` donne `--rt-color-action-primary-surface`. Un composant consomme les tokens Semantic ou ses propres tokens de composant, jamais une primitive.

## Contrat

Le contrat suit `tools/contract/contract.schema.json`. `pnpm check:contracts` valide le schéma, puis les règles de props (ordre canonique intent, variant, size, state, modifier, content, behavior ; noms en camelCase ; valeurs permises pour `intent`, `size` et `state` ; props Figma-only limitées à `state`, `iconOnly` et `*Swap`) et l'existence de chaque token cité. Un contrat ne cite jamais une primitive. Les durées et les courbes viennent de `tokens/motion.tokens.json` : trois durées (150, 300, 450 ms), deux courbes (`standard`, `bounce`).

## Règles

1. Le contrat `components/<nom>/<nom>.contract.json` est la source d'un composant. Le Vue, le CSS, le composant Figma, la doc et le MCP en dérivent. On modifie le contrat d'abord.
2. Un composant = un dossier. Rien de ce qui concerne un composant ne vit ailleurs.
3. Aucune valeur en dur dans un composant : couleurs, dimensions, durées et courbes sont des `var(--rt-*)`.
4. Tout le style est dans `<nom>.css`, en classes `.rt-<nom>`. Le `.vue` n'a pas de bloc `<style>`.
5. API Vue : slots pour le contenu, `v-model` pour la valeur, attributs natifs (`disabled`). Pas de prop `state`. Les props qui n'existent que dans Figma sont déclarées dans le contrat et absentes du Vue.
6. Clavier, focus, calques et groupes s'appuient sur Reka UI. Aucun composant ne réimplémente ces comportements.
7. Accessibilité : WCAG 2.2 AA, bloquant.
8. Ce qui peut être vérifié par un script l'est par un script dans `tools/`, lancé par `pnpm verify`.
9. Tout changement passe par une branche et une PR. Jamais de push direct sur `main`. Une PR dont la CI est verte est fusionnée automatiquement.
10. Les différences de marque vivent dans les tokens (`data-brand`), jamais dans les composants.

## Langue

Code, noms de props et de tokens en anglais. Documentation, commentaires et messages de commit en français.
