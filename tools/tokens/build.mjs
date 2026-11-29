// Construit les variables CSS du package tokens depuis les fichiers DTCG.
//   primitives.css        valeurs brutes, sur :root
//   semantic.norauto.css  tokens d'intention de la marque, sur :root et [data-brand="norauto"]
//   motion.css            durées et courbes, sur :root (source : le repo, pas Figma)
//   tokens.css            les trois, dans l'ordre
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import StyleDictionary from "style-dictionary"

const PREFIX = "rt"
// Le premier thème est aussi celui par défaut, appliqué sur :root.
const BRANDS = ["norauto"]

/** @param {{ path: string[] }} token */
const isOpacity = (token) => token.path[0] === "dimension" && token.path[1] === "opacity"

StyleDictionary.registerTransform({
  name: "rt/name",
  type: "name",
  transform: (token) => [PREFIX, ...token.path].join("-"),
})

// Figma stocke des nombres sans unité : l'échelle `spacing` est en pixels.
StyleDictionary.registerTransform({
  name: "rt/px",
  type: "value",
  filter: (token) => token.$type === "number" && token.path[0] === "spacing",
  transform: (token) => `${token.$value}px`,
})

// Figma stocke l'opacité de 0 à 100, CSS l'attend de 0 à 1.
StyleDictionary.registerTransform({
  name: "rt/opacity",
  type: "value",
  transitive: true,
  filter: isOpacity,
  transform: (token) => String(parseFloat(String(token.$value)) / 100),
})

StyleDictionary.registerTransform({
  name: "rt/cubic-bezier",
  type: "value",
  filter: (token) => token.$type === "cubicBezier",
  transform: (token) => `cubic-bezier(${/** @type {number[]} */ (token.$value).join(", ")})`,
})

/**
 * @param {string} tokensDir dossier des fichiers DTCG
 * @param {string} outDir dossier de sortie
 */
export async function buildTokens(tokensDir, outDir) {
  const primitives = resolve(tokensDir, "primitives.tokens.json")
  /** @param {string} file @param {string} selector @param {string} source */
  const file = (file, selector, source) => ({
    destination: file,
    format: "css/variables",
    // Les tokens texte pilotent des variantes Figma : ils n'ont pas de sens en CSS.
    filter: (/** @type {{ filePath: string, $type?: string }} */ token) =>
      resolve(token.filePath) === source && token.$type !== "string",
    options: {
      selector,
      outputReferences: (/** @type {{ path: string[] }} */ token) => !isOpacity(token),
    },
  })

  const outputs = ["primitives.css"]
  const files = [file("primitives.css", ":root", primitives)]
  const sources = [primitives]
  BRANDS.forEach((brand, index) => {
    const source = resolve(tokensDir, `semantic.${brand}.tokens.json`)
    const selector = `${index === 0 ? ":root, " : ""}[data-brand="${brand}"]`
    sources.push(source)
    files.push(file(`semantic.${brand}.css`, selector, source))
    outputs.push(`semantic.${brand}.css`)
  })

  const motion = resolve(tokensDir, "motion.tokens.json")
  sources.push(motion)
  files.push(file("motion.css", ":root", motion))
  outputs.push("motion.css")

  mkdirSync(outDir, { recursive: true })
  const dictionary = new StyleDictionary({
    source: sources,
    log: { verbosity: "silent" },
    platforms: {
      css: {
        transforms: ["rt/name", "rt/px", "rt/opacity", "rt/cubic-bezier"],
        buildPath: outDir.endsWith("/") ? outDir : `${outDir}/`,
        files,
      },
    },
  })
  await dictionary.buildAllPlatforms()

  const bundle = outputs.map((name) => readFileSync(resolve(outDir, name), "utf8")).join("\n")
  writeFileSync(resolve(outDir, "tokens.css"), bundle)
  return outputs.concat("tokens.css")
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(import.meta.url), "../../..")
  const built = await buildTokens(resolve(root, "tokens"), resolve(root, "packages/tokens/dist"))
  console.log(`Tokens construits : ${built.join(", ")}`)
}
