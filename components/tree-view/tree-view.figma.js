// Aligne le component set Tree_view et son atome .tree_item sur le contrat : tokens de composant
// tree-item/* remis sur les valeurs du design et liés, libellé et description exposés en props TEXT.
// Aucune de ces corrections ne change ce qu'on voit.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Idempotent. Il renvoie l'export des tokens et l'instantané à
// enregistrer dans tree-view.figma.json.
/* global figma */
/* eslint-disable no-undef */
const byName = {}
const nameOf = {}
for (const v of await figma.variables.getLocalVariablesAsync()) {
  byName[v.name] = v
  nameOf[v.id] = v.name
}
const variable = (name) => {
  if (!byName[name]) throw new Error("Variable absente : " + name)
  return byName[name]
}
const report = {}
const count = (key) => (report[key] = (report[key] || 0) + 1)
const bind = (node, field, name) => {
  if (nameOf[node.boundVariables?.[field]?.id] === name) return
  node.setBoundVariable(field, variable(name))
  count(field)
}
// Lie la couleur du premier fond ou contour plein, sans toucher à son opacité.
const paint = (node, kind, name) => {
  const paints = node[kind]
  if (!Array.isArray(paints) || !paints.length || paints[0].type !== "SOLID") return
  if (nameOf[paints[0].boundVariables?.color?.id] === name) return
  node[kind] = [figma.variables.setBoundVariableForPaint(paints[0], "color", variable(name)), ...paints.slice(1)]
  count(kind)
}
const read = (node) => ({
  nodeId: node.id,
  variants: node.type === "COMPONENT_SET" ? node.children.length : 1,
  props: Object.entries(node.componentPropertyDefinitions).map(([name, definition]) => ({
    name: name.split("#")[0],
    type: definition.type,
    values: definition.variantOptions,
    default: ["INSTANCE_SWAP", "SLOT"].includes(definition.type) ? undefined : definition.defaultValue,
  })),
})

const page = await figma.getNodeByIdAsync("18891:1923")
await figma.setCurrentPageAsync(page)
const set = await figma.getNodeByIdAsync("18916:7975")
const atom = await figma.getNodeByIdAsync("18914:1307")

// 1. Tokens tree-item/* : ils existaient sans être liés, avec des valeurs qui n'étaient pas celles
// du design. Chaque alias est remis sur la valeur relevée dans .tree_item.
const TOKENS = {
  COLOR: {
    "tree-item/(row)/default/on-surface": "color/scene/ambient/on-surface",
    "tree-item/(row)/hover/on-surface": "color/scene/ambient/on-surface",
    "tree-item/(row)/default/description": "color/scene/ambient/on-surface-subtle",
    "tree-item/(row)/selected/description": "color/scene/highlight/on-surface-subtle",
  },
  FLOAT: {
    "tree-item/[control]/padding/(row)/px/md": "dimension/padding-x/12",
    "tree-item/[control]/padding/(row)/py/md": "dimension/padding-y/10",
    "tree-item/[control]/gap/(row)/md": "dimension/gap/4",
    "tree-item/[control]/radius/(row)/md": "dimension/radius/12",
    "tree-item/[control]/icon/size/md": "dimension/icon-size/20",
    "tree-item/[control]/indent/md": "dimension/padding-x/32",
  },
}
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === "Components")
for (const [type, table] of Object.entries(TOKENS)) {
  for (const [name, target] of Object.entries(table)) {
    const alias = figma.variables.createVariableAlias(variable(target))
    if (!byName[name]) {
      byName[name] = figma.variables.createVariable(name, collection, type)
      nameOf[byName[name].id] = name
      byName[name].setValueForMode(collection.defaultModeId, alias)
      byName[name].description = "Alias de " + target
      count("tokensCreated")
    } else if (nameOf[byName[name].valuesByMode[collection.defaultModeId]?.id] !== target) {
      byName[name].setValueForMode(collection.defaultModeId, alias)
      byName[name].description = "Alias de " + target
      count("tokensRealiased")
    }
  }
}

// 2. Libellé et description deviennent des props TEXT de l'atome, comme les champs du Vue.
const keys = {}
for (const key of Object.keys(atom.componentPropertyDefinitions)) keys[key.split("#")[0]] = key
for (const [name, value] of [
  ["label", "label"],
  ["description", "Description"],
]) {
  if (keys[name]) continue
  keys[name] = atom.addComponentProperty(name, "TEXT", value)
  count("textProps")
}

// 3. Liaisons de chaque variante de .tree_item.
for (const variant of atom.children) {
  const state = /state=(\w+)/.exec(variant.name)[1]
  const tone = state === "active" ? "selected" : state
  for (const side of ["paddingLeft", "paddingRight"]) bind(variant, side, "tree-item/[control]/padding/(row)/px/md")
  bind(variant, "itemSpacing", "tree-item/[control]/gap/(row)/md")
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
    bind(variant, corner, "tree-item/[control]/radius/(row)/md")
  if (variant.strokes.length) {
    paint(variant, "strokes", "tree-item/(row)/border")
    for (const side of ["strokeTopWeight", "strokeRightWeight", "strokeBottomWeight", "strokeLeftWeight"])
      bind(variant, side, "dimension/stroke/1")
  }
  const text = variant.findOne((n) => n.name === "Label container")
  for (const side of ["paddingTop", "paddingBottom"]) bind(text, side, "tree-item/[control]/padding/(row)/py/md")
  bind(text, "itemSpacing", "dimension/gap/2")
  const label = text.findOne((n) => n.name === "Label")
  const description = text.findOne((n) => n.name === "Description")
  paint(label, "fills", `tree-item/(row)/${tone}/on-surface`)
  paint(description, "fills", `tree-item/(row)/${tone === "hover" ? "default" : tone}/description`)
  const glyph = variant.findOne((n) => n.name === "Icon")?.findOne((n) => n.type === "VECTOR")
  if (glyph) paint(glyph, "strokes", `tree-item/(row)/${tone}/on-surface`)
  for (const [node, name] of [
    [label, "label"],
    [description, "description"],
  ]) {
    if (node.componentPropertyReferences?.characters === keys[name]) continue
    node.componentPropertyReferences = { ...node.componentPropertyReferences, characters: keys[name] }
    count("textRefs")
  }
}

// 4. Export des tokens tree-item/* et instantané.
const fnv1a = (text) => {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash.toString(16).padStart(8, "0")
}
const lines = (await figma.variables.getLocalVariablesAsync())
  .filter((v) => v.variableCollectionId === collection.id && v.name.startsWith("tree-item/"))
  .map((v) => {
    const value = v.valuesByMode[collection.defaultModeId]
    return `${v.name}|${v.resolvedType === "COLOR" ? "C" : "F"}|@${nameOf[value.id] ?? "?"}`
  })
  .sort()
return JSON.stringify({
  report,
  count: lines.length,
  hash: fnv1a(lines.join("\n")),
  lines,
  snapshot: { ...read(set), atoms: { [atom.name]: read(atom) } },
})
