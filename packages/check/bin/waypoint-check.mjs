#!/usr/bin/env node
// waypoint-check : contrôle le code d'une application Roadtrip, et ses pages si on lui en donne.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"
import { checkSource } from "../src/code.mjs"
import { linkModules } from "../src/modules.mjs"
import { formatUsage, measureUsage } from "../src/usage.mjs"

const HELP = `waypoint-check [chemins] [options]

Contrôle les fichiers .vue, .css, .scss, .less, .ts et .js des chemins donnés (src par défaut).

  --url <adresse>    contrôle aussi une page ouverte (répétable), avec Playwright
  --format <format>  text (par défaut), json ou github
  --global           reconnaît les composants à leur nom, sans import du package
  --usage            compte les composants Roadtrip et les contrôles refaits à la main
  --help

Sortie : 0 sans problème, 1 avec au moins une erreur, 2 si le contrôle n'a pas pu tourner.
Avec --usage : 0, ou 2 si rien n'a pu être compté.
Dispense : un commentaire « waypoint-ignore: raison » sur la ligne, ou juste au-dessus.`

const fail = (/** @type {string} */ message) => {
  console.error(message)
  process.exit(2)
}

/**
 * Un lien symbolique ne se suit pas : il peut être cassé, ou boucler.
 * @type {(path: string) => string[]}
 */
const filesIn = (path) =>
  /** @type {string[]} */ (
    readdirSync(path, { withFileTypes: true })
      .filter(
        ({ name }) => !name.startsWith(".") && !["node_modules", "dist", "coverage"].includes(name),
      )
      .flatMap((entry) => {
        const child = join(path, entry.name)
        return entry.isDirectory() ? filesIn(child) : entry.isFile() ? [child] : []
      })
  )

/** @returns {any} */
const options = () => {
  try {
    return parseArgs({
      allowPositionals: true,
      options: {
        url: { type: "string", multiple: true, default: [] },
        format: { type: "string", default: process.env.GITHUB_ACTIONS ? "github" : "text" },
        global: { type: "boolean", default: false },
        usage: { type: "boolean", default: false },
        help: { type: "boolean", default: false },
      },
    })
  } catch (error) {
    return fail(`${/** @type {Error} */ (error).message}\n\n${HELP}`)
  }
}

// Un contrôle qui plante ne dit rien du code : il sort en 2, pas en 1.
process.on("uncaughtException", (error) => fail(`Le contrôle s'est arrêté. ${error.stack}`))

const { values, positionals } = options()
if (values.help) {
  console.log(HELP)
  process.exit(0)
}
if (!["text", "json", "github"].includes(values.format)) fail(`Format inconnu : ${values.format}`)

const catalogFile = resolve(fileURLToPath(import.meta.url), "../../dist/catalog.json")
const catalog = JSON.parse(readFileSync(catalogFile, "utf8"))
const paths = positionals.length ? positionals : ["src"]
for (const path of paths) if (!existsSync(path)) fail(`Chemin introuvable : ${path}`)

const files = [
  ...new Set(
    paths.flatMap((/** @type {string} */ path) =>
      statSync(path).isDirectory() ? filesIn(resolve(path)) : [resolve(path)],
    ),
  ),
].filter(
  (file) => /\.(?:vue|css|scss|less|ts|js|mjs|tsx|jsx)$/.test(file) && !/\.d\.ts$/.test(file),
)
if (!files.length && !values.url.length) fail(`Aucun fichier à contrôler dans ${paths.join(", ")}.`)
// GitHub attend des chemins depuis la racine du repo, où que la commande soit lancée.
const base = (values.format === "github" && process.env.GITHUB_WORKSPACE) || process.cwd()
const nameOf = (/** @type {string} */ file) => relative(base, file).replaceAll("\\", "/")
const sources = files.map((file) => ({ file: nameOf(file), source: readFileSync(file, "utf8") }))

if (values.usage) {
  if (values.url.length) fail("--usage lit le code, pas une page : retirez --url.")
  const usage = measureUsage(sources, catalog, { global: values.global })
  if (!usage.files) fail(`Aucun template Vue lisible dans ${paths.join(", ")}.`)
  console.log(values.format === "json" ? JSON.stringify(usage, null, 2) : formatUsage(usage))
  process.exit(0)
}

/** @type {{ [key: string]: any }[]} */
const problems = []
let ignored = 0
const link = linkModules(sources, catalog)
for (const { file, source } of sources) {
  const result = checkSource(source, file, catalog, { global: values.global, link })
  problems.push(...result.problems.map((problem) => ({ file, ...problem })))
  ignored += result.ignored
}
if (values.url.length) {
  try {
    const { checkPages } = await import("../src/page.mjs")
    problems.push(...(await checkPages(values.url)))
  } catch (error) {
    fail(`Contrôle des pages impossible. ${/** @type {Error} */ (error).message}`)
  }
}

const errors = problems.filter((p) => p.level === "error").length
const warnings = problems.length - errors
if (values.format === "json")
  console.log(JSON.stringify({ files: files.length, errors, warnings, ignored, problems }, null, 2))
else {
  const escape = (/** @type {string} */ text) =>
    text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A")
  let current = ""
  for (const p of problems) {
    if (values.format === "github") {
      const place = p.file ? ` file=${p.file},line=${p.line},title=${p.rule}` : ` title=${p.rule}`
      console.log(`::${p.level}${place}::${escape(p.url ? `${p.url} : ${p.message}` : p.message)}`)
      continue
    }
    const where = p.file ?? p.url
    if (where !== current) console.log(`\n${where}`)
    current = where
    const mark = p.level === "error" ? "erreur" : "avis  "
    console.log(
      `  ${p.line ? `${p.line}`.padStart(4) : "    "}  ${mark}  ${p.message}  [${p.rule}]`,
    )
  }
  const plural = (/** @type {number} */ n, /** @type {string} */ word) =>
    `${n} ${word}${n > 1 ? "s" : ""}`
  console.log(
    `\nContrôle Roadtrip : ${plural(errors, "erreur")}, ${warnings} avis, ${plural(files.length, "fichier")}` +
      `${values.url.length ? `, ${plural(values.url.length, "page")}` : ""}` +
      `${ignored ? `, ${plural(ignored, "dispense")}` : ""}.`,
  )
}
process.exitCode = errors ? 1 : 0
