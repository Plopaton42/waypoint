// Écrit le Button dans le fichier Figma labo, à partir des règles du contrat et du CSS.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), en plusieurs appels :
// un appel par lot de PAIRS, puis button.figma-combine.js pour assembler le component set.
// Les variables viennent de la librairie publiée « Roadtrip - Components », importées par nom.
/* global figma */
/* eslint-disable no-undef */
const PAIRS = [["default", "primary"]]
const ROW_START = 0

const SIZES = ["sm", "md", "lg", "xl", "xxl"]
const STATES = ["default", "hover", "active", "focus", "disabled"]
const LIB = {
  components: "8fb9837b0b84a83c1548022be1067db1fa8e0f23",
  semantic: "b0062e181c25dcbdc2727cc9cdcfea1e6fa3019a",
}
const TEXT_STYLES = {
  sm: "b565e359c7e435bf349b497ed7eed59a0777ee33",
  md: "20befb24ec939b7030ffa611535f1a38c0710888",
  lg: "88fd8d3f730f577837eebaad9e98f81788fea274",
  xl: "b348237bb2765d48edd06bcaf3ccf5c0157af241",
  xxl: "a4d0b850839583e6326064205221034910a92433",
}
const EFFECTS = {
  relief: "a67843dcda5a08948c38022bf30a2c372d7f81eb",
  focus: "5c07e6f637a61da6710cfb39403d478e75c3e4b4",
}
const ICON = "ba28c7e1219a43d5e48b54d3c3db1992cced9359"

let page = figma.root.children.find((p) => p.name === "Button")
if (!page) {
  page = figma.createPage()
  page.name = "Button"
}
await figma.setCurrentPageAsync(page)
await figma.loadFontAsync({ family: "DM Sans", style: "Bold" })

const keys = {}
for (const key of Object.values(LIB))
  for (const v of await figma.teamLibrary.getVariablesInLibraryCollectionAsync(key)) keys[v.name] = v.key
const cache = {}
const variable = async (name) => {
  if (!keys[name]) throw new Error("Variable absente de la librairie : " + name)
  return (cache[name] ??= await figma.variables.importVariableByKeyAsync(keys[name]))
}
const solid = async (name) =>
  figma.variables.setBoundVariableForPaint(
    { type: "SOLID", color: { r: 0, g: 0, b: 0 } },
    "color",
    await variable(name),
  )
const relief = {
  type: "GRADIENT_LINEAR",
  gradientTransform: [
    [0, 1, 0],
    [-1, 0, 1],
  ],
  gradientStops: [
    { position: 0, color: { r: 1, g: 1, b: 1, a: 0.12 } },
    { position: 1, color: { r: 1, g: 1, b: 1, a: 0 } },
  ],
}
const textStyles = {}
for (const [size, key] of Object.entries(TEXT_STYLES)) textStyles[size] = await figma.importStyleByKeyAsync(key)
const reliefStyle = await figma.importStyleByKeyAsync(EFFECTS.relief)
const focusStyle = await figma.importStyleByKeyAsync(EFFECTS.focus)
const iconMain = await figma.importComponentByKeyAsync(ICON)

// Préfixe de tokens d'une combinaison intent / variant.
const prefix = (intent, variant) =>
  intent === "default"
    ? `button/${variant}`
    : intent === "alternative" && variant === "tertiary"
      ? "button/alternative/brand"
      : `button/${intent}/${variant}`
const RELIEF = ["default/primary", "default/inverted", "destructive/primary", "alternative/primary"]
const PRESSED_BORDER = {
  "default/secondary": "border-pressed",
  "default/tertiary": "border-pressed",
  "default/ghost": "border-pressed",
  "default/outlined": "border",
  "default/inverted": "border-active",
  "destructive/secondary": "border-active",
  "alternative/secondary": "border-active",
  "alternative/tertiary": "border-active",
}

const created = []
let row = ROW_START
for (const [intent, variant] of PAIRS) {
  const id = `${intent}/${variant}`
  const base = prefix(intent, variant)
  // alternative / primary n'a pas ses propres tokens de survol et de pression.
  const stateBase = id === "alternative/primary" ? "button/primary" : base
  const hasActive = ["default/primary", "destructive/primary", "alternative/primary"].includes(id)
  let column = 0
  for (const size of SIZES) {
    for (const state of STATES) {
      const c = figma.createComponent()
      c.name = `intent=${intent}, variant=${variant}, size=${size}, state=${state}`
      c.layoutMode = "HORIZONTAL"
      c.primaryAxisAlignItems = "CENTER"
      c.counterAxisAlignItems = "CENTER"
      c.primaryAxisSizingMode = "AUTO"
      c.counterAxisSizingMode = "AUTO"
      c.strokesIncludedInLayout = false
      // Sans rognage, Figma n'affiche pas l'étalement des ombres : l'anneau de focus disparaît.
      c.clipsContent = true
      c.x = column * 220
      c.y = row * 100
      column++

      const control = (property) => variable(`button/[control]/${property}`)
      const px = await control(`padding/default/px/${size}`)
      const py = await control(`padding/default/py/${size}`)
      c.setBoundVariable("paddingLeft", px)
      c.setBoundVariable("paddingRight", px)
      c.setBoundVariable("paddingTop", py)
      c.setBoundVariable("paddingBottom", py)
      c.setBoundVariable("itemSpacing", await control(`space-between/${size}`))
      c.setBoundVariable("minHeight", await control(`min-height/${size}`))
      const radius = await control(intent === "alternative" ? "radius/rounded" : `radius/${size}`)
      for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"])
        c.setBoundVariable(corner, radius)

      const disabled = state === "disabled"
      const pressed = state === "active" || state === "focus"
      const surface = disabled
        ? "color/scene/default/surface-disabled"
        : state === "default"
          ? `${base}/surface`
          : state === "hover" || !hasActive
            ? `${stateBase}/surface-hover`
            : `${stateBase}/surface-active`
      c.fills = [await solid(surface)]

      // Contour intérieur : relief dégradé des boutons pleins, ou contour plein à la pression.
      let stroke = null
      let weight = state === "default" ? "style" : "pressed"
      if (disabled) stroke = null
      else if (pressed && PRESSED_BORDER[id]) stroke = await solid(`${base}/${PRESSED_BORDER[id]}`)
      else if (id === "default/outlined") {
        stroke = await solid(`${base}/border`)
        if (state === "default") weight = "default"
      } else if (RELIEF.includes(id)) stroke = relief
      else if (id === "alternative/tertiary" && state === "default") stroke = relief
      c.strokes = stroke ? [stroke] : []
      c.strokeAlign = "INSIDE"
      if (stroke) c.setBoundVariable("strokeWeight", await control(`border-size/${weight}/${size}`))

      if (state === "focus") await c.setEffectStyleIdAsync(focusStyle.id)
      else if (!disabled && RELIEF.includes(id) && !(id === "default/inverted" && state === "active"))
        await c.setEffectStyleIdAsync(reliefStyle.id)

      const onSurface = await solid(
        disabled ? "color/scene/default/on-surface-disabled" : `${base}/on-surface`,
      )
      const icon = async (name) => {
        const instance = iconMain.createInstance()
        instance.name = name
        instance.setProperties({ Size: size })
        for (const node of instance.findAll((n) => "strokes" in n && n.strokes.length > 0))
          node.strokes = [onSurface]
        instance.visible = false
        c.appendChild(instance)
        return instance
      }
      await icon("leading-icon")
      const text = figma.createText()
      text.name = "label"
      text.fontName = { family: "DM Sans", style: "Bold" }
      text.characters = "Label"
      await text.setTextStyleIdAsync(textStyles[size].id)
      text.fills = [onSurface]
      c.appendChild(text)
      await icon("trailing-icon")
      created.push(c.id)
    }
  }
  row++
}
return { page: page.id, created: created.length, first: created[0], last: created.at(-1) }
