// Aligne le component set Button de « Roadtrip - Components » sur son contrat.
// À exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`), toujours sur une BRANCHE
// du fichier, jamais sur le fichier principal. Le script est idempotent : relancé sur un set
// déjà conforme, il ne modifie rien. Il renvoie le détail de chaque correction et l'instantané
// des props à enregistrer dans button.figma.json.
/* global figma */
/* eslint-disable no-undef */
const PAGE = "17166:7582"
const SET = "17187:1090"
const DRY_RUN = false

const page = await figma.getNodeByIdAsync(PAGE)
if (!page || page.type !== "PAGE") return { error: "page button introuvable" }
await figma.setCurrentPageAsync(page)
const set = await figma.getNodeByIdAsync(SET)
if (!set || set.type !== "COMPONENT_SET") return { error: "component set Button introuvable" }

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
const focusStyle = (await figma.getLocalEffectStylesAsync()).find((s) => s.name === "focus/lg")
if (!focusStyle) return { error: "style focus/lg introuvable" }
const bound = (node, field) => {
  const alias = node.boundVariables?.[field]
  return alias && !Array.isArray(alias) ? nameOf[alias.id] : undefined
}
const parse = (name) => Object.fromEntries(name.split(", ").map((part) => part.split("=")))

const report = { radius: 0, minHeight: 0, onSurface: 0, focus: 0, iconOnlyPadding: 0 }
const touched = new Set()
for (const variant of set.children) {
  if (variant.type !== "COMPONENT") continue
  const p = parse(variant.name)
  const control = (property) => variable(`button/[control]/${property}`)

  // 1. L'intent alternative a la forme pilule : le rayon est lié à radius/rounded.
  const radius = p.intent === "alternative" ? "radius/rounded" : `radius/${p.size}`
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) {
    if (bound(variant, corner) === `button/[control]/${radius}`) continue
    if (!DRY_RUN) variant.setBoundVariable(corner, control(radius))
    report.radius++
    touched.add(variant.id)
  }

  // 2. La hauteur minimale est liée à min-height/{taille}.
  if (p.iconOnly === "false" && !bound(variant, "minHeight")) {
    if (!DRY_RUN) variant.setBoundVariable("minHeight", control(`min-height/${p.size}`))
    report.minHeight++
    touched.add(variant.id)
  }

  // 3. destructive / primary utilise son propre on-surface, pas celui de inverted.
  if (p.intent === "destructive" && p.variant === "primary") {
    const target = variable("button/destructive/primary/on-surface")
    for (const node of [variant, ...variant.findAll(() => true)]) {
      for (const field of ["fills", "strokes"]) {
        if (!(field in node) || !Array.isArray(node[field])) continue
        const paints = node[field]
        if (!paints.some((paint) => nameOf[paint.boundVariables?.color?.id] === "button/inverted/on-surface"))
          continue
        if (!DRY_RUN)
          node[field] = paints.map((paint) =>
            nameOf[paint.boundVariables?.color?.id] === "button/inverted/on-surface"
              ? figma.variables.setBoundVariableForPaint(paint, "color", target)
              : paint,
          )
        report.onSurface++
        touched.add(variant.id)
      }
    }
  }

  // 4. L'état focus porte toujours l'anneau de focus.
  if (p.state === "focus" && variant.effectStyleId !== focusStyle.id) {
    if (!DRY_RUN) await variant.setEffectStyleIdAsync(focusStyle.id)
    report.focus++
    touched.add(variant.id)
  }

  // 5. En iconOnly, le padding horizontal est lié à padding/icon-only/px, pas à padding/default/py.
  if (p.iconOnly === "true") {
    for (const side of ["paddingLeft", "paddingRight"]) {
      if (bound(variant, side) === `button/[control]/padding/icon-only/px/${p.size}`) continue
      if (!DRY_RUN) variant.setBoundVariable(side, control(`padding/icon-only/px/${p.size}`))
      report.iconOnlyPadding++
      touched.add(variant.id)
    }
  }
}

const props = Object.entries(set.componentPropertyDefinitions).map(([name, definition]) => ({
  name: name.split("#")[0],
  type: definition.type,
  values: definition.variantOptions,
  default: definition.type === "INSTANCE_SWAP" ? undefined : definition.defaultValue,
}))
const combinations = [
  ...new Set(
    set.children.map((variant) => {
      const p = parse(variant.name)
      return `${p.intent}/${p.variant}`
    }),
  ),
].sort()
return JSON.stringify({
  dryRun: DRY_RUN,
  report,
  variantsTouched: touched.size,
  snapshot: { nodeId: set.id, variants: set.children.length, combinations, props },
})
