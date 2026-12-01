// Aligne le component set date_nav et ses atomes .day_display et .date_type sur le contrat.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Idempotent : relancé sur un composant conforme, il ne modifie rien.
// Il renvoie le détail des corrections et l'instantané à enregistrer dans date-nav.figma.json.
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

await figma.setCurrentPageAsync(await figma.getNodeByIdAsync("18990:11793"))
const set = await figma.getNodeByIdAsync("20971:12873")
const display = await figma.getNodeByIdAsync("20971:10768")
const dateType = await figma.getNodeByIdAsync("20971:10828")

// 1. Tokens de composant date-nav/*, alias vers Semantic. Créés s'ils manquent, jamais écrasés.
const TOKENS = {
  colors: {
    "date-nav/default/surface": "color/scene/default/surface",
    "date-nav/default/border": "color/scene/ambient/border-subtle",
    "date-nav/(display)/active/surface": "color/scene/ambient/surface-alt",
    "date-nav/(display)/on-surface": "color/scene/default/on-surface",
  },
  dimensions: {
    "date-nav/[control]/gap/default": "dimension/gap/8",
    "date-nav/[control]/gap/(display)": "dimension/gap/8",
    "date-nav/[control]/padding/px": "dimension/padding-x/6",
    "date-nav/[control]/padding/py": "dimension/padding-y/6",
    "date-nav/[control]/padding/(display)/px": "dimension/padding-x/8",
    "date-nav/[control]/padding/(display)/py": "dimension/padding-y/4",
    "date-nav/[control]/radius/default": "dimension/radius/12",
    "date-nav/[control]/radius/(display)": "dimension/radius/10",
    "date-nav/[control]/border-width": "dimension/stroke/1",
  },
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
const paintTo = (node, field, name) => {
  if (!(field in node) || !Array.isArray(node[field]) || node[field].length === 0) return
  if (node[field].every((paint) => nameOf[paint.boundVariables?.color?.id] === name)) return
  node[field] = node[field].map((paint) =>
    paint.type === "SOLID" ? figma.variables.setBoundVariableForPaint(paint, "color", variable(name)) : paint,
  )
  count("colors")
}
const radius = (node, name) => {
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
    bind(node, corner, name)
}

// 2. Props : `buttonVariant` devient `variant`, le booléen `border` devient l'adjectif `bordered`.
for (const variant of set.children) {
  const name = variant.name.replace(/\bbuttonVariant=/, "variant=").replace(/\bborder=/, "bordered=")
  if (name !== variant.name) {
    variant.name = name
    count("props")
  }
}

// 3. Le component set : espacement, puis cadre de la variante bordée.
for (const variant of set.children) {
  bind(variant, "itemSpacing", "date-nav/[control]/gap/default")
  if (!variant.name.includes("bordered=true")) continue
  for (const side of ["paddingLeft", "paddingRight"]) bind(variant, side, "date-nav/[control]/padding/px")
  for (const side of ["paddingTop", "paddingBottom"]) bind(variant, side, "date-nav/[control]/padding/py")
  radius(variant, "date-nav/[control]/radius/default")
  bind(variant, "strokeWeight", "date-nav/[control]/border-width")
  paintTo(variant, "fills", "date-nav/default/surface")
  paintTo(variant, "strokes", "date-nav/default/border")
}

// 4. L'atome .day_display : la zone de date. Le retrait de droite se resserre quand un détail
//    (compteur ou étiquette) suit la date : il reste lié à la dimension Semantic de sa valeur.
const END = { none: "date-nav/[control]/padding/(display)/px", incrementation: "dimension/padding-x/6", label: "dimension/padding-x/4" }
for (const variant of display.children) {
  const p = Object.fromEntries(variant.name.split(", ").map((part) => part.split("=")))
  bind(variant, "itemSpacing", "date-nav/[control]/gap/(display)")
  bind(variant, "paddingLeft", "date-nav/[control]/padding/(display)/px")
  bind(variant, "paddingRight", END[p.details])
  for (const side of ["paddingTop", "paddingBottom"]) bind(variant, side, "date-nav/[control]/padding/(display)/py")
  radius(variant, "date-nav/[control]/radius/(display)")
  if (p.active === "true") paintTo(variant, "fills", "date-nav/(display)/active/surface")
}

// 5. L'atome .date_type : la couleur du texte, et deux variantes dont le nom et le contenu étaient
//    croisés (mois en chiffres : la période portait `range=false`, la date seule `range=true`).
for (const variant of dateType.children) {
  const text = variant.findOne((n) => n.type === "TEXT")
  if (text) paintTo(text, "fills", "date-nav/(display)/on-surface")
}
const crossed = dateType.children.filter((v) => v.name.includes("granularity=month") && v.name.includes("numeric=true"))
const wrong = crossed.filter((v) => {
  const text = v.findOne((n) => n.type === "TEXT")
  return text && text.characters.includes(" - ") !== v.name.includes("range=true")
})
if (wrong.length === 2) {
  const [a, b] = wrong
  const nameA = a.name
  a.name = "échange"
  a.name = b.name
  b.name = nameA
  count("values")
}

return JSON.stringify({
  report,
  snapshot: { ...read(set), atoms: { [display.name]: read(display), [dateType.name]: read(dateType) } },
})
