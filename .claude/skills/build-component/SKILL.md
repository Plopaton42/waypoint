---
name: build-component
description: Construire ou mettre à jour un composant Waypoint depuis son composant Figma, du relevé à la parité vérifiée. À utiliser pour tout ajout ou toute modification d'un dossier de components/.
---

# Construire un composant depuis Figma

Le design vient de Figma, les props suivent les règles de `tools/contract/check.mjs`. Quand les deux divergent, les règles de props l'emportent et Figma se corrige sur la branche.

## Ordre de travail

0. **Ancienne vitrine.** Si le composant existe dans `Plopaton42/RoadtripLibraries` (`src/components/`, `src/docs/<nom>.ts`, `src/pages/<Nom>Page.vue`), le lire en premier : il porte les animations, les props ajoutées côté code (`fill`), le guide de choix, les Do & Don't et la scène en contexte déjà validés par Simon. Le design vient de Figma, le comportement et la doc viennent de là.
1. **Branche Figma.** Travailler sur une branche du fichier `Roadtrip - Components`, jamais sur le fichier principal. `figma-use` se charge avant tout `use_figma`, lecture comprise.
2. **Relevé.** Exécuter `tools/figma/spec.js` sur le component set et sur chaque atome privé. Lire les props (`componentPropertyDefinitions`), jamais une description.
3. **Tokens.** Exporter le groupe du composant dans la collection `Components` avec `tools/tokens/figma-export.js`, importer avec `tools/tokens/import.mjs` et l'empreinte. Un style de texte ou d'effet utilisé et absent de `tokens/styles.tokens.json` s'y recopie.
4. **Contrat.** Écrire `<nom>.contract.json` en premier. Une prop portée par un atome déclare `figma.atom`. Un écart assumé avec Figma se déclare (`figma.default`, `figma.type`, `figma.name`).
5. **CSS, Vue, tests.** `<nom>.css` n'utilise que des `var(--rt-*)`. Calque, focus, clavier et groupes passent par Reka UI. Les tests couvrent le rendu, les événements, le clavier et axe.
6. **Page de la vitrine.** `<nom>.usage.md` : quand l'utiliser, quand ne pas l'utiliser, avec des exemples avant / après. `<nom>.docs.json` : le guide de choix interactif (obligatoire), les paires à faire / à éviter, la miniature de l'index (`thumbnail`) et la largeur de scène d'un composant qui s'étire (`stage`). `<Nom>.context.vue` : la scène « En contexte », le composant dans un écran réaliste avec les props du playground.
7. **Alignement Figma.** `<nom>.figma.js`, idempotent, corrige sur la branche ce qui s'écarte du contrat et renvoie l'instantané, enregistré dans `<nom>.figma.json`.
8. **Contrôle.** `pnpm verify`, puis une capture de la page de la vitrine comparée à une capture du component set.

Quand le composant n'a pas de component set propre dans Figma (né en code, ou page d'essais sans statut), il se construit depuis le contrat avec le skill `figma-from-code`.

## Ce qui se corrige dans Figma, ce qui se liste

| Constat                                                                                   | Action                                        |
| ----------------------------------------------------------------------------------------- | --------------------------------------------- |
| Nom ou valeur de prop hors règles (`trailing` au lieu de `end`, `icon` à côté d'un texte) | Corriger sur la branche                       |
| Texte non exposé alors que le Vue a une prop (`label`)                                    | Ajouter la prop TEXT sur la branche           |
| Dimension, contour ou rayon sans variable, quand le token existe                          | Lier sur la branche                           |
| Couleur liée à une variable d'une ancienne collection (`STALE`)                           | Relier à la variable Semantic du même nom     |
| Effet identique à un style, mais détaché                                                  | Appliquer le style                            |
| Animation ou prop de code présente dans l'ancienne vitrine et absente du composant        | Reprendre, en tokens de motion                |
| Token manquant, couleur à choisir, variante par défaut à changer                          | Ne rien inventer : lister l'écart et demander |

Avant, un script qui réécrit tout à chaque passage :

```js
variant.setBoundVariable("itemSpacing", gap)
```

Après, un script idempotent qui compte ce qu'il change :

```js
if (nameOf[variant.boundVariables?.itemSpacing?.id] !== "dimension/gap/8") {
  variant.setBoundVariable("itemSpacing", variable("dimension/gap/8"))
  count("itemSpacing")
}
```

## Montrer ce qui change

Une correction qui change ce qu'on voit (couleur, dimension, forme, variante par défaut) se montre sur la page du composant, dans un cadre « Avant / Après · <composant> » posé sous la section : à gauche une copie détachée avec les valeurs d'origine, à droite l'instance actuelle, une paire par variante touchée, avec une phrase qui dit ce qui a changé et pourquoi. Simon valide sur ce cadre, puis le cadre est retiré avant la fusion de la branche. Une correction sans effet visible (liaison à un token de même valeur, renommage) n'a pas besoin de cadre : elle se liste dans le rapport.

## Règles

- Rien ne s'affirme sans lecture : une valeur vient du relevé, pas d'un autre composant.
- Aucun nom de prop ou de token ne se crée sans décision de Simon.
- Les mutations Figma ne se lancent jamais en parallèle.
- Un commit par composant, `pnpm verify` vert avant chaque commit.
