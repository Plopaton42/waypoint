// Vérifie le CSS des composants : aucune valeur en dur, uniquement des tokens qui existent,
// jamais une primitive, et des classes préfixées par le nom du composant.
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { loadTokens } from "../contract/check.mjs"

// Variables que Reka UI pose sur un tiroir pendant un glissement : elles ne viennent pas des tokens.
const HEADLESS = /^--drawer-swipe-movement-[xy]$/

const FORBIDDEN = [
  { pattern: /#[0-9a-fA-F]{3,8}\b/, label: "couleur en dur" },
  { pattern: /\b(rgb|rgba|hsl|hsla|oklch|oklab)\(/, label: "couleur en dur" },
  { pattern: /(?<![\w.-])(?!0(px)?\b)\d*\.?\d+(px|rem|em)\b/, label: "dimension en dur" },
  { pattern: /(?<![\w.-])\d*\.?\d+m?s\b/, label: "durée en dur" },
  { pattern: /\b(cubic-bezier|steps)\(/, label: "courbe en dur" },
]

// Un choix montré par un fond, une ombre ou une couleur disparaît en contraste élevé : le système les
// repeint. Le composant doit alors le redire avec ses couleurs (`Highlight`, `CanvasText`).
const CHOICE =
  /\[data-state="(?:active|checked)"\]|\[aria-(?:checked|selected)="true"\]|--selected\b/

/**
 * @param {string} css contenu du fichier
 * @param {string} name nom du composant
 * @param {{ all: Set<string>, primitives: Set<string> }} tokens
 * @returns {string[]} une ligne par erreur
 */
export function checkCss(css, name, tokens) {
  /** @type {string[]} */
  const errors = []
  const source = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
  source.split("\n").forEach((line, index) => {
    const declaration = line.replace(/var\(--[\w-]+/g, "var(")
    for (const { pattern, label } of FORBIDDEN) {
      const match = declaration.match(pattern)
      if (match) errors.push(`ligne ${index + 1} : ${label} (${match[0]})`)
    }
    for (const [, variable] of line.matchAll(/var\((--[\w-]+)/g)) {
      if (!variable || variable.startsWith("--_") || HEADLESS.test(variable)) continue
      if (!tokens.all.has(variable)) errors.push(`ligne ${index + 1} : ${variable} inexistant`)
      else if (tokens.primitives.has(variable))
        errors.push(`ligne ${index + 1} : ${variable} est une primitive`)
    }
    for (const [, className] of line.matchAll(/\.([a-zA-Z_][\w-]*)/g)) {
      // Une ligne de déclaration ou une règle @ ne contient pas de sélecteur de classe.
      if (/^\s*(@|[\w-]+\s*:)/.test(line)) break
      if (!new RegExp(`^rt-${name}($|--|__)`).test(className ?? ""))
        errors.push(`ligne ${index + 1} : classe .${className} hors du préfixe .rt-${name}`)
    }
  })
  if (CHOICE.test(source) && !source.includes("(forced-colors: active)"))
    errors.push("un état choisi sans règle @media (forced-colors: active)")
  return errors
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve("components")
  const tokens = loadTokens(resolve("tokens"), root)
  let failed = 0
  let count = 0
  for (const name of existsSync(root) ? readdirSync(root).sort() : []) {
    const file = join(root, name, `${name}.css`)
    if (!existsSync(file)) continue
    count++
    for (const error of checkCss(readFileSync(file, "utf8"), name, tokens)) {
      console.error(`components/${name}/${name}.css : ${error}`)
      failed++
    }
  }
  if (failed > 0) process.exit(1)
  console.log(`CSS des composants conforme (${count}).`)
}
