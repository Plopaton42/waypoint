---
name: component-workflow
description: Faire passer un composant Waypoint de la demande à la fusion, en huit étapes et trois portes où Simon tranche. À utiliser pour savoir à quelle étape en est un composant, ce qu'il faut faire ensuite, et quand solliciter Simon.
---

# Workflow d'un composant

Un composant suit huit étapes, toujours dans le même ordre. Simon intervient à trois portes, et seulement là. Le reste se fait sans lui : un agent produit, les contrôles vérifient, l'agent corrige jusqu'au vert.

Une PR par composant, du contrat au composant Figma. Une branche Figma par composant, nommée `<nom>/creation` pour un composant neuf, `<nom>/<objet>` pour une modification. Les portes se passent **par famille** (navigation, sélection, calques, dates, contenu, formulaire) : Simon tranche les fiches d'une famille d'un coup, juge le rendu d'une famille d'un coup, fusionne les branches d'une famille d'un coup.

## Où en est un composant

`pnpm report:status` le calcule depuis le dossier, et la page « Avancement » de la vitrine (`#/progress`) le montre. On ne le déclare nulle part à la main.

| Ce que montre le rapport            | Étape où en est le composant |
| ----------------------------------- | ---------------------------- |
| Contrat absent ou en écart          | 1, Fiche                     |
| Contrat conforme, Code ou Doc rouge | 3, Code                      |
| Code, Tests, Doc verts, Figma rouge | 6, Figma                     |
| Figma vert, Branche fusionnée rouge | 7, Porte 3                   |
| Tout vert sauf Statut               | 8, Fusion                    |

Les portes 1 et 2 ne se lisent pas dans les fichiers : elles se lisent dans le registre (plus bas).

## Les huit étapes

1. **Fiche.** Écrire `<nom>.contract.json` en brouillon (`status: "draft"`) et `<nom>.usage.md`, à partir des essais Figma (relevés avec `tools/figma/spec.js`) et de l'ancienne vitrine `Plopaton42/RoadtripLibraries`. Chaque nom de prop, valeur ou comportement qui n'est pas déjà dans Figma, dans l'ancienne vitrine ou dans les règles de `tools/contract/check.mjs` devient une question au registre, avec l'étiquette `porte : fiche`. Sortie : `pnpm check:contracts` vert.
2. **Porte 1, Simon valide les fiches de la famille** : noms des props, valeurs, comportements. Une question à la fois, sous forme de choix à cliquer, avec l'option recommandée et son impact concret. Une réponse s'applique au contrat dans la foulée.
3. **Code.** Skill `build-component` (ou `figma-from-code` pour un composant né en code) : Vue, CSS, tests, `<nom>.docs.json`, `<Nom>.context.vue`. PR ouverte en brouillon, l'aperçu se publie sous `/pr-<numéro>/`. `pnpm verify` tourne à chaque push ; l'agent corrige jusqu'au vert, et jusqu'à ce que Code, Tests et Doc soient verts dans `pnpm report:status`.
4. **Relecture QA.** Lancer les relecteurs sur le composant, sans qu'ils l'aient construit : l'agent `a11y-review` aujourd'hui, les agents UI et UX quand ils existeront. L'agent corrige ce qui ne touche pas au design (un test manquant, un texte lu écrit en dur, un état `focus` oublié). Tout ce qui touche au design (une couleur, une taille, un token à créer) devient une question au registre, avec l'étiquette `porte : rendu`.
5. **Porte 2, Simon juge le rendu sur l'aperçu**, famille entière, avec les questions QA en suspens. Lui envoyer le lien de l'aperçu de chaque PR et la liste des questions, pas un compte rendu du travail.
6. **Figma.** Construire ou aligner le composant Figma sur la branche du composant, depuis le contrat validé : `<nom>.figma.js`, puis l'instantané relu dans `<nom>.figma.json`, qui garde la branche (`branch`). Parité vérifiée par `tools/contract/figma-parity.test.ts`, puis par l'agent `figma-parity`.
7. **Porte 3, Simon relit et fusionne les branches Figma** de la famille, lui-même, dans Figma. Après sa fusion, l'agent relit le composant sur le fichier principal et réécrit `<nom>.figma.json` sans le champ `branch` : c'est ce qui passe la case « Branche fusionnée » au vert.
8. **Fusion.** Passer le contrat en `status: "stable"`, joindre un changeset si un package publié change, puis passer la PR en prête : elle se fusionne seule quand la CI est verte. La vitrine et le catalogue du MCP se régénèrent, et le composant passe au vert sur la page Avancement. La page Figma du composant prend son statut ✅ (proposé à Simon, comme toute écriture dans le fichier principal).

Avant, une question posée en fin de message et recouverte par la demande suivante :

> Au passage, je nomme la prop `fill` ou `block` ? En attendant j'ai mis `fill`.

Après, une issue `Radio : nom de la prop qui étire le choix sur toute la largeur`, étiquettes `décision` et `porte : fiche`, et rien n'avance au-delà de la porte 1 pour Radio tant qu'elle est ouverte.

## Le registre des décisions

Toute question à Simon vit dans une issue GitHub du repo `Plopaton42/waypoint`, jamais seulement dans un message.

- Étiquettes : `décision` pour toute question qui attend Simon, plus la porte concernée (`porte : fiche`, `porte : rendu`, `porte : figma`), ou `cadrage` et `tokens` hors workflow de composant.
- Cycle : ouverte tant que Simon n'a pas tranché ; étiquette `à appliquer` quand il a tranché et que ce n'est pas encore fait ; fermée par la PR qui applique la décision (`Ferme #<numéro>` dans sa description).
- Le titre commence par le composant : `Drawer : largeur du panneau latéral`.

**Un composant ne passe pas une porte tant qu'une question de l'étape précédente est ouverte** pour lui dans le registre. Une question ouverte ne bloque que son composant : le reste de la famille avance.

## Règles

- Un composant n'est terminé que quand `pnpm report:status` le dit. Une case rouge se corrige ou devient une question au registre, elle ne se contourne pas.
- Simon n'est sollicité qu'aux portes. Entre deux portes, l'agent ne lui pose pas de question : il tranche ce qui relève des règles et range le reste au registre.
- Rien de nouveau ne s'invente (nom de prop, token, pattern) : sans source dans Figma, l'ancienne vitrine ou les règles, c'est une question.
- La PR reste en brouillon jusqu'à l'étape 8 : c'est ce qui empêche la fusion automatique avant les portes 2 et 3.
- Une règle qui change pendant le travail va dans le skill qui la porte (`build-component`, `figma-from-code`, celui-ci), pas dans le compte rendu.
