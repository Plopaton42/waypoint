// Construit le component set BottomNav et son atome .bottom_nav_item depuis le contrat, puis les
// range dans une section à la convention du fichier, sur une page « bottom nav ». La barre est
// née en code : ce script la crée dans Figma si elle n'existe pas, et ne touche à rien si elle
// existe déjà. À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE
// du fichier « Roadtrip - Components ». Il renvoie l'instantané à enregistrer dans
// bottom-nav.figma.json.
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

// 0. La page, rangée après celle de la tab bar, au fond sombre du fichier.
let page = figma.root.children.find((p) => p.name.replace(/^\P{L}+/u, "") === "bottom nav")
if (!page) {
  page = figma.createPage()
  page.name = "bottom nav"
  const after = figma.root.children.findIndex((p) => p.id === "21334:54497")
  if (after >= 0) figma.root.insertChild(after + 1, page)
  page.backgrounds = [{ type: "SOLID", color: { r: 0x27 / 255, g: 0x27 / 255, b: 0x27 / 255 } }]
  count("page")
}
await figma.setCurrentPageAsync(page)

// 1. Tokens de composant bottom-nav/*, alias vers Semantic. Créés s'ils manquent, ré-aliasés
// quand leur cible n'est plus celle de cette table.
const TOKENS = {
  COLOR: {
    "bottom-nav/default/surface": ["color/scene/default/surface", ["FRAME_FILL", "SHAPE_FILL"]],
    "bottom-nav/default/border": ["color/scene/default/border-subtle", ["STROKE_COLOR"]],
    "bottom-nav/(item)/default/on-surface": ["color/scene/default/on-surface-subtle", ["TEXT_FILL", "STROKE_COLOR"]],
    "bottom-nav/(item)/hover/surface": ["color/scene/ambient/surface-alt", ["FRAME_FILL", "SHAPE_FILL"]],
    "bottom-nav/(item)/hover/on-surface": ["color/scene/default/on-surface", ["TEXT_FILL", "STROKE_COLOR"]],
    "bottom-nav/(item)/active/surface": ["color/action/secondary/surface", ["FRAME_FILL", "SHAPE_FILL"]],
    "bottom-nav/(item)/active/on-surface": ["color/action/secondary/on-surface", ["TEXT_FILL", "STROKE_COLOR"]],
    "bottom-nav/(item)/disabled/on-surface": ["color/scene/default/on-surface-disabled", ["TEXT_FILL", "STROKE_COLOR"]],
    "bottom-nav/(item)/focus/border": ["color/focus/ring", ["STROKE_COLOR"]],
  },
  FLOAT: {
    "bottom-nav/[control]/padding/px/default": ["dimension/padding-x/8", ["GAP"]],
    "bottom-nav/[control]/padding/py/default": ["dimension/padding-y/8", ["GAP"]],
    "bottom-nav/[control]/padding/px/floating": ["dimension/padding-x/6", ["GAP"]],
    "bottom-nav/[control]/padding/py/floating": ["dimension/padding-y/6", ["GAP"]],
    "bottom-nav/[control]/padding/py/(item)": ["dimension/padding-y/4", ["GAP"]],
    "bottom-nav/[control]/gap/default": ["dimension/gap/4", ["GAP"]],
    "bottom-nav/[control]/gap/(item)": ["dimension/gap/2", ["GAP"]],
    "bottom-nav/[control]/radius/default": ["dimension/radius/12", ["CORNER_RADIUS"]],
    "bottom-nav/[control]/radius/floating": ["dimension/radius/full", ["CORNER_RADIUS"]],
    "bottom-nav/[control]/height/(item)": ["dimension/height/content/h-48", ["WIDTH_HEIGHT"]],
    "bottom-nav/[control]/size/(icon)": ["dimension/icon-size/24", ["WIDTH_HEIGHT"]],
    "bottom-nav/[control]/border-width/default": ["dimension/stroke/1", ["STROKE_FLOAT"]],
    "bottom-nav/[control]/border-width/(item)": ["dimension/stroke/2", ["STROKE_FLOAT"]],
  },
}
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find(
  (c) => c.name === "Components",
)
// Une épaisseur de contour par élément : la barre et l'anneau de focus d'une destination. Un nom
// ne peut pas être à la fois un token et un groupe.
for (const [from, to] of [
  ["bottom-nav/[control]/border-width/(focus)", "bottom-nav/[control]/border-width/(item)"],
  ["bottom-nav/[control]/border-width", "bottom-nav/[control]/border-width/default"],
]) {
  if (!byName[from] || byName[to]) continue
  byName[from].name = to
  byName[to] = byName[from]
  nameOf[byName[to].id] = to
  delete byName[from]
  count("tokensRenamed")
}
for (const [type, table] of Object.entries(TOKENS)) {
  for (const [name, [target, scopes]] of Object.entries(table)) {
    if (byName[name]) {
      const current = byName[name].valuesByMode[collection.defaultModeId]
      if (nameOf[current?.id] !== target) {
        byName[name].setValueForMode(collection.defaultModeId, figma.variables.createVariableAlias(variable(target)))
        byName[name].description = "Alias de " + target
        count("tokensRealiased")
      }
      continue
    }
    const created = figma.variables.createVariable(name, collection, type)
    created.setValueForMode(collection.defaultModeId, figma.variables.createVariableAlias(variable(target)))
    created.description = "Alias de " + target
    created.scopes = scopes
    byName[name] = created
    nameOf[created.id] = name
    count("tokens")
  }
}

const paint = (name) =>
  figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", variable(name))
const radius = (node, name) => {
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
    node.setBoundVariable(corner, variable(name))
}
const pad = (node, x, y) => {
  if (x) for (const side of ["paddingLeft", "paddingRight"]) node.setBoundVariable(side, variable(x))
  if (y) for (const side of ["paddingTop", "paddingBottom"]) node.setBoundVariable(side, variable(y))
}
const textStyles = await figma.getLocalTextStylesAsync()
const effectStyles = await figma.getLocalEffectStylesAsync()
const textStyle = (name) => textStyles.find((style) => style.name === name)
for (const style of textStyles.filter((s) => s.name.startsWith("caption/"))) await figma.loadFontAsync(style.fontName)
// Le trait de l'icône prend la couleur du texte de la destination.
const tint = (icon, color) => {
  for (const vector of icon.findAll((n) => "strokes" in n && n.strokes.length))
    vector.strokes = [paint(color)]
}
// L'anneau de focus, comme en code : un trait de 2 px à l'intérieur de la destination, parce que
// la barre touche le bord de l'écran et qu'une ombre extérieure y serait coupée.
const ring = (item) => {
  item.strokes = [paint("bottom-nav/(item)/focus/border")]
  item.strokeAlign = "INSIDE"
  item.setBoundVariable("strokeWeight", variable("bottom-nav/[control]/border-width/(item)"))
}
// Le cadre pointillé violet d'un component set, comme partout dans le fichier.
const dress = (set, name) => {
  set.name = name
  set.layoutMode = "HORIZONTAL"
  set.layoutWrap = "WRAP"
  set.itemSpacing = 24
  set.counterAxisSpacing = 24
  set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24
  set.primaryAxisSizingMode = "FIXED"
  set.counterAxisSizingMode = "AUTO"
  set.cornerRadius = 5
  set.fills = []
  set.strokes = [{ type: "SOLID", color: { r: 0.592, g: 0.278, b: 1 } }]
  set.dashPattern = [10, 5]
}
const keyOf = (set, name) =>
  Object.keys(set.componentPropertyDefinitions).find((key) => key.split("#")[0] === name)

// Icônes de la bibliothèque « Roadtrip - Icons », en taille lg (24 px) : celles de la vitrine.
const icon = async (key) => {
  const set = await figma.importComponentSetByKeyAsync(key)
  // Selon l'icône, la propriété s'écrit « Size » ou « size ».
  return set.children.find((variant) => variant.name.toLowerCase() === "size=lg")
}
const ICONS = {
  home: "084a38c632f4e3a85ada89dfb028977d5065ce53",
  calendar: "06a8bd4d69ecbabd5c6040728324755e30d940aa",
  activity: "962a5987fa6ee42912247a6910a5836915cc0319",
  profile: "06708de9c337a8bd4e3d934cf6bef93168ea4275",
}

let section = page.findOne((n) => n.type === "SECTION" && n.name === "bottom nav component")
let atom = section?.findOne((n) => n.type === "COMPONENT_SET" && n.name === ".bottom_nav_item")
let set = section?.findOne((n) => n.type === "COMPONENT_SET" && n.name === "BottomNav")

// 2. L'atome .bottom_nav_item : une destination. Une variante par état, active ou non ; une
// destination indisponible n'est jamais active.
if (!atom) {
  const home = await icon(ICONS.home)
  const badge = (await figma.getNodeByIdAsync("22290:654")).children.find(
    (variant) => variant.name === "intent=danger, variant=solid, size=sm",
  )
  const variants = []
  for (const state of ["default", "hover", "focus", "disabled"]) {
    for (const active of state === "disabled" ? [false] : [false, true]) {
      const item = figma.createComponent()
      item.name = `state=${state}, active=${active}`
      item.layoutMode = "VERTICAL"
      item.primaryAxisAlignItems = "CENTER"
      item.counterAxisAlignItems = "CENTER"
      item.resize(80, 48)
      item.primaryAxisSizingMode = "AUTO"
      item.counterAxisSizingMode = "FIXED"
      item.minHeight = 48
      item.setBoundVariable("minHeight", variable("bottom-nav/[control]/height/(item)"))
      item.setBoundVariable("itemSpacing", variable("bottom-nav/[control]/gap/(item)"))
      pad(item, null, "bottom-nav/[control]/padding/py/(item)")
      radius(item, "bottom-nav/[control]/radius/default")
      const surface = active
        ? "bottom-nav/(item)/active/surface"
        : state === "hover"
          ? "bottom-nav/(item)/hover/surface"
          : null
      item.fills = surface ? [paint(surface)] : []
      const color =
        state === "disabled"
          ? "bottom-nav/(item)/disabled/on-surface"
          : active
            ? "bottom-nav/(item)/active/on-surface"
            : state === "hover"
              ? "bottom-nav/(item)/hover/on-surface"
              : "bottom-nav/(item)/default/on-surface"
      if (state === "focus") ring(item)

      // La marque : l'icône, et le compteur accroché à son coin.
      const mark = figma.createFrame()
      mark.name = "mark"
      mark.fills = []
      mark.clipsContent = false
      mark.layoutMode = "HORIZONTAL"
      mark.primaryAxisSizingMode = "AUTO"
      mark.counterAxisSizingMode = "AUTO"
      item.appendChild(mark)
      const glyph = home.createInstance()
      glyph.name = "icon"
      mark.appendChild(glyph)
      glyph.setBoundVariable("width", variable("bottom-nav/[control]/size/(icon)"))
      glyph.setBoundVariable("height", variable("bottom-nav/[control]/size/(icon)"))
      tint(glyph, color)
      const counter = badge.createInstance()
      counter.name = "badge"
      mark.appendChild(counter)
      counter.layoutPositioning = "ABSOLUTE"
      counter.x = 16
      counter.y = -4

      const text = figma.createText()
      text.name = "label"
      await text.setTextStyleIdAsync(
        textStyle(active ? "caption/700/caption-medium" : "caption/500/caption-medium").id,
      )
      text.characters = "Accueil"
      text.fills = [paint(color)]
      item.appendChild(text)
      variants.push(item)
    }
  }
  atom = figma.combineAsVariants(variants, page)
  dress(atom, ".bottom_nav_item")
  // Quelques pixels de marge : au pixel près, la dernière variante passe à la ligne.
  atom.resize(4 * 80 + 3 * 24 + 48 + 8, atom.height)
  atom.description = "Une destination de la barre de navigation du bas. Atome privé de BottomNav."
  const labelKey = atom.addComponentProperty("label", "TEXT", "Accueil")
  const showLabelKey = atom.addComponentProperty("showLabel", "BOOLEAN", true)
  const showBadgeKey = atom.addComponentProperty("showBadge", "BOOLEAN", false)
  for (const item of atom.children) {
    const text = item.findOne((n) => n.name === "label")
    text.componentPropertyReferences = { characters: labelKey, visible: showLabelKey }
    item.findOne((n) => n.name === "badge").componentPropertyReferences = { visible: showBadgeKey }
  }
  count("atom")
}

// 3. Le component set BottomNav : barre pleine ou flottante, avec ou sans libellés. Le contenu
// est celui de la vitrine : Accueil actif, trois rendez-vous en attente dans Agenda.
if (!set) {
  const itemOf = (active) => atom.children.find((item) => item.name === `state=default, active=${active}`)
  const DEMO = [
    { label: "Accueil", icon: ICONS.home, active: true },
    { label: "Agenda", icon: ICONS.calendar, badge: "3" },
    { label: "Activité", icon: ICONS.activity },
    { label: "Profil", icon: ICONS.profile },
  ]
  const variants = []
  for (const floating of [false, true]) {
    for (const showLabel of [true, false]) {
      const bar = figma.createComponent()
      bar.name = `floating=${floating}, showLabel=${showLabel}`
      bar.layoutMode = "HORIZONTAL"
      bar.resize(floating ? 358 : 390, 64)
      bar.primaryAxisSizingMode = "FIXED"
      bar.counterAxisSizingMode = "AUTO"
      const mode = floating ? "floating" : "default"
      bar.setBoundVariable("itemSpacing", variable("bottom-nav/[control]/gap/default"))
      pad(bar, `bottom-nav/[control]/padding/px/${mode}`, `bottom-nav/[control]/padding/py/${mode}`)
      bar.fills = [paint("bottom-nav/default/surface")]
      bar.strokes = [paint("bottom-nav/default/border")]
      bar.strokeAlign = "INSIDE"
      if (floating) {
        bar.setBoundVariable("strokeWeight", variable("bottom-nav/[control]/border-width/default"))
        radius(bar, "bottom-nav/[control]/radius/floating")
        await bar.setEffectStyleIdAsync(effectStyles.find((s) => s.name === "elevation/lg").id)
      } else {
        // Barre pleine : un seul filet, en haut.
        bar.strokeTopWeight = 1
        bar.strokeBottomWeight = bar.strokeLeftWeight = bar.strokeRightWeight = 0
        bar.setBoundVariable("strokeTopWeight", variable("bottom-nav/[control]/border-width/default"))
      }
      for (const demo of DEMO) {
        const item = itemOf(Boolean(demo.active)).createInstance()
        bar.appendChild(item)
        item.layoutSizingHorizontal = "FILL"
        item.setProperties({
          [keyOf(atom, "label")]: demo.label,
          [keyOf(atom, "showLabel")]: showLabel,
          [keyOf(atom, "showBadge")]: Boolean(demo.badge),
        })
        if (floating) radius(item, "bottom-nav/[control]/radius/floating")
        const glyph = item.findOne((n) => n.name === "icon")
        if (demo.icon !== ICONS.home) {
          glyph.swapComponent(await icon(demo.icon))
          tint(glyph, demo.active ? "bottom-nav/(item)/active/on-surface" : "bottom-nav/(item)/default/on-surface")
        }
        if (demo.badge) {
          const counter = item.findOne((n) => n.name === "badge")
          counter.setProperties({ [keyOf(counter.mainComponent.parent, "count")]: demo.badge })
        }
      }
      variants.push(bar)
    }
  }
  set = figma.combineAsVariants(variants, page)
  dress(set, "BottomNav")
  set.resize(390 + 358 + 24 + 48 + 8, set.height)
  set.description =
    "Barre de navigation en bas d'un écran mobile : trois à cinq destinations principales, toujours à portée de pouce."
  count("set")
}

// 3 bis. Alignements, sans effet sur un composant déjà conforme.
// Le focus est un trait intérieur, sans ombre ni fond propre.
for (const item of atom.children.filter((n) => n.name.startsWith("state=focus"))) {
  if (item.effectStyleId) {
    await item.setEffectStyleIdAsync("")
    count("focusEffect")
  }
  if (!item.name.endsWith("active=true") && item.fills.length) {
    item.fills = []
    count("focusSurface")
  }
  if (nameOf[item.strokes[0]?.boundVariables?.color?.id] !== "bottom-nav/(item)/focus/border") {
    ring(item)
    count("focusRing")
  }
}
// Une ligne par affichage des libellés : la barre pleine, puis la flottante.
const ORDER = [
  "floating=false, showLabel=true",
  "floating=true, showLabel=true",
  "floating=false, showLabel=false",
  "floating=true, showLabel=false",
]
ORDER.forEach((name, index) => {
  const variant = set.children.find((n) => n.name === name)
  if (variant && set.children.indexOf(variant) !== index) {
    set.insertChild(index, variant)
    count("order")
  }
})

// 4. La section, à la convention du fichier : clonée de la page date nav, puis vidée et remplie.
if (!section) {
  const model = await figma.getNodeByIdAsync("21313:37445")
  section = model.clone()
  page.appendChild(section)
  section.name = "bottom nav component"
  section.x = 0
  section.y = 0
  const containers = section.children.filter((n) => n.type === "FRAME")
  // L'en-tête cloné porte quatre textes : le pictogramme en filigrane, « pictogramme + nom »
  // (styles mêlés), la description et la version. On ne remplace que le nom et la description.
  const fill = async (container, name, node, description) => {
    container.name = name
    const slot = container.findOne((n) => n.name === "Slot")
    for (const child of [...slot.children]) child.remove()
    slot.appendChild(node)
    for (const text of container.children[0].findAll((n) => n.type === "TEXT")) {
      for (const font of text.getRangeAllFontNames(0, text.characters.length)) await figma.loadFontAsync(font)
      const old = text.characters
      if (/^\.+$/.test(old.trim())) text.characters = description
      else if (old.length > 2 && /^[❖◇] /.test(old)) {
        // On insère le nom avec le style du nom d'origine, puis on retire l'ancien.
        text.insertCharacters(old.length, name, "BEFORE")
        text.deleteCharacters(2, old.length)
      }
    }
  }
  await fill(
    containers[0],
    "bottom nav",
    set,
    "Barre de navigation en bas d'un écran mobile : trois à cinq destinations principales.",
  )
  await fill(containers[1], ".bottom_nav_item", atom, "Une destination de la barre : icône, libellé, compteur.")
  // La section épouse son contenu.
  containers[1].x = containers[0].x + containers[0].width + 57
  section.resizeWithoutConstraints(
    Math.max(...section.children.map((child) => child.x + child.width)) + 67,
    Math.max(...section.children.map((child) => child.y + child.height)) + 72,
  )
  count("section")
}

// Le conteneur du composant s'élargit pour le component set, plus large que le gabarit d'origine :
// le Slot et sa zone de fond le remplissent, chacun avec son retrait.
const slot = set.parent
const zone = slot?.parent
const container = zone?.parent
if (container?.type === "FRAME" && zone.type === "FRAME") {
  const need = set.width + slot.paddingLeft + slot.paddingRight + zone.paddingLeft + zone.paddingRight
  if (Math.round(container.width) < Math.round(need)) {
    container.counterAxisSizingMode = "FIXED"
    container.resize(need, container.height)
    container.primaryAxisSizingMode = "AUTO"
    const containers = section.children.filter((n) => n.type === "FRAME")
    containers[1].x = containers[0].x + containers[0].width + 57
    section.resizeWithoutConstraints(
      Math.max(...section.children.map((child) => child.x + child.width)) + 67,
      Math.max(...section.children.map((child) => child.y + child.height)) + 72,
    )
    count("container")
  }
}

return JSON.stringify({
  report,
  pageId: page.id,
  sectionId: section.id,
  snapshot: { ...read(set), atoms: { [atom.name]: read(atom) } },
})
