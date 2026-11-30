// Aligne le component set popover sur le contrat.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Idempotent : relancé sur un composant conforme, il ne modifie rien.
// Il renvoie le détail des corrections et l'instantané à enregistrer dans popover.figma.json.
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

await figma.setCurrentPageAsync(await figma.getNodeByIdAsync("17770:26211"))
const set = await figma.getNodeByIdAsync("17805:10329")

for (const variant of set.children) {
  bind(variant, "strokeWeight", "popover/[control]/border-width/md")
  const content = variant.children.find((n) => n.name === "content")
  bind(content, "itemSpacing", "dimension/gap/4")
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
    bind(content, corner, "dimension/radius/8")
  // Le pointeur est un carré : largeur et hauteur suivent le même token.
  const pointer = variant.children.find((n) => n.name === "pointer")
  bind(pointer, "width", "popover/[control]/(pointer)/size/md")
  bind(pointer, "height", "popover/[control]/(pointer)/size/md")
}
await flatten("17805:10307", "17805:10311")

return JSON.stringify({ report, snapshot: read(set) })
