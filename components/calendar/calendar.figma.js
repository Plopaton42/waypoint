// Construit le component set Calendar et son atome .calendar_cell depuis le contrat, puis les
// range dans une section à la convention du fichier. Le calendrier est né en code : ce script
// le crée dans Figma s'il n'existe pas, et ne touche à rien s'il existe déjà.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components ». Il renvoie l'instantané à enregistrer dans calendar.figma.json.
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

const page = await figma.getNodeByIdAsync("17731:1549")
await figma.setCurrentPageAsync(page)

// 1. Tokens de composant calendar/*, alias vers Semantic. Créés s'ils manquent, et ré-aliasés
// quand leur cible n'est plus celle de cette table.
const TOKENS = {
  colors: {
    "calendar/default/surface": "color/scene/default/surface",
    "calendar/default/border": "color/scene/default/border",
    "calendar/(weekday)/on-surface": "color/scene/default/on-surface-extra-subtle",
    "calendar/(cell)/default/on-surface": "color/scene/default/on-surface",
    "calendar/(cell)/hover/surface": "color/scene/ambient/surface-alt",
    "calendar/(cell)/outside/on-surface": "color/scene/ambient/on-surface-extra-subtle",
    "calendar/(cell)/in-range/surface": "color/action/secondary/surface",
    "calendar/(cell)/in-range/hover/surface": "color/action/secondary/surface-hover",
    "calendar/(cell)/in-range/on-surface": "color/action/secondary/on-surface",
    "calendar/(cell)/selected/surface": "color/action/primary/surface",
    "calendar/(cell)/selected/hover/surface": "color/action/primary/surface-hover",
    "calendar/(cell)/selected/on-surface": "color/action/primary/on-surface",
    "calendar/(cell)/disabled/surface": "color/scene/default/surface-inverse",
    "calendar/(cell)/disabled/on-surface": "color/scene/default/on-surface-disabled",
    "calendar/(cell)/today/surface": "color/action/primary/surface",
  },
  dimensions: {
    "calendar/[control]/padding/px/md": "dimension/padding-x/24",
    "calendar/[control]/padding/py/md": "dimension/padding-y/24",
    "calendar/[control]/padding/px/sm": "dimension/padding-x/16",
    "calendar/[control]/padding/py/sm": "dimension/padding-y/16",
    "calendar/[control]/gap/default/md": "dimension/gap/8",
    "calendar/[control]/gap/default/sm": "dimension/gap/4",
    "calendar/[control]/gap/(grid)/md": "dimension/gap/4",
    "calendar/[control]/gap/(grid)/sm": "dimension/gap/2",
    "calendar/[control]/gap/(period)": "dimension/gap/8",
    "calendar/[control]/radius/default": "dimension/radius/24",
    "calendar/[control]/radius/(cell)": "dimension/radius/8",
    "calendar/[control]/border-width": "dimension/stroke/1",
    "calendar/[control]/size/(cell)": "dimension/height/content/h-32",
    "calendar/[control]/height/(period)": "dimension/height/content/h-40",
  },
}
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find(
  (c) => c.name === "Components",
)
// Les espacements dépendent de la taille depuis l'ajout de `size=sm` : l'ancien nom devient le md.
for (const [from, to] of [
  ["calendar/[control]/gap/default", "calendar/[control]/gap/default/md"],
  ["calendar/[control]/gap/(grid)", "calendar/[control]/gap/(grid)/md"],
]) {
  if (!byName[from] || byName[to]) continue
  byName[from].name = to
  byName[to] = byName[from]
  nameOf[byName[to].id] = to
  delete byName[from]
  count("tokensRenamed")
}
for (const [type, table] of [
  ["COLOR", TOKENS.colors],
  ["FLOAT", TOKENS.dimensions],
]) {
  for (const [name, target] of Object.entries(table)) {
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
    byName[name] = created
    nameOf[created.id] = name
    count("tokens")
  }
}

// Largeur d'une grille de mois ou d'années : celle de sept jours, espacement compris.
const GRID_GAP = { md: 4, sm: 2 }
const paint = (name) =>
  figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", variable(name))
const radius = (node, name) => {
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
    node.setBoundVariable(corner, variable(name))
}
const textStyles = await figma.getLocalTextStylesAsync()
const effectStyles = await figma.getLocalEffectStylesAsync()
const textStyle = (name) => textStyles.find((style) => style.name === name)
for (const style of textStyles.filter((s) => s.name.startsWith("body/"))) await figma.loadFontAsync(style.fontName)
const label = async (characters, style, color) => {
  const node = figma.createText()
  await node.setTextStyleIdAsync(textStyle(style).id)
  node.characters = characters
  node.fills = [paint(color)]
  return node
}
const frame = (name, direction, gap) => {
  const node = figma.createFrame()
  node.name = name
  node.fills = []
  node.layoutMode = direction
  node.primaryAxisSizingMode = "AUTO"
  node.counterAxisSizingMode = "AUTO"
  if (gap) node.setBoundVariable("itemSpacing", variable(gap))
  return node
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

let section = page.findOne((n) => n.type === "SECTION" && n.name === "calendar component")
let atom = section?.findOne((n) => n.type === "COMPONENT_SET" && n.name === ".calendar_cell")
let set = section?.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Calendar")

// 2. L'atome .calendar_cell : une date. Une variante par état et par rôle dans la sélection.
if (!atom) {
  const ROLES = [
    { selected: false, inRange: false, outside: false },
    { selected: false, inRange: false, outside: true },
    { selected: false, inRange: true, outside: false },
    { selected: true, inRange: false, outside: false },
  ]
  const variants = []
  for (const state of ["default", "hover", "focus", "disabled"]) {
    for (const role of state === "disabled" ? ROLES.slice(0, 1) : ROLES) {
      const cell = figma.createComponent()
      cell.name = `state=${state}, selected=${role.selected}, inRange=${role.inRange}, outside=${role.outside}`
      cell.layoutMode = "HORIZONTAL"
      cell.primaryAxisAlignItems = "CENTER"
      cell.counterAxisAlignItems = "CENTER"
      cell.primaryAxisSizingMode = "FIXED"
      cell.counterAxisSizingMode = "FIXED"
      cell.resize(32, 32)
      cell.setBoundVariable("width", variable("calendar/[control]/size/(cell)"))
      cell.setBoundVariable("height", variable("calendar/[control]/size/(cell)"))
      radius(cell, "calendar/[control]/radius/(cell)")
      const family = role.selected ? "selected" : role.inRange ? "in-range" : null
      const surface =
        state === "disabled"
          ? "calendar/(cell)/disabled/surface"
          : family
            ? `calendar/(cell)/${family}/${state === "hover" ? "hover/" : ""}surface`
            : state === "hover"
              ? "calendar/(cell)/hover/surface"
              : null
      cell.fills = surface ? [paint(surface)] : []
      const color =
        state === "disabled"
          ? "calendar/(cell)/disabled/on-surface"
          : family
            ? `calendar/(cell)/${family}/on-surface`
            : role.outside
              ? "calendar/(cell)/outside/on-surface"
              : "calendar/(cell)/default/on-surface"
      const text = await label("15", family ? "body/700/body-medium" : "body/500/body-medium", color)
      text.name = "label"
      cell.appendChild(text)
      const dot = figma.createEllipse()
      dot.name = "today"
      dot.resize(3, 3)
      dot.fills = [paint(role.selected ? "calendar/(cell)/selected/on-surface" : "calendar/(cell)/today/surface")]
      cell.appendChild(dot)
      dot.layoutPositioning = "ABSOLUTE"
      dot.x = 25
      dot.y = 4
      dot.constraints = { horizontal: "MAX", vertical: "MIN" }
      if (state === "focus")
        await cell.setEffectStyleIdAsync(effectStyles.find((style) => style.name === "focus/md").id)
      variants.push(cell)
    }
  }
  atom = figma.combineAsVariants(variants, page)
  dress(atom, ".calendar_cell")
  // Quelques pixels de marge : au pixel près, la dernière variante passe à la ligne.
  atom.resize(4 * 32 + 3 * 24 + 48 + 8, atom.height)
  atom.description = "Une date du calendrier : un jour, un mois ou une année. Atome privé de Calendar."
  const labelKey = atom.addComponentProperty("label", "TEXT", "15")
  const todayKey = atom.addComponentProperty("showToday", "BOOLEAN", false)
  for (const cell of atom.children) {
    cell.findOne((n) => n.name === "label").componentPropertyReferences = { characters: labelKey }
    cell.findOne((n) => n.name === "today").componentPropertyReferences = { visible: todayKey }
  }
  count("atom")
}

// 3. Le component set Calendar : une variante par granularité et par mode de sélection.
if (!set) {
  const cellOf = (role, state = "default") =>
    atom.children.find(
      (cell) =>
        cell.name ===
        `state=${state}, selected=${role === "selected"}, inRange=${role === "in-range"}, outside=${role === "outside"}`,
    )
  const place = (row, text, role, today) => {
    const instance = cellOf(role).createInstance()
    row.appendChild(instance)
    instance.setProperties({ [keyOf(atom, "label")]: text, [keyOf(atom, "showToday")]: Boolean(today) })
    return instance
  }
  const dateNav = (await figma.getNodeByIdAsync("20971:12873")).children.find(
    (variant) => variant.name === "variant=ghost, bordered=false",
  )
  const MONTHS = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."]
  const variants = []
  for (const size of ["md", "sm"])
  for (const granularity of ["day", "month", "year"]) {
    for (const selection of ["single", "range"]) {
      const calendar = figma.createComponent()
      calendar.name = `size=${size}, selection=${selection}, granularity=${granularity}`
      calendar.layoutMode = "VERTICAL"
      calendar.primaryAxisSizingMode = "AUTO"
      calendar.counterAxisSizingMode = "AUTO"
      calendar.setBoundVariable("itemSpacing", variable(`calendar/[control]/gap/default/${size}`))
      for (const side of ["paddingLeft", "paddingRight"])
        calendar.setBoundVariable(side, variable(`calendar/[control]/padding/px/${size}`))
      for (const side of ["paddingTop", "paddingBottom"])
        calendar.setBoundVariable(side, variable(`calendar/[control]/padding/py/${size}`))
      radius(calendar, "calendar/[control]/radius/default")
      // La surface porte l'élévation moyenne du fichier.
      const lift = effectStyles.find((style) => style.name === "elevation/md")
      if (lift) await calendar.setEffectStyleIdAsync(lift.id)
      calendar.fills = [paint("calendar/default/surface")]
      calendar.strokes = [paint("calendar/default/border")]
      calendar.strokeAlign = "INSIDE"
      calendar.setBoundVariable("strokeWeight", variable("calendar/[control]/border-width"))

      // L'en-tête est un date nav en ghost : il fait défiler les mois, les années ou les périodes.
      const header = dateNav.createInstance()
      header.name = "header"
      calendar.appendChild(header)
      header.layoutSizingHorizontal = "FILL"
      const display = header.findOne((n) => n.name === ".day_display")
      display.setProperties({ active: granularity === "year" ? "false" : "true" })
      display.layoutSizingHorizontal = "FILL"
      header
        .findOne((n) => n.name === ".date_type")
        .setProperties({
          granularity: granularity === "day" ? "month" : "year",
          range: granularity === "year" ? "true" : "false",
          numeric: "false",
        })
      if (granularity === "year") {
        const title = header.findOne((n) => n.type === "TEXT")
        await figma.loadFontAsync(title.fontName)
        title.characters = "2016 - 2027"
      }

      const grid = frame("grid", "VERTICAL", granularity === "day" ? `calendar/[control]/gap/(grid)/${size}` : "calendar/[control]/gap/(period)")
      calendar.appendChild(grid)
      if (granularity === "day") {
        const weekdays = frame("weekdays", "HORIZONTAL", `calendar/[control]/gap/(grid)/${size}`)
        for (const day of ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"]) {
          const box = frame("weekday", "HORIZONTAL")
          box.primaryAxisAlignItems = "CENTER"
          box.counterAxisAlignItems = "CENTER"
          box.primaryAxisSizingMode = "FIXED"
          box.counterAxisSizingMode = "FIXED"
          box.resize(32, 32)
          box.setBoundVariable("width", variable("calendar/[control]/size/(cell)"))
          box.setBoundVariable("height", variable("calendar/[control]/size/(cell)"))
          box.appendChild(await label(day, "body/400/body-medium", "calendar/(weekday)/on-surface"))
          weekdays.appendChild(box)
        }
        grid.appendChild(weekdays)
        // Août 2026 : il commence un samedi. Le 13 est aujourd'hui, le 18 est choisi (ou du 9 au 18).
        const days = [27, 28, 29, 30, 31, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2, 3, 4, 5, 6]
        for (let week = 0; week < 6; week++) {
          const row = frame("week", "HORIZONTAL", `calendar/[control]/gap/(grid)/${size}`)
          grid.appendChild(row)
          for (let index = week * 7; index < week * 7 + 7; index++) {
            const inside = index >= 5 && index < 36
            const day = days[index]
            const role = !inside
              ? "outside"
              : selection === "single"
                ? day === 18 ? "selected" : "default"
                : day === 9 || day === 18 ? "selected" : day > 9 && day < 18 ? "in-range" : "default"
            place(row, String(day), role, inside && day === 13)
          }
        }
      } else {
        // Largeur de la grille des jours, hauteur au contenu.
        grid.resize(7 * 32 + 6 * GRID_GAP[size], 10)
        grid.counterAxisSizingMode = "FIXED"
        grid.primaryAxisSizingMode = "AUTO"
        grid.setBoundVariable("paddingTop", variable("dimension/padding-y/8"))
        grid.setBoundVariable("paddingBottom", variable("dimension/padding-y/8"))
        const labels = granularity === "month" ? MONTHS : Array.from({ length: 12 }, (_, i) => String(2016 + i))
        // Août, ou 2026, est choisi ; en période, d'août à octobre, ou de 2025 à 2027.
        const chosen = granularity === "month" ? 7 : 10
        const from = granularity === "month" ? 7 : 9
        const to = granularity === "month" ? 9 : 11
        for (let line = 0; line < 4; line++) {
          const row = frame("row", "HORIZONTAL", "calendar/[control]/gap/(period)")
          grid.appendChild(row)
          row.layoutSizingHorizontal = "FILL"
          for (let index = line * 3; index < line * 3 + 3; index++) {
            const role =
              selection === "single"
                ? index === chosen ? "selected" : "default"
                : index === from || index === to ? "selected" : index > from && index < to ? "in-range" : "default"
            const instance = place(row, labels[index], role, index === chosen)
            instance.layoutSizingHorizontal = "FILL"
            instance.resize(instance.width, 40)
            instance.setBoundVariable("height", variable("calendar/[control]/height/(period)"))
          }
        }
      }
      variants.push(calendar)
    }
  }
  set = figma.combineAsVariants(variants, page)
  dress(set, "Calendar")
  set.resize(4 * 270 + 3 * 24 + 48 + 8, set.height)
  set.description = "Choisit une date ou une période dans une grille : des jours, des mois ou des années."
  count("set")
}

// 3 bis. Alignement des variantes existantes : espacements par taille et élévation de la surface.
const elevation = effectStyles.find((style) => style.name === "elevation/md")
for (const variant of set.children) {
  const size = /size=(\w+)/.exec(variant.name)[1]
  const day = variant.name.includes("granularity=day")
  bind(variant, "itemSpacing", `calendar/[control]/gap/default/${size}`)
  for (const side of ["paddingLeft", "paddingRight"]) bind(variant, side, `calendar/[control]/padding/px/${size}`)
  for (const side of ["paddingTop", "paddingBottom"]) bind(variant, side, `calendar/[control]/padding/py/${size}`)
  const grid = variant.children.find((n) => n.name === "grid")
  if (day) {
    bind(grid, "itemSpacing", `calendar/[control]/gap/(grid)/${size}`)
    for (const row of grid.children) bind(row, "itemSpacing", `calendar/[control]/gap/(grid)/${size}`)
  } else if (Math.round(grid.width) !== 7 * 32 + 6 * GRID_GAP[size]) {
    grid.resize(7 * 32 + 6 * GRID_GAP[size], grid.height)
    count("gridWidth")
  }
  if (elevation && variant.effectStyleId !== elevation.id) {
    await variant.setEffectStyleIdAsync(elevation.id)
    count("elevation")
  }
}

// 4. La section, à la convention du fichier : clonée de la page date nav, puis vidée et remplie.
if (!section) {
  const model = await figma.getNodeByIdAsync("21313:37445")
  section = model.clone()
  page.appendChild(section)
  section.name = "calendar component"
  section.x = 1054
  section.y = -1400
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
  await fill(containers[0], "calendar", set, "Choisit une date ou une période dans une grille : des jours, des mois ou des années.")
  await fill(containers[1], ".calendar_cell", atom, "Une date du calendrier : un jour, un mois ou une année.")
  // La section épouse son contenu.
  containers[1].x = containers[0].x + containers[0].width + 57
  section.resizeWithoutConstraints(
    Math.max(...section.children.map((child) => child.x + child.width)) + 67,
    Math.max(...section.children.map((child) => child.y + child.height)) + 72,
  )
  count("section")
}

return JSON.stringify({ report, sectionId: section.id, snapshot: { ...read(set), atoms: { [atom.name]: read(atom) } } })
