// Construit le component set Drawer depuis le contrat, puis le range sur sa page, dans une section
// à la convention du fichier. Le tiroir est né en code : ce script le crée dans Figma s'il n'existe
// pas, et ne touche à rien s'il existe déjà.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Il renvoie l'instantané à enregistrer dans drawer.figma.json.
/* global figma */
/* eslint-disable no-undef */
const byName = {}
for (const v of await figma.variables.getLocalVariablesAsync()) byName[v.name] = v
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
  "Tiroir qui glisse depuis un bord de l'écran pour porter un contenu ou un parcours : en bas sur mobile, à droite sur grand écran."

// 1. Tokens de composant drawer/*, alias vers Semantic. Créés s'ils manquent.
const T = "drawer/"
const C = T + "[control]/"
const COLORS = {
  "default/surface": "scene/default/surface",
  "default/on-surface": "scene/default/on-surface",
  "(description)/on-surface": "scene/default/on-surface-subtle",
  "(handle)/surface": "scene/default/border-strong",
  "(action)/on-surface": "scene/default/on-surface-subtle",
  "(action)/hover/surface": "scene/ambient/surface-alt",
  "(footer)/border": "scene/default/border",
}
const DIMENSIONS = {
  "radius/default": "radius/24",
  "width/(handle)": "gap/40",
  "height/(handle)": "stroke/4",
  "padding/(handle)/pt": "padding-y/8",
  "padding/(header)/px": "padding-x/16",
  "padding/(header)/pe": "padding-x/12",
  "padding/(header)/py": "padding-y/12",
  "gap/(header)": "gap/8",
  "padding/(heading)/py": "padding-y/4",
  "gap/(heading)": "gap/2",
  "size/(action)": "height/content/h-32",
  "padding/(action)": "padding-x/6",
  "radius/(action)": "radius/8",
  "padding/(body)/px": "padding-x/16",
  "padding/(body)/pb": "padding-y/16",
  "padding/(footer)/px": "padding-x/16",
  "padding/(footer)/py": "padding-y/12",
  "gap/(footer)": "gap/8",
  "border-width": "stroke/1",
}
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find(
  (c) => c.name === "Components",
)
const create = (name, type, target) => {
  if (byName[name]) return
  const created = figma.variables.createVariable(name, collection, type)
  if (typeof target === "number") {
    created.setValueForMode(collection.defaultModeId, target)
    created.description = "Valeur propre au composant : aucune primitive de cette taille."
  } else {
    created.setValueForMode(collection.defaultModeId, figma.variables.createVariableAlias(variable(target)))
    created.description = "Alias de " + target
  }
  byName[name] = created
  count("tokens")
}
for (const [name, target] of Object.entries(COLORS)) create(T + name, "COLOR", "color/" + target)
for (const [name, target] of Object.entries(DIMENSIONS)) create(C + name, "FLOAT", "dimension/" + target)
// La largeur du tiroir de droite, 400 px, n'a pas de primitive : valeur propre, à valider.
create(C + "width/right", "FLOAT", 400)

// 2. La page du composant.
let page = figma.root.children.find((p) => p.name === "drawer")
if (!page) {
  page = figma.createPage()
  page.name = "drawer"
  const after = figma.root.children.findIndex((p) => p.name === "filter select")
  if (after >= 0) figma.root.insertChild(after + 1, page)
  count("page")
}
await figma.setCurrentPageAsync(page)

const paint = (name) =>
  figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", variable(name))
const fill = (name) => [paint(T + name)]
const dim = (node, field, name) => node.setBoundVariable(field, variable(C + name))
const radius = (node, name, corners = ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) => {
  for (const corner of corners) node.setBoundVariable(corner, variable(name))
}
const textStyles = await figma.getLocalTextStylesAsync()
const effectStyles = await figma.getLocalEffectStylesAsync()
for (const style of textStyles.filter((s) => /^body\//.test(s.name))) await figma.loadFontAsync(style.fontName)
const label = async (characters, style, color, name) => {
  const node = figma.createText()
  await node.setTextStyleIdAsync(textStyles.find((s) => s.name === style).id)
  node.characters = characters
  node.fills = fill(color)
  node.name = name
  return node
}
const frame = (name, direction) => {
  const node = figma.createFrame()
  node.name = name
  node.fills = []
  node.layoutMode = direction
  node.primaryAxisSizingMode = "AUTO"
  node.counterAxisSizingMode = "AUTO"
  return node
}
// Les icônes viennent de la librairie d'icônes du fichier.
const iconSet = async (key) => (await figma.importComponentByKeyAsync(key)).parent
const ICONS = {
  close: await iconSet("1ac6c8d20c0203719339ab4414b93123807107bd"),
  // La librairie n'a pas de chevron gauche importable ici : le retour est un chevron bas, tourné.
  back: await iconSet("a473f3f7735a96f954ee34216a7851997f42a3ab"),
}
// Un bouton d'icône de l'en-tête : retour ou fermeture.
const action = (name, kind) => {
  const node = frame(name, "HORIZONTAL")
  node.primaryAxisAlignItems = "CENTER"
  node.counterAxisAlignItems = "CENTER"
  node.primaryAxisSizingMode = "FIXED"
  node.counterAxisSizingMode = "FIXED"
  node.resize(32, 32)
  dim(node, "width", "size/(action)")
  dim(node, "height", "size/(action)")
  radius(node, C + "radius/(action)")
  const glyph = ICONS[kind].children.find((c) => Math.round(c.width) === 20).createInstance()
  glyph.name = "glyph"
  if (kind === "back") glyph.rotation = -90
  for (const vector of glyph.findAll((n) => n.type === "VECTOR")) vector.strokes = fill("(action)/on-surface")
  node.appendChild(glyph)
  return node
}

let section = page.findOne((n) => n.type === "SECTION" && n.name === "drawer component")
let set = page.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Drawer")
const keyOf = (node, name) =>
  Object.keys(node.componentPropertyDefinitions).find((key) => key.split("#")[0] === name)

// 3. Le component set : le tiroir du bas, puis le tiroir de droite.
if (!set) {
  const buttons = await figma.getNodeByIdAsync("17187:1090")
  const variants = []
  for (const side of ["bottom", "right"]) {
    const bottom = side === "bottom"
    const drawer = figma.createComponent()
    drawer.name = `side=${side}`
    drawer.layoutMode = "VERTICAL"
    drawer.counterAxisSizingMode = "FIXED"
    drawer.fills = fill("default/surface")
    await drawer.setEffectStyleIdAsync(effectStyles.find((style) => style.name === "elevation/lg").id)
    drawer.clipsContent = true
    if (bottom) {
      // En bas : la largeur de l'écran, la hauteur du contenu, les deux coins du haut arrondis.
      drawer.resize(375, 100)
      drawer.primaryAxisSizingMode = "AUTO"
      radius(drawer, C + "radius/default", ["topLeftRadius", "topRightRadius"])
      const grip = frame("grip", "HORIZONTAL")
      drawer.appendChild(grip)
      grip.layoutSizingHorizontal = "FILL"
      grip.primaryAxisAlignItems = "CENTER"
      dim(grip, "paddingTop", "padding/(handle)/pt")
      const handle = figma.createRectangle()
      handle.name = "handle"
      handle.resize(40, 4)
      handle.fills = fill("(handle)/surface")
      radius(handle, "dimension/radius/full")
      grip.appendChild(handle)
      dim(handle, "width", "width/(handle)")
      dim(handle, "height", "height/(handle)")
    } else {
      // À droite : toute la hauteur de l'écran, une largeur fixe.
      drawer.resize(400, 640)
      drawer.primaryAxisSizingMode = "FIXED"
      dim(drawer, "width", "width/right")
    }

    const header = frame("header", "HORIZONTAL")
    drawer.appendChild(header)
    header.layoutSizingHorizontal = "FILL"
    dim(header, "itemSpacing", "gap/(header)")
    dim(header, "paddingLeft", "padding/(header)/px")
    dim(header, "paddingRight", "padding/(header)/pe")
    dim(header, "paddingTop", "padding/(header)/py")
    dim(header, "paddingBottom", "padding/(header)/py")
    header.appendChild(action("back", "back"))
    const heading = frame("heading", "VERTICAL")
    header.appendChild(heading)
    heading.layoutSizingHorizontal = "FILL"
    dim(heading, "itemSpacing", "gap/(heading)")
    dim(heading, "paddingTop", "padding/(heading)/py")
    dim(heading, "paddingBottom", "padding/(heading)/py")
    const title = await label("Filtrer les bons", "body/700/body-large", "default/on-surface", "title")
    heading.appendChild(title)
    title.layoutSizingHorizontal = "FILL"
    const description = await label(
      "Le tri s'applique à toute la liste.",
      "body/400/body-small",
      "(description)/on-surface",
      "description",
    )
    heading.appendChild(description)
    description.layoutSizingHorizontal = "FILL"
    header.appendChild(action("close", "close"))

    const body = frame("body", "VERTICAL")
    drawer.appendChild(body)
    body.layoutSizingHorizontal = "FILL"
    if (!bottom) body.layoutSizingVertical = "FILL"
    dim(body, "paddingLeft", "padding/(body)/px")
    dim(body, "paddingRight", "padding/(body)/px")
    dim(body, "paddingBottom", "padding/(body)/pb")
    // L'emplacement du contenu : en code, le slot par défaut.
    const content = await label("Contenu du tiroir", "body/400/body-medium", "(description)/on-surface", "content")
    body.appendChild(content)
    content.layoutSizingHorizontal = "FILL"

    const footer = frame("footer", "HORIZONTAL")
    drawer.appendChild(footer)
    footer.layoutSizingHorizontal = "FILL"
    if (!bottom) footer.primaryAxisAlignItems = "MAX"
    dim(footer, "itemSpacing", "gap/(footer)")
    dim(footer, "paddingLeft", "padding/(footer)/px")
    dim(footer, "paddingRight", "padding/(footer)/px")
    dim(footer, "paddingTop", "padding/(footer)/py")
    dim(footer, "paddingBottom", "padding/(footer)/py")
    footer.strokes = fill("(footer)/border")
    footer.strokeAlign = "INSIDE"
    footer.strokeBottomWeight = footer.strokeLeftWeight = footer.strokeRightWeight = 0
    dim(footer, "strokeTopWeight", "border-width")
    for (const [variant, text] of [
      ["outlined", "Annuler"],
      ["primary", "Valider"],
    ]) {
      const button = buttons.children
        .find((b) => b.name === `intent=default, variant=${variant}, size=md, state=default, iconOnly=false`)
        .createInstance()
      button.name = variant === "primary" ? "primary" : "secondary"
      footer.appendChild(button)
      button.setProperties({ [keyOf(buttons, "label")]: text, [keyOf(buttons, "leadingIcon")]: false })
      // En bas d'écran, les actions se partagent la largeur.
      if (bottom) button.layoutSizingHorizontal = "FILL"
    }
    variants.push(drawer)
  }
  set = figma.combineAsVariants(variants, page)
  set.name = "Drawer"
  set.layoutMode = "HORIZONTAL"
  set.itemSpacing = 24
  set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24
  set.primaryAxisSizingMode = "AUTO"
  set.counterAxisSizingMode = "AUTO"
  set.counterAxisAlignItems = "MAX"
  set.cornerRadius = 5
  set.fills = []
  set.strokes = [{ type: "SOLID", color: { r: 0.592, g: 0.278, b: 1 } }]
  set.dashPattern = [10, 5]
  set.description = DESCRIPTION
  const keys = {
    showHandle: set.addComponentProperty("showHandle", "BOOLEAN", true),
    showBack: set.addComponentProperty("showBack", "BOOLEAN", false),
    showClose: set.addComponentProperty("showClose", "BOOLEAN", true),
    showDescription: set.addComponentProperty("showDescription", "BOOLEAN", false),
    showFooter: set.addComponentProperty("showFooter", "BOOLEAN", true),
    title: set.addComponentProperty("title", "TEXT", "Filtrer les bons"),
    description: set.addComponentProperty("description", "TEXT", "Le tri s'applique à toute la liste."),
  }
  for (const drawer of set.children) {
    const find = (name) => drawer.findOne((n) => n.name === name)
    if (find("grip")) find("grip").componentPropertyReferences = { visible: keys.showHandle }
    find("back").componentPropertyReferences = { visible: keys.showBack }
    find("close").componentPropertyReferences = { visible: keys.showClose }
    find("title").componentPropertyReferences = { characters: keys.title }
    find("description").componentPropertyReferences = { characters: keys.description, visible: keys.showDescription }
    find("footer").componentPropertyReferences = { visible: keys.showFooter }
  }
  count("set")
}

// 4. La section, à la convention du fichier : clonée de la page date nav, puis vidée et remplie.
if (!section) {
  const model = await figma.getNodeByIdAsync("21313:37445")
  section = model.clone()
  page.appendChild(section)
  section.name = "drawer component"
  section.x = 0
  section.y = 0
  const containers = section.children.filter((n) => n.type === "FRAME")
  // Le tiroir n'a pas d'atome : le second conteneur du modèle s'en va.
  for (const extra of containers.slice(1)) extra.remove()
  const container = containers[0]
  container.name = "drawer"
  const slot = container.findOne((n) => n.name === "Slot")
  for (const child of [...slot.children]) child.remove()
  slot.appendChild(set)
  const extra = container.width - slot.width + slot.paddingLeft + slot.paddingRight
  if (container.width < set.width + extra) container.resize(set.width + extra, container.height)
  for (const text of container.children[0].findAll((n) => n.type === "TEXT")) {
    for (const font of text.getRangeAllFontNames(0, text.characters.length)) await figma.loadFontAsync(font)
    const old = text.characters
    if (/^\.+$/.test(old.trim())) text.characters = DESCRIPTION
    else if (old.length > 2 && /^[❖◇] /.test(old)) {
      text.insertCharacters(old.length, "drawer", "BEFORE")
      text.deleteCharacters(2, old.length)
    }
  }
  section.resizeWithoutConstraints(
    Math.max(...section.children.map((child) => child.x + child.width)) + 67,
    Math.max(...section.children.map((child) => child.y + child.height)) + 72,
  )
  count("section")
}

return JSON.stringify({ report, pageId: page.id, sectionId: section.id, snapshot: read(set) })
