// Styles de texte et d'effet de Figma, côté dev. Figma en est la source : le fichier
// tokens/figma-styles.txt est l'export tel quel, verrouillé par son empreinte, et ne s'édite pas.
//   node tools/tokens/styles.mjs <lignes.txt> <empreinte>   importe un export et met le verrou à jour
// `stylesCss` en tire les variables CSS et les classes de texte du package tokens.
import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { fnv1a } from "./lines.mjs"

const WEIGHT = {
  Thin: 100,
  Light: 300,
  Regular: 400,
  Italic: 400,
  Medium: 500,
  SemiBold: 600,
  Bold: 700,
}

/** `body/700/body-medium` donne `body-700-body-medium`. Les marqueurs de rangement disparaissent. */
export const slug = (/** @type {string} */ name) =>
  name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

/** @param {string} lines */
export function parseStyles(lines) {
  const text = []
  const effect = []
  for (const line of lines.trim().split("\n")) {
    const [kind = "", name = "", ...rest] = line.split("|")
    if (kind === "text") {
      const [
        family = "",
        style = "",
        size = "",
        lineHeight = "",
        letterSpacing = "",
        textCase = "",
        decoration = "",
      ] = rest
      text.push({ name, family, style, size, lineHeight, letterSpacing, textCase, decoration })
    } else if (kind === "effect") {
      const layers = (rest[0] ?? "")
        .split(";")
        .filter(Boolean)
        .map((layer) => {
          const [type = "", values = ""] = layer.split(":")
          const [x = "0", y = "0", blur = "0", spread = "0", color = ""] = values.split(",")
          return { inset: type === "INNER_SHADOW", x, y, blur, spread, color }
        })
      effect.push({ name, layers })
    }
  }
  return { text, effect }
}

const px = (/** @type {string} */ value) => (Number(value) === 0 ? "0" : `${value}px`)
/** Interligne : un pourcentage Figma devient un nombre sans unité, qui suit la taille du texte. */
const leading = (/** @type {string} */ value) =>
  value === "auto" ? "normal" : value.endsWith("%") ? String(parseFloat(value) / 100) : value
const tracking = (/** @type {string} */ value) =>
  parseFloat(value) === 0 ? "" : value.endsWith("%") ? `${parseFloat(value) / 100}em` : value

/**
 * Variables et classes CSS des styles Figma. Les effets sont déjà livrés en `--rt-effect-*` par
 * styles.tokens.json : on ne les répète que sur demande.
 * @param {string} lines
 * @param {{ effects?: boolean }} [options]
 */
export function stylesCss(lines, options = {}) {
  const { text, effect } = parseStyles(lines)
  const vars = []
  const classes = []
  for (const style of text) {
    const id = slug(style.name)
    const weight = WEIGHT[/** @type {keyof typeof WEIGHT} */ (style.style)] ?? 400
    const italic = style.style === "Italic" ? "italic " : ""
    vars.push(
      `  --rt-text-${id}: ${italic}${weight} ${style.size}px/${leading(style.lineHeight)} "${style.family}", sans-serif; /** Style Figma ${style.name}. */`,
    )
    const extra = [
      tracking(style.letterSpacing) && `letter-spacing: ${tracking(style.letterSpacing)};`,
      style.textCase === "UPPER" && "text-transform: uppercase;",
      style.decoration === "UNDERLINE" && "text-decoration: underline;",
      style.decoration === "STRIKETHROUGH" && "text-decoration: line-through;",
    ].filter(Boolean)
    classes.push(
      `.rt-text-${id} {\n  font: var(--rt-text-${id});${extra.map((rule) => `\n  ${rule}`).join("")}\n}`,
    )
  }
  for (const style of options.effects === false ? [] : effect) {
    // Figma liste ses effets du dessous vers le dessus ; CSS peint la première ombre au-dessus.
    const value = [...style.layers]
      .reverse()
      .map((layer) =>
        [
          layer.inset ? "inset" : "",
          px(layer.x),
          px(layer.y),
          px(layer.blur),
          px(layer.spread),
          layer.color,
        ]
          .filter(Boolean)
          .join(" "),
      )
      .join(", ")
    vars.push(
      `  --rt-shadow-${slug(style.name)}: ${value || "0 0 transparent"}; /** Style Figma ${style.name}. */`,
    )
  }
  return `:root {\n${vars.join("\n")}\n}\n\n${classes.join("\n\n")}\n`
}

/**
 * Les styles d'effet en tokens DTCG, rangés par leur chemin Figma : `focus/md` donne
 * `effect.focus.md`. Un style dont tous les calques sont masqués devient une ombre transparente.
 * @param {string} lines
 */
export function effectTokens(lines) {
  /** @type {Record<string, any>} */
  const tree = {}
  for (const style of parseStyles(lines).effect) {
    const path = style.name.split("/").map((part) => slug(part))
    let node = tree
    for (const part of path.slice(0, -1)) node = node[part] ??= {}
    const layers = [...style.layers].reverse().map((layer) => ({
      color: layer.color,
      offsetX: px(layer.x),
      offsetY: px(layer.y),
      blur: px(layer.blur),
      spread: px(layer.spread),
      ...(layer.inset ? { inset: true } : {}),
    }))
    node[/** @type {string} */ (path.at(-1))] = {
      $type: "shadow",
      $value: layers.length
        ? layers
        : [{ color: "transparent", offsetX: "0", offsetY: "0", blur: "0", spread: "0" }],
      $description: `Style Figma ${style.name}.`,
    }
  }
  return tree
}

/**
 * @param {string} tokensDir
 * @returns {string[]} une ligne par erreur
 */
export function checkStyles(tokensDir) {
  const lock = JSON.parse(readFileSync(resolve(tokensDir, "figma-styles.lock.json"), "utf8"))
  const lines = readFileSync(resolve(tokensDir, "figma-styles.txt"), "utf8").trim()
  if (lines.split("\n").length !== lock.count)
    return [
      `tokens/figma-styles.txt : ${lines.split("\n").length} styles, ${lock.count} dans l'export Figma`,
    ]
  if (fnv1a(lines) !== lock.fnv1a)
    return ["tokens/figma-styles.txt : contenu différent de l'export Figma (édition manuelle ?)"]
  const tokens = JSON.parse(readFileSync(resolve(tokensDir, "styles.tokens.json"), "utf8"))
  return JSON.stringify(tokens.effect) === JSON.stringify(effectTokens(lines))
    ? []
    : [
        "tokens/styles.tokens.json : le groupe effect ne correspond plus aux styles d'effet de Figma",
      ]
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [linesFile, expected] = process.argv.slice(2)
  if (!linesFile || !expected) {
    console.error("Usage : styles.mjs <lignes.txt> <empreinte>")
    process.exit(1)
  }
  const lines = readFileSync(linesFile, "utf8").trim()
  if (fnv1a(lines) !== expected) {
    console.error(
      `Empreinte ${fnv1a(lines)} différente de celle de Figma (${expected}) : export altéré.`,
    )
    process.exit(1)
  }
  writeFileSync(resolve("tokens", "figma-styles.txt"), lines + "\n")
  // Les effets alimentent aussi styles.tokens.json, d'où les composants tirent `--rt-effect-*`.
  const stylesFile = resolve("tokens", "styles.tokens.json")
  const styles = JSON.parse(readFileSync(stylesFile, "utf8"))
  styles.effect = effectTokens(lines)
  writeFileSync(stylesFile, JSON.stringify(styles, null, 2) + "\n")
  writeFileSync(
    resolve("tokens", "figma-styles.lock.json"),
    JSON.stringify({ count: lines.split("\n").length, fnv1a: expected }, null, 2) + "\n",
  )
  console.log(`tokens/figma-styles.txt : ${lines.split("\n").length} styles importés de Figma.`)
}
