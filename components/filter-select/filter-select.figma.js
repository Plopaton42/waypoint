// Construit le component set FilterSelect et son atome .filter_select_option depuis le contrat,
// puis les range sur leur page, dans une section à la convention du fichier. Le filtre est né en
// code : ce script le crée dans Figma s'il n'existe pas, et ne touche à rien s'il existe déjà. Les
// essais des pages « 🚧 filters » et « Badge » restent en place.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), sur une BRANCHE du fichier
// « Roadtrip - Components », après badge.figma.js. Il renvoie l'instantané à enregistrer dans
// filter-select.figma.json.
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
const SIZES = ["sm", "md", "lg"]
const bySize = (prefix, values) => Object.fromEntries(SIZES.map((size, i) => [`${prefix}/${size}`, values[i]]))

// 1. Tokens de composant filter-select/*, alias vers Semantic. Créés s'ils manquent.
const T = "filter-select/"
const C = T + "[control]/"
const COLORS = {
  "(trigger)/default/surface": "scene/default/surface",
  "(trigger)/default/border": "scene/default/border",
  "(trigger)/default/on-surface": "scene/default/on-surface-subtle",
  "(trigger)/hover/surface": "scene/ambient/surface-alt",
  "(trigger)/hover/border": "scene/ambient/border",
  "(trigger)/selected/surface": "action/secondary/surface",
  "(trigger)/selected/border": "action/secondary/border",
  "(trigger)/selected/on-surface": "action/secondary/on-surface",
  "(trigger)/selected/hover/surface": "action/secondary/surface-hover",
  "(trigger)/disabled/surface": "scene/default/surface-disabled",
  "(trigger)/disabled/border": "scene/default/border-disabled",
  "(trigger)/disabled/on-surface": "scene/default/on-surface-disabled",
  "(chevron)/active/surface": "scene/ambient/surface-strong",
  "(chevron)/selected/active/surface": "action/secondary/surface",
  "(counter)/surface": "action/secondary/surface-hover",
  "(counter)/hover/surface": "action/secondary/surface",
  "(counter)/on-surface": "action/secondary/on-surface",
  "(panel)/surface": "scene/default/surface",
  "(panel)/border": "scene/default/border",
  "(header)/border": "scene/ambient/border",
  "(header)/on-surface": "scene/default/on-surface-subtle",
  "(option)/default/on-surface": "scene/default/on-surface-subtle",
  "(option)/hover/surface": "scene/ambient/surface-alt",
  "(option)/selected/surface": "action/secondary/surface",
  "(option)/selected/on-surface": "action/secondary/on-surface",
  "(option)/disabled/on-surface": "scene/default/on-surface-disabled",
  "(option)/count/on-surface": "scene/default/on-surface-subtle",
  "(mark)/default/surface": "scene/default/surface",
  "(mark)/default/border": "scene/default/border-strong",
  "(mark)/hover/border": "action/primary/surface",
  "(mark)/selected/surface": "action/primary/surface",
  "(mark)/selected/hover/surface": "action/primary/surface-hover",
  "(mark)/selected/on-surface": "action/primary/on-surface",
  "(mark)/disabled/border": "scene/default/border-disabled",
}
const DIMENSIONS = {
  ...bySize("height/(trigger)", ["height/content/h-28", "height/content/h-36", "height/content/h-44"]),
  ...bySize("padding/(trigger)/px", ["padding-x/8", "padding-x/10", "padding-x/12"]),
  ...bySize("padding/(trigger)/pe", ["padding-x/4", "padding-x/6", "padding-x/8"]),
  "gap/(trigger)": "gap/6",
  "radius/(trigger)": "radius/8",
  "border-width": "stroke/1",
  ...bySize("size/(icon)", ["icon-size/16", "icon-size/20", "icon-size/24"]),
  ...bySize("size/(chevron)", ["icon-size/20", "icon-size/24", "icon-size/28"]),
  "radius/(chevron)": "radius/4",
  "padding/(counter)/px": "padding-x/4",
  "gap/(panel)": "gap/4",
  "radius/(panel)": "radius/12",
  "padding/(header)/px": "padding-x/12",
  "padding/(header)/pe": "padding-x/8",
  "padding/(header)/py": "padding-y/8",
  "gap/(header)": "gap/8",
  "size/(close)": "icon-size/24",
  "padding/(list)/px": "padding-x/8",
  "padding/(list)/py": "padding-y/4",
  "padding/(list)/edge": "padding-y/8",
  "gap/(list)": "gap/4",
  ...bySize("height/(option)", ["height/content/h-32", "height/content/h-36", "height/content/h-44"]),
  "padding/(option)/px": "padding-x/8",
  "gap/(option)": "gap/10",
  "radius/(option)": "radius/6",
  ...bySize("size/(mark)", ["icon-size/16", "icon-size/16", "icon-size/20"]),
  "radius/(mark)": "radius/4",
  "padding/(footer)/px": "padding-x/8",
  "padding/(footer)/pt": "padding-y/4",
  "padding/(footer)/pb": "padding-y/8",
  "gap/(footer)": "gap/8",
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
// La largeur minimale du panneau, 280 px, n'a pas de primitive : valeur propre, à valider.
create(C + "min-width/(panel)", "FLOAT", 280)

// 2. La page du composant : créée à côté des essais, qui restent où ils sont.
let page = figma.root.children.find((p) => p.name === "filter select")
if (!page) {
  page = figma.createPage()
  page.name = "filter select"
  const after = figma.root.children.findIndex((p) => p.name === "🚧 filters")
  if (after >= 0) figma.root.insertChild(after + 1, page)
  count("page")
}
await figma.setCurrentPageAsync(page)

const paint = (name) =>
  figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", variable(name))
const fill = (name) => [paint(T + name)]
const dim = (node, field, name) => node.setBoundVariable(field, variable(C + name))
const radius = (node, name) => {
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
    node.setBoundVariable(corner, variable(name))
}
const textStyles = await figma.getLocalTextStylesAsync()
const effectStyles = await figma.getLocalEffectStylesAsync()
const effect = (name) => effectStyles.find((style) => style.name === name).id
const STYLE = {
  label: { sm: "body/500/body-small", md: "body/500/body-small", lg: "body/500/body-medium" },
  strong: { sm: "body/700/body-small", md: "body/700/body-small", lg: "body/700/body-medium" },
  counter: { sm: "caption/700/caption-medium", md: "body/700/body-small", lg: "body/700/body-medium" },
  count: { sm: "caption/400/caption-medium", md: "caption/400/caption-medium", lg: "caption/400/caption-medium" },
}
for (const style of textStyles.filter((s) => /^(body|caption)\//.test(s.name))) await figma.loadFontAsync(style.fontName)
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
  node.counterAxisAlignItems = "CENTER"
  return node
}
// Une case de taille fixe, contenu centré : le chevron, la croix, la case à cocher.
const box = (name, token, px) => {
  const node = frame(name, "HORIZONTAL")
  node.primaryAxisAlignItems = "CENTER"
  node.primaryAxisSizingMode = "FIXED"
  node.counterAxisSizingMode = "FIXED"
  node.resize(px, px)
  dim(node, "width", token)
  dim(node, "height", token)
  return node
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
// Les icônes viennent de la librairie d'icônes du fichier : un set par icône, une variante par taille.
const iconSet = async (key) => (await figma.importComponentByKeyAsync(key)).parent
const ICONS = {
  chevron: await iconSet("a473f3f7735a96f954ee34216a7851997f42a3ab"),
  up: await iconSet("7385d386ddb6d32911caa08318a33c6394c79660"),
  close: await iconSet("1ac6c8d20c0203719339ab4414b93123807107bd"),
  placeholder: await iconSet("ba28c7e1219a43d5e48b54d3c3db1992cced9359"),
}
const GLYPH = { sm: 16, md: 20, lg: 24 }
const icon = (kind, px, color, name) => {
  const instance = ICONS[kind].children.find((c) => Math.round(c.width) === px).createInstance()
  instance.name = name
  for (const vector of instance.findAll((n) => n.type === "VECTOR")) vector.strokes = fill(color)
  return instance
}

let section = page.findOne((n) => n.type === "SECTION" && n.name === "filter select component")
let atom = page.findOne((n) => n.type === "COMPONENT_SET" && n.name === ".filter_select_option")
let set = page.findOne((n) => n.type === "COMPONENT_SET" && n.name === "FilterSelect")
const keyOf = (node, name) =>
  Object.keys(node.componentPropertyDefinitions).find((key) => key.split("#")[0] === name)

// 3. L'atome .filter_select_option : un choix du panneau. Rond en choix unique, carré en multiple.
if (!atom) {
  const variants = []
  for (const size of SIZES)
    for (const state of ["default", "hover", "focus", "disabled"])
      for (const selected of state === "disabled" ? [false] : [false, true])
        for (const multiple of [false, true]) {
          const option = figma.createComponent()
          option.name = `size=${size}, state=${state}, selected=${selected}, multiple=${multiple}`
          option.layoutMode = "HORIZONTAL"
          option.counterAxisAlignItems = "CENTER"
          option.primaryAxisSizingMode = "FIXED"
          option.counterAxisSizingMode = "FIXED"
          option.resize(262, 32)
          // Le contour de focus ne décale pas le contenu.
          option.strokesIncludedInLayout = false
          dim(option, "height", `height/(option)/${size}`)
          dim(option, "itemSpacing", "gap/(option)")
          dim(option, "paddingLeft", "padding/(option)/px")
          dim(option, "paddingRight", "padding/(option)/px")
          radius(option, C + "radius/(option)")
          option.fills = selected
            ? fill("(option)/selected/surface")
            : state === "hover"
              ? fill("(option)/hover/surface")
              : []
          if (state === "focus") {
            // L'anneau de focus d'un choix se trace à l'intérieur de la ligne.
            option.strokes = [paint("color/focus/ring")]
            option.strokeAlign = "INSIDE"
            option.setBoundVariable("strokeWeight", variable("dimension/stroke/2"))
          }
          const mark = box("mark", `size/(mark)/${size}`, size === "lg" ? 20 : 16)
          radius(mark, multiple ? C + "radius/(mark)" : "dimension/radius/full")
          const hover = state === "hover"
          mark.fills = fill(
            selected ? `(mark)/selected/${hover ? "hover/" : ""}surface` : "(mark)/default/surface",
          )
          mark.strokes = fill(
            state === "disabled"
              ? "(mark)/disabled/border"
              : selected
                ? `(mark)/selected/${hover ? "hover/" : ""}surface`
                : hover
                  ? "(mark)/hover/border"
                  : "(mark)/default/border",
          )
          mark.strokeAlign = "INSIDE"
          dim(mark, "strokeWeight", "border-width")
          if (selected) {
            const k = (size === "lg" ? 16 : 12) / 12
            const check = figma.createVector()
            check.vectorPaths = [
              { windingRule: "NONE", data: `M ${10 * k} ${3 * k} L ${4.5 * k} ${8.5 * k} L ${2 * k} ${6 * k}` },
            ]
            check.name = "check"
            check.strokes = fill("(mark)/selected/on-surface")
            check.strokeCap = "ROUND"
            check.strokeJoin = "ROUND"
            check.setBoundVariable("strokeWeight", variable(size === "lg" ? "dimension/stroke/2" : "dimension/stroke/1_5"))
            mark.appendChild(check)
          }
          option.appendChild(mark)
          const text = await label(
            "BT flotte OK",
            (selected ? STYLE.strong : STYLE.label)[size],
            state === "disabled"
              ? "(option)/disabled/on-surface"
              : selected
                ? "(option)/selected/on-surface"
                : "(option)/default/on-surface",
            "label",
          )
          option.appendChild(text)
          text.layoutSizingHorizontal = "FILL"
          option.appendChild(
            await label(
              "8",
              STYLE.count[size],
              state === "disabled" ? "(option)/disabled/on-surface" : "(option)/count/on-surface",
              "count",
            ),
          )
          variants.push(option)
        }
  atom = figma.combineAsVariants(variants, page)
  dress(atom, ".filter_select_option", 4 * 262 + 3 * 24 + 48 + 8)
  atom.description = "Un choix du panneau d'un filtre : rond en choix unique, carré en choix multiple. Atome privé de FilterSelect."
  const labelKey = atom.addComponentProperty("label", "TEXT", "BT flotte OK")
  const showKey = atom.addComponentProperty("showCount", "BOOLEAN", true)
  const countKey = atom.addComponentProperty("count", "TEXT", "8")
  for (const option of atom.children) {
    option.findOne((n) => n.name === "label").componentPropertyReferences = { characters: labelKey }
    option.findOne((n) => n.name === "count").componentPropertyReferences = { characters: countKey, visible: showKey }
  }
  count("atom")
}

// 4. Le component set FilterSelect : la puce, fermée dans chaque état, puis ouverte sur son panneau
// (`state=active`) en choix unique et en choix multiple.
if (!set) {
  const badgePage = figma.root.children.find((p) => p.name === "badge")
  await badgePage?.loadAsync()
  const badges = badgePage?.findOne((n) => n.type === "COMPONENT_SET" && n.name === "Badge")
  if (!badges) throw new Error("Le set Badge manque : exécuter badge.figma.js d'abord")
  const buttons = await figma.getNodeByIdAsync("17187:1090")
  const BADGE = { sm: "md", md: "lg", lg: "xl" }
  const ITEMS = [
    ["Demande non envoyée", "3"],
    ["En attente d'accord", "3"],
    ["BT flotte OK", "8"],
    ["BT flotte refusé", "5"],
  ]
  const optionOf = (size, selected, multiple) =>
    atom.children.find(
      (o) => o.name === `size=${size}, state=default, selected=${selected}, multiple=${multiple}`,
    )
  const variants = []
  const combos = []
  for (const size of SIZES)
    for (const state of ["default", "hover", "focus", "disabled"])
      for (const selected of state === "disabled" ? [false] : [false, true])
        combos.push({ size, state, selected, multiple: false })
  // Les puces ouvertes se rangent après les fermées.
  for (const size of SIZES)
    for (const multiple of [false, true]) combos.push({ size, state: "active", selected: false, multiple })
  for (const { size, state, selected, multiple } of combos) {
    const root = figma.createComponent()
    root.name = `size=${size}, state=${state}, selected=${selected}, multiple=${multiple}`
    root.layoutMode = "VERTICAL"
    root.primaryAxisSizingMode = "AUTO"
    root.counterAxisSizingMode = "AUTO"
    root.fills = []
    root.clipsContent = false
    dim(root, "itemSpacing", "gap/(panel)")

    const lit = state === "hover" || state === "active"
    const kind = state === "disabled" ? "disabled" : selected ? "selected" : "default"
    const on = `(trigger)/${kind}/on-surface`
    const trigger = frame("trigger", "HORIZONTAL")
    root.appendChild(trigger)
    trigger.counterAxisSizingMode = "FIXED"
    trigger.resize(80, 28)
    trigger.primaryAxisSizingMode = "AUTO"
    dim(trigger, "height", `height/(trigger)/${size}`)
    dim(trigger, "itemSpacing", "gap/(trigger)")
    dim(trigger, "paddingLeft", `padding/(trigger)/px/${size}`)
    dim(trigger, "paddingRight", `padding/(trigger)/pe/${size}`)
    radius(trigger, C + "radius/(trigger)")
    trigger.fills = fill(
      kind === "disabled"
        ? "(trigger)/disabled/surface"
        : kind === "selected"
          ? `(trigger)/selected/${lit ? "hover/" : ""}surface`
          : `(trigger)/${lit ? "hover" : "default"}/surface`,
    )
    trigger.strokes = fill(
      kind === "default" ? `(trigger)/${lit ? "hover" : "default"}/border` : `(trigger)/${kind}/border`,
    )
    trigger.strokeAlign = "INSIDE"
    trigger.strokesIncludedInLayout = true
    dim(trigger, "strokeWeight", "border-width")
    if (state === "focus") await trigger.setEffectStyleIdAsync(effect("focus/md"))

    trigger.appendChild(icon("placeholder", GLYPH[size], on, "icon"))
    trigger.appendChild(await label("Statut", STYLE.label[size], on, "label"))
    // Le compteur des choix cochés, en choix multiple.
    const counter = frame("counter", "HORIZONTAL")
    counter.primaryAxisAlignItems = "CENTER"
    counter.counterAxisSizingMode = "FIXED"
    counter.resize(20, 20)
    counter.primaryAxisSizingMode = "AUTO"
    dim(counter, "minWidth", `size/(chevron)/${size}`)
    dim(counter, "height", `size/(chevron)/${size}`)
    dim(counter, "paddingLeft", "padding/(counter)/px")
    dim(counter, "paddingRight", "padding/(counter)/px")
    radius(counter, C + "radius/(chevron)")
    counter.fills = fill(selected && lit ? "(counter)/hover/surface" : "(counter)/surface")
    counter.appendChild(await label("2", STYLE.counter[size], "(counter)/on-surface", "count"))
    trigger.appendChild(counter)
    const badge = badges.children
      .find((b) => b.name === `intent=info, variant=soft, size=${BADGE[size]}`)
      .createInstance()
    badge.name = "badge"
    trigger.appendChild(badge)
    const chevron = box("chevron", `size/(chevron)/${size}`, GLYPH[size] + 4)
    radius(chevron, C + "radius/(chevron)")
    if (state === "active")
      chevron.fills = fill(selected ? "(chevron)/selected/active/surface" : "(chevron)/active/surface")
    chevron.appendChild(icon(state === "active" ? "up" : "chevron", GLYPH[size], on, "glyph"))
    trigger.appendChild(chevron)
    const clear = box("clear", `size/(chevron)/${size}`, GLYPH[size] + 4)
    radius(clear, C + "radius/(chevron)")
    clear.appendChild(icon("close", GLYPH[size], on, "glyph"))
    trigger.appendChild(clear)

    if (state === "active") {
      const panel = frame("panel", "VERTICAL")
      root.appendChild(panel)
      panel.counterAxisSizingMode = "FIXED"
      panel.counterAxisAlignItems = "MIN"
      panel.resize(280, 100)
      panel.primaryAxisSizingMode = "AUTO"
      dim(panel, "width", "min-width/(panel)")
      radius(panel, C + "radius/(panel)")
      panel.fills = fill("(panel)/surface")
      panel.strokes = fill("(panel)/border")
      panel.strokeAlign = "INSIDE"
      panel.strokesIncludedInLayout = true
      dim(panel, "strokeWeight", "border-width")
      await panel.setEffectStyleIdAsync(effect("elevation/md"))

      const header = frame("header", "HORIZONTAL")
      panel.appendChild(header)
      header.layoutSizingHorizontal = "FILL"
      header.primaryAxisAlignItems = "SPACE_BETWEEN"
      dim(header, "itemSpacing", "gap/(header)")
      dim(header, "paddingLeft", "padding/(header)/px")
      dim(header, "paddingRight", "padding/(header)/pe")
      dim(header, "paddingTop", "padding/(header)/py")
      dim(header, "paddingBottom", "padding/(header)/py")
      header.strokes = fill("(header)/border")
      header.strokeAlign = "INSIDE"
      header.strokeTopWeight = header.strokeLeftWeight = header.strokeRightWeight = 0
      dim(header, "strokeBottomWeight", "border-width")
      const title = frame("title", "HORIZONTAL")
      title.setBoundVariable("itemSpacing", variable("dimension/gap/4"))
      title.appendChild(await label("Statut", "body/700/body-small", "(header)/on-surface", "label"))
      title.appendChild(await label("(19)", "body/500/body-small", "(header)/on-surface", "total"))
      header.appendChild(title)
      const close = box("close", "size/(close)", 24)
      radius(close, C + "radius/(chevron)")
      close.appendChild(icon("close", 16, "(header)/on-surface", "glyph"))
      header.appendChild(close)

      const list = frame("list", "VERTICAL")
      panel.appendChild(list)
      list.layoutSizingHorizontal = "FILL"
      dim(list, "itemSpacing", "gap/(list)")
      dim(list, "paddingLeft", "padding/(list)/px")
      dim(list, "paddingRight", "padding/(list)/px")
      dim(list, "paddingTop", "padding/(list)/edge")
      dim(list, "paddingBottom", multiple ? "padding/(list)/py" : "padding/(list)/edge")
      // En choix multiple, les deux premiers choix sont cochés dans le brouillon.
      for (const [index, [text, total]] of ITEMS.entries()) {
        const option = optionOf(size, multiple && index < 2, multiple).createInstance()
        list.appendChild(option)
        option.layoutSizingHorizontal = "FILL"
        option.setProperties({ [keyOf(atom, "label")]: text, [keyOf(atom, "count")]: total })
      }
      if (multiple) {
        const footer = frame("footer", "HORIZONTAL")
        panel.appendChild(footer)
        footer.layoutSizingHorizontal = "FILL"
        footer.primaryAxisAlignItems = "SPACE_BETWEEN"
        dim(footer, "itemSpacing", "gap/(footer)")
        dim(footer, "paddingLeft", "padding/(footer)/px")
        dim(footer, "paddingRight", "padding/(footer)/px")
        dim(footer, "paddingTop", "padding/(footer)/pt")
        dim(footer, "paddingBottom", "padding/(footer)/pb")
        for (const [variant, text] of [
          ["ghost", "Réinitialiser"],
          ["primary", "Appliquer"],
        ]) {
          const button = buttons.children
            .find(
              (b) =>
                b.name ===
                `intent=default, variant=${variant}, size=${size === "lg" ? "md" : "sm"}, state=default, iconOnly=false`,
            )
            .createInstance()
          button.name = variant === "ghost" ? "reset" : "apply"
          footer.appendChild(button)
          button.setProperties({ [keyOf(buttons, "label")]: text, [keyOf(buttons, "leadingIcon")]: false })
        }
      }
    }
    variants.push(root)
  }
  set = figma.combineAsVariants(variants, page)
  dress(set, "FilterSelect", 4 * 280 + 3 * 24 + 48 + 8)
  set.description =
    "Filtre une liste sur un critère : une puce qui ouvre un panneau de choix, unique ou multiple, ou qui s'allume seule quand il n'y a qu'un choix."
  const placeholder = ICONS.placeholder.children.find((c) => Math.round(c.width) === 16)
  const keys = {
    label: set.addComponentProperty("label", "TEXT", "Statut"),
    leadingIcon: set.addComponentProperty("leadingIcon", "BOOLEAN", false),
    iconSwap: set.addComponentProperty("iconSwap", "INSTANCE_SWAP", placeholder.id),
    showCount: set.addComponentProperty("showCount", "BOOLEAN", false),
    showBadge: set.addComponentProperty("showBadge", "BOOLEAN", false),
    showChevron: set.addComponentProperty("showChevron", "BOOLEAN", true),
    dismissible: set.addComponentProperty("dismissible", "BOOLEAN", false),
    showHeader: set.addComponentProperty("showHeader", "BOOLEAN", false),
  }
  for (const root of set.children) {
    const trigger = root.children[0]
    const child = (name) => trigger.children.find((n) => n.name === name)
    child("label").componentPropertyReferences = { characters: keys.label }
    child("icon").componentPropertyReferences = { visible: keys.leadingIcon, mainComponent: keys.iconSwap }
    child("counter").componentPropertyReferences = { visible: keys.showCount }
    child("badge").componentPropertyReferences = { visible: keys.showBadge }
    child("chevron").componentPropertyReferences = { visible: keys.showChevron }
    child("clear").componentPropertyReferences = { visible: keys.dismissible }
    const header = root.findOne((n) => n.name === "header")
    if (header) {
      header.componentPropertyReferences = { visible: keys.showHeader }
      header.findOne((n) => n.name === "label").componentPropertyReferences = { characters: keys.label }
    }
  }
  count("set")
}

// 5. La section, à la convention du fichier : clonée de la page date nav, puis vidée et remplie.
if (!section) {
  const model = await figma.getNodeByIdAsync("21313:37445")
  section = model.clone()
  page.appendChild(section)
  section.name = "filter select component"
  section.x = 0
  section.y = 0
  const containers = section.children.filter((n) => n.type === "FRAME")
  const place = async (container, name, node, description) => {
    container.name = name
    const slot = container.findOne((n) => n.name === "Slot")
    for (const child of [...slot.children]) child.remove()
    slot.appendChild(node)
    // Le conteneur du modèle a une largeur fixe : il s'élargit à son component set.
    const extra = container.width - slot.width + slot.paddingLeft + slot.paddingRight
    if (container.width < node.width + extra) container.resize(node.width + extra, container.height)
    for (const text of container.children[0].findAll((n) => n.type === "TEXT")) {
      for (const font of text.getRangeAllFontNames(0, text.characters.length)) await figma.loadFontAsync(font)
      const old = text.characters
      if (/^\.+$/.test(old.trim())) text.characters = description
      else if (old.length > 2 && /^[❖◇] /.test(old)) {
        text.insertCharacters(old.length, name, "BEFORE")
        text.deleteCharacters(2, old.length)
      }
    }
  }
  await place(
    containers[0],
    "filter select",
    set,
    "Filtre une liste sur un critère : une puce qui ouvre un panneau de choix, unique ou multiple.",
  )
  await place(containers[1], ".filter_select_option", atom, "Un choix du panneau : rond en choix unique, carré en choix multiple.")
  containers[1].x = containers[0].x + containers[0].width + 57
  section.resizeWithoutConstraints(
    Math.max(...section.children.map((child) => child.x + child.width)) + 67,
    Math.max(...section.children.map((child) => child.y + child.height)) + 72,
  )
  count("section")
}

return JSON.stringify({
  report,
  pageId: page.id,
  sectionId: section.id,
  snapshot: { ...read(set), atoms: { [atom.name]: read(atom) } },
})
