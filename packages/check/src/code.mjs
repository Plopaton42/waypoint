// Contrôle d'un fichier source : son style et son usage des composants Roadtrip. Fonctions pures,
// sans disque ni navigateur, pour servir aussi bien la commande que l'outil d'un agent.
import { parse } from "vue/compiler-sfc"
import { checkList, listsIn } from "./lists.mjs"
import {
  checkDeclaration,
  checkStyle,
  checkTailwind,
  checkTokens,
  withoutComments,
} from "./style.mjs"

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {import("./style.mjs").Problem} Problem */

const PACKAGE = "@plopaton42/waypoint-vue"
const camel = (/** @type {string} */ name) =>
  name.replace(/-(\w)/g, (_, /** @type {string} */ letter) => letter.toUpperCase())
export const flat = (/** @type {string} */ name) => name.replace(/-/g, "").toLowerCase()

// Attributs que Vue et HTML acceptent partout : ils vont à l'élément racine du composant.
const NATIVE =
  /^(?:id|class|style|key|ref|is|slot|part|exportparts|title|hidden|tabindex|role|lang|dir|translate|name|form\w*|accesskey|autofocus|autocomplete|autocapitalize|autocorrect|spellcheck|contenteditable|inputmode|enterkeyhint|virtualkeyboardpolicy|required|readonly|minlength|maxlength|pattern|target|rel|hreflang|ping|referrerpolicy|download|draggable|inert|nonce|popover\w*|command\w*|interestfor|item(?:prop|scope|type|id|ref)|data-.+|aria-.+|v-.+|on[a-z]+)$/i
// Événements qui remontent de l'élément racine sans que le composant les déclare.
const DOM_EVENT =
  /^(?:click|dblclick|auxclick|contextmenu|wheel|scroll|scrollend|resize|(?:mouse|pointer|touch|key|drag|animation|transition|composition)\w+|drag|drop|focus|blur|focusin|focusout|change|input|beforeinput|invalid|reset|submit|select|copy|cut|paste|(?:got|lost)pointercapture|vue:\w+|vnode.+)$/i
const VALUE_CONTROLS = ["Checkbox", "Radio", "Switch"]

/**
 * Les imports d'un script : le nom local, le nom d'origine (`default`, ou `*` pour tout le module)
 * et le module.
 * @param {string} script
 */
export function importsIn(script) {
  /** @type {{ local: string, name: string, from: string }[]} */
  const imports = []
  for (const [, clause = "", from = ""] of script.matchAll(
    /import\s+(?!type\b)([^;"']*?)\s+from\s*["']([^"']+)["']/g,
  )) {
    const space = clause.match(/\*\s*as\s+(\w+)/)?.[1]
    if (space) imports.push({ local: space, name: "*", from })
    const single = clause.match(/^\s*(\w+)\s*(?:,|$)/)?.[1]
    if (single) imports.push({ local: single, name: "default", from })
    for (const part of (clause.match(/\{([^}]*)\}/)?.[1] ?? "").split(",")) {
      const [name = "", alias] = part.trim().split(/\s+as\s+/)
      if (name && !name.startsWith("type ")) imports.push({ local: alias ?? name, name, from })
    }
  }
  return imports
}

/**
 * Rend la fonction qui dit quel composant Roadtrip se cache derrière une balise du fichier.
 * @param {ReturnType<typeof importsIn>} imports
 * @param {Json} catalog
 * @param {boolean} global
 * @returns {(tag: string) => Json | undefined}
 */
export function finder(imports, catalog, global) {
  const named = (/** @type {string | undefined} */ name) =>
    catalog.components.find((/** @type {Json} */ c) => flat(c.component) === flat(name ?? ""))
  const ours = imports.filter(({ from }) => from === PACKAGE)
  const aliases = new Map(ours.map(({ local, name }) => [flat(local), name]))
  return (tag) => {
    const [space, member] = tag.split(".")
    if (member)
      return ours.some(({ local, name }) => name === "*" && local === space)
        ? named(member)
        : undefined
    return named(aliases.get(flat(tag)) ?? (global ? tag : undefined))
  }
}

/** Une valeur écrite en clair : `'sm'`, `3`, `true`. */
const literal = (/** @type {string} */ text) => {
  if (/^(["'`])[^"'`${}]*\1$/.test(text)) return text.slice(1, -1)
  if (/^-?\d+(?:\.\d+)?$/.test(text)) return Number(text)
  return text === "true" || text === "false" ? text === "true" : undefined
}

/**
 * Les valeurs qu'un attribut peut prendre, quand elles sont écrites en clair : une seule, ou les
 * deux branches de `ok ? 'a' : 'b'`.
 * @param {Json} attribute
 * @returns {(string | number | boolean)[]}
 */
const literalsOf = (attribute) => {
  if (attribute.type === 6) return [attribute.value?.content ?? ""]
  const text = attribute.exp?.content?.trim() ?? ""
  const branches = text.match(/^[^?]+\?(?![.?])([^?:]+):([^?:]+)$/)?.slice(1) ?? [text]
  return branches.flatMap((/** @type {string} */ branch) => literal(branch.trim()) ?? [])
}

/**
 * Vrai si une valeur écrite en clair convient au type de la prop.
 * @param {Json} contract
 * @param {string | number | boolean} value
 */
const fits = (contract, value) => {
  if (contract.values) return contract.values.map(String).includes(String(value))
  // Vue lit `disabled` et `disabled="disabled"` comme vrai ; `disabled="false"` aussi, par erreur.
  if (contract.type === "boolean")
    return typeof value === "boolean" || value === "" || flat(String(value)) === flat(contract.name)
  return contract.type !== "number" || typeof value === "number"
}

/**
 * @param {Json} element
 * @param {Json} component
 * @param {ReturnType<typeof listsIn>} lists
 * @returns {Problem[]}
 */
function checkUse(element, component, lists) {
  /** @type {Problem[]} */
  const problems = []
  const title = component.component
  const report = (
    /** @type {Json} */ node,
    /** @type {string} */ rule,
    /** @type {string} */ message,
  ) => problems.push({ line: node.loc.start.line, rule, level: "error", message })
  const props = new Map(component.props.map((/** @type {Json} */ p) => [p.name, p]))
  /** @type {Record<string, unknown>} */
  const given = {}
  let spread = false

  for (const attribute of element.props) {
    const { type, name } = attribute
    const argument = attribute.arg?.isStatic === false ? undefined : attribute.arg?.content
    // `@click`, `:onClick` et `onClick` posent le même écouteur.
    const listener = type === 6 ? name : name === "bind" ? argument : undefined
    if ((type === 7 && name === "on") || /^on[A-Z]/.test(listener ?? "")) {
      const written = listener
        ? `${listener.charAt(2).toLowerCase()}${listener.slice(3)}`
        : argument
      if (!written) continue
      const event = written.includes(":")
        ? written.replace(
            /:(.+)$/,
            (/** @type {string} */ _, /** @type {string} */ n) => `:${camel(n)}`,
          )
        : camel(written)
      if (!component.events.includes(event) && !DOM_EVENT.test(written))
        report(
          attribute,
          "evenement-inconnu",
          `${title} n'émet pas ${event}. Événements : ${component.events.join(", ") || "aucun"}.`,
        )
      if (["click", "change", "input"].includes(event) && VALUE_CONTROLS.includes(title))
        report(
          attribute,
          "evenement-natif",
          `Sur ${title}, écoutez update:modelValue : @${event} ne donne pas la valeur choisie.`,
        )
      continue
    }
    if (type === 7 && name === "bind" && !argument) {
      spread = true
      continue
    }
    if (type === 7 && !["bind", "model"].includes(name)) continue
    if (attribute.arg && argument === undefined) {
      spread = true
      continue
    }
    const model = type === 7 && name === "model"
    const written = model ? (argument ?? "modelValue") : type === 6 ? name : argument
    const prop = camel(written)
    const contract = props.get(prop)
    const values = model ? [] : literalsOf(attribute)
    given[prop] = values.length === 1 ? values[0] : undefined
    if (model && !component.events.includes(`update:${prop}`)) {
      report(
        attribute,
        "prop-inconnue",
        `${title} n'accepte pas v-model${argument ? `:${argument}` : ""}.`,
      )
      continue
    }
    if (!contract) {
      if (component.figmaOnly.includes(prop))
        report(
          attribute,
          "prop-figma",
          `${title} : ${written} n'existe que dans Figma. En code, l'état vient du navigateur ou de disabled.`,
        )
      else if (!NATIVE.test(written))
        report(
          attribute,
          "prop-inconnue",
          `${title} n'a pas de prop ${written}. Props : ${[...props.keys()].join(", ")}.`,
        )
      continue
    }
    if (contract.item && type === 7) problems.push(...checkList(attribute, contract, title, lists))
    for (const value of values)
      if (!fits(contract, value))
        report(
          attribute,
          "valeur-de-prop",
          contract.values
            ? `${title} : ${written}="${value}" n'existe pas. Valeurs : ${contract.values.join(", ")}.`
            : `${title} : ${written} attend un ${contract.type === "boolean" ? "booléen" : "nombre"}, pas la chaîne "${value}". Écrivez :${written}="…".`,
        )
  }

  if (!spread)
    for (const { name, required } of component.props)
      if (required && !(name in given))
        report(element, "prop-manquante", `${title} : la prop ${name} est obligatoire.`)

  for (const { when, allow } of component.combinations) {
    if (!Object.entries(when).every(([prop, value]) => given[prop] === value)) continue
    for (const [prop, values] of Object.entries(allow)) {
      const value = given[prop]
      if (value !== undefined && !values.includes(value))
        report(
          element,
          "combinaison",
          `${title} : ${prop}="${value}" n'existe pas avec ${Object.entries(when)
            .map(([name, v]) => `${name}="${v}"`)
            .join(" ")}. Valeurs : ${values.join(", ")}.`,
        )
    }
  }
  return problems
}

/**
 * @param {Json} node
 * @param {(tag: string) => Json | undefined} find
 * @param {Json} catalog
 * @param {(Problem & { tag: number })[]} problems
 * @param {ReturnType<typeof listsIn>} lists
 */
function walk(node, find, catalog, problems, lists) {
  if (node.type === 1) {
    const tag = node.loc.start.line
    const add = (/** @type {Problem[]} */ list) =>
      problems.push(...list.map((problem) => ({ ...problem, tag })))
    // `<button>` reste du HTML, même dans un fichier qui importe Button.
    const component = node.tagType === 1 ? find(node.tag) : undefined
    if (component) add(checkUse(node, component, lists))
    for (const attribute of node.props) {
      const line = attribute.loc.start.line
      const name = attribute.type === 6 ? attribute.name : attribute.arg?.content
      const text = attribute.type === 6 ? attribute.value?.content : attribute.exp?.content
      if (!text) continue
      if (name === "class") add(checkTailwind(text, line, catalog))
      if (name !== "style") continue
      if (attribute.type === 6) {
        // Un style en ligne inachevé ne s'applique pas : il ne mérite qu'un avis.
        add(
          checkStyle(text, catalog, line).map((problem) =>
            problem.rule === "lecture" ? { ...problem, level: "warning" } : problem,
          ),
        )
        continue
      }
      add(checkTokens(text, catalog, line))
      for (const [, property = "", , value = ""] of text.matchAll(
        /["']?((?!\d)[\w-]+)["']?\s*:\s*(["'`])((?:(?!\2).)*)\2/g,
      ))
        add(
          checkDeclaration(
            property.replace(/[A-Z]/g, (/** @type {string} */ c) => `-${c.toLowerCase()}`),
            value.replace(/\$\{[^}]*\}/g, "x"),
            line,
            catalog,
          ),
        )
    }
  }
  for (const child of node.children ?? []) walk(child, find, catalog, problems, lists)
}

/** Une dispense vaut sur sa ligne, sur la suivante et, dans un template, sur toute la balise. */
const IGNORE = /waypoint-ignore\s*:\s*(?!\*\/|-->)\S/
const COMMENT_LINE = /^\s*(?:\/\*|\/\/|<!--)/

/**
 * @param {string} source
 * @param {string} file nom du fichier, pour son extension
 * @param {Json} catalog
 * @param {{ global?: boolean, link?: (file: string, imports: ReturnType<typeof importsIn>) => ReturnType<typeof importsIn> }} [options]
 *   `global` : les composants sont enregistrés pour toute l'application, donc reconnus à leur nom
 *   sans import. `link` suit les réexports (voir modules.mjs).
 * @returns {{ problems: Problem[], ignored: number }}
 */
export function checkSource(source, file, catalog, { global = false, link } = {}) {
  /** @type {(Problem & { tag?: number })[]} */
  const problems = []
  const style = file.match(/\.(css|scss|less)$/)?.[1]
  const skipped = (/** @type {number} */ line, /** @type {string} */ what) =>
    problems.push({
      line,
      rule: "non-controle",
      level: "warning",
      message: `${what} : ce bloc n'est pas contrôlé.`,
    })
  if (style) problems.push(...checkStyle(source, catalog, 1, style))
  else if (file.endsWith(".vue")) {
    const { descriptor, errors } = parse(source, { filename: file, sourceMap: false })
    const { template } = descriptor
    // Un fichier sans template ni script n'est pas une erreur de Roadtrip.
    if (template || descriptor.script || descriptor.scriptSetup)
      for (const error of errors)
        problems.push({
          line: /** @type {Json} */ (error).loc?.start.line ?? 1,
          rule: "lecture",
          level: "error",
          message: `Fichier illisible : ${error.message}`,
        })
    const scripts = [descriptor.script, descriptor.scriptSetup].flatMap((block) => block ?? [])
    const written = importsIn(scripts.map((block) => block.content).join("\n"))
    const imports = link ? link(file, written) : written
    const find = finder(imports, catalog, global)
    if (template?.lang && template.lang !== "html")
      skipped(template.loc.start.line, `Template ${template.lang}`)
    else if (template?.ast)
      walk(
        template.ast,
        find,
        catalog,
        /** @type {(Problem & { tag: number })[]} */ (problems),
        listsIn(scripts),
      )
    for (const block of scripts)
      problems.push(...checkTokens(withoutComments(block.content), catalog, block.loc.start.line))
    for (const { content, loc, lang = "css" } of descriptor.styles)
      if (["css", "postcss", "scss", "less"].includes(lang))
        problems.push(...checkStyle(content, catalog, loc.start.line, lang))
      else skipped(loc.start.line, `Style ${lang}`)
  } else problems.push(...checkTokens(withoutComments(source), catalog))

  const lines = source.split("\n")
  const above = (/** @type {number} */ line) => {
    const text = lines[line - 2] ?? ""
    return COMMENT_LINE.test(text) && IGNORE.test(text)
  }
  const kept = problems.filter(
    ({ line, tag }) =>
      !IGNORE.test(lines[line - 1] ?? "") && !above(line) && !(tag !== undefined && above(tag)),
  )
  return {
    problems: kept
      .map(({ line, rule, level, message }) => ({ line, rule, level, message }))
      .sort((a, b) => a.line - b.line),
    ignored: problems.length - kept.length,
  }
}
