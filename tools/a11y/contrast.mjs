// Rapport des contrastes texte / fond des tokens : pour chaque groupe qui a un `surface` et des
// `on-surface`, le ratio WCAG de chaque paire. Ce n'est pas un contrôle bloquant : corriger une
// paire est une décision de couleur, prise dans Figma. Le rapport dit où regarder.
//   node tools/a11y/contrast.mjs            toutes les paires sous 4,5:1
//   node tools/a11y/contrast.mjs --all      toutes les paires
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

/** @typedef {{ [key: string]: any }} Json */

const channel = (/** @type {number} */ value) => {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
/** Couleur #rrggbb ou #rrggbbaa, composée sur un fond opaque. @param {string} hex @param {string} [under] */
export const flatten = (hex, under = "#ffffff") => {
  const alpha = hex.length === 9 ? parseInt(hex.slice(7), 16) / 255 : 1
  const at = (/** @type {string} */ color, /** @type {number} */ i) =>
    parseInt(color.slice(1 + i * 2, 3 + i * 2), 16)
  return [0, 1, 2].map((i) => at(hex, i) * alpha + at(under, i) * (1 - alpha))
}
const luminance = (/** @type {number[]} */ [r, g, b]) =>
  0.2126 * channel(r ?? 0) + 0.7152 * channel(g ?? 0) + 0.0722 * channel(b ?? 0)
/** Ratio de contraste WCAG d'un texte sur un fond. @param {string} text @param {string} surface */
export const contrast = (text, surface) => {
  const under = flatten(surface)
  const back = `#${under.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`
  const [a, b] = [luminance(flatten(text, back)), luminance(under)].sort((x, y) => y - x)
  return ((a ?? 0) + 0.05) / ((b ?? 0) + 0.05)
}

/**
 * @param {string} root racine du repo
 * @param {string} [semantic] fichier Semantic du mode à mesurer, dans tokens/
 * @returns {{ group: string, surface: string, text: string, ratio: number }[]}
 */
export function pairs(root, semantic = "semantic.norauto.tokens.json") {
  /** @type {Map<string, any>} */
  const raw = new Map()
  const walk = (/** @type {Json} */ node, /** @type {string[]} */ path) => {
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith("$") || typeof child !== "object" || child === null) continue
      if ("$value" in child) raw.set([...path, key].join("/"), child.$value)
      else walk(child, [...path, key])
    }
  }
  const read = (/** @type {string} */ file) => JSON.parse(readFileSync(file, "utf8"))
  walk(read(join(root, "tokens/primitives.tokens.json")), [])
  walk(read(join(root, "tokens", semantic)), [])
  const components = join(root, "components")
  for (const name of readdirSync(components)) {
    const file = join(components, name, `${name}.tokens.json`)
    if (existsSync(file)) walk(read(file), [])
  }
  const value = (/** @type {string} */ id) => {
    let current = raw.get(id)
    for (let i = 0; i < 6 && typeof current === "string" && current.startsWith("{"); i++)
      current = raw.get(current.slice(1, -1).split(".").join("/"))
    return typeof current === "string" && /^#[0-9a-f]{6,8}$/i.test(current) ? current : undefined
  }
  const out = []
  for (const id of raw.keys()) {
    if (!id.endsWith("/surface")) continue
    const group = id.slice(0, -"/surface".length)
    const surface = value(id)
    if (!surface) continue
    for (const other of raw.keys()) {
      const leaf = other.slice(group.length + 1)
      if (!other.startsWith(`${group}/`) || !/^on-surface[a-z-]*$/.test(leaf)) continue
      // Un texte désactivé est exempté par WCAG 1.4.3.
      if (other.includes("disabled")) continue
      const text = value(other)
      if (text) out.push({ group, surface: id, text: other, ratio: contrast(text, surface) })
    }
  }
  return out.sort((a, b) => a.ratio - b.ratio)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const all = pairs(resolve(fileURLToPath(import.meta.url), "../../.."))
  const shown = process.argv.includes("--all") ? all : all.filter((pair) => pair.ratio < 4.5)
  for (const pair of shown)
    console.log(`${pair.ratio.toFixed(2).padStart(5)}:1  ${pair.text}  sur  ${pair.surface}`)
  console.log(
    `${all.length} paires texte / fond, ${all.filter((p) => p.ratio < 4.5).length} sous 4,5:1, ${all.filter((p) => p.ratio < 3).length} sous 3:1.`,
  )
}
