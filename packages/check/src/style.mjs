// Lecture d'un style : valeurs en dur et tokens. Une dimension de mise en page (largeur d'une page,
// position) n'a pas toujours de token : elle est signalée sans faire échouer le contrôle.

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {{ line: number, rule: string, level: "error" | "warning", message: string }} Problem */

const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\([^)]*\)/gi
const DIMENSION = /(?<![\w.#-])-?\d*\.?\d+(?:px|rem|em)\b/g
const DURATION = /(?<![\w.-])\d*\.?\d+m?s\b/g
const CURVE = /\b(?:cubic-bezier|steps)\([^)]*\)/g
const LAYOUT =
  /^(?:(?:min-|max-)?(?:width|height|inline-size|block-size)|inset.*|top|right|bottom|left|flex|flex-basis|grid.*|columns|column-width|transform|translate|perspective.*|(?:background|mask|object)-(?:size|position)|scroll-.*|aspect-ratio|clip-path|contain-intrinsic.*)$/

/** Familles de tokens qui répondent à une propriété, de la plus juste à la plus large. */
const FAMILIES = /** @type {[RegExp, string[]][]} */ ([
  [/^(?:row-|column-)?gap$|^margin/, ["dimension-gap"]],
  [/^padding(?:-inline.*|-left|-right)$/, ["dimension-padding-x"]],
  [/^padding(?:-block.*|-top|-bottom)$/, ["dimension-padding-y"]],
  [/^padding$/, ["dimension-padding-y", "dimension-padding-x"]],
  [/radius/, ["dimension-radius"]],
  [/^(?:border|outline)/, ["dimension-stroke"]],
  [/^(?:min-|max-)?height$/, ["dimension-height"]],
  [/^(?:min-|max-)?width$/, ["dimension-width", "dimension-icon-size"]],
])

/** `#FFF`, `#ffffff` et `rgb(255, 255, 255)` se comparent sous la même forme. */
const hexOf = (/** @type {string} */ color) => {
  const value = color.toLowerCase()
  if (value.startsWith("#")) {
    const digits = value.slice(1)
    const long = digits.length <= 4 ? [...digits].map((d) => d + d).join("") : digits
    return `#${long.length === 8 && long.endsWith("ff") ? long.slice(0, 6) : long}`
  }
  const parts = value.startsWith("rgb") ? (value.match(/[\d.]+/g) ?? []).map(Number) : []
  if (parts.length < 3) return value
  const channels = [...parts.slice(0, 3), ...(parts[3] === undefined ? [] : [parts[3] * 255])]
  const hex = channels.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")
  return hexOf(`#${hex}`)
}

/**
 * @param {Json} catalog
 * @param {string} property
 * @param {string} value
 * @param {"couleur" | "dimension" | "durée" | "courbe"} kind
 */
function suggest(catalog, property, value, kind) {
  const usable = catalog.tokens.filter((/** @type {Json} */ t) =>
    ["semantic", "motion"].includes(t.tier),
  )
  /** @type {Json[]} */
  let found
  if (kind === "couleur") {
    const same = usable.filter(
      (/** @type {Json} */ t) => t.type === "color" && hexOf(t.value) === hexOf(value),
    )
    const role = /^(?:background|--.*(?:bg|surface))/.test(property)
      ? /surface/
      : /^(?:border|outline)/.test(property)
        ? /border/
        : /^(?:color|fill|stroke)$/.test(property)
          ? /on-surface/
          : /./
    const fits = same.filter((/** @type {Json} */ t) =>
      role.source === "surface"
        ? /surface/.test(t.cssVar) && !/on-surface/.test(t.cssVar)
        : role.test(t.cssVar),
    )
    // Les fonds et textes de page d'abord, puis les couleurs d'action.
    const rank = (/** @type {Json} */ t) => (t.cssVar.includes("-scene-default-") ? 0 : 1)
    if (!fits.length && same.length)
      return "Cette couleur n'a pas de token Semantic pour cet usage."
    found = fits.sort((/** @type {Json} */ a, /** @type {Json} */ b) => rank(a) - rank(b))
  } else if (kind === "dimension") {
    if (/^(?:font|font-size|line-height|letter-spacing)$/.test(property))
      return "Utilisez un style de texte : classe .rt-text-<style> ou font: var(--rt-text-<style>)."
    if (/shadow/.test(property)) return "Utilisez une ombre --rt-effect-elevation-*."
    const families = FAMILIES.find(([pattern]) => pattern.test(property))?.[1] ?? []
    const negative = value.startsWith("-")
    const pixels = Math.abs(parseFloat(value)) * (value.endsWith("px") ? 1 : 16)
    const near = usable
      .filter((/** @type {Json} */ t) => families.some((f) => t.cssVar.startsWith(`--rt-${f}-`)))
      .map((/** @type {Json} */ t) => ({ ...t, gap: Math.abs(parseFloat(t.value) - pixels) }))
      .sort((/** @type {Json} */ a, /** @type {Json} */ b) => a.gap - b.gap)
    const exact = near.filter((/** @type {Json} */ t) => t.gap === 0)
    if (exact[0] && negative) return `Utilisez calc(-1 * var(${exact[0].cssVar})).`
    if (!exact.length && near.length && near[0].gap <= pixels / 4)
      return `Aucun token à cette valeur, le plus proche est ${near[0].cssVar} (${near[0].value}).`
    found = exact
  } else if (kind === "durée") {
    found = usable.filter((/** @type {Json} */ t) => t.type === "duration")
  } else found = usable.filter((/** @type {Json} */ t) => t.type === "cubicBezier")
  const names = [...new Set(found.map((t) => t.cssVar))].slice(0, 3)
  return names.length ? `Utilisez ${names.map((n) => `var(${n})`).join(" ou ")}.` : ""
}

/**
 * Les `var(--rt-*)` d'un texte : un token inconnu ne donne aucun style, une primitive contourne le
 * thème de la marque.
 * @param {string} text
 * @param {Json} catalog
 * @param {number} [first] numéro de la première ligne
 * @returns {Problem[]}
 */
export function checkTokens(text, catalog, first = 1) {
  /** @type {Problem[]} */
  const problems = []
  const known = new Map(catalog.tokens.map((/** @type {Json} */ t) => [t.cssVar, t]))
  text.split("\n").forEach((line, index) => {
    for (const [, name = ""] of line.matchAll(/var\(\s*(--rt-[\w-]+)/g)) {
      const token = known.get(name)
      if (!token)
        problems.push({
          line: first + index,
          rule: "token-inconnu",
          level: "error",
          message: `${name} n'existe pas : la déclaration est ignorée par le navigateur.`,
        })
      else if (token.tier === "primitive")
        problems.push({
          line: first + index,
          rule: "token-primitif",
          level: "error",
          message: `${name} est une primitive : prenez un token Semantic, qui suit la marque.`,
        })
    }
  })
  return problems
}

/**
 * @param {string} property
 * @param {string} value
 * @param {number} line
 * @param {Json} catalog
 * @returns {Problem[]}
 */
export function checkDeclaration(property, value, line, catalog) {
  /** @type {Problem[]} */
  const problems = []
  // Une variable a pu recevoir une valeur de repli : `var(--rt-x, #fff)` reste une valeur en dur.
  const source = value.replace(/url\([^)]*\)/g, "").replace(/--[\w-]+/g, "")
  const add = (
    /** @type {RegExp} */ pattern,
    /** @type {"couleur" | "dimension" | "durée" | "courbe"} */ kind,
  ) => {
    for (const found of new Set(source.match(pattern))) {
      if (kind !== "couleur" && kind !== "courbe" && parseFloat(found) === 0) continue
      const free = kind === "dimension" && LAYOUT.test(property)
      problems.push({
        line,
        rule: "valeur-en-dur",
        level: free ? "warning" : "error",
        message: [
          `${property} : ${kind} en dur (${found}).`,
          suggest(catalog, property, found, kind),
        ]
          .filter(Boolean)
          .join(" "),
      })
    }
  }
  add(COLOR, "couleur")
  add(DIMENSION, "dimension")
  if (/^(?:transition|animation)/.test(property)) add(DURATION, "durée")
  add(CURVE, "courbe")
  return problems
}

/**
 * @param {string} css
 * @param {Json} catalog
 * @param {number} [first]
 * @param {boolean} [lineComments] vrai en SCSS et en Less, où `//` ouvre un commentaire
 * @returns {Problem[]}
 */
export function checkStyle(css, catalog, first = 1, lineComments = false) {
  const blank = (/** @type {string} */ text) => text.replace(/[^\n]/g, " ")
  let source = css.replace(/\/\*[\s\S]*?\*\//g, blank)
  if (lineComments) source = source.replace(/(?<!:)\/\/[^\n]*/g, blank)
  const problems = checkTokens(source, catalog, first)
  const lineAt = (/** @type {number} */ index) =>
    first + source.slice(0, index).split("\n").length - 1
  // Une requête @media ou @container ne lit pas les variables : sa valeur en dur est normale, et le
  // motif, qui s'arrête à l'accolade, ne la voit pas.
  for (const match of source.matchAll(/(?<=^|[;{}])(\s*)([\w-]+)\s*:([^;{}]+)(?=[;}]|$)/g)) {
    const [, space = "", property = "", value = ""] = match
    problems.push(
      ...checkDeclaration(
        property.toLowerCase(),
        value,
        lineAt(match.index + space.length),
        catalog,
      ),
    )
  }
  return problems.sort((a, b) => a.line - b.line)
}
