# Banc A/B/C

Le banc mesure, sur les mêmes écrans et avec le même agent, ce que change le fait de donner à un agent IA les seuls tokens et règles de Roadtrip (A), la bibliothèque de composants et sa doc (B), ou la plateforme complète : composants, serveur MCP et contrôles (C). Il sert la réunion du 7 janvier 2027, puis chaque nouvelle version du MCP.

## Les bras

| Bras                 | L'agent dispose de                                                                                                         | Ne dispose pas de                            |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 0, sans Roadtrip     | La consigne, les données et les règles de composition, sans noms de tokens (`rules/composition-sans-roadtrip.md`)          | Les tokens, le skill, les composants, le MCP |
| A, tokens et skills  | Les tokens (`tokens.css`), un skill `roadtrip-ui` qui décrit chaque composant : options, tokens à utiliser, clavier, usage | Le package de composants                     |
| B, composants et doc | Les tokens, le package Vue, une doc par composant dans `docs/`                                                             | Le MCP, les contrôles                        |
| C, plateforme        | Les tokens, le package Vue, le serveur MCP `roadtrip`, `npm run check`                                                     | La doc statique : il passe par le MCP        |

Le skill de A et la doc de B sont générés depuis le même catalogue que le MCP de C (`tools/bench/resources.mjs`) : les trois bras lisent le même savoir, seule la forme change. Les règles de composition (`rules/composition.md`) sont données à l'identique aux trois bras.

## Les écrans

Trois écrans d'un parcours de prise de rendez-vous atelier, sur mobile (390 × 844), avec les mêmes données (`screens/data.json`) : choix du créneau (`rdv-creneau`), mes rendez-vous (`mes-rdv`), confirmation (`confirmation`). Chaque consigne impose quelques attributs `data-bench` qui permettent à la mesure de trouver les éléments clés, quelle que soit la façon dont l'agent les a construits.

## Ce qui garantit un banc honnête

1. Les hypothèses sont écrites et datées avant le premier lancement (`HYPOTHESES.md`), y compris celles où A devrait gagner.
2. Même modèle, même consigne de base, mêmes données, mêmes outils (lecture, écriture, `npm run build`), web coupé, réglages personnels de Claude Code ignorés (`--setting-sources project,local`, `--strict-mcp-config`).
3. Même boucle de correction pour tous : après la génération, les problèmes relevés par la mesure sont rendus à l'agent, jusqu'à 3 tours. La seule différence de C est de pouvoir lancer ce contrôle lui-même pendant qu'il travaille.
4. Cinq répétitions par bras et par écran, pour mesurer la variance et pas un tirage chanceux.
5. Jugement visuel en aveugle (`blind.mjs`).
6. Tout est conservé : code produit, captures, compteurs, journal de chaque tour.

## Ce qui est mesuré

| Mesure                     | Comment                                                                                                                                                   |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Temps, tours, tokens, coût | Compteurs rendus par Claude Code à la fin de chaque appel (`--output-format json`)                                                                        |
| Lignes de code             | Lignes non vides des fichiers de `src/` écrits par l'agent                                                                                                |
| Réutilisation              | Part des éléments interactifs qui sont des composants Roadtrip plutôt que des éléments natifs ou des rôles ARIA posés à la main                           |
| Valeurs en dur             | Couleurs, dimensions, durées et courbes hors `var(--rt-*)` dans le style                                                                                  |
| Accessibilité              | axe-core (WCAG 2.0 à 2.2 AA) sur le rendu ; nombre d'éléments en violation grave ou critique                                                              |
| Focus                      | Éléments atteints au clavier sans indicateur de focus visible                                                                                             |
| Clavier                    | Scénario fixe par écran : flèches dans le choix du créneau, onglets aux flèches, panneau de filtres qui prend le focus, se ferme à Échap et rend le focus |
| Corrections                | Tours nécessaires pour passer tous les contrôles, et part des écrans propres du premier coup                                                              |
| Cohérence                  | Écart visuel moyen (en % de pixels) entre les captures des 5 répétitions d'un même bras : un bras cohérent produit 5 fois le même écran                   |

## Le test d'évolution

Trois changements réels de Roadtrip sont appliqués à tous les écrans produits : la couleur d'action principale change (un token), les boutons passent en forme pilule (un composant), l'anneau de focus s'épaissit (une règle d'accessibilité). Pour B et C, c'est une nouvelle version des packages, sans agent. Pour A, un agent repasse sur chaque écran avec la note de changement. On mesure le coût, les lignes modifiées, et on vérifie dans le navigateur ce qui a vraiment changé. Le premier changement est un témoin : un écran A qui utilise bien les tokens le suit sans rien faire.

## Lancer

Prérequis : Node 22, `pnpm install`, Chromium pour Playwright (`pnpm exec playwright install chromium`, une fois), et la commande `claude` installée et connectée dans un terminal (`claude` puis `/login`) : la copie de Claude Code intégrée à l’app de bureau ne peut pas servir au banc.

```sh
pnpm build                                    # tokens, CSS, Vue et catalogue du MCP
pnpm bench:run --name=essai --agent=fixture   # essai à blanc : aucune IA, vérifie la chaîne
pnpm bench:run --name=7-janvier --runs=1      # premier tour réel, 9 exécutions
pnpm bench:run --name=7-janvier --runs=5      # complète jusqu'à 5 répétitions (45 exécutions)
pnpm bench:evolve --name=7-janvier            # test d'évolution
pnpm bench:report --name=7-janvier            # summary.md et report.html
pnpm bench:blind --name=7-janvier             # captures anonymisées et grille de notes
```

Le bras 0 sert de base de départ. Ses valeurs en dur sont mesurées mais pas rendues à l'agent comme des erreurs, puisqu'il n'a pas de tokens. Il ne passe pas le test d'évolution : sans lien avec Roadtrip, aucun changement ne peut s'y propager.

Options de `bench:run` : `--arms=0,A,B,C`, `--screens=rdv-creneau,mes-rdv,confirmation`, `--runs=5`, `--fix=3`, `--model=<modèle>`, `--keep` (garde les espaces de travail). Une exécution déjà mesurée est sautée : après une coupure, on relance la même commande. Les résultats vont dans `bench/results/<nom>/`, qui n'est pas versionné.

Chaque exécution tourne dans un dossier temporaire hors du repo, avec ses seules ressources, pour que l'agent ne lise pas les sources des composants.

## Limites connues

- Les écrans se limitent aux composants déjà construits : pas de champ de saisie (Input n'existe pas encore).
- Les règles de composition sont validées pour le banc ; elles ne sont pas encore inscrites dans le design system.
- La mesure ne juge pas la pertinence du parcours ni la qualité des textes : c'est le rôle du jugement en aveugle.
- Un seul agent (Claude Code). D'autres agents se brancheront dans `tools/bench/agent.mjs`.

## Lancer le banc la nuit (Windows)

`bench/nuit.ps1 -Ampleur <ampleur>` enchaîne tout sans surveillance : mise de côté des retouches locales (`git stash`), reprise de la branche, build, contrôle de la connexion de Claude Code, puis l'ampleur choisie. Les exécutions déjà mesurées sont sautées, donc chaque ampleur complète les précédentes. `bench/campagne.txt` donne le nom de la campagne (ligne 1) et la version des règles de composition (ligne 2) : `bench` pour celles du 21 décembre, `composition` pour la proposition du 31 décembre (`composition/rules.md`, non validée). En version `bench`, le MCP du bras C est servi sans ces règles (`tools/bench/mcp-server.mjs --sans-composition`). Une campagne garde sa version : pour en changer, on change de nom. La ligne 3 est le plafond de la campagne en dollars d'équivalent API, toutes étapes comprises (0 = sans plafond) : un essai complet ne démarre que s'il tient sous le plafond, avec une réserve pour l'évolution et le juge, et l'évolution, les retours et le juge s'arrêtent aussi au plafond (`tools/bench/budget.mjs`). Pour le relever, on change ce chiffre. Le journal est dans `bench/results/<nom>-<ampleur>.log`.

| Ampleur    | Ce qui tourne                                                      | Équivalent API |
| ---------- | ------------------------------------------------------------------ | -------------- |
| `a-blanc`  | Toute la chaîne avec l'agent d'essai, dans `bench/results/a-blanc` | 0              |
| `retours`  | Fin du test des retours, bras B et C                               | environ 4 $    |
| `3-essais` | Retours, 3 essais par écran pour les 4 bras, test d'évolution      | environ 32 $   |
| `5-essais` | Retours, 5 essais par écran pour les 4 bras, test d'évolution      | environ 62 $   |

Pour le planifier : une tâche Windows qui lance `powershell -ExecutionPolicy Bypass -File bench\\nuit.ps1 -Ampleur <ampleur>`, avec « Réveiller l'ordinateur pour exécuter cette tâche » coché, le PC branché sur secteur et la session Windows ouverte.

## Le test des retours

`pnpm bench:retours --name=<banc>` repart des écrans déjà livrés et mesure, en temps et en coût d'agent, ce qui suit la livraison : relire l'écran, appliquer les trois retours de `bench/retours.json`, puis le refactoriser. Les demandes sont les mêmes pour tous les bras. Un retour non accepté par son contrôle est rendu à l'agent, trois passages au plus. `--budget` arrête le test au-delà d'un montant en dollars (5 par défaut).

Ce test ne note pas la qualité visuelle. Le contrôle vérifie le comportement demandé, l'accessibilité et le clavier.
