// Aligne le component set accordion sur le contrat.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Idempotent : relancé sur un composant conforme, il ne modifie rien.
// Il renvoie le détail des corrections et l'instantané à enregistrer dans accordion.figma.json.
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

await figma.setCurrentPageAsync(await figma.getNodeByIdAsync("18932:10587"))
const set = await figma.getNodeByIdAsync("21578:1092")

// La variante outlined a un fond de surface (blanc), pas un fond transparent : son token pointe
// vers la surface de scène, et non vers la surface d'action outlined, qui est transparente.
const outlinedSurface = variable("accordion/outlined/default/surface")
const sceneSurface = variable("color/scene/default/surface")
for (const mode of Object.keys(outlinedSurface.valuesByMode)) {
  if (outlinedSurface.valuesByMode[mode]?.id === sceneSurface.id) continue
  outlinedSurface.setValueForMode(mode, figma.variables.createVariableAlias(sceneSurface))
  count("aliases")
}

// Le titre et la description deviennent des props TEXT, comme en code.
const key = (name, value) =>
  Object.keys(set.componentPropertyDefinitions).find((k) => k.split("#")[0] === name) ??
  set.addComponentProperty(name, "TEXT", value)
const labelKey = key("label", "Label")
const descriptionKey = key("description", "Description")
for (const variant of set.children) {
  for (const [layer, property] of [
    ["Label", labelKey],
    ["Description", descriptionKey],
  ]) {
    const text = variant.findOne((n) => n.type === "TEXT" && n.name === layer)
    if (text && text.componentPropertyReferences?.characters !== property) {
      text.componentPropertyReferences = { ...text.componentPropertyReferences, characters: property }
      count("text")
    }
  }
  // Le fond de l'en-tête vient du token seul : pas d'opacité de calque posée par-dessus.
  const header = variant.findOne((n) => n.name === "Header")
  if (header && Array.isArray(header.fills) && header.fills.some((paint) => paint.opacity !== 1)) {
    header.fills = header.fills.map((paint) => ({ ...paint, opacity: 1 }))
    count("fillOpacity")
  }
  // Le contour est lié sur ses quatre côtés, pas seulement en haut.
  if (variant.strokes.length)
    for (const side of ["strokeRightWeight", "strokeBottomWeight", "strokeLeftWeight"])
      bind(variant, side, "accordion/[control]/border-width/default")
}

return JSON.stringify({ report, snapshot: read(set) })
