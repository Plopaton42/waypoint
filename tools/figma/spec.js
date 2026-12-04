// Relevé de construction d'un composant Figma, à exécuter en lecture seule via le MCP Figma
// (`use_figma`). Il sert à écrire le contrat et le CSS depuis le fichier, pas depuis la mémoire :
// pour la variante de référence, l'arbre complet (layout, dimensions, variables liées, styles) ;
// pour les autres variantes, uniquement ce qui diffère.
// Renseigner NODES (component sets ou composants) et, au besoin, REFERENCE (nom de variante).
/* global figma */
/* eslint-disable no-undef */
const NODES = ["0:0"]
const REFERENCE = ""

const nameOf = {}
for (const v of await figma.variables.getLocalVariablesAsync()) nameOf[v.id] = v.name
const styleName = {}
for (const s of await figma.getLocalTextStylesAsync()) styleName[s.id] = s.name
for (const s of await figma.getLocalEffectStylesAsync()) styleName[s.id] = s.name
const hex = (c) =>
  "#" +
  [c.r, c.g, c.b]
    .map((n) =>
      Math.round(n * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")
const variable = async (id) => {
  if (nameOf[id]) return nameOf[id]
  const v = await figma.variables.getVariableByIdAsync(id)
  return (nameOf[id] = v ? "REMOTE:" + v.name : "?")
}
const paint = async (p) => {
  if (p.visible === false) return null
  if (p.type !== "SOLID") return p.type
  const id = p.boundVariables?.color?.id
  return (
    (id ? await variable(id) : hex(p.color)) +
    (p.opacity < 1 ? `@${Math.round(p.opacity * 100)}` : "")
  )
}

const describe = async (n) => {
  const d = { type: n.type }
  const bv = n.boundVariables || {}
  const bound = async (field) => (bv[field]?.id ? await variable(bv[field].id) : undefined)
  const num = async (field) =>
    (await bound(field)) ??
    (typeof n[field] === "number" ? Math.round(n[field] * 100) / 100 : undefined)
  if ("visible" in n && !n.visible) d.hidden = true
  if ("width" in n) d.size = `${Math.round(n.width)}x${Math.round(n.height)}`
  if (n.layoutMode && n.layoutMode !== "NONE") {
    d.layout = `${n.layoutMode} ${n.primaryAxisAlignItems}/${n.counterAxisAlignItems} ${n.layoutSizingHorizontal}/${n.layoutSizingVertical}`
    d.gap = await num("itemSpacing")
    d.pad = [
      await num("paddingTop"),
      await num("paddingRight"),
      await num("paddingBottom"),
      await num("paddingLeft"),
    ].join(" ")
    for (const f of ["minHeight", "minWidth", "maxWidth"]) if (n[f]) d[f] = await num(f)
  } else if ("layoutSizingHorizontal" in n)
    d.sizing = `${n.layoutSizingHorizontal}/${n.layoutSizingVertical}`
  for (const f of ["width", "height"]) if (bv[f]) d[f] = await bound(f)
  if ("fills" in n && Array.isArray(n.fills)) {
    const fills = (await Promise.all(n.fills.map(paint))).filter(Boolean)
    if (fills.length) d.fill = fills.join(" + ")
  }
  if ("strokes" in n && Array.isArray(n.strokes) && n.strokes.length) {
    const strokes = (await Promise.all(n.strokes.map(paint))).filter(Boolean)
    if (strokes.length)
      d.stroke = `${strokes.join(" + ")} w=${(await bound("strokeWeight")) ?? String(n.strokeWeight)} ${n.strokeAlign}`
  }
  if ("cornerRadius" in n && (n.cornerRadius !== 0 || bv.topLeftRadius))
    d.radius = (await bound("topLeftRadius")) ?? String(n.cornerRadius)
  if ("effects" in n && n.effects.length)
    d.effect = styleName[n.effectStyleId] ?? n.effects.map((e) => e.type).join("+")
  if ("opacity" in n && n.opacity < 1) d.opacity = (await bound("opacity")) ?? n.opacity
  if (n.type === "TEXT") {
    d.text = n.characters.slice(0, 40)
    d.style =
      styleName[n.textStyleId] ??
      `${n.fontName?.family} ${n.fontName?.style} ${String(n.fontSize)}/${JSON.stringify(n.lineHeight)}`
  }
  if (n.type === "INSTANCE") {
    const main = await n.getMainComponentAsync()
    d.instance =
      (main?.parent?.type === "COMPONENT_SET"
        ? main.parent.name + " [" + main.name + "]"
        : main?.name) + (main?.remote ? " (distant)" : "")
  }
  if (n.componentPropertyReferences)
    d.refs = Object.entries(n.componentPropertyReferences)
      .map(([k, v]) => `${k}<-${v.split("#")[0]}`)
      .join(",")
  return d
}
const walk = async (n, path, out, depth) => {
  out[path] = await describe(n)
  if (!("children" in n) || depth > 6) return
  // On n'entre pas dans les icônes ni dans les instances de composants publics.
  if (n.type === "INSTANCE" && !out[path].instance?.startsWith(".")) return
  const seen = {}
  for (const child of n.children) {
    seen[child.name] = (seen[child.name] || 0) + 1
    await walk(
      child,
      `${path} > ${child.name}${seen[child.name] > 1 ? "#" + seen[child.name] : ""}`,
      out,
      depth + 1,
    )
  }
}
const line = (d) =>
  Object.entries(d)
    .map(([k, v]) => `${k}=${v}`)
    .join(" | ")

const lines = []
for (const id of NODES) {
  const node = await figma.getNodeByIdAsync(id)
  if (!node) {
    lines.push(`# ${id} introuvable`)
    continue
  }
  let page = node
  while (page.type !== "PAGE") page = page.parent
  await figma.setCurrentPageAsync(page)
  const variants = node.type === "COMPONENT_SET" ? node.children : [node]
  const reference = variants.find((v) => v.name === REFERENCE) ?? node.defaultVariant ?? variants[0]
  const base = {}
  await walk(reference, "", base, 0)
  lines.push(
    `# ${node.name} (${node.id}) : ${variants.length} variante(s). Référence : ${reference.name}`,
  )
  if (node.componentPropertyDefinitions)
    lines.push(
      "props: " +
        Object.entries(node.componentPropertyDefinitions)
          .map(
            ([k, v]) =>
              `${k.split("#")[0]}:${v.type}${v.variantOptions ? "(" + v.variantOptions.join(",") + ")" : ""}=${v.type === "INSTANCE_SWAP" ? "~" : v.defaultValue}`,
          )
          .join("; "),
    )
  for (const [path, d] of Object.entries(base)) lines.push(`${path || "."} :: ${line(d)}`)
  // Les variantes qui diffèrent de la référence de la même façon sont regroupées.
  const groups = new Map()
  for (const variant of variants) {
    if (variant === reference) continue
    const other = {}
    await walk(variant, "", other, 0)
    const diff = []
    for (const path of new Set([...Object.keys(base), ...Object.keys(other)])) {
      const a = base[path],
        b = other[path]
      if (!b) diff.push(`  - ${path}`)
      else if (!a) diff.push(`  + ${path} :: ${line(b)}`)
      else {
        const changed = Object.keys({ ...a, ...b }).filter(
          (k) => String(a[k]) !== String(b[k]) && k !== "size" && k !== "text",
        )
        if (changed.length)
          diff.push(`  ~ ${path || "."} :: ${changed.map((k) => `${k}=${b[k]}`).join(" | ")}`)
      }
    }
    const key = diff.join("\n")
    groups.set(key, [
      ...(groups.get(key) ?? []),
      `${variant.name} (${variant.width}x${variant.height})`,
    ])
  }
  for (const [diff, names] of groups) lines.push(`## ${names.join(" ; ")}`, diff)
}
return lines.join("\n")
