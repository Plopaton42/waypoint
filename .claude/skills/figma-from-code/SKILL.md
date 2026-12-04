---
name: figma-from-code
description: Construire dans Figma un composant né en code, ou finir au propre un composant resté à l'état d'exploration, à partir de son contrat. À utiliser quand un dossier de components/ n'a pas de component set Figma propre, ou quand sa page Figma n'a pas de statut.
---

# Construire dans Figma un composant né en code

Le sens habituel part de Figma (`build-component`). Celui-ci part du contrat : le composant existe en code, Figma doit le retranscrire fidèlement, avec les mêmes props, les mêmes tokens et la même page que les autres.

## Quand ce skill s'applique

- Le composant a un contrat, un CSS et un Vue, et aucun `<nom>.figma.json`.
- La page Figma du composant n'a pas de statut, ou ne contient que des essais : plusieurs versions concurrentes, des calques `Frame 123`, des valeurs en dur.

Une page d'exploration ne se nettoie pas : elle appartient à Simon. Le composant propre se construit à côté, dans sa section, et les essais restent où ils sont.

## Ordre de travail

1. **Relever ce qui existe.** Lire la page avec `tools/figma/spec.js` sur l'essai le plus abouti : il donne les dimensions, les rayons et les couleurs voulus par le design. Le code s'y aligne d'abord, avant toute écriture dans Figma.
2. **Créer les tokens du composant.** Dans la collection `Components`, en alias vers Semantic, nommés selon `roadtrip-figma-tokens` : `<nom>/[control]/<propriété>/(<atome>)` pour les dimensions, `<nom>/(<atome>)/<état>/<propriété>` pour les couleurs.
3. **Construire l'atome, puis le composant.** Un atome privé par élément répété (`.calendar_cell`), puis le component set public, fait d'instances de l'atome et des composants existants.
4. **Ranger dans une section.** Cloner la section d'une page à la convention, la vider, y poser les component sets, renommer les en-têtes.
5. **Rapatrier.** Exporter les tokens avec leur empreinte, les importer, brancher le CSS dessus, déclarer `figma` et `figma.atoms` dans le contrat, enregistrer `<nom>.figma.json`.
6. **Contrôler.** `pnpm verify`, puis une capture de la section comparée à une capture de la vitrine, variante par variante.

Tout passe par `<nom>.figma.js`, sur une branche. Le script crée ce qui manque et ne touche à rien de ce qui existe : relancé, il ne fait rien.

## Des props du contrat aux props Figma

| Dans le contrat                                         | Dans Figma                                                         |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| Prop `enum` qui change l'apparence (`selection`)        | VARIANT du component set public, mêmes valeurs                     |
| Prop `boolean` qui change l'apparence (`bordered`)      | VARIANT `false` / `true`                                           |
| Prop de contenu court (`label`)                         | TEXT, liée au calque de texte                                      |
| Visibilité d'un sous-élément fixe                       | BOOLEAN `showX`, liée à la visibilité du calque                    |
| Prop de valeur ou de comportement (`modelValue`, `min`) | Rien : Figma ne la porte pas                                       |
| Ce que le code calcule pour chaque élément répété       | Props de l'atome : `state`, puis des VARIANT booléens (`selected`) |

Une prop qui n'existe que dans l'atome se déclare dans le contrat en `platform: figma` avec `figma.atom`. Si son nom est déjà pris par une prop Vue d'un autre sens, elle en change.

Avant, une prop d'atome qui reprend le nom d'une prop Vue :

```json
{ "name": "today", "type": "boolean", "platform": "figma", "figma": { "atom": ".calendar_cell" } }
```

Après, la visibilité d'un sous-élément porte un nom de visibilité :

```json
{
  "name": "showToday",
  "type": "boolean",
  "platform": "figma",
  "figma": { "atom": ".calendar_cell" }
}
```

## Les variantes de l'atome

`state` porte les états d'interaction, dans les valeurs permises : `default`, `hover`, `focus`, `disabled`. Chaque rôle que le code attribue à un élément est un VARIANT booléen à part : `selected`, `inRange`, `outside`.

Avant, un seul axe qui mêle l'état et le rôle :

```
state=default | primary | secondary | next | inactive | hover
```

Après, deux natures séparées :

```
state=default | hover | focus | disabled
selected=false | true, inRange=false | true, outside=false | true
```

Seules les combinaisons qui existent en code se dessinent. Le nombre de variantes se déclare dans le contrat (`figma.atoms[].variants`) quand ce n'est pas le produit de toutes les valeurs.

## Construire les calques

- Chaque dimension se lie à un token au moment où le calque est créé : espacement, padding, rayon, contour, largeur et hauteur fixes.
- Chaque couleur est un remplissage lié à une variable. Un calque sans fond n'a pas de remplissage, plutôt qu'un remplissage à 0 % d'opacité.
- Chaque texte prend un style de texte du fichier. L'état `focus` prend le style d'effet `focus/md` ou `focus/lg`.
- Un élément déjà dessiné ailleurs s'instancie : l'en-tête d'un calendrier est une instance de `date_nav`, pas une copie.
- Les calques portent un nom de rôle : `header`, `grid`, `week`, `label`, `today`.
- Le component set prend le cadre pointillé violet du fichier (contour `#9747FF`, tirets 10 / 5, rayon 5), en auto-layout qui passe à la ligne, avec quelques pixels de largeur en trop : au pixel près, la dernière variante passe à la ligne.
- Les variantes du composant public montrent un contenu réaliste et stable, le même que la vitrine : même mois, même date choisie, même date du jour.

## La section

Le modèle est la section d'une page à la convention : un conteneur pour le composant public (`_Header` en `Type=Composant`), un conteneur par atome (`Type=Atoms`), chacun avec son `Slot` blanc.

- Cloner la section crée des copies des component sets qu'elle contient : les retirer du `Slot` avant d'y poser les nouveaux.
- L'en-tête porte quatre textes : le pictogramme en filigrane, « pictogramme + nom » en styles mêlés, la description, la version. Le nom se remplace par insertion puis suppression, pour garder le pictogramme et les styles. Un texte aux styles mêlés n'a pas de taille unique : on ne le cherche pas par sa taille.
- Après remplissage, la section se redimensionne pour épouser ses conteneurs.
- La section se pose à l'écart des essais de la page, sans les recouvrir.

## Ce qui reste à Simon

- Renommer la page avec son statut, et décider du sort des essais.
- Relire la branche et la fusionner.
- Valider les noms des tokens créés et toute couleur qui diffère de l'essai d'origine.

Le rapport de fin les liste : tokens créés avec leur cible, écarts entre l'essai et le composant construit, identifiants de la section, du component set et des atomes.

## Règles

- Le contrat ne se plie pas à Figma : si une prop manque au contrat, on modifie le contrat d'abord.
- Aucune valeur en dur, aucune variable d'une librairie distante, aucun calque au nom par défaut.
- Une mutation Figma à la fois, jamais deux en parallèle. Une capture après chaque étape qui change ce qu'on voit.
- Un script qui échoue n'écrit rien : on corrige le script, on ne répare pas à la main.

Une page neuve prend le fond `#272727` du fichier (`page.backgrounds`), jamais le blanc par défaut.
