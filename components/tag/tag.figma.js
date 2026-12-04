// Aligne le component set Tag et crée ses tokens de composant sur le contrat.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Idempotent : relancé sur un composant conforme, il ne modifie rien.
// Il renvoie le détail des corrections et l'instantané à enregistrer dans tag.figma.json.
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
// Lie un champ numérique à une variable s'il ne l'est pas déjà à celle-ci.
const bind = (node, field, name) => {
  if (nameOf[node.boundVariables?.[field]?.id] === name) return
  node.setBoundVariable(field, variable(name))
  count(field)
}
// Relie à `name` les couleurs qui pointent vers une variable absente du fichier (ancienne collection).
const relink = (node, field, name) => {
  if (!(field in node) || !Array.isArray(node[field])) return
  let changed = false
  const paints = node[field].map((paint) => {
    const id = paint.boundVariables?.color?.id
    if (!id || nameOf[id]) return paint
    changed = true
    return figma.variables.setBoundVariableForPaint({ ...paint, opacity: 1 }, "color", variable(name))
  })
  if (changed) {
    node[field] = paints
    count("staleColors")
  }
}
const rename = (node, name) => {
  if (node && node.name !== name) {
    node.name = name
    count("names")
  }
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
// Convention de page : le conteneur en rayon 48 est posé directement dans la section, et le
// cadre blanc qui porte le component set s'appelle « Slot ».
const flatten = async (wrapperId, slotId) => {
  rename(await figma.getNodeByIdAsync(slotId), "Slot")
  const wrapper = await figma.getNodeByIdAsync(wrapperId)
  if (!wrapper || wrapper.children.length !== 1 || wrapper.children[0].cornerRadius !== 48) return
  const [container] = wrapper.children
  const { x, y, name, parent } = wrapper
  parent.insertChild(parent.children.indexOf(wrapper), container)
  container.x = x
  container.y = y
  container.name = name
  wrapper.remove()
  count("flattened")
}

await figma.setCurrentPageAsync(await figma.getNodeByIdAsync("21553:467"))
const set = await figma.getNodeByIdAsync("21563:572")

// 1. Tokens de composant tag/*, alias vers Semantic. Créés s'ils manquent, jamais écrasés.
const TOKENS = {
  "colors": {
    "tag/info/soft/surface": "color/feedback/blue/surface",
    "tag/info/soft/on-surface": "color/feedback/blue/on-surface",
    "tag/info/outlined/surface": "color/scene/default/surface",
    "tag/info/outlined/on-surface": "color/feedback/blue/on-surface",
    "tag/info/outlined/border": "color/feedback/blue/on-surface",
    "tag/info/solid/surface": "color/feedback/blue/surface-alt",
    "tag/info/solid/on-surface": "color/feedback/blue/on-surface-alt",
    "tag/info/ghost/surface": "color/scene/default/surface",
    "tag/info/ghost/on-surface": "color/feedback/blue/on-surface",
    "tag/success/soft/surface": "color/feedback/green/surface",
    "tag/success/soft/on-surface": "color/feedback/green/on-surface",
    "tag/success/outlined/surface": "color/scene/default/surface",
    "tag/success/outlined/on-surface": "color/feedback/green/on-surface",
    "tag/success/outlined/border": "color/feedback/green/on-surface",
    "tag/success/solid/surface": "color/feedback/green/surface-alt",
    "tag/success/solid/on-surface": "color/feedback/green/on-surface-alt",
    "tag/success/ghost/surface": "color/scene/default/surface",
    "tag/success/ghost/on-surface": "color/feedback/green/on-surface",
    "tag/warning/soft/surface": "color/feedback/orange/surface",
    "tag/warning/soft/on-surface": "color/feedback/orange/on-surface",
    "tag/warning/outlined/surface": "color/scene/default/surface",
    "tag/warning/outlined/on-surface": "color/feedback/orange/on-surface",
    "tag/warning/outlined/border": "color/feedback/orange/on-surface",
    "tag/warning/solid/surface": "color/feedback/orange/surface-alt",
    "tag/warning/solid/on-surface": "color/feedback/orange/on-surface-alt",
    "tag/warning/ghost/surface": "color/scene/default/surface",
    "tag/warning/ghost/on-surface": "color/feedback/orange/on-surface",
    "tag/danger/soft/surface": "color/feedback/red/surface",
    "tag/danger/soft/on-surface": "color/feedback/red/on-surface",
    "tag/danger/outlined/surface": "color/scene/default/surface",
    "tag/danger/outlined/on-surface": "color/feedback/red/on-surface",
    "tag/danger/outlined/border": "color/feedback/red/on-surface",
    "tag/danger/solid/surface": "color/feedback/red/surface-alt",
    "tag/danger/solid/on-surface": "color/feedback/red/on-surface-alt",
    "tag/danger/ghost/surface": "color/scene/default/surface",
    "tag/danger/ghost/on-surface": "color/feedback/red/on-surface",
    "tag/default/soft/surface": "color/scene/default/surface-inverse",
    "tag/default/soft/on-surface": "color/scene/default/on-surface-subtle",
    "tag/default/outlined/surface": "color/scene/default/surface",
    "tag/default/outlined/on-surface": "color/scene/default/on-surface-subtle",
    "tag/default/outlined/border": "color/scene/default/on-surface-subtle",
    "tag/default/solid/surface": "color/scene/default/on-surface-subtle",
    "tag/default/solid/on-surface": "color/scene/default/surface",
    "tag/default/ghost/surface": "color/scene/default/surface",
    "tag/default/ghost/on-surface": "color/scene/default/on-surface-subtle"
  },
  "dimensions": {
    "tag/[control]/px/xs": "dimension/padding-x/6",
    "tag/[control]/px/sm": "dimension/padding-x/8",
    "tag/[control]/px/md": "dimension/padding-x/10",
    "tag/[control]/py/xs": "dimension/padding-y/2",
    "tag/[control]/py/sm": "dimension/padding-y/4",
    "tag/[control]/py/md": "dimension/padding-y/4",
    "tag/[control]/min-height/xs": "dimension/height/content/h-20",
    "tag/[control]/min-height/sm": "dimension/height/content/h-24",
    "tag/[control]/min-height/md": "dimension/height/content/h-28",
    "tag/[control]/radius/xs": "dimension/radius/4",
    "tag/[control]/radius/sm": "dimension/radius/6",
    "tag/[control]/radius/md": "dimension/radius/6",
    "tag/[control]/gap/md": "dimension/gap/4",
    "tag/[control]/border-width/md": "dimension/stroke/1"
  }
}
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find(
  (c) => c.name === "Components",
)
for (const [type, table] of [
  ["COLOR", TOKENS.colors],
  ["FLOAT", TOKENS.dimensions],
]) {
  for (const [name, target] of Object.entries(table)) {
    if (byName[name]) continue
    const created = figma.variables.createVariable(name, collection, type)
    created.setValueForMode(collection.defaultModeId, figma.variables.createVariableAlias(variable(target)))
    created.description = "Alias de " + target
    byName[name] = created
    nameOf[created.id] = name
    count("tokens")
  }
}

// 2. Props : `intent` prend les valeurs de la famille feedback, l'icône suit la règle
//    leadingIcon + iconSwap.
const INTENT = { grey: "default", blue: "info", green: "success", yellow: "warning", red: "danger" }
for (const variant of set.children) {
  const name = variant.name.replace(/intent=(\w+)/, (all, value) => "intent=" + (INTENT[value] ?? value))
  if (name !== variant.name) {
    variant.name = name
    count("values")
  }
}
for (const [from, to] of [
  ["icon", "leadingIcon"],
  ["icon swap", "iconSwap"],
]) {
  const key = Object.keys(set.componentPropertyDefinitions).find((k) => k.split("#")[0] === from)
  if (key) {
    set.editComponentProperty(key, { name: to })
    count("props")
  }
}

// 3. Chaque variante est liée à ses tokens : couleurs, padding, hauteur, rayon, contour.
const paintTo = (node, field, name) => {
  if (!(field in node) || !Array.isArray(node[field]) || node[field].length === 0) return
  if (node[field].every((paint) => nameOf[paint.boundVariables?.color?.id] === name)) return
  node[field] = node[field].map((paint) =>
    paint.type === "SOLID" ? figma.variables.setBoundVariableForPaint(paint, "color", variable(name)) : paint,
  )
  count("colors")
}
for (const variant of set.children) {
  const p = Object.fromEntries(variant.name.split(", ").map((part) => part.split("=")))
  const color = (property) => `tag/${p.intent}/${p.variant}/${property}`
  const control = (property) => `tag/[control]/${property}`
  paintTo(variant, "fills", color("surface"))
  if (p.variant === "outlined") paintTo(variant, "strokes", color("border"))
  for (const node of variant.findAll((n) => n.type === "TEXT")) paintTo(node, "fills", color("on-surface"))
  for (const node of variant.findAll((n) => n.type === "VECTOR" || n.type === "BOOLEAN_OPERATION")) {
    paintTo(node, "strokes", color("on-surface"))
    paintTo(node, "fills", color("on-surface"))
  }
  for (const side of ["paddingLeft", "paddingRight"]) bind(variant, side, control(`px/${p.size}`))
  for (const side of ["paddingTop", "paddingBottom"]) bind(variant, side, control(`py/${p.size}`))
  bind(variant, "minHeight", control(`min-height/${p.size}`))
  bind(variant, "itemSpacing", control("gap/md"))
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
    bind(variant, corner, control(`radius/${p.size}`))
  if (variant.strokes.length) bind(variant, "strokeWeight", control("border-width/md"))
  // Le contour ne compte pas dans la hauteur : outlined mesure la même taille que les autres.
  if (variant.strokes.length && variant.strokesIncludedInLayout) {
    variant.strokesIncludedInLayout = false
    count("strokeLayout")
  }
}
await flatten("21681:8153", "21681:8157")

// Empreinte des tokens tag/*, pour l'import dans le repo.
const fnv1a = (text) => {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash.toString(16).padStart(8, "0")
}
const lines = []
for (const v of await figma.variables.getLocalVariablesAsync()) {
  if (v.variableCollectionId !== collection.id || !v.name.startsWith("tag/")) continue
  const value = v.valuesByMode[collection.defaultModeId]
  lines.push(`${v.name}|${v.resolvedType[0]}|@${nameOf[value.id]}`)
}
lines.sort()
return JSON.stringify({
  report,
  tokens: { count: lines.length, fnv1a: fnv1a(lines.join("\n")) },
  heights: [...new Set(set.children.map((v) => v.name.match(/size=(\w+)/)[1] + ":" + v.height))],
  snapshot: {
    ...read(set),
    combinations: [...new Set(set.children.map((v) => v.name.replace(/intent=(\w+), variant=(\w+).*/, "$1/$2")))].sort(),
  },
})
