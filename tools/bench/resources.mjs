// Ressources données aux agents, tirées du catalogue du MCP pour que les trois bras
// lisent le même savoir : le bras A en skill (spécification sans code), le bras B
// en documentation de package, le bras C par le serveur MCP lui-même.
import { existsSync } from "node:fs"
import { join } from "node:path"
import { ROOT, readJson } from "./lib.mjs"

const CATALOG = join(ROOT, "packages/mcp/dist/catalog.json")

export function loadCatalog() {
  if (!existsSync(CATALOG)) {
    throw new Error("Catalogue absent : lancer `pnpm --filter @plopaton42/waypoint-mcp build`.")
  }
  return readJson(CATALOG)
}

const cell = (value) =>
  String(value ?? "")
    .replaceAll("|", "\\|")
    .replaceAll("\n", " ")

function propsTable(props, withCode) {
  if (!props?.length) return ""
  const head = withCode
    ? "| Prop | Type | Valeurs | Défaut | Description |\n| --- | --- | --- | --- | --- |"
    : "| Option | Valeurs | Par défaut | Description |\n| --- | --- | --- | --- |"
  const rows = props.map((p) => {
    const values = p.values
      ? p.values.join(", ")
      : p.item
        ? "liste : " + p.item.map((i) => i.name).join(", ")
        : ""
    return withCode
      ? `| \`${p.name}\`${p.required ? " (obligatoire)" : ""} | ${cell(p.type)} | ${cell(values)} | ${cell(p.default)} | ${cell(p.description)} |`
      : `| ${p.name}${p.required ? " (obligatoire)" : ""} | ${cell(values || p.type)} | ${cell(p.default)} | ${cell(p.description)} |`
  })
  return [head, ...rows].join("\n")
}

function a11yBlock(a11y) {
  if (!a11y) return ""
  const lines = []
  if (a11y.element) lines.push(`Élément : ${a11y.element}.`)
  if (a11y.role) lines.push(`Rôle : \`${a11y.role}\`.`)
  if (a11y.keyboard?.length) {
    lines.push("", "| Touches | Action |", "| --- | --- |")
    for (const k of a11y.keyboard) lines.push(`| ${cell(k.keys)} | ${cell(k.action)} |`)
  }
  if (a11y.rules?.length) lines.push("", ...a11y.rules.map((r) => `- ${r}`))
  return lines.join("\n")
}

function motionBlock(motion) {
  if (!motion?.length) return ""
  return motion.map((m) => `- ${m.trigger} : ${m.property} (${m.duration}, ${m.easing})`).join("\n")
}

function chooserBlock(chooser) {
  if (!chooser?.length) return ""
  return chooser
    .map((step) => {
      const opts = (step.options ?? []).map(
        (o) => `  - ${o.when} : ${JSON.stringify(o.set)}. ${o.why ?? ""}`,
      )
      return [`- ${step.question}`, ...opts].join("\n")
    })
    .join("\n")
}

// withCode = true : doc de package (bras B). false : spécification de design (bras A).
export function componentDoc(entry, { withCode }) {
  const parts = [`# ${entry.title}`, "", entry.summary ?? ""]
  if (withCode) {
    parts.push("", "## Import", "", "```ts", entry.import, "```")
    if (entry.example) parts.push("", "## Exemple", "", "```vue", entry.example, "```")
    parts.push("", "## Props", "", propsTable(entry.props, true))
    if (entry.slots?.length)
      parts.push(
        "",
        "## Slots",
        "",
        ...entry.slots.map((s) => `- \`${s.name}\` : ${s.description ?? ""}`),
      )
    if (entry.events?.length)
      parts.push(
        "",
        "## Événements",
        "",
        ...entry.events.map((e) => `- \`${e.name}\` (${e.payload ?? ""}) : ${e.description ?? ""}`),
      )
  } else {
    parts.push("", "## Options", "", propsTable(entry.props, false))
    if (entry.tokens?.length)
      parts.push("", "## Tokens à utiliser", "", entry.tokens.map((t) => `\`${t}\``).join(", "))
  }
  parts.push("", "## Accessibilité et clavier", "", a11yBlock(entry.a11y))
  const motion = motionBlock(entry.motion)
  if (motion) parts.push("", "## Animations", "", motion)
  const chooser = chooserBlock(entry.chooser)
  if (chooser) parts.push("", "## Comment choisir", "", chooser)
  if (entry.usage) parts.push("", "## Usage", "", entry.usage.replace(/^## /gm, "### "))
  return parts.join("\n") + "\n"
}

export function generalRules(catalog, { withCode }) {
  const rules = (catalog.rules ?? []).map((r) => `- ${r}`)
  // La mise en place, sans les imports (déjà faits) ni les renvois aux outils du MCP.
  const setup = Object.entries(catalog.setup ?? {})
    .filter(([key, value]) => !["packages", "imports"].includes(key) && typeof value === "string")
    .map(([, value]) =>
      value
        .split(/(?<=\.)\s+/)
        .filter((s) => !s.includes("get_"))
        .join(" "),
    )
    .filter(Boolean)
    .map((r) => `- ${r}`)
  const head = withCode
    ? "Les composants viennent du package `@plopaton42/waypoint-vue`. Les styles des composants (`@plopaton42/waypoint-css/roadtrip.css`) et les tokens (`@plopaton42/waypoint-tokens/tokens.css`) sont déjà importés dans `src/main.js`."
    : "Il n'y a pas de bibliothèque de composants : chaque composant décrit ici est une spécification à construire soi-même. Les tokens (`@plopaton42/waypoint-tokens/tokens.css`, variables `--rt-*` et classes `.rt-text-*`) sont déjà importés dans `src/main.js`."
  return [head, "", ...setup, ...rules].join("\n")
}

// Skill du bras A : SKILL.md + une référence par composant.
export function skillFiles(catalog) {
  const index = catalog.components.map(
    (c) => `- [${c.title}](references/${c.name}.md) : ${c.summary ?? ""}`,
  )
  const files = {
    "SKILL.md": [
      "---",
      "name: roadtrip-ui",
      "description: Design system Roadtrip (Norauto, Auto5) : tokens, règles et spécification de chaque composant. À lire avant de coder une interface.",
      "---",
      "",
      "# Roadtrip UI",
      "",
      generalRules(catalog, { withCode: false }),
      "",
      "## Composants",
      "",
      ...index,
      "",
    ].join("\n"),
  }
  for (const c of catalog.components)
    files[`references/${c.name}.md`] = componentDoc(c, { withCode: false })
  return files
}

// Doc du bras B : README + une page par composant.
export function docFiles(catalog) {
  const index = catalog.components.map(
    (c) => `- [${c.title}](components/${c.name}.md) : ${c.summary ?? ""}`,
  )
  const files = {
    "README.md": [
      "# Roadtrip : documentation des composants",
      "",
      generalRules(catalog, { withCode: true }),
      "",
      "## Composants",
      "",
      ...index,
      "",
    ].join("\n"),
  }
  for (const c of catalog.components)
    files[`components/${c.name}.md`] = componentDoc(c, { withCode: true })
  return files
}
