# Waypoint

Design system Roadtrip (marques Norauto et Auto5) en Vue 3, construit et contrôlé par des agents, consommable par des agents via un MCP. `waypoint` est le nom de code du repo et des packages ; le préfixe CSS est `rt-`.

## Stack

Vue 3, TypeScript strict, CSS natif avec variables de tokens, pnpm workspaces, Vitest, ESLint, Prettier, Changesets. Node 22.

## Structure

```
components/<nom>/     un composant = un dossier (voir components/README.md)
tokens/               JSON DTCG importé de Figma, styles (effets, typo), motion (source : ce repo)
packages/tokens/      livrable : variables CSS par marque, thème Tailwind v4
packages/css/         livrable : classes .rt-*, construit depuis components/
packages/vue/         livrable : composants Vue (bibliothèque ES et types), construit par tools/vue/build.mjs
packages/mcp/         livrable : serveur MCP généré depuis les contrats
packages/check/       livrable : commande `waypoint-check`, le contrôle d'une application qui consomme Roadtrip
apps/docs/            vitrine générée depuis les contrats
examples/demarrer/    application minimale, celle de docs/installer.md
tools/                scripts de contrôle et de build (tokens/, contract/, css/, check-structure)
```

## Commandes

- `pnpm install`
- `pnpm verify` : format, lint, types, structure, tokens, contrats, CSS, tests, build.
- `pnpm check:install` : installe les packages en archives dans une copie de `examples/demarrer`, puis construit, contrôle, interroge le MCP et essaie la version suivante. `--page` ouvre aussi la page dans Chromium. La CI lance `verify`, puis cette commande avec `--page`.
- `pnpm format` : corrige le formatage.
- `pnpm --filter @plopaton42/waypoint-docs dev` : la vitrine en local.
- `pnpm changeset` : déclare un changement de version. `pnpm changeset version` prépare la suivante, la même pour les cinq packages, avec leur CHANGELOG ; rien n'est publié.

## Tokens

Figma est la source des tokens. `tokens/*.tokens.json` ne s'édite jamais à la main : on exporte depuis Figma avec `tools/tokens/figma-export.js`, on importe avec `tools/tokens/import.mjs`, et `pnpm check:tokens` fait échouer la CI si un fichier ne correspond plus à l'export (voir `tokens/README.md`). Les variables CSS générées s'appellent `--rt-<chemin-du-token>` : `color/action/primary/surface` donne `--rt-color-action-primary-surface`. Les styles de texte et d'effet de Figma suivent le même circuit avec leur propre export (`tools/tokens/figma-styles-export.js`, puis `tools/tokens/styles.mjs`) : `tokens/figma-styles.txt` ne s'édite pas non plus, et donne `--rt-text-<style>`, `.rt-text-<style>` et `--rt-effect-<style>`. Un composant consomme les tokens Semantic ou ses propres tokens de composant (`components/<nom>/<nom>.tokens.json`, importés de la collection Figma `Components`), jamais une primitive. Dans un nom de variable CSS, les marqueurs `[control]` et `(atome)` perdent leurs crochets et parenthèses : `button/[control]/radius/md` donne `--rt-button-control-radius-md`.

## Contrat

Le contrat suit `tools/contract/contract.schema.json`. `pnpm check:contracts` valide le schéma, puis les règles de props (ordre canonique intent, variant, size, state, modifier, content, behavior ; noms en camelCase ; valeurs permises pour `intent`, `size` et `state` ; props Figma-only limitées à `state`, `iconOnly`, `*Swap` et aux props internes d'un atome) et l'existence de chaque token cité. Un contrat ne cite jamais une primitive. Les durées et les courbes viennent de `tokens/motion.tokens.json` : trois durées (150, 300, 450 ms), deux courbes (`standard`, `bounce`), et la pression d'un contrôle (`scale/press`, `shift/press`) : compression rapide en `standard`, retour en `bounce`.

Un composant composé (une barre et ses onglets, un arbre et ses nœuds) reste un seul composant : ses éléments passent par une prop de type `list`, qui décrit les champs d'un élément (`item`) et une valeur de démonstration pour la vitrine (`demo`). Dans Figma, l'élément est un atome privé. Les `showX` du component set racine, ou ceux dont le Vue a la prop de contenu (`showDescription` et `description`), restent Figma-only.

Un composant Figma répartit parfois ses props entre le component set public et un atome privé (`.toggle` pour Switch). Le contrat le dit : `figma.atoms` liste les atomes et leur nœud, et chaque prop portée par un atome le déclare (`figma.atom`). Une prop qui n'existe que dans un atome reste Figma-only. Un slot que Figma représente par une prop SLOT le déclare aussi (`slots[].figma`). Un slot peut porter un contenu de démonstration pour la vitrine (`slots[].demo` : `trigger` ou `text`), et un événement `update:<prop>` rend la prop pilotable dans le playground.

## Documentation d'usage

Chaque composant a trois fichiers de vitrine dans son dossier. `<nom>.usage.md` porte la prose : quand utiliser le composant, règles d'ergonomie. `<nom>.docs.json` (schéma `tools/contract/docs.schema.json`) porte ce qui se rend avec le composant réel : le guide de choix (`chooser` : des étapes, des options qui posent des props, un repli quand la combinaison n'existe pas) et les paires à faire / à éviter (`doDont` : des exemples sous forme de props). `pnpm check:contracts` vérifie que chaque exemple et chaque issue du guide de choix est une combinaison du contrat. Une information d'usage ne s'écrit qu'à un seul de ces deux endroits. Chaque section de `<nom>.usage.md` s'illustre avec le composant réel : `usage` de `<nom>.docs.json` donne, par titre de section, la scène « En contexte » (`scene`), une prop à dérouler valeur par valeur (`vary`), des exemples écrits (`examples`) ou, pour « Quand ne pas l'utiliser », les composants à prendre à la place (`instead`), rendus pour de vrai avec un lien vers leur page. `pnpm check:contracts` refuse une section qui n'existe pas ou une prop hors contrat. Le guide de choix est obligatoire : la page d'un composant est toujours interactive. `<nom>.docs.json` porte aussi la miniature de l'index (`thumbnail`) et la scène du playground (`stage`) : sa largeur, et pour un calque (`boundary`) le fait qu'il s'ouvre dans la scène plutôt que par-dessus la page, pour garder les props à portée. `<Nom>.context.vue` est la scène « En contexte » : le composant dans un écran réaliste, avec les props du playground ; ce fichier n'est pas livré dans les packages.

La vitrine d'origine (`Plopaton42/RoadtripLibraries`, figée) reste la référence du comportement : animations, props ajoutées côté code, contenu des guides de choix et scènes en contexte s'y lisent avant de construire un composant qui y existe.

## Figma

Les composants vivent dans le fichier officiel `Roadtrip - Components` (fileKey `zTOrsaTZ0I7JHoBg7bC46z`), une page par composant. Un agent n'écrit jamais dans le fichier principal : chaque ajout ou modification se fait sur une **branche Figma** créée pour l'occasion, nommée `<composant>/<objet>` (`button/parite-contrat`, `radio/creation`). Simon relit la branche dans Figma et la fusionne lui-même.

Une page composant suit la convention du fichier (modèle : la page `switch`) :

- le fond de la page est `#272727`, jamais le blanc par défaut d'une page neuve ;
- une SECTION `<nom> component`, fond `#444444`, rayon 64, qui contient un conteneur par composant ;
- le conteneur du composant public : frame en rayon 48, avec une instance `_Header` (`Type=Composant`, pictogramme ❖, nom, description, badge de version) puis une zone de fond `#eaeeff` (padding 32) qui contient un `Slot` blanc en rayon 32 où est posé le component set ;
- un conteneur par atome privé, même structure, `_Header` en `Type=Atoms` (pictogramme ◇), composant nommé `.<nom>` ;
- à côté de la section : la frame `Documentation` et le widget Jira.

Les gabarits sont sur la page `⏺️ Components template` : on les clone, on ne redessine pas la structure.

Avant d'écrire un contrat ou un CSS, l'agent relève la construction du composant avec `tools/figma/spec.js` (lecture seule) : arbre de la variante de référence, variables et styles liés, différences des autres variantes regroupées. Une variable signalée `STALE` vient d'une ancienne collection : elle se relie à la variable Semantic du même nom. La procédure complète est dans `.claude/skills/build-component/SKILL.md`. Dans l'autre sens, un composant né en code, ou resté à l'état d'essai dans Figma, se construit dans Figma depuis son contrat : `.claude/skills/figma-from-code/SKILL.md`.

`<nom>.figma.js` est le script, idempotent, qui aligne le component set sur le contrat. Après l'avoir exécuté sur la branche, l'agent enregistre dans `<nom>.figma.json` les props relues dans Figma et la branche concernée. Le test de parité (`tools/contract/figma-parity.test.ts`) fait échouer la CI si cet instantané et le contrat divergent : noms, types, valeurs, défauts, combinaisons, nombre de variantes, identifiant du nœud. Un écart assumé entre Figma et le Vue se déclare dans le contrat (`figma.default`, `figma.type`) : il ne se cache pas.

## CSS et vitrine

`pnpm check:css` refuse dans `<nom>.css` toute couleur, dimension, durée ou courbe en dur, tout token inexistant, toute primitive et toute classe hors du préfixe `.rt-<nom>`. Les variables privées d'un composant commencent par `--_`. Chaque état interactif a un double forcé par attribut, pour la vitrine et la QA visuelle : `.rt-button:hover, .rt-button[data-rt-state="hover"]`. Les valeurs de `data-rt-state` sont celles de la prop `state` du contrat. Un état choisi (onglet actif, case cochée, date retenue) se redit dans `@media (forced-colors: active)` avec les couleurs du système : en contraste élevé, Windows efface fonds et ombres.

La vitrine (`apps/docs`) est générée depuis les dossiers de composants : ajouter un composant ajoute sa page, sans rien écrire dans `apps/docs`. Son habillage (`apps/docs/src/showcase*.css`, `apps/docs/src/ui/`) est celui de la vitrine d'origine de Simon : on ne le redessine pas, on y branche le contenu des contrats. Les pages Tokens et Icônes (`apps/docs/src/pages/`) viennent aussi de la vitrine d'origine : la page Tokens calcule ses données depuis les vrais fichiers de tokens (`apps/docs/src/data/tokens.ts`), les icônes sont les SVG exportés du fichier Figma `Roadtrip - Icons` (`apps/docs/public/icons`). Elle est publiée sur GitHub Pages à chaque fusion, et sous `/pr-<numéro>/` pour chaque PR.

## Règles

1. Le contrat `components/<nom>/<nom>.contract.json` est la source d'un composant. Le Vue, le CSS, le composant Figma, la doc et le MCP en dérivent. On modifie le contrat d'abord.
2. Un composant = un dossier. Rien de ce qui concerne un composant ne vit ailleurs.
3. Aucune valeur en dur dans un composant : couleurs, dimensions, durées et courbes sont des `var(--rt-*)`.
4. Tout le style est dans `<nom>.css`, en classes `.rt-<nom>`. Le `.vue` n'a pas de bloc `<style>`.
5. API Vue : contenu court en props, comme dans Figma (`label`, `leadingIcon`, `trailingIcon`) ; slot réservé au contenu libre (corps d'Accordion, de Card). `v-model` pour la valeur, `disabled` en booléen. Pas de prop `state`. Les props qui n'existent que dans Figma sont déclarées dans le contrat (`platform: figma`) et absentes du Vue.
6. Clavier, focus, calques et groupes s'appuient sur Reka UI. Aucun composant ne réimplémente ces comportements.
7. Accessibilité : WCAG 2.2 AA, bloquant. Les scripts contrôlent axe sur le rendu et la présence d'une prop de nommage (`label` ou `ariaLabel`) sur tout composant piloté au clavier ; l'agent `.claude/agents/a11y-review.md` relit le reste (textes lus en dur, clavier testé, focus, contrastes, cible, mouvement).
8. Ce qui peut être vérifié par un script l'est par un script dans `tools/`, lancé par `pnpm verify`.
9. Tout changement passe par une branche et une PR. Jamais de push direct sur `main`. Une PR dont la CI est verte est fusionnée automatiquement. Une PR qui crée ou modifie l'apparence d'un composant s'ouvre en brouillon : Simon la juge sur l'aperçu, puis elle passe en prête et se fusionne.
10. Les différences de marque vivent dans les tokens (`data-brand`), jamais dans les composants.

## Langue

Code, noms de props et de tokens en anglais. Documentation, commentaires et messages de commit en français.
