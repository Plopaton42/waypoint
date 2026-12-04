// Construit dans Figma les component sets Checkbox et Radio (avec son atome .radio_item) depuis
// leurs contrats, chacun sur sa page, dans une section à la convention du fichier. Les deux
// composants partagent leur dessin (contrôle, texte, cadre) : ce script les construit ensemble,
// et radio.figma.js y renvoie. Il crée ce qui manque et ne touche à rien de ce qui existe. Les
// essais des pages « radio. » et « checkbox » restent en place.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components », une fois les tokens checkbox/* et radio/* créés. Il renvoie les
// instantanés à enregistrer dans checkbox.figma.json et radio.figma.json.
/* global figma */
/* eslint-disable no-undef */
const byName = {}
for (const v of await figma.variables.getLocalVariablesAsync()) byName[v.name] = v
const variable = (name) => {
  if (!byName[name]) throw new Error("Variable absente : " + name)
  return byName[name]
}
const read = (node) => ({
  nodeId: node.id,
  variants: node.children.length,
  props: Object.entries(node.componentPropertyDefinitions).map(([name, definition]) => ({
    name: name.split("#")[0],
    type: definition.type,
    values: definition.variantOptions,
    default: definition.defaultValue,
  })),
})
const paint = (name) =>
  figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", variable(name))
const textStyles = await figma.getLocalTextStylesAsync()
const effectStyles = await figma.getLocalEffectStylesAsync()
const effect = (name) => effectStyles.find((style) => style.name === name).id
for (const style of textStyles.filter((s) => /^(body|caption)\//.test(s.name))) await figma.loadFontAsync(style.fontName)
const CORNERS = ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]
const radius = (node, name) => CORNERS.forEach((corner) => node.setBoundVariable(corner, variable(name)))
const frame = (name, direction) => {
  const node = figma.createFrame()
  node.name = name
  node.fills = []
  node.layoutMode = direction
  node.primaryAxisSizingMode = "AUTO"
  node.counterAxisSizingMode = "AUTO"
  return node
}
// La carte est la forme de base : la variante par défaut du set (la première) est celle qui a un cadre.
const cardFirst = (set) => {
  const name = set.children[0].name.replace("contained=false", "contained=true")
  set.insertChild(0, set.children.find((variant) => variant.name === name))
}
// `md` en premier : la première variante est le défaut du set, comme dans le contrat.
const SIZES = { md: 20, sm: 16, lg: 24 }
const PAGE_BACKGROUND = [{ type: "SOLID", color: { r: 0x27 / 255, g: 0x27 / 255, b: 0x27 / 255 } }]

// Une ligne : le contrôle (case ou bouton radio), son texte, et le cadre s'il y en a un.
const line = async (kind, o) => {
  const T = kind + "/"
  const C = T + "[control]/"
  const fill = (name) => [paint(T + name)]
  const on = o.selected || o.indeterminate
  const off = o.state === "disabled"
  const hover = o.state === "hover"
  const root = figma.createComponent()
  root.layoutMode = "HORIZONTAL"
  root.primaryAxisSizingMode = "AUTO"
  root.counterAxisSizingMode = "AUTO"
  root.fills = []
  root.setBoundVariable("itemSpacing", variable(C + "gap/" + o.size))
  if (o.contained) {
    for (const side of ["paddingLeft", "paddingRight"])
      root.setBoundVariable(side, variable(C + "padding/(container)/px"))
    for (const side of ["paddingTop", "paddingBottom"])
      root.setBoundVariable(side, variable(C + "padding/(container)/py/" + o.size))
    radius(root, C + "radius/(container)")
    const lit = o.selected && !off
    root.strokes = fill(lit ? "(container)/selected/border" : "(container)/default/border")
    root.strokeAlign = "INSIDE"
    root.setBoundVariable("strokeWeight", variable(C + "border-width"))
    if (lit) root.fills = fill("(container)/selected/surface")
    // Le choix fait d'un contrôle indisponible garde une carte pleine, éteinte.
    if (o.selected && off) {
      root.fills = fill("(container)/disabled/surface")
      root.strokes = fill("(container)/disabled/border")
    }
    // La carte porte le survol (hors choix fait) et le focus.
    if (hover && !on) {
      root.fills = fill("(container)/hover/surface")
      root.strokes = fill("(container)/hover/border")
    }
    if (o.state === "focus") {
      await root.setEffectStyleIdAsync(effect("focus/md"))
      // Figma ne dessine l'anneau (une ombre à étendue) que sur un cadre rogné qui a un fond :
      // sans choix fait, la carte reçoit un fond à 1 % d'opacité, invisible.
      root.clipsContent = true
      if (!lit) root.fills = [{ ...paint(T + "(container)/hover/surface"), opacity: 0.01 }]
    }
  }

  const control = frame("control", "HORIZONTAL")
  control.primaryAxisAlignItems = "CENTER"
  control.counterAxisAlignItems = "CENTER"
  control.primaryAxisSizingMode = "FIXED"
  control.counterAxisSizingMode = "FIXED"
  control.resize(SIZES[o.size], SIZES[o.size])
  control.setBoundVariable("width", variable(C + "size/(control)/" + o.size))
  control.setBoundVariable("height", variable(C + "size/(control)/" + o.size))
  radius(control, kind === "radio" ? "dimension/radius/full" : C + "radius/(control)/" + o.size)
  const surface = off
    ? "(control)/disabled/surface"
    : on
      ? `(control)/selected/${hover ? "hover/" : ""}surface`
      : o.invalid
        ? "(control)/invalid/surface"
        : `(control)/${hover ? "hover" : "default"}/surface`
  control.fills = fill(surface)
  control.strokes = fill(
    off ? "(control)/disabled/border" : on ? surface : o.invalid ? "(control)/invalid/border" : "(control)/default/border",
  )
  control.strokeAlign = "INSIDE"
  control.setBoundVariable("strokeWeight", variable(C + "border-width"))
  if (o.state === "focus" && !o.contained) await control.setEffectStyleIdAsync(effect("focus/md"))
  else if (on && !off) await control.setEffectStyleIdAsync(effect("utilities-style/button"))
  const ink = fill(off ? "(control)/disabled/on-surface" : "(control)/selected/on-surface")
  if (on && kind === "radio") {
    const dot = figma.createFrame()
    dot.name = "dot"
    dot.fills = ink
    radius(dot, "dimension/radius/full")
    control.appendChild(dot)
    dot.setBoundVariable("width", variable(C + "size/(dot)/" + o.size))
    dot.setBoundVariable("height", variable(C + "size/(dot)/" + o.size))
  } else if (on) {
    const k = (SIZES[o.size] - 4) / 12
    const mark = figma.createVector()
    mark.name = o.indeterminate ? "dash" : "check"
    mark.vectorPaths = [
      {
        windingRule: "NONE",
        data: o.indeterminate
          ? `M ${2.5 * k} ${6 * k} L ${9.5 * k} ${6 * k}`
          : `M ${10 * k} ${3 * k} L ${4.5 * k} ${8.5 * k} L ${2 * k} ${6 * k}`,
      },
    ]
    mark.strokes = ink
    mark.strokeCap = "ROUND"
    mark.strokeJoin = "ROUND"
    mark.setBoundVariable("strokeWeight", variable(o.size === "sm" ? "dimension/stroke/1_5" : "dimension/stroke/2"))
    control.appendChild(mark)
  }

  const text = frame("text", "VERTICAL")
  const big = o.size === "lg" ? "medium" : "small"
  const write = async (name, characters, style, color) => {
    const node = figma.createText()
    await node.setTextStyleIdAsync(textStyles.find((s) => s.name === style).id)
    node.characters = characters
    node.fills = fill(color)
    node.name = name
    text.appendChild(node)
    return node
  }
  // En sm, le libellé reste en 14 px (le plus petit texte courant) ; seule la description, texte
  // secondaire, passe en caption (12 px).
  const small = o.size === "sm"
  await write("label", o.label, `body/700/body-${big}`, off ? "disabled/on-surface" : "default/on-surface")
  await write("description", o.description, small ? "caption/500/caption-medium" : `body/250/body-${big}`, off ? "disabled/on-surface" : "(description)/on-surface")
  if (o.invalid && kind === "checkbox")
    await write("error", "Le devis doit être accepté pour continuer.", `body/400/body-${big}`, "(error)/on-surface")
  // Le texte avant le contrôle : même ligne, ordre inversé.
  if (o.labelPosition === "start") root.appendChild(text)
  root.appendChild(control)
  if (o.labelPosition !== "start") root.appendChild(text)
  return root
}
const dress = (set, name, width) => {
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
  set.resize(width, set.height)
}
// Texte, description et libellé masquable : les mêmes props sur la case et sur le choix radio.
const wire = (set, label, description) => {
  const keys = {
    label: set.addComponentProperty("label", "TEXT", label),
    description: set.addComponentProperty("description", "TEXT", description),
    showLabel: set.addComponentProperty("showLabel", "BOOLEAN", true),
    showDescription: set.addComponentProperty("showDescription", "BOOLEAN", true),
  }
  for (const variant of set.children) {
    const find = (name) => variant.findOne((n) => n.name === name)
    find("text").componentPropertyReferences = { visible: keys.showLabel }
    find("label").componentPropertyReferences = { characters: keys.label }
    find("description").componentPropertyReferences = { characters: keys.description, visible: keys.showDescription }
  }
}
const pageOf = (name, after) => {
  let page = figma.root.children.find((p) => p.name === name)
  if (!page) {
    page = figma.createPage()
    page.name = name
    page.backgrounds = PAGE_BACKGROUND
    const index = figma.root.children.findIndex((p) => p.name === after)
    if (index >= 0) figma.root.insertChild(index + 1, page)
  }
  return page
}
// La section, à la convention du fichier : clonée de la page date nav, puis vidée et remplie.
const sectionOf = async (page, name, placed) => {
  let section = page.findOne((n) => n.type === "SECTION" && n.name === `${name} component`)
  if (section) return section
  section = (await figma.getNodeByIdAsync("21313:37445")).clone()
  page.appendChild(section)
  section.name = `${name} component`
  section.x = section.y = 0
  const containers = section.children.filter((n) => n.type === "FRAME")
  for (const extra of containers.slice(placed.length)) extra.remove()
  let x = containers[0].x
  for (const [index, [title, node, description]] of placed.entries()) {
    const container = containers[index]
    container.name = title
    const slot = container.findOne((n) => n.name === "Slot")
    for (const child of [...slot.children]) child.remove()
    slot.appendChild(node)
    const extra = container.width - slot.width + slot.paddingLeft + slot.paddingRight
    if (container.width < node.width + extra) container.resize(node.width + extra, container.height)
    container.x = x
    x += container.width + 57
    for (const text of container.children[0].findAll((n) => n.type === "TEXT")) {
      for (const font of text.getRangeAllFontNames(0, text.characters.length)) await figma.loadFontAsync(font)
      const old = text.characters
      if (/^\.+$/.test(old.trim())) text.characters = description
      else if (old.length > 2 && /^[❖◇] /.test(old)) {
        text.insertCharacters(old.length, title, "BEFORE")
        text.deleteCharacters(2, old.length)
      }
    }
  }
  section.resizeWithoutConstraints(
    Math.max(...section.children.map((child) => child.x + child.width)) + 67,
    Math.max(...section.children.map((child) => child.y + child.height)) + 72,
  )
  return section
}
const STATES = ["default", "hover", "focus", "disabled"]
const out = {}

// 1. Checkbox : la case, dans chaque état, cochée, non cochée ou en partie, avec ou sans cadre.
{
  const page = pageOf("🚧 checkbox", "checkbox")
  await figma.setCurrentPageAsync(page)
  let set = page.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Checkbox")
  if (!set) {
    const base = { label: "Rappel par SMS", description: "La veille du rendez-vous." }
    const combos = []
    for (const size of Object.keys(SIZES))
      for (const state of STATES)
        for (const [checked, indeterminate] of [[false, false], [true, false], [false, true]])
          for (const contained of [false, true])
            combos.push({ size, state, checked, indeterminate, contained, labelPosition: "end", invalid: false })
    for (const size of Object.keys(SIZES))
      for (const contained of [false, true]) {
        for (const checked of [false, true])
          combos.push({ size, state: "default", checked, indeterminate: false, contained, labelPosition: "start", invalid: false })
        combos.push({ size, state: "default", checked: false, indeterminate: false, contained, labelPosition: "end", invalid: true })
      }
    const variants = []
    for (const c of combos) {
      const variant = await line("checkbox", { ...base, ...c, selected: c.checked })
      variant.name = `size=${c.size}, state=${c.state}, checked=${c.checked}, indeterminate=${c.indeterminate}, invalid=${c.invalid}, labelPosition=${c.labelPosition}, contained=${c.contained}`
      variants.push(variant)
    }
    set = figma.combineAsVariants(variants, page)
    dress(set, "Checkbox", 1400)
    cardFirst(set)
    set.description = "Case à cocher : un choix qui s'active ou non, seul ou parmi d'autres qui se cumulent."
    wire(set, base.label, base.description)
    const error = set.addComponentProperty("errorMessage", "TEXT", "Le devis doit être accepté pour continuer.")
    for (const variant of set.children) {
      const node = variant.findOne((n) => n.name === "error")
      if (node) node.componentPropertyReferences = { characters: error }
    }
  }
  await sectionOf(page, "checkbox", [["checkbox", set, "Case à cocher : un choix qui s'active ou non."]])
  out.checkbox = read(set)
}

// 2. Radio : l'atome .radio_item (un choix), puis le groupe, qui en empile trois.
{
  const page = pageOf("🚧 radio", "radio.")
  await figma.setCurrentPageAsync(page)
  let atom = page.findOne((n) => n.type === "COMPONENT_SET" && n.name === ".radio_item")
  let set = page.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Radio")
  const nameOf = (c) =>
    `size=${c.size}, state=${c.state}, selected=${c.selected}, invalid=${c.invalid}, labelPosition=${c.labelPosition}, contained=${c.contained}`
  if (!atom) {
    const base = { label: "En centre", description: "Vous déposez le véhicule." }
    const combos = []
    for (const size of Object.keys(SIZES))
      for (const state of STATES)
        for (const selected of [false, true])
          for (const contained of [false, true])
            combos.push({ size, state, selected, contained, labelPosition: "end", invalid: false })
    for (const size of Object.keys(SIZES))
      for (const contained of [false, true]) {
        for (const selected of [false, true])
          combos.push({ size, state: "default", selected, contained, labelPosition: "start", invalid: false })
        combos.push({ size, state: "default", selected: false, contained, labelPosition: "end", invalid: true })
      }
    const variants = []
    for (const c of combos) {
      const variant = await line("radio", { ...base, ...c })
      variant.name = nameOf(c)
      variants.push(variant)
    }
    atom = figma.combineAsVariants(variants, page)
    dress(atom, ".radio_item", 1400)
    cardFirst(atom)
    atom.description = "Un choix d'un groupe de boutons radio. Atome privé de Radio."
    wire(atom, base.label, base.description)
  }
  if (!set) {
    const ITEMS = [
      ["En centre", "Vous déposez le véhicule.", true, "default"],
      ["À domicile", "Un technicien se déplace.", false, "default"],
      ["Sur site", "Pour une flotte.", false, "disabled"],
    ]
    const key = (name) => Object.keys(atom.componentPropertyDefinitions).find((k) => k.split("#")[0] === name)
    const variants = []
    for (const size of Object.keys(SIZES))
      for (const labelPosition of ["end", "start"])
        for (const contained of [false, true]) {
          const group = figma.createComponent()
          group.name = `size=${size}, labelPosition=${labelPosition}, contained=${contained}`
          group.layoutMode = "VERTICAL"
          group.primaryAxisSizingMode = "AUTO"
          group.counterAxisSizingMode = "AUTO"
          group.fills = []
          group.setBoundVariable("itemSpacing", variable(contained ? "dimension/gap/8" : "dimension/gap/12"))
          for (const [label, description, selected, state] of ITEMS) {
            // Le texte avant le contrôle n'est dessiné qu'au repos : un choix indisponible garde le sien après.
            const position = state === "default" ? labelPosition : "end"
            const item = atom.children
              .find((v) => v.name === nameOf({ size, state, selected, invalid: false, labelPosition: position, contained }))
              .createInstance()
            group.appendChild(item)
            item.setProperties({ [key("label")]: label, [key("description")]: description })
            if (contained) item.layoutSizingHorizontal = "FILL"
          }
          variants.push(group)
        }
    set = figma.combineAsVariants(variants, page)
    dress(set, "Radio", 1100)
    cardFirst(set)
    set.description = "Groupe de boutons radio : un seul choix parmi quelques-uns, tous visibles."
  }
  await sectionOf(page, "radio", [
    ["radio", set, "Groupe de boutons radio : un seul choix parmi quelques-uns."],
    [".radio_item", atom, "Un choix du groupe : bouton, libellé, description."],
  ])
  out.radio = { ...read(set), atoms: { ".radio_item": read(atom) } }
}

// Mise à niveau, sans effet une fois faite : `contained` devient `variant` (card, plain), chaque
// variante reçoit un compteur (`showCount`, `count`), et la ligne légère `row` s'ajoute, clonée de la
// variante `plain` dont le contrôle est d'un cran plus petit.
const ROW_SOURCE = { sm: "sm", md: "sm", lg: "md" }
const parse = (name) => Object.fromEntries(name.split(", ").map((part) => part.split("=")))
const join = (o) => Object.entries(o).map(([k, v]) => `${k}=${v}`).join(", ")
const toVariant = (set) => {
  for (const node of set.children) {
    const { contained, ...rest } = parse(node.name)
    if (contained !== undefined) node.name = join({ ...rest, variant: contained === "true" ? "card" : "plain" })
  }
}
const upgrade = async (set, kind) => {
  if (set.children.some((node) => /variant=row/.test(node.name))) return
  toVariant(set)
  const T = kind + "/"
  const C = T + "[control]/"
  const showCount = set.addComponentProperty("showCount", "BOOLEAN", false)
  const count = set.addComponentProperty("count", "TEXT", "12")
  const style = (name) => textStyles.find((s) => s.name === name).id
  await figma.loadFontAsync(textStyles.find((s) => s.name === "caption/400/caption-medium").fontName)
  for (const node of set.children) {
    const text = figma.createText()
    await text.setTextStyleIdAsync(style("caption/400/caption-medium"))
    text.characters = "12"
    text.name = "count"
    text.fills = [paint(T + "(count)/on-surface")]
    node.insertChild(node.children.findIndex((n) => n.name === "text") + 1, text)
    text.componentPropertyReferences = { visible: showCount, characters: count }
  }
  const plain = set.children.filter((node) => {
    const o = parse(node.name)
    return o.variant === "plain" && o.labelPosition === "end" && o.invalid === "false"
  })
  for (const size of ["md", "sm", "lg"])
    for (const source of plain.filter((node) => parse(node.name).size === ROW_SOURCE[size])) {
      const o = parse(source.name)
      const row = source.clone()
      set.appendChild(row)
      row.name = join({ ...o, size, variant: "row" })
      const on = o.selected === "true" || o.checked === "true"
      const off = o.state === "disabled"
      row.counterAxisAlignItems = "CENTER"
      for (const side of ["paddingLeft", "paddingRight"]) row.setBoundVariable(side, variable(C + "padding/(row)/px"))
      for (const side of ["paddingTop", "paddingBottom"]) row.setBoundVariable(side, variable("dimension/padding-y/4"))
      row.setBoundVariable("minHeight", variable(C + "height/(row)/" + size))
      row.setBoundVariable("itemSpacing", variable(C + "gap/(row)"))
      radius(row, C + "radius/(row)")
      row.fills =
        on && !off
          ? [paint(T + "(row)/selected/surface")]
          : o.state === "hover"
            ? [paint(T + "(row)/hover/surface")]
            : []
      if (o.state === "focus") {
        const control = row.children.find((n) => n.name === "control")
        await control.setEffectStyleIdAsync(on ? effect("utilities-style/button") : "")
        await row.setEffectStyleIdAsync(effect("focus/md"))
        row.clipsContent = true
        if (!row.fills.length) row.fills = [{ ...paint(T + "(row)/hover/surface"), opacity: 0.01 }]
      }
      const big = size === "lg" ? "medium" : "small"
      const label = row.findOne((n) => n.type === "TEXT" && n.name === "label")
      await label.setTextStyleIdAsync(style(`body/${on ? 700 : 500}/body-${big}`))
      // Indisponible, le libellé garde le remplissage de la variante plain (opacité du token comprise).
      if (!off) label.fills = [paint(T + (on ? "(row)/selected/on-surface" : "(row)/default/on-surface"))]
      for (const [name, weight] of [["description", 250], ["error", 400]]) {
        const node = row.findOne((n) => n.type === "TEXT" && n.name === name)
        // En `sm`, le descriptif secondaire passe en légende, comme dans les autres variantes.
        const caption = size === "sm" && name === "description"
        if (node) await node.setTextStyleIdAsync(style(caption ? "caption/500/caption-medium" : `body/${weight}/body-${big}`))
      }
    }
}
const boxes = figma.root.children.find((p) => p.name === "🚧 checkbox")?.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Checkbox")
const radios = figma.root.children.find((p) => p.name === "🚧 radio")
const item = radios?.findOne((n) => n.type === "COMPONENT_SET" && n.name === ".radio_item")
const group = radios?.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Radio")
if (boxes) await upgrade(boxes, "checkbox")
if (item) await upgrade(item, "radio")
if (group && !group.children.some((node) => /variant=row/.test(node.name))) {
  toVariant(group)
  for (const size of ["md", "sm", "lg"]) {
    const source = group.children.find((node) => node.name === join({ size, labelPosition: "end", variant: "plain" }))
    const row = source.clone()
    group.appendChild(row)
    row.name = join({ size, labelPosition: "end", variant: "row" })
    row.setBoundVariable("itemSpacing", variable("dimension/gap/4"))
    const from = source.findAllWithCriteria({ types: ["INSTANCE"] })
    const to = row.findAllWithCriteria({ types: ["INSTANCE"] })
    for (let i = 0; i < to.length; i++) {
      const main = await to[i].getMainComponentAsync()
      to[i].swapComponent(item.children.find((node) => node.name === join({ ...parse(main.name), size, variant: "row" })))
      to[i].layoutSizingHorizontal = "FILL"
      to[i].setProperties(
        Object.fromEntries(Object.entries(from[i].componentProperties).filter(([, v]) => v.type === "TEXT").map(([k, v]) => [k, v.value])),
      )
    }
  }
}
// Mise d'aplomb des variantes. Un clone perd le lien entre ses textes et les props du set : chaque
// variante `row` le retrouve. Chaque variante `labelPosition=end` a sa jumelle `start`, dans tous
// les états (le contrôle passe après le texte, et se cale au bord quand le choix prend toute la
// largeur). Dans un groupe Radio `start`, chaque choix est une variante `start`, et les groupes
// `row` existent aussi en `start`.
const key = (set, name) => {
  const found = Object.keys(set.componentPropertyDefinitions).find((k) => k.split("#")[0] === name)
  if (!found) throw new Error("Prop absente : " + name)
  return found
}
const relink = (set, node) => {
  const text = (name) => node.findOne((n) => n.type === "TEXT" && n.name === name)
  node.children.find((n) => n.name === "text").componentPropertyReferences = { visible: key(set, "showLabel") }
  text("label").componentPropertyReferences = { characters: key(set, "label") }
  text("description").componentPropertyReferences = {
    visible: key(set, "showDescription"),
    characters: key(set, "description"),
  }
  text("count").componentPropertyReferences = { visible: key(set, "showCount"), characters: key(set, "count") }
}
const square = async (set) => {
  for (const node of set.children) if (parse(node.name).variant === "row") relink(set, node)
  const names = new Set(set.children.map((node) => node.name))
  for (const node of [...set.children]) {
    const o = parse(node.name)
    const twin = join({ ...o, labelPosition: "start" })
    if (o.labelPosition !== "end" || names.has(twin)) continue
    const start = node.clone()
    set.appendChild(start)
    start.name = twin
    start.appendChild(start.children.find((n) => n.name === "control"))
    relink(set, start)
  }
  // Calé au bord, le contrôle perd l'espacement du cadre : le bloc de texte le reprend en retrait.
  for (const node of set.children) {
    if (parse(node.name).labelPosition !== "start") continue
    node.primaryAxisAlignItems = "SPACE_BETWEEN"
    const gap = node.boundVariables?.itemSpacing
    const text = node.children.find((n) => n.name === "text")
    if (gap) text.setBoundVariable("paddingRight", await figma.variables.getVariableByIdAsync(gap.id))
  }
}
if (boxes) await square(boxes)
if (item) await square(item)
if (group && item) {
  const main = (name) => item.children.find((node) => node.name === name)
  const texts = (node) =>
    Object.fromEntries(Object.entries(node.componentProperties).filter(([, v]) => v.type === "TEXT").map(([k, v]) => [k, v.value]))
  for (const size of ["md", "sm", "lg"]) {
    const name = join({ size, labelPosition: "start", variant: "row" })
    if (group.children.some((node) => node.name === name)) continue
    const start = group.children.find((node) => node.name === join({ size, labelPosition: "end", variant: "row" })).clone()
    group.appendChild(start)
    start.name = name
  }
  for (const node of group.children) {
    const o = parse(node.name)
    for (const choice of node.children.filter((n) => n.type === "INSTANCE")) {
      const from = parse((await choice.getMainComponentAsync()).name)
      if (from.labelPosition === o.labelPosition) continue
      const keep = texts(choice)
      choice.swapComponent(main(join({ ...from, labelPosition: o.labelPosition })))
      choice.setProperties(keep)
      choice.layoutSizingHorizontal = "FILL"
    }
  }
}
if (boxes) out.checkbox = read(boxes)
if (group && item) out.radio = { ...read(group), atoms: { ".radio_item": read(item) } }
return JSON.stringify(out)
