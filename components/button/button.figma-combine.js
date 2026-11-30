// Assemble les variantes créées par button.figma.js en un component set « Button »,
// ajoute les props label, leadingIcon, trailingIcon et iconSwap, et range la grille.
// Renvoie l'instantané à enregistrer dans button.figma.json.
/* global figma */
/* eslint-disable no-undef */
const ICON = "ba28c7e1219a43d5e48b54d3c3db1992cced9359"
// md en premier : la variante en haut à gauche du set donne les valeurs par défaut des props.
const SIZES = ["md", "sm", "lg", "xl", "xxl"]
const STATES = ["default", "hover", "active", "focus", "disabled"]

const page = figma.root.children.find((p) => p.name === "Button")
if (!page) return { error: "page Button absente" }
await figma.setCurrentPageAsync(page)
const variants = page.children.filter((n) => n.type === "COMPONENT")
if (variants.length === 0) return { error: "aucune variante à assembler" }
const iconMain = await figma.importComponentByKeyAsync(ICON)

const set = figma.combineAsVariants(variants, page)
set.name = "Button"
set.description = "Déclenche une action ou navigue vers une page. Généré depuis button.contract.json."
const label = set.addComponentProperty("label", "TEXT", "Label")
const leading = set.addComponentProperty("leadingIcon", "BOOLEAN", false)
const trailing = set.addComponentProperty("trailingIcon", "BOOLEAN", false)
const swap = set.addComponentProperty("iconSwap", "INSTANCE_SWAP", iconMain.id)

const parse = (name) => Object.fromEntries(name.split(", ").map((part) => part.split("=")))
const pairs = []
for (const variant of set.children) {
  const p = parse(variant.name)
  const pair = `${p.intent}/${p.variant}`
  if (!pairs.includes(pair)) pairs.push(pair)
  variant.x = 40 + STATES.indexOf(p.state) * 240
  variant.y = 40 + (pairs.indexOf(pair) * SIZES.length + SIZES.indexOf(p.size)) * 96
  for (const child of variant.children) {
    if (child.type === "TEXT") child.componentPropertyReferences = { characters: label }
    else if (child.name === "leading-icon")
      child.componentPropertyReferences = { visible: leading, mainComponent: swap }
    else if (child.name === "trailing-icon")
      child.componentPropertyReferences = { visible: trailing, mainComponent: swap }
  }
}
set.resizeWithoutConstraints(40 + STATES.length * 240, 40 + pairs.length * SIZES.length * 96)
set.x = 0
set.y = 0

const definitions = Object.entries(set.componentPropertyDefinitions).map(([key, definition]) => ({
  name: key.split("#")[0],
  type: definition.type,
  values: definition.variantOptions,
  default: definition.type === "INSTANCE_SWAP" ? undefined : definition.defaultValue,
}))
return { nodeId: set.id, variants: set.children.length, combinations: pairs, props: definitions }
