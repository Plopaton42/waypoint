// Construit le component set Badge depuis le contrat, puis le range sur sa page, dans une section
// à la convention du fichier. Le badge est né en code : ce script le crée dans Figma s'il n'existe
// pas, et ne touche à rien s'il existe déjà. L'essai `.Badge` de la page « Badge » reste en place.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Il renvoie l'instantané à enregistrer dans badge.figma.json.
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

const DESCRIPTION =
  "Affiche un nombre à côté d'un libellé : des éléments à traiter, des résultats, des choix posés."
const INTENTS = ["default", "info", "success", "warning", "danger", "special"]
const VARIANTS = ["soft", "solid", "inverted"]
// `md` en premier : la première variante est le défaut du set, comme dans le contrat.
const SIZES = { md: 20, sm: 16, lg: 24, xl: 28 }
const FEEDBACK = { info: "blue", success: "green", warning: "orange", danger: "red", special: "violet" }
// Le chiffre suit la taille : 12 px en sm, 14 px en md et lg, 16 px en xl.
const TEXT = {
  sm: "caption/700/caption-medium",
  md: "body/700/body-small",
  lg: "body/700/body-small",
  xl: "body/700/body-medium",
}

// 1. Tokens de composant badge/*, alias vers Semantic. Créés s'ils manquent.
const colors = {}
for (const intent of INTENTS) {
  const family = FEEDBACK[intent]
  const on = family ? `color/feedback/${family}/on-surface` : "color/scene/default/on-surface-subtle"
  colors[`badge/${intent}/soft/surface`] = family
    ? `color/feedback/${family}/surface`
    : "color/scene/default/surface-inverse"
  colors[`badge/${intent}/soft/on-surface`] = on
  colors[`badge/${intent}/solid/surface`] = family
    ? `color/feedback/${family}/surface-alt`
    : "color/scene/default/on-surface"
  colors[`badge/${intent}/solid/on-surface`] = family
    ? `color/feedback/${family}/on-surface-alt`
    : "color/scene/default/surface"
  colors[`badge/${intent}/inverted/surface`] = "color/scene/default/surface"
  colors[`badge/${intent}/inverted/on-surface`] = on
}
const dimensions = {
  "badge/[control]/padding/px": "dimension/padding-x/4",
  "badge/[control]/radius": "dimension/radius/4",
}
for (const [size, px] of Object.entries(SIZES))
  dimensions[`badge/[control]/size/${size}`] = `dimension/height/content/h-${px}`
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find(
  (c) => c.name === "Components",
)
for (const [type, table] of [
  ["COLOR", colors],
  ["FLOAT", dimensions],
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

// 2. La page du composant : créée à côté de l'essai, qui reste où il est.
let page = figma.root.children.find((p) => p.name === "badge")
if (!page) {
  page = figma.createPage()
  page.name = "badge"
  const after = figma.root.children.findIndex((p) => p.name === "Badge")
  if (after >= 0) figma.root.insertChild(after + 1, page)
  count("page")
}
await figma.setCurrentPageAsync(page)

const paint = (name) =>
  figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", variable(name))
const textStyles = await figma.getLocalTextStylesAsync()
const textStyle = (name) => {
  const style = textStyles.find((s) => s.name === name)
  if (!style) throw new Error("Style de texte absent : " + name)
  return style
}
for (const name of new Set(Object.values(TEXT))) await figma.loadFontAsync(textStyle(name).fontName)

let section = page.findOne((n) => n.type === "SECTION" && n.name === "badge component")
let set = page.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Badge")

// 3. Le component set : une variante par couleur, par poids et par taille.
if (!set) {
  const variants = []
  for (const intent of INTENTS)
    for (const variant of VARIANTS)
      for (const [size, px] of Object.entries(SIZES)) {
        const badge = figma.createComponent()
        badge.name = `intent=${intent}, variant=${variant}, size=${size}`
        badge.layoutMode = "HORIZONTAL"
        badge.primaryAxisAlignItems = "CENTER"
        badge.counterAxisAlignItems = "CENTER"
        badge.primaryAxisSizingMode = "AUTO"
        badge.counterAxisSizingMode = "FIXED"
        badge.resize(px, px)
        badge.minWidth = px
        badge.setBoundVariable("minWidth", variable(`badge/[control]/size/${size}`))
        badge.setBoundVariable("height", variable(`badge/[control]/size/${size}`))
        for (const side of ["paddingLeft", "paddingRight"])
          badge.setBoundVariable(side, variable("badge/[control]/padding/px"))
        for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
          badge.setBoundVariable(corner, variable("badge/[control]/radius"))
        badge.fills = [paint(`badge/${intent}/${variant}/surface`)]
        const text = figma.createText()
        await text.setTextStyleIdAsync(textStyle(TEXT[size]).id)
        text.characters = "4"
        text.name = "count"
        text.fills = [paint(`badge/${intent}/${variant}/on-surface`)]
        badge.appendChild(text)
        variants.push(badge)
      }
  set = figma.combineAsVariants(variants, page)
  set.name = "Badge"
  set.layoutMode = "HORIZONTAL"
  set.layoutWrap = "WRAP"
  set.itemSpacing = 24
  set.counterAxisSpacing = 24
  set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24
  set.primaryAxisSizingMode = "FIXED"
  set.counterAxisSizingMode = "AUTO"
  set.counterAxisAlignItems = "CENTER"
  set.cornerRadius = 5
  set.fills = []
  set.strokes = [{ type: "SOLID", color: { r: 0.592, g: 0.278, b: 1 } }]
  set.dashPattern = [10, 5]
  // Une ligne par couleur : douze badges (trois poids, quatre tailles), quelques pixels en trop.
  set.resize(3 * (16 + 20 + 24 + 28) + 11 * 24 + 48 + 8, set.height)
  set.description = DESCRIPTION
  const key = set.addComponentProperty("count", "TEXT", "4")
  for (const badge of set.children)
    badge.findOne((n) => n.name === "count").componentPropertyReferences = { characters: key }
  count("set")
}

// 4. La section, à la convention du fichier : clonée de la page date nav, puis vidée et remplie.
if (!section) {
  const model = await figma.getNodeByIdAsync("21313:37445")
  section = model.clone()
  page.appendChild(section)
  section.name = "badge component"
  section.x = 0
  section.y = 0
  const containers = section.children.filter((n) => n.type === "FRAME")
  // Le badge n'a pas d'atome : le second conteneur du modèle s'en va.
  for (const extra of containers.slice(1)) extra.remove()
  const container = containers[0]
  container.name = "badge"
  const slot = container.findOne((n) => n.name === "Slot")
  for (const child of [...slot.children]) child.remove()
  slot.appendChild(set)
  // L'en-tête cloné porte quatre textes : le pictogramme en filigrane, « pictogramme + nom »
  // (styles mêlés), la description et la version. On ne remplace que le nom et la description.
  for (const text of container.children[0].findAll((n) => n.type === "TEXT")) {
    for (const font of text.getRangeAllFontNames(0, text.characters.length)) await figma.loadFontAsync(font)
    const old = text.characters
    if (/^\.+$/.test(old.trim())) text.characters = DESCRIPTION
    else if (old.length > 2 && /^[❖◇] /.test(old)) {
      text.insertCharacters(old.length, "badge", "BEFORE")
      text.deleteCharacters(2, old.length)
    }
  }
  section.resizeWithoutConstraints(
    Math.max(...section.children.map((child) => child.x + child.width)) + 67,
    Math.max(...section.children.map((child) => child.y + child.height)) + 72,
  )
  count("section")
}

// Les couples intent / variant dessinés, pour le test de parité.
const combinations = [
  ...new Set(set.children.map((v) => v.name.replace(/intent=(\w+), variant=(\w+).*/, "$1/$2"))),
].sort()
return JSON.stringify({ report, pageId: page.id, sectionId: section.id, snapshot: { ...read(set), combinations } })
