// Construit le catalogue du serveur MCP : tout ce qu'un agent doit savoir du design system, tiré
// des contrats, des fichiers d'usage, des guides de choix, du CSS et des tokens. Rien n'est écrit à
// la main : le catalogue ne peut pas diverger du code.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { stylesCss } from "../tokens/styles.mjs"

/** @typedef {{ [key: string]: any }} Json */

const pascal = (/** @type {string} */ name) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
/** Même règle que le build des tokens : `[control]` et `(atome)` perdent crochets et parenthèses, la barre devient un tiret. */
export const cssVarOf = (/** @type {string} */ id) =>
  `--rt-${id
    .replace(/[[\]()]/g, "")
    .replaceAll("|", "-")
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
 * Un élément de liste tel qu'un agent peut l'écrire : `icon: true` n'a de sens que dans la vitrine
 * (en code, une icône est un composant), à tous les niveaux d'un arbre.
 * @param {Json} item
 * @returns {Json}
 */
const cleanItem = (item) =>
  Object.fromEntries(
    Object.entries(item)
      .filter(([, value]) => value !== true)
      .map(([key, value]) => [
        key,
        Array.isArray(value)
          ? value.map((child) => (child && typeof child === "object" ? cleanItem(child) : child))
          : value,
      ]),
  )

const kebabCase = (/** @type {string} */ s) =>
  s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()

/**
 * Exemple d'usage minimal, tiré du contrat : props obligatoires, liste de démonstration,
 * v-model, nom accessible et slots. Il montre à un agent la forme d'un appel qui marche.
 * @param {string} component
 * @param {Json} contract
 * @param {Json} docs
 * @returns {string}
 */
export function exampleOf(component, contract, docs) {
  const props = /** @type {Json[]} */ (contract.props ?? []).filter((p) => p.platform !== "figma")
  const has = (/** @type {string} */ n) => props.find((p) => p.name === n)
  const list = props.find((p) => p.type === "list" && Array.isArray(p.demo))
  const items = list ? list.demo.slice(0, 3).map(cleanItem) : null
  const firstValue = items?.[0]?.value ?? items?.[0]?.date ?? items?.[0]?.id
  const thumb = docs.thumbnail?.props ?? {}
  const attrs = []
  const script = [`import { ${component} } from "@plopaton42/waypoint-vue"`]
  const model = has("modelValue")
  if (model) {
    script.unshift('import { ref } from "vue"')
    const initial =
      model.type === "boolean"
        ? "false"
        : JSON.stringify(firstValue ?? (model.example || undefined)) || ""
    script.push(`const value = ref(${initial})`)
    attrs.push('v-model="value"')
  }
  const events = /** @type {Json[]} */ (contract.events ?? []).map((e) => e.name)
  // Un état qui se pilote (open, expanded) se relie toujours : sans v-model, il reste figé.
  for (const name of ["open", "expanded"]) {
    if (!has(name) || !events.includes(`update:${name}`)) continue
    if (!script[0]?.startsWith("import { ref }")) script.unshift('import { ref } from "vue"')
    script.push(`const ${name} = ref(false)`)
    attrs.push(`v-model:${name}="${name}"`)
  }
  const label = has("label")
  if (label && !label.required) attrs.push(`label="${thumb.label ?? "Libellé"}"`)
  for (const p of props) {
    if (!p.required || p.name === "modelValue" || p.type === "list") continue
    const value =
      /date|start/i.test(p.name) && typeof firstValue === "string"
        ? firstValue
        : thumb[p.name] || p.example || "Libellé"
    attrs.push(
      typeof value === "string"
        ? `${kebabCase(p.name)}="${value}"`
        : `:${kebabCase(p.name)}="${JSON.stringify(value)}"`,
    )
  }
  if (list && items) {
    script.push(`const ${list.name} = ${JSON.stringify(items, null, 2)}`)
    attrs.push(`:${kebabCase(list.name)}="${list.name}"`)
  }
  if (has("ariaLabel") && !attrs.some((a) => a.startsWith("label=")))
    attrs.push('aria-label="Ce que l’on choisit, pour un lecteur d’écran"')
  const slots = /** @type {Json[]} */ (contract.slots ?? [])
  const inner = slots
    .map((slot) => {
      if (slot.name === "trigger")
        return `  <template #trigger><Button label="Ouvrir" /></template>`
      if (slot.name === "footer") return `  <template #footer><Button label="Valider" /></template>`
      // Le contenu par défaut d'une bulle remplace son `label` : l'exemple garde le `label`.
      if (slot.name === "default" && label?.required && slots.some((s) => s.name === "trigger"))
        return null
      if (slot.name === "default") return `  <p>Contenu libre</p>`
      return null
    })
    .filter(Boolean)
  if (inner.some((l) => String(l).includes("<Button")) && component !== "Button") {
    const i = script.findIndex((l) => l.includes("@plopaton42/waypoint-vue"))
    script[i] = `import { Button, ${component} } from "@plopaton42/waypoint-vue"`
  }
  const open = `<${component}${attrs.length ? "\n    " + attrs.join("\n    ") + "\n  " : " "}`
  const tag = inner.length
    ? `  ${open}>\n${inner.map((l) => "  " + l).join("\n")}\n  </${component}>`
    : `  ${open}/>`
  return ["<script setup>", ...script, "</script>", "", "<template>", tag, "</template>"].join("\n")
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
  const iconFile = join(root, "tokens/icon.tokens.json")
  if (existsSync(iconFile)) walk(readJson(iconFile), "semantic", undefined, raw)
  // Les styles d'effet de Figma (élévations, anneaux de focus) : `--rt-effect-*`.
  const effectsFile = join(root, "tokens/styles.tokens.json")
  if (existsSync(effectsFile)) walk(readJson(effectsFile), "style", undefined, raw)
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
    return { id: [...seen].at(-1) ?? id, value: current?.raw }
  }
  // La valeur telle que la variable CSS la porte : mêmes règles que le build des tokens
  // (`spacing` et les dimensions propres d'un contrôle en pixels, opacité de 0 à 1).
  const cssValue = (/** @type {string} */ name) => {
    const { id, value } = resolveValue(name)
    if (Array.isArray(value) && typeof value[0] === "object")
      return value
        .map((/** @type {Json} */ s) =>
          [s.inset ? "inset" : "", s.offsetX, s.offsetY, s.blur, s.spread, s.color]
            .filter((part) => part !== "")
            .join(" "),
        )
        .join(", ")
    if (Array.isArray(value)) return `cubic-bezier(${value.join(", ")})`
    if (name.startsWith("dimension/opacity/")) return String(parseFloat(String(value)) / 100)
    if (typeof value === "number" && (id.startsWith("spacing/") || id.includes("[control]")))
      return `${value}px`
    return value
  }
  /** @type {Json[]} */
  // Un token `string` n'a pas de variable CSS : le build des tokens l'écarte, le catalogue aussi.
  const tokens = [...raw.entries()]
    .filter(([, token]) => token.type !== "string")
    .map(([name, token]) => ({
      name,
      cssVar: cssVarOf(name),
      tier: token.tier,
      type: token.type,
      ...(token.component ? { component: token.component } : {}),
      ...(aliasOf(token.raw) ? { alias: aliasOf(token.raw) } : {}),
      value: cssValue(name),
    }))
  // Les styles de texte de Figma : une variable `font` et une classe `.rt-text-*` par style.
  const stylesFile = join(root, "tokens/figma-styles.txt")
  if (existsSync(stylesFile)) {
    const css = stylesCss(readFileSync(stylesFile, "utf8"), { effects: false })
    for (const [, cssVar, value, figma] of css.matchAll(
      /(--rt-text-[a-z0-9-]+): (.+?); \/\*\* Style Figma (.+?)\. \*\//g,
    ))
      tokens.push({
        name: `text/${figma}`,
        cssVar: String(cssVar),
        tier: "style",
        type: "typography",
        class: String(cssVar).replace("--rt-", ".rt-"),
        value,
      })
  }
  const known = new Set(tokens.map((token) => token.cssVar))

  // Les composants qu'un composant monte lui-même : leurs feuilles CSS doivent être chargées aussi.
  const requiresOf = (/** @type {string} */ name, seen = new Set([name])) => {
    const file = join(componentsDir, name, `${pascal(name)}.vue`)
    const source = existsSync(file) ? readFileSync(file, "utf8") : ""
    for (const [, other] of source.matchAll(/from "\.\.\/([a-z-]+)\/[A-Z]/g))
      if (other && names.includes(other) && !seen.has(other)) {
        seen.add(other)
        requiresOf(other, seen)
      }
    return [...seen].filter((other) => other !== name).sort()
  }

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
      requires: requiresOf(name),
      name,
      title: contract.title,
      component: pascal(name),
      category: contract.category,
      status: contract.status,
      summary: contract.summary,
      keywords: contract.keywords ?? [],
      import: `import { ${pascal(name)} } from "@plopaton42/waypoint-vue"`,
      example: exampleOf(pascal(name), contract, docs),
      css: [name, ...requiresOf(name)].map((n) => `@plopaton42/waypoint-css/${n}.css`),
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
      ...(contract.combinations
        ? {
            combinations: {
              rule: "Quand `when` est vrai, seules les valeurs de `allow` existent : une autre combinaison n'a pas de style.",
              list: contract.combinations,
            },
          }
        : {}),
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
          ...(option.fallback ? { ifCombinationMissing: option.fallback } : {}),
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

  // Ce qu'on cherche et qui n'existe pas encore. Une entrée s'efface dès que son composant arrive.
  const missing = readJson(join(root, "tools/mcp/missing.json"))
    .filter((/** @type {Json} */ gap) => !names.includes(gap.id))
    .map((/** @type {Json} */ { need, keywords, near }) => ({
      need,
      keywords,
      ...(near ? { near } : {}),
    }))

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
      "Écouter les événements listés dans `events` : `@update:modelValue` sur une case ou un interrupteur, jamais `@click`. Button et Tag n'ont pas d'événement propre : sur Button, `@click` natif.",
      "Les attributs HTML vont à l'élément racine du composant, qui n'est pas toujours le contrôle : le `<label>` pour Checkbox et Switch, le panneau pour Popover, Tooltip et Drawer. Le nom accessible passe par les props `label`, `ariaLabel` ou `title`.",
      "Les props attendent du contenu court. Une icône se passe comme un composant Vue (leadingIcon, trailingIcon) : le design system ne livre pas de package d'icônes.",
    ],
    setup: {
      packages: [
        "@plopaton42/waypoint-tokens",
        "@plopaton42/waypoint-css",
        "@plopaton42/waypoint-vue",
      ],
      availability:
        "Packages privés, pas encore publiés sur un registre : on les consomme depuis le repo waypoint (workspace pnpm ou archive de pnpm pack).",
      imports: [
        'import "@plopaton42/waypoint-tokens/tokens.css" // toutes les variables --rt-* et les classes .rt-text-*',
        'import "@plopaton42/waypoint-css/roadtrip.css" // tous les composants ; ou une feuille par composant, listée dans `css` de get_component',
      ],
      brand:
        'Poser data-brand sur <html> : data-brand="norauto". Norauto est la seule marque livrée, et la valeur par défaut sans attribut.',
      font: "Les styles de texte appellent la fonte \"DM Sans\" (400, 500, 600, 700). Elle n'est pas livrée par les packages : l'application la charge elle-même.",
      text: "Tout texte hors composant prend un style de texte : la classe .rt-text-<style> ou font: var(--rt-text-<style>). get_tokens avec type `typography` les liste.",
      check:
        "Avant de rendre un écran : `npx waypoint-check src` (package @plopaton42/waypoint-check) relève les valeurs en dur avec le token à prendre, les props hors contrat et les tokens inconnus. Avec `--url`, il contrôle aussi la page ouverte.",
      layout:
        "Mise en page hors composant : couleurs Semantic color/scene/* (fonds, textes, bordures), espacements dimension/gap/* et dimension/padding-x|y/*, rayons dimension/radius/*, ombres effect/elevation/*.",
    },
    components,
    missing,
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
    "## Installation",
    "",
    `Packages : ${catalog.setup.packages.join(", ")}.`,
    "",
    "```ts",
    ...catalog.setup.imports,
    "```",
    "",
    ...["availability", "brand", "font", "text", "layout", "check"].map(
      (key) => `- ${catalog.setup[key]}`,
    ),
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
    "## Pas encore dans Roadtrip",
    "",
    ...catalog.missing.map((/** @type {Json} */ gap) => `- ${gap.need}`),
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
