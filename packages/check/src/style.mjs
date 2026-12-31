// Lecture d'un style : valeurs en dur et tokens. Une dimension de mise en page (largeur d'une page,
// position) n'a pas toujours de token : elle est signalée sans faire échouer le contrôle.
import postcss from "postcss"
// @ts-expect-error : le package ne livre pas ses types.
import less from "postcss-less"
import scss from "postcss-scss"
import valueParser from "postcss-value-parser"

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {{ line: number, rule: string, level: "error" | "warning", message: string }} Problem */

const HEX = /^#[0-9a-f]{3,8}$/i
const COLOR_FUNCTION = /^(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color)$/i
const DIMENSION = /(?<![\w.#$@-])-?\d*\.?\d+(?:px|rem|em)\b/g
const DURATION = /(?<![\w.#$@-])\d*\.?\d+m?s\b/g
/** Propriétés, et variables, où un mot seul peut être une couleur : `color: white`. */
const COLORED =
  /colou?r|couleur|background|border|outline|shadow|surface|^fill$|^stroke$|^text-decoration$|^[-$@].*(?:bg|fond|text)/
const NAMED = new Set(
  (
    "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet " +
    "brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan " +
    "darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta " +
    "darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue " +
    "darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey " +
    "dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray " +
    "green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush " +
    "lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray " +
    "lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray " +
    "lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon " +
    "mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue " +
    "mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin " +
    "navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen " +
    "paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple " +
    "rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna " +
    "silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle " +
    "tomato turquoise violet wheat white whitesmoke yellow yellowgreen"
  ).split(" "),
)
const LAYOUT =
  /^(?:(?:min-|max-)?(?:width|height|inline-size|block-size)|inset.*|top|right|bottom|left|flex|flex-basis|grid.*|columns|column-width|transform|translate|perspective.*|(?:background|mask|object)-(?:size|position)|scroll-.*|aspect-ratio|clip-path|contain-intrinsic.*|[-$@].*)$/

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
  const value = color
    .toLowerCase()
    .replace(/^white$/, "#ffffff")
    .replace(/^black$/, "#000000")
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

/** Efface les commentaires d'un script, sans toucher aux adresses `https://`. */
export const withoutComments = (/** @type {string} */ code) =>
  code
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
    .replace(/(?<!:)\/\/[^\n]*/g, "")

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
  text.split("\n").forEach((line, index) => {
    const report = (/** @type {string} */ rule, /** @type {string} */ message) =>
      problems.push({ line: first + index, rule, level: "error", message })
    for (const [, name = "", end] of line.matchAll(/var\(\s*(--rt-[\w-]*)(\s*(?:[,)]|$))?/g)) {
      const token = catalog.tokens.find((/** @type {Json} */ t) => t.cssVar === name)
      // Un nom composé (`--rt-color-action-${intent}-surface`) se juge sur son début.
      if (end === undefined) {
        if (!catalog.tokens.some((/** @type {Json} */ t) => t.cssVar.startsWith(name)))
          report("token-inconnu", `Aucun token ne commence par ${name}.`)
      } else if (!token)
        report(
          "token-inconnu",
          `${name} n'existe pas : la déclaration est ignorée par le navigateur.`,
        )
      else if (token.tier === "primitive")
        report(
          "token-primitif",
          `${name} est une primitive : prenez un token Semantic, qui suit la marque.`,
        )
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
  /** @type {Map<string, Problem>} */
  const problems = new Map()
  const add = (
    /** @type {string} */ found,
    /** @type {"couleur" | "dimension" | "durée" | "courbe"} */ kind,
  ) =>
    problems.set(found, {
      line,
      rule: "valeur-en-dur",
      level: kind === "dimension" && LAYOUT.test(property) ? "warning" : "error",
      message: [`${property} : ${kind} en dur (${found}).`, suggest(catalog, property, found, kind)]
        .filter(Boolean)
        .join(" "),
    })
  valueParser(value).walk((node, index, siblings) => {
    if (node.type === "function") {
      const name = node.value.toLowerCase()
      if (name === "url") return false
      // Les arguments de `map.get($couleurs, red)` sont des clés, pas des valeurs.
      if (/^(?:map-\w+|\w+\.[\w-]+)$/.test(name)) return false
      const text = valueParser.stringify(node)
      // `rgb(from var(--rt-x) r g b / 50%)` dérive d'un token : ce n'est pas une valeur en dur.
      if (COLOR_FUNCTION.test(name)) {
        if (!/var\(|[$@]/.test(text)) add(text, "couleur")
        return false
      }
      if (/^(?:cubic-bezier|steps)$/.test(name)) {
        add(text, "courbe")
        return false
      }
      return
    }
    if (node.type !== "word" || node.value.startsWith("--")) return
    const next = siblings[index + 1]
    if (next?.type === "div" && next.value === ":") return
    if (HEX.test(node.value) || (COLORED.test(property) && NAMED.has(node.value.toLowerCase())))
      add(node.value, "couleur")
    for (const { 0: match, index: at } of node.value.matchAll(DIMENSION)) {
      // Dans `calc(100%-1rem)`, le tiret retire : ce n'est pas le signe de la valeur.
      const found = at > 0 ? match.replace(/^-/, "") : match
      // `margin: -1px` est l'écriture consacrée d'un texte réservé aux lecteurs d'écran.
      if (parseFloat(found) !== 0 && !(property === "margin" && found === "-1px"))
        add(found, "dimension")
    }
    if (/^(?:transition|animation|[-$@])/.test(property))
      for (const [found] of node.value.matchAll(DURATION))
        if (parseFloat(found) !== 0) add(found, "durée")
  })
  return [...problems.values()]
}

/**
 * @param {string} css
 * @param {Json} catalog
 * @param {number} [first]
 * @param {string} [lang] `css`, `scss` ou `less`
 * @returns {Problem[]}
 */
export function checkStyle(css, catalog, first = 1, lang = "css") {
  /** @type {Problem[]} */
  const problems = []
  const read = (
    /** @type {string} */ property,
    /** @type {string} */ value,
    /** @type {any} */ node,
  ) => {
    const line = first + (node.source?.start?.line ?? 1) - 1
    problems.push(
      ...checkTokens(value, catalog, line),
      ...checkDeclaration(property.toLowerCase(), value, line, catalog),
    )
  }
  try {
    const parse = lang === "scss" ? scss.parse : lang === "less" ? less.parse : postcss.parse
    // Une requête @media ou @container ne lit pas les variables : sa valeur en dur est normale.
    parse(css).walk((/** @type {any} */ node) => {
      if (node.type === "decl") read(node.prop, node.value, node)
      // En Less, `@gap: 8px` est une règle @ marquée comme variable.
      else if (node.type === "atrule" && node.variable && node.value)
        read(`@${node.name}`, node.value, node)
    })
  } catch (error) {
    const { line = 1, reason = "" } = /** @type {Json} */ (error)
    problems.push({
      line: first + line - 1,
      rule: "lecture",
      level: "error",
      message: `Style illisible : ${reason || /** @type {Error} */ (error).message}`,
    })
  }
  return problems.sort((a, b) => a.line - b.line)
}

/** La propriété CSS derrière un préfixe Tailwind, pour juger et conseiller comme en CSS. */
const TAILWIND = /** @type {[RegExp, string][]} */ ([
  [/^p[xrlse]$/, "padding-inline"],
  [/^p[ytb]$/, "padding-block"],
  [/^p$/, "padding"],
  [/^-?m[xytrblse]?$|^-?space-[xy]$/, "margin"],
  [/^gap(?:-[xy])?$/, "gap"],
  [/^rounded/, "border-radius"],
  [/^(?:border|divide)/, "border"],
  [/^(?:outline|ring)/, "outline"],
  [/^bg$|^(?:from|via|to)$/, "background"],
  [/^text$/, "color"],
  [/^(?:leading|tracking)$/, "line-height"],
  [/^(?:fill|stroke)$/, "fill"],
  [/shadow$/, "box-shadow"],
  [/^(?:duration|delay|ease|transition|animate)$/, "transition"],
  [/^(?:w|size|basis)$/, "width"],
  [/^h$/, "height"],
  [/^(?:min|max)-[wh]$/, "max-width"],
])

/**
 * Valeurs arbitraires (`p-[13px]`) et palette par défaut (`bg-red-500`) de Tailwind.
 * @param {string} classes
 * @param {number} line
 * @param {Json} catalog
 * @returns {Problem[]}
 */
export function checkTailwind(classes, line, catalog) {
  /** @type {Problem[]} */
  const problems = []
  for (const [, prefix = "", raw = ""] of classes.matchAll(
    /(?<![\w-])(-?[a-z][a-z-]*)-\[([^\]\s]+)\]/g,
  )) {
    const value = raw.replaceAll("_", " ")
    let property = TAILWIND.find(([pattern]) => pattern.test(prefix))?.[1] ?? "grid"
    if (property === "color" && /^[\d.]+(?:px|rem|em)$/.test(value)) property = "font-size"
    for (const problem of [
      ...checkTokens(value, catalog, line),
      ...checkDeclaration(property, value, line, catalog),
    ])
      problems.push({
        ...problem,
        message: `Classe ${prefix}-[${raw}], ${problem.message}`,
      })
  }
  // `bg-(--rt-x)` est l'écriture courte de `bg-[var(--rt-x)]`.
  for (const [, name = ""] of classes.matchAll(/-\((--rt-[\w-]+)\)/g))
    problems.push(...checkTokens(`var(${name})`, catalog, line))
  for (const [found] of classes.matchAll(
    /(?<![\w-])(?:bg|text|border|ring|outline|fill|stroke|from|via|to|divide|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)\b/g,
  ))
    problems.push({
      line,
      rule: "valeur-en-dur",
      level: "error",
      message: `Classe ${found} : couleur de la palette de Tailwind. Écrivez un token Roadtrip, par exemple bg-[var(--rt-color-scene-default-surface)].`,
    })
  return problems
}
