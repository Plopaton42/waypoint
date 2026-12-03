// Construit le catalogue du serveur MCP : tout ce qu'un agent doit savoir du design system, tiré
// des contrats, des fichiers d'usage, des guides de choix, du CSS et des tokens. Rien n'est écrit à
// la main : le catalogue ne peut pas diverger du code.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

/** @typedef {{ [key: string]: any }} Json */

const pascal = (/** @type {string} */ name) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
/** Même règle que le build des tokens : `[control]` et `(atome)` perdent crochets et parenthèses. */
export const cssVarOf = (/** @type {string} */ id) =>
  `--rt-${id
    .replace(/[[\]()]/g, "")
    .split("/")
    .join("-")}`
const readJson = (/** @type {string} */ file) => JSON.parse(readFileSync(file, "utf8"))

/**
 * Aplati un arbre DTCG en tokens.
 * @param {Json} tree
 * @param {string} tier
 * @param {string | undefined} component
 * @param {Map<string, Json>} into
 * @param {string[]} [path]
 */
const walk = (tree, tier, component, into, path = []) => {
  for (const [key, node] of Object.entries(tree)) {
    if (key.startsWith("$") || typeof node !== "object" || node === null) continue
    if ("$value" in node)
      into.set([...path, key].join("/"), { tier, component, type: node.$type, raw: node.$value })
    else walk(node, tier, component, into, [...path, key])
  }
}

/**
 * @param {string} root racine du repo
 * @returns {Json} le catalogue
 */
export function buildCatalog(root) {
  const componentsDir = join(root, "components")
  const names = readdirSync(componentsDir)
    .filter((name) => existsSync(join(componentsDir, name, `${name}.contract.json`)))
    .sort()

  /** @type {Map<string, Json>} */
  const raw = new Map()
  walk(readJson(join(root, "tokens/primitives.tokens.json")), "primitive", undefined, raw)
  walk(readJson(join(root, "tokens/semantic.norauto.tokens.json")), "semantic", undefined, raw)
  walk(readJson(join(root, "tokens/motion.tokens.json")), "motion", undefined, raw)
  for (const name of names) {
    const file = join(componentsDir, name, `${name}.tokens.json`)
    if (existsSync(file)) walk(readJson(file), "component", name, raw)
  }
  const aliasOf = (/** @type {unknown} */ value) =>
    typeof value === "string" && value.startsWith("{")
      ? value.slice(1, -1).split(".").join("/")
      : undefined
  const resolveValue = (/** @type {string} */ id) => {
    const seen = new Set([id])
    let current = raw.get(id)
    let alias = aliasOf(current?.raw)
    while (alias && raw.has(alias) && !seen.has(alias)) {
      seen.add(alias)
      current = raw.get(alias)
      alias = aliasOf(current?.raw)
    }
    return current?.raw
  }
  const tokens = [...raw.entries()].map(([name, token]) => ({
    name,
    cssVar: cssVarOf(name),
    tier: token.tier,
    type: token.type,
    ...(token.component ? { component: token.component } : {}),
    ...(aliasOf(token.raw) ? { alias: aliasOf(token.raw) } : {}),
    value: resolveValue(name),
  }))
  const known = new Set(tokens.map((token) => token.cssVar))

  const components = names.map((name) => {
    const dir = join(componentsDir, name)
    const contract = readJson(join(dir, `${name}.contract.json`))
    const docsFile = join(dir, `${name}.docs.json`)
    const docs = existsSync(docsFile) ? readJson(docsFile) : {}
    const usageFile = join(dir, `${name}.usage.md`)
    const css = existsSync(join(dir, `${name}.css`))
      ? readFileSync(join(dir, `${name}.css`), "utf8")
      : ""
    const used = [...new Set([...css.matchAll(/var\((--rt-[a-zA-Z0-9_-]+)/g)].map((m) => m[1]))]
      .filter((name) => known.has(String(name)) || String(name).startsWith("--rt-text-"))
      .sort()
    const props = /** @type {Json[]} */ (contract.props ?? [])
    return {
      name,
      title: contract.title,
      component: pascal(name),
      category: contract.category,
      status: contract.status,
      summary: contract.summary,
      import: `import ${pascal(name)} from "@plopaton42/waypoint-vue/${pascal(name)}.vue"`,
      css: `@plopaton42/waypoint-css/${name}.css`,
      // Seules les props utilisables en code : les props Figma-only sont listées à part.
      props: props
        .filter((prop) => prop.platform !== "figma")
        .map(({ name, type, values, default: fallback, required, description, item }) => ({
          name,
          type,
          ...(values ? { values } : {}),
          ...(fallback !== undefined ? { default: fallback } : {}),
          ...(required ? { required: true } : {}),
          description,
          ...(item ? { item } : {}),
        })),
      figmaOnlyProps: props.filter((prop) => prop.platform === "figma").map((prop) => prop.name),
      slots: (contract.slots ?? []).map((/** @type {Json} */ slot) => ({
        name: slot.name,
        description: slot.description,
      })),
      events: contract.events ?? [],
      a11y: contract.a11y,
      motion: contract.motion ?? [],
      usage: existsSync(usageFile) ? readFileSync(usageFile, "utf8").trim() : "",
      chooser: (docs.chooser?.steps ?? []).map((/** @type {Json} */ step) => ({
        question: step.title,
        options: step.options.map((/** @type {Json} */ option) => ({
          when: `${option.label}${option.hint ? ` (${option.hint})` : ""}`,
          set: option.set,
          why: option.why,
        })),
      })),
      doDont: (docs.doDont ?? []).map((/** @type {Json} */ pair) => ({
        rule: pair.title,
        do: pair.do.caption,
        dont: pair.dont.caption,
      })),
      tokens: used,
    }
  })

  return {
    name: "Roadtrip (Waypoint)",
    description:
      "Design system Roadtrip des marques Norauto et Auto5, en Vue 3. Classes CSS préfixées rt-, variables CSS préfixées --rt-.",
    rules: [
      "Aucune valeur en dur : couleurs, dimensions, durées et courbes sont des var(--rt-*).",
      "Un composant consomme les tokens Semantic ou ses propres tokens de composant, jamais une primitive.",
      "Contenu court en props (label, leadingIcon), slot réservé au contenu libre, v-model pour la valeur, disabled en booléen. Pas de prop state en code.",
      "Les différences de marque vivent dans les tokens (attribut data-brand), jamais dans les composants.",
      "Accessibilité WCAG 2.2 AA : tout composant piloté au clavier reçoit un nom (label, ariaLabel ou title).",
    ],
    components,
    tokens,
  }
}

/** @param {Json} catalog */
export const llmsTxt = (catalog) =>
  [
    `# ${catalog.name}`,
    "",
    `> ${catalog.description}`,
    "",
    "## Règles",
    "",
    ...catalog.rules.map((/** @type {string} */ rule) => `- ${rule}`),
    "",
    "## Composants",
    "",
    ...catalog.components.map(
      (/** @type {Json} */ c) =>
        `- ${c.component} (\`${c.name}\`, ${c.category}) : ${c.summary} Props : ${c.props.map((/** @type {Json} */ p) => p.name).join(", ")}.`,
    ),
    "",
  ].join("\n")

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(import.meta.url), "../../..")
  const out = resolve(root, "packages/mcp/dist")
  mkdirSync(out, { recursive: true })
  const catalog = buildCatalog(root)
  writeFileSync(join(out, "catalog.json"), JSON.stringify(catalog))
  writeFileSync(join(out, "llms.txt"), llmsTxt(catalog))
  console.log(
    `MCP : ${catalog.components.length} composants, ${catalog.tokens.length} tokens dans le catalogue.`,
  )
}
