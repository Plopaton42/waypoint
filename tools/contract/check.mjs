// Valide les contrats de composants : schéma JSON, puis règles de gouvernance des props
// et existence des tokens. Tout ce qui est ici est déterministe : aucun avis.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import Ajv from "ajv"
import { pascal } from "../check-structure.mjs"
import { componentTokenFiles } from "../tokens/build.mjs"
import { cssVarName } from "../tokens/lines.mjs"
import { parseStyles, slug } from "../tokens/styles.mjs"
import { allSelections, isAllowed, resolveChooser } from "./docs.mjs"

const here = fileURLToPath(new URL(".", import.meta.url))
const schema = JSON.parse(readFileSync(join(here, "contract.schema.json"), "utf8"))
const validate = new Ajv({ allErrors: true }).compile(schema)
const docsSchema = JSON.parse(readFileSync(join(here, "docs.schema.json"), "utf8"))
const validateDocs = new Ajv({ allErrors: true }).compile(docsSchema)

const CATEGORY_ORDER = ["intent", "variant", "size", "state", "modifier", "content", "behavior"]
const SIZE_SCALE = ["xxs", "xs", "sm", "md", "lg", "xl", "xxl"]
const INTENT_ACTION = ["default", "destructive", "alternative"]
// `special` : hors jugement, pour ce qui sort du lot (nouveauté, contenu généré, sélection unique).
const INTENT_FEEDBACK = ["default", "info", "success", "warning", "danger", "special"]
const STATE_FIGMA = ["default", "hover", "focus", "active", "disabled"]
const STATE_VUE = ["default", "active", "disabled"]
const FIGMA_ONLY = ["state", "iconOnly", "iconSwap"]
const FORBIDDEN_NAMES = [
  ...["color", "severity", "theme", "kind", "style", "appearance", "sizing", "dimension", "scale"],
  ...["leftIcon", "rightIcon", "startIcon", "endIcon"],
]

/**
 * @typedef {{ name: string, category: string, type: string, values?: string[],
 *   default?: string | boolean | number, platform: string }} Prop
 * @typedef {{ all: Set<string>, primitives: Set<string> }} KnownTokens
 */

/** @param {string[]} values @param {string[]} allowed */
const subset = (values, allowed) => values.every((value) => allowed.includes(value))

/**
 * @param {unknown} contract contenu du fichier
 * @param {string} folder nom du dossier du composant
 * @param {KnownTokens} tokens variables CSS connues
 * @returns {string[]} une ligne par erreur
 */
export function checkContract(contract, folder, tokens) {
  if (!validate(contract)) {
    return (validate.errors ?? []).map(
      (error) => `schéma : ${error.instancePath || "/"} ${error.message}`,
    )
  }
  const c = /** @type {Record<string, any>} */ (contract)
  /** @type {string[]} */
  const errors = []
  /** @type {Prop[]} */
  const props = c.props

  if (c.name !== folder) errors.push(`name « ${c.name} » différent du dossier « ${folder} »`)
  if (c.title !== pascal(c.name)) errors.push(`title doit être « ${pascal(c.name)} »`)

  let rank = 0
  const seen = new Set()
  for (const prop of props) {
    const at = `prop ${prop.name}`
    const position = CATEGORY_ORDER.indexOf(prop.category)
    if (position < rank)
      errors.push(`${at} : hors de l'ordre canonique (${CATEGORY_ORDER.join(", ")})`)
    rank = Math.max(rank, position)

    if (seen.has(prop.name)) errors.push(`${at} : déclarée deux fois`)
    seen.add(prop.name)
    if (!/^[a-z][a-zA-Z0-9]*$/.test(prop.name)) errors.push(`${at} : doit être en camelCase`)
    if (FORBIDDEN_NAMES.includes(prop.name)) errors.push(`${at} : nom interdit`)
    if (prop.name === "type" && prop.category !== "behavior")
      errors.push(`${at} : « type » est réservé à l'attribut HTML (catégorie behavior)`)
    if (prop.type === "boolean" && /^(is|has|can|with)[A-Z]/.test(prop.name))
      errors.push(`${at} : booléen sans préfixe is, has, can ou with`)

    const values = prop.values ?? []
    if (prop.type === "enum") {
      if (values.length === 0) errors.push(`${at} : un enum liste ses valeurs`)
      if (new Set(values).size !== values.length) errors.push(`${at} : valeurs en double`)
      if (prop.default !== undefined && !values.includes(String(prop.default)))
        errors.push(`${at} : défaut « ${prop.default} » absent des valeurs`)
    } else if (values.length > 0) errors.push(`${at} : seules les props enum ont des valeurs`)
    const list = /** @type {any} */ (prop)
    if (prop.type === "list") {
      if (!list.item) errors.push(`${at} : une liste décrit ses éléments (item)`)
      if (prop.platform !== "vue")
        errors.push(`${at} : une liste est une prop Vue, Figma la représente par un atome`)
    } else if (list.item || list.demo)
      errors.push(`${at} : item et demo sont réservés au type list`)
    if (prop.type === "boolean" && prop.default !== undefined && typeof prop.default !== "boolean")
      errors.push(`${at} : le défaut d'un booléen est true ou false`)

    for (const category of ["intent", "variant", "size", "state"]) {
      if (prop.category === category && prop.name !== category)
        errors.push(`${at} : une prop de catégorie ${category} s'appelle « ${category} »`)
      if (prop.name === category && prop.category !== category)
        errors.push(`${at} : doit être de catégorie ${category}`)
    }
    if (prop.category === "intent") {
      if (prop.default !== "default") errors.push(`${at} : le défaut est « default »`)
      if (!subset(values, INTENT_ACTION) && !subset(values, INTENT_FEEDBACK))
        errors.push(`${at} : valeurs d'une seule famille, action ou feedback`)
    }
    if (prop.category === "size") {
      // Ordre croissant dans l'échelle. La contiguïté n'est pas exigée : Accordion a sm et lg.
      const ranks = values.map((value) => SIZE_SCALE.indexOf(value))
      if (ranks.some((rank, index) => rank < 0 || (index > 0 && rank <= (ranks[index - 1] ?? -1))))
        errors.push(`${at} : valeurs de ${SIZE_SCALE.join(" ")}, en ordre croissant`)
    }
    if (prop.category === "state") {
      if (prop.platform === "vue") errors.push(`${at} : jamais Vue-only`)
      const allowed = prop.platform === "figma" ? STATE_FIGMA : STATE_VUE
      if (!values.includes("default")) errors.push(`${at} : la valeur de repos est « default »`)
      if (!subset(values, allowed)) errors.push(`${at} : valeurs permises : ${allowed.join(", ")}`)
    }
    // Une prop interne à un atome privé (`figma.atom`) reste dans Figma : elle n'a pas d'équivalent Vue.
    // Sur un composant composé (prop de type list), les `showX` du component set racine
    // prévisualisent les éléments : en code, ils se pilotent élément par élément.
    // Un `showX` reste aussi dans Figma quand le Vue a la prop de contenu `x`, ou le slot `x` :
    // son absence vaut false.
    const content = prop.name.slice(4, 5).toLowerCase() + prop.name.slice(5)
    const preview =
      /^show[A-Z]/.test(prop.name) &&
      (props.some((other) => other.type === "list" || (other.name === content && other !== prop)) ||
        (c.slots ?? []).some((/** @type {{ name: string }} */ slot) => slot.name === content))
    const internal = Boolean(/** @type {any} */ (prop).figma?.atom) || preview
    if (
      prop.platform === "figma" &&
      !internal &&
      !FIGMA_ONLY.includes(prop.name) &&
      !prop.name.endsWith("Swap")
    )
      errors.push(
        `${at} : prop Figma-only non autorisée (${FIGMA_ONLY.join(", ")}, *Swap, prop d'atome)`,
      )
  }

  // Un composant qui se pilote au clavier se nomme : il expose `label`, `ariaLabel` ou, pour un
  // calque qui porte un titre visible, `title` côté Vue.
  const named = props.some(
    (prop) => prop.platform !== "figma" && ["label", "ariaLabel", "title"].includes(prop.name),
  )
  if ((c.a11y?.keyboard ?? []).length > 0 && !named)
    errors.push(
      "a11y : composant interactif sans prop `label`, `ariaLabel` ni `title` pour le nommer",
    )

  const byName = new Map(props.map((prop) => [prop.name, prop]))
  for (const rule of c.combinations ?? []) {
    for (const [name, value] of Object.entries({ ...rule.when, ...rule.allow })) {
      const prop = byName.get(name)
      if (!prop) errors.push(`combinations : prop « ${name} » inconnue`)
      else if (![value].flat().every((v) => (prop.values ?? []).includes(v)))
        errors.push(`combinations : valeur inconnue pour « ${name} »`)
    }
  }

  const used = [
    ...(c.tokens ?? []),
    ...(c.motion ?? []).flatMap((/** @type {any} */ m) => [m.duration, m.easing]),
  ]
  for (const name of used) {
    if (!tokens.all.has(name)) errors.push(`token ${name} : inexistant`)
    else if (tokens.primitives.has(name))
      errors.push(`token ${name} : primitive, passer par un token Semantic ou de composant`)
  }
  return errors
}

/**
 * Valide la documentation structurée d'un composant contre son contrat.
 * @param {unknown} docs contenu de `<nom>.docs.json`
 * @param {unknown} contract contrat du même composant, déjà valide
 * @returns {string[]} une ligne par erreur
 */
/**
 * @param {unknown} docs
 * @param {unknown} contract
 * @param {string} [usage] texte de <nom>.usage.md, pour contrôler les sections illustrées
 * @param {Map<string, any>} [contracts] tous les contrats, pour contrôler les composants cités
 */
export function checkDocs(docs, contract, usage, contracts) {
  if (!validateDocs(docs)) {
    return (validateDocs.errors ?? []).map(
      (error) => `docs, schéma : ${error.instancePath || "/"} ${error.message}`,
    )
  }
  const d = /** @type {Record<string, any>} */ (docs)
  const c = /** @type {Record<string, any>} */ (contract)
  /** @type {Map<string, Prop>} */
  const props = new Map(
    c.props
      .filter((/** @type {Prop} */ p) => p.platform !== "figma")
      .map((/** @type {Prop} */ p) => [p.name, p]),
  )
  /** @type {string[]} */
  const errors = []
  /** @param {Record<string, unknown>} values @param {string} at */
  const checkProps = (values, at) => {
    for (const [name, value] of Object.entries(values)) {
      const prop = props.get(name)
      if (!prop) errors.push(`docs, ${at} : prop « ${name} » absente du contrat`)
      else if (prop.type === "enum" && !(prop.values ?? []).includes(String(value)))
        errors.push(`docs, ${at} : « ${value} » n'est pas une valeur de ${name}`)
    }
    if (!isAllowed(c.combinations, values))
      errors.push(`docs, ${at} : combinaison absente du contrat (${JSON.stringify(values)})`)
  }

  for (const pair of d.doDont ?? [])
    for (const side of ["do", "dont"])
      for (const example of pair[side].examples) checkProps(example, `« ${pair.title} »`)

  // Une illustration d'usage vise une section qui existe, et ne montre que des props du contrat.
  const sections = new Set((usage ?? "").match(/^## .+$/gm)?.map((line) => line.slice(3).trim()))
  for (const figure of d.usage ?? []) {
    const at = `usage « ${figure.section} »`
    if (usage !== undefined && !sections.has(figure.section))
      errors.push(`docs, ${at} : section absente de <nom>.usage.md`)
    if (figure.vary) {
      const prop = props.get(figure.vary)
      if (!prop || !["enum", "boolean"].includes(prop.type))
        errors.push(
          `docs, ${at} : « ${figure.vary} » n'est pas une prop enum ou booléenne du contrat`,
        )
    }
    // Un composant proposé à la place existe, et ses props sont celles de son contrat.
    for (const other of figure.instead ?? []) {
      const target = contracts?.get(other.component)
      if (contracts && !target)
        errors.push(`docs, ${at} : composant « ${other.component} » introuvable`)
      for (const name of Object.keys(other.props ?? {}))
        if (target && !target.props.some((/** @type {Prop} */ p) => p.name === name))
          errors.push(`docs, ${at} : prop « ${name} » absente du contrat de ${other.component}`)
    }
    if (figure.base) checkProps(figure.base, at)
    for (const example of figure.examples ?? [])
      checkProps({ ...figure.base, ...example.props }, at)
  }

  const steps = d.chooser?.steps ?? []
  for (const step of steps) {
    const ids = step.options.map((/** @type {{ id: string }} */ option) => option.id)
    if (new Set(ids).size !== ids.length)
      errors.push(`docs, guide de choix « ${step.title} » : identifiants en double`)
  }
  if (steps.length > 0) {
    for (const selection of allSelections(steps)) {
      const result = resolveChooser(steps, selection, c.combinations)
      const before = errors.length
      checkProps(result.props, `guide de choix [${selection.join(", ")}]`)
      if (errors.length > before) break
    }
  }
  return errors
}

/** @param {unknown} node @param {string[]} path @param {Set<string>} out */
function collect(node, path, out) {
  if (typeof node !== "object" || node === null) return
  if ("$value" in node) out.add(cssVarName(path))
  else for (const [key, child] of Object.entries(node)) collect(child, [...path, key], out)
}

/**
 * @param {string} tokensDir
 * @param {string} [componentsDir]
 * @returns {KnownTokens}
 */
export function loadTokens(tokensDir, componentsDir) {
  const all = new Set()
  const primitives = new Set()
  const files = readdirSync(tokensDir)
    .filter((name) => name.endsWith(".tokens.json"))
    .map((name) => join(tokensDir, name))
  for (const file of [...files, ...(componentsDir ? componentTokenFiles(componentsDir) : [])]) {
    const tree = JSON.parse(readFileSync(file, "utf8"))
    collect(tree, [], all)
    if (file.endsWith("primitives.tokens.json")) collect(tree, [], primitives)
  }
  // Les styles de texte de Figma sont des tokens à part entière : `--rt-text-<style>`.
  const styles = join(tokensDir, "figma-styles.txt")
  if (existsSync(styles))
    for (const style of parseStyles(readFileSync(styles, "utf8")).text)
      all.add(`--rt-text-${slug(style.name)}`)
  return { all, primitives }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve("components")
  const tokens = loadTokens(resolve("tokens"), root)
  let failed = 0
  let count = 0
  /** @type {Map<string, any>} */
  const contracts = new Map()
  for (const name of existsSync(root) ? readdirSync(root).sort() : []) {
    const file = join(root, name, `${name}.contract.json`)
    if (existsSync(file)) contracts.set(name, JSON.parse(readFileSync(file, "utf8")))
  }
  for (const name of existsSync(root) ? readdirSync(root).sort() : []) {
    const file = join(root, name, `${name}.contract.json`)
    if (!statSync(join(root, name)).isDirectory() || !existsSync(file)) continue
    count++
    const contract = JSON.parse(readFileSync(file, "utf8"))
    const errors = checkContract(contract, name, tokens)
    const docsFile = join(root, name, `${name}.docs.json`)
    const usageFile = join(root, name, `${name}.usage.md`)
    if (errors.length === 0 && existsSync(docsFile))
      errors.push(
        ...checkDocs(
          JSON.parse(readFileSync(docsFile, "utf8")),
          contract,
          existsSync(usageFile) ? readFileSync(usageFile, "utf8") : undefined,
          contracts,
        ),
      )
    for (const error of errors) {
      console.error(`components/${name} : ${error}`)
      failed++
    }
  }
  if (failed > 0) process.exit(1)
  console.log(`Contrats conformes (${count}).`)
}
