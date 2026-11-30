// Aligne le component set switch et son atome .toggle sur le contrat.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Idempotent : relancé sur des sets conformes, il ne modifie rien.
// Il renvoie le détail des corrections et l'instantané à enregistrer dans switch.figma.json.
/* global figma */
/* eslint-disable no-undef */
const PAGE = "17776:23198"
const SET = "18789:9198"
const ATOM = "18789:9508"

await figma.setCurrentPageAsync(await figma.getNodeByIdAsync(PAGE))
const set = await figma.getNodeByIdAsync(SET)
const atom = await figma.getNodeByIdAsync(ATOM)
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
const styles = await figma.getLocalEffectStylesAsync()
const style = (name) => styles.find((s) => s.name === name)
const report = { values: 0, label: 0, gap: 0, staleColors: 0, stroke: 0, effects: 0 }

// 1. labelPosition prend les valeurs du contrat : start, end.
for (const variant of set.children) {
  const name = variant.name
    .replace("labelPosition=trailing", "labelPosition=end")
    .replace("labelPosition=leading", "labelPosition=start")
  if (name !== variant.name) {
    variant.name = name
    report.values++
  }
}

// 2. Le libellé est une prop TEXT `label`, comme en code.
let labelKey = Object.keys(set.componentPropertyDefinitions).find((k) => k.split("#")[0] === "label")
if (!labelKey) labelKey = set.addComponentProperty("label", "TEXT", "Label")
for (const variant of set.children) {
  const text = variant.findOne((n) => n.type === "TEXT")
  if (text.name !== "label") text.name = "label"
  if (text.componentPropertyReferences?.characters !== labelKey) {
    text.componentPropertyReferences = { ...text.componentPropertyReferences, characters: labelKey }
    report.label++
  }
  // 3. L'espace entre le contrôle et le libellé est lié à un token.
  if (!variant.boundVariables?.itemSpacing) {
    variant.setBoundVariable("itemSpacing", variable("dimension/gap/8"))
    report.gap++
  }
}

// 4 à 6. Atome .toggle : couleurs désactivées liées aux variables Semantic du fichier (et non à
// celles d'une ancienne collection), épaisseur du contour liée, effets liés à un style.
const local = async (id) => {
  if (nameOf[id]) return null
  const stale = await figma.variables.getVariableByIdAsync(id)
  return stale ? variable("color/" + stale.name) : null
}
const rebind = async (node, field) => {
  if (!(field in node) || !Array.isArray(node[field])) return
  const paints = []
  let changed = false
  for (const paint of node[field]) {
    const id = paint.boundVariables?.color?.id
    const target = id ? await local(id) : null
    if (target) changed = true
    paints.push(
      target ? figma.variables.setBoundVariableForPaint({ ...paint, opacity: 1 }, "color", target) : paint,
    )
  }
  if (changed) {
    node[field] = paints
    report.staleColors++
  }
}
for (const variant of atom.children) {
  for (const node of [variant, ...variant.findAll((n) => n.type !== "INSTANCE")]) {
    await rebind(node, "fills")
    await rebind(node, "strokes")
  }
  for (const vector of variant.findAll((n) => n.type === "VECTOR")) await rebind(vector, "strokes")
  if (!variant.boundVariables?.strokeWeight) {
    variant.setBoundVariable("strokeWeight", variable("dimension/stroke/1"))
    report.stroke++
  }
  const focus = variant.name.includes("state=focus")
  if (!focus && variant.effectStyleId !== style("utilities-style/button-alt").id) {
    await variant.setEffectStyleIdAsync(style("utilities-style/button-alt").id)
    report.effects++
  }
  const knob = variant.findOne((n) => n.name === "knob")
  if (variant.name.includes("state=disabled") && knob.effectStyleId !== style("toggle/knob-off").id) {
    await knob.setEffectStyleIdAsync(style("toggle/knob-off").id)
    report.effects++
  }
}

const read = (node) => ({
  nodeId: node.id,
  variants: node.children.length,
  props: Object.entries(node.componentPropertyDefinitions).map(([name, definition]) => ({
    name: name.split("#")[0],
    type: definition.type,
    values: definition.variantOptions,
    default: definition.type === "INSTANCE_SWAP" ? undefined : definition.defaultValue,
  })),
})
return JSON.stringify({ report, snapshot: { ...read(set), atoms: { [atom.name]: read(atom) } } })
