// Construit les variables CSS du package tokens depuis les fichiers DTCG.
//   primitives.css         valeurs brutes, sur :root
//   semantic.<marque>.css  tokens d'intention, sur [data-brand] (et :root pour la marque par défaut)
//   <nom>.css              un fichier par autre source de tokens/ (motion, styles, icon), sur :root
//   components.css         tokens de composant, lus dans components/<nom>/<nom>.tokens.json
//   text-styles.css        styles de texte de Figma : variables `--rt-text-*` et classes `.rt-text-*`
//   tokens.css             tout, dans l'ordre
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import StyleDictionary from "style-dictionary"
import { cssVarName } from "./lines.mjs"
import { stylesCss } from "./styles.mjs"

// La première marque est aussi celle par défaut, appliquée sur :root.
const BRANDS = ["norauto"]

/** @param {{ path: string[] }} token */
const isOpacity = (token) => token.path[0] === "dimension" && token.path[1] === "opacity"

StyleDictionary.registerTransform({
  name: "rt/name",
  type: "name",
  transform: (token) => cssVarName(token.path).slice(2),
})

// Figma stocke des nombres sans unité : l'échelle `spacing` est en pixels, comme une dimension
// de composant (`[control]`) qui porte sa propre valeur faute de primitive de cette taille.
StyleDictionary.registerTransform({
  name: "rt/px",
  type: "value",
  filter: (token) =>
    token.$type === "number" &&
    (token.path[0] === "spacing" ||
      (typeof token.original.$value === "number" && token.path.includes("[control]"))),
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

StyleDictionary.registerTransform({
  name: "rt/shadow",
  type: "value",
  transitive: true,
  filter: (token) => token.$type === "shadow",
  transform: (token) =>
    /** @type {Record<string, string | boolean>[]} */ (token.$value)
      .map((s) =>
        [s.inset ? "inset" : "", s.offsetX, s.offsetY, s.blur, s.spread, s.color]
          .filter((part) => part !== "")
          .join(" "),
      )
      .join(", "),
})

StyleDictionary.registerTransform({
  name: "rt/font-family",
  type: "value",
  filter: (token) => token.$type === "fontFamily",
  transform: (token) => `"${token.$value}"`,
})

/** @param {string} componentsDir @returns {string[]} */
export function componentTokenFiles(componentsDir) {
  if (!existsSync(componentsDir)) return []
  return readdirSync(componentsDir)
    .map((name) => join(componentsDir, name, `${name}.tokens.json`))
    .filter((file) => existsSync(file))
}

/**
 * @param {string} tokensDir dossier des fichiers DTCG
 * @param {string} componentsDir dossier des composants
 * @param {string} outDir dossier de sortie
 */
export async function buildTokens(tokensDir, componentsDir, outDir) {
  /** @type {{ destination: string, sources: string[], selector: string }[]} */
  const outputs = [
    {
      destination: "primitives.css",
      sources: [resolve(tokensDir, "primitives.tokens.json")],
      selector: ":root",
    },
  ]
  BRANDS.forEach((brand, index) => {
    outputs.push({
      destination: `semantic.${brand}.css`,
      sources: [resolve(tokensDir, `semantic.${brand}.tokens.json`)],
      selector: `${index === 0 ? ":root, " : ""}[data-brand="${brand}"]`,
    })
  })
  for (const file of readdirSync(tokensDir).sort()) {
    const name = file.replace(/\.tokens\.json$/, "")
    if (name === file || name === "primitives" || name.startsWith("semantic.")) continue
    outputs.push({
      destination: `${name}.css`,
      sources: [resolve(tokensDir, file)],
      selector: ":root",
    })
  }
  const componentFiles = componentTokenFiles(componentsDir).map((file) => resolve(file))
  if (componentFiles.length > 0)
    outputs.push({ destination: "components.css", sources: componentFiles, selector: ":root" })

  mkdirSync(outDir, { recursive: true })
  const dictionary = new StyleDictionary({
    source: outputs.flatMap((output) => output.sources),
    log: { verbosity: "silent" },
    platforms: {
      css: {
        transforms: [
          "rt/name",
          "rt/px",
          "rt/opacity",
          "rt/cubic-bezier",
          "rt/shadow",
          "rt/font-family",
        ],
        buildPath: outDir.endsWith("/") ? outDir : `${outDir}/`,
        files: outputs.map((output) => ({
          destination: output.destination,
          format: "css/variables",
          // Les tokens texte pilotent des variantes Figma : ils n'ont pas de sens en CSS.
          filter: (/** @type {{ filePath: string, $type?: string }} */ token) =>
            output.sources.includes(resolve(token.filePath)) && token.$type !== "string",
          options: {
            selector: output.selector,
            outputReferences: (/** @type {{ path: string[], $type?: string }} */ token) =>
              !isOpacity(token) && token.$type !== "shadow",
          },
        })),
      },
    },
  })
  await dictionary.buildAllPlatforms()

  // Les styles de texte de Figma : une variable `font` et une classe par style.
  const figmaStyles = resolve(tokensDir, "figma-styles.txt")
  if (existsSync(figmaStyles)) {
    const css = stylesCss(readFileSync(figmaStyles, "utf8"), { effects: false })
    writeFileSync(resolve(outDir, "text-styles.css"), css)
    outputs.push({ destination: "text-styles.css", sources: [], selector: ":root" })
  }
  const names = outputs.map((output) => output.destination)
  const bundle = names.map((name) => readFileSync(resolve(outDir, name), "utf8")).join("\n")
  writeFileSync(resolve(outDir, "tokens.css"), bundle)
  return names.concat("tokens.css")
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(import.meta.url), "../../..")
  const built = await buildTokens(
    resolve(root, "tokens"),
    resolve(root, "components"),
    resolve(root, "packages/tokens/dist"),
  )
  console.log(`Tokens construits : ${built.join(", ")}`)
}
