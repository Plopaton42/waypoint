// Contrôle d'un fichier source : son style et son usage des composants Roadtrip. Fonctions pures,
// sans disque ni navigateur, pour servir aussi bien la commande que l'outil d'un agent.
import { parse } from "vue/compiler-sfc"
import { checkDeclaration, checkStyle, checkTokens } from "./style.mjs"

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {import("./style.mjs").Problem} Problem */

const PACKAGE = "@plopaton42/waypoint-vue"
const camel = (/** @type {string} */ name) =>
  name.replace(/-(\w)/g, (_, /** @type {string} */ letter) => letter.toUpperCase())
const flat = (/** @type {string} */ name) => name.replace(/-/g, "").toLowerCase()

// Attributs que Vue et HTML acceptent partout : ils vont à l'élément racine du composant.
const NATIVE =
  /^(?:id|class|style|key|ref|is|slot|title|hidden|tabindex|role|lang|dir|name|form\w*|autofocus|autocomplete|inputmode|enterkeyhint|required|readonly|minlength|maxlength|pattern|target|rel|download|draggable|inert|popover\w*|command\w*|data-.+|aria-.+|v-.+)$/i
const VALUE_CONTROLS = ["Checkbox", "Radio", "Switch"]

/** @param {string} script */
function importsOf(script) {
  /** @type {Map<string, string>} */
  const names = new Map()
  for (const [statement, list = ""] of script.matchAll(
    /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g,
  )) {
    if (!statement.includes(PACKAGE) || /^import\s*type\b/.test(statement)) continue
    for (const part of list.split(",")) {
      const [name = "", alias] = part.trim().split(/\s+as\s+/)
      if (name && !name.startsWith("type ")) names.set(alias ?? name, name)
    }
  }
  return names
}

/** La valeur écrite en clair d'un attribut ou d'une directive, sinon `undefined`. */
const literalOf = (/** @type {Json} */ prop) => {
  if (prop.type === 6) return prop.value?.content ?? ""
  const text = prop.exp?.content?.trim()
  if (/^(["'`])[^"'`${}]*\1$/.test(text ?? "")) return text.slice(1, -1)
  return text === "true" || text === "false" ? text === "true" : undefined
}

/**
 * @param {Json} element
 * @param {Json} component
 * @returns {Problem[]}
 */
function checkUse(element, component) {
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
    if (type === 7 && name === "on") {
      if (!argument) continue
      const event = argument.replace(
        /^update:(.+)$/,
        (/** @type {string} */ _, /** @type {string} */ n) => `update:${camel(n)}`,
      )
      if (event.startsWith("update:") && !component.events.includes(event))
        report(
          attribute,
          "evenement-inconnu",
          `${title} n'émet pas ${event}. Événements : ${component.events.join(", ") || "aucun"}.`,
        )
      if (event === "click" && VALUE_CONTROLS.includes(title))
        report(
          attribute,
          "evenement-clic",
          `Sur ${title}, écoutez update:modelValue : @click ne donne pas la valeur choisie.`,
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
    given[prop] = model ? undefined : literalOf(attribute)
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
    const value = given[prop]
    if (
      contract.values &&
      value !== undefined &&
      !contract.values.map(String).includes(String(value))
    )
      report(
        attribute,
        "valeur-de-prop",
        `${title} : ${written}="${value}" n'existe pas. Valeurs : ${contract.values.join(", ")}.`,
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
 * @param {Map<string, Json>} components
 * @param {Json} catalog
 * @param {Problem[]} problems
 */
function walk(node, components, catalog, problems) {
  if (node.type === 1) {
    const component = components.get(flat(node.tag))
    if (component) problems.push(...checkUse(node, component))
    for (const attribute of node.props) {
      const line = attribute.loc.start.line
      const name = attribute.type === 6 ? attribute.name : attribute.arg?.content
      const text = attribute.type === 6 ? attribute.value?.content : attribute.exp?.content
      if (!text) continue
      if (name === "style") {
        problems.push(...checkTokens(text, catalog, line))
        // `style="gap: 8px"` et `:style="{ gap: '8px' }"` se lisent de la même façon.
        for (const [, property = "", value = ""] of text.matchAll(
          /["']?([\w-]+)["']?\s*:\s*((?:["'`][^"'`]*["'`]|[^;,{}])+)/g,
        ))
          problems.push(
            ...checkDeclaration(
              property.replace(
                /[A-Z]/g,
                (/** @type {string} */ letter) => `-${letter.toLowerCase()}`,
              ),
              value,
              line,
              catalog,
            ),
          )
      }
      // Valeurs arbitraires de Tailwind : `p-[13px]`, `bg-[#0556d0]`.
      if (name === "class")
        for (const [found] of text.matchAll(
          /[\w:/-]+-\[(?:#[0-9a-f]{3,8}|\d*\.?\d+(?:px|rem|em))\]/gi,
        ))
          problems.push({
            line,
            rule: "valeur-en-dur",
            level: "error",
            message: `Classe ${found} : valeur en dur. Prenez une classe du thème Tailwind de Roadtrip.`,
          })
    }
  }
  for (const child of node.children ?? []) walk(child, components, catalog, problems)
}

/** Une ligne se dispense du contrôle avec une raison, sur elle ou juste au-dessus. */
const IGNORE = /waypoint-ignore\s*:\s*(?!\*\/|-->)\S/
const COMMENT_LINE = /^\s*(?:\/\*|\/\/|<!--)/

/**
 * @param {string} source
 * @param {string} file nom du fichier, pour son extension
 * @param {Json} catalog
 * @returns {{ problems: Problem[], ignored: number }}
 */
export function checkSource(source, file, catalog) {
  /** @type {Problem[]} */
  let problems = []
  if (/\.(?:css|scss|less)$/.test(file))
    problems = checkStyle(source, catalog, 1, !file.endsWith(".css"))
  else if (file.endsWith(".vue")) {
    const { descriptor, errors } = parse(source, { filename: file, sourceMap: false })
    for (const error of errors)
      problems.push({
        line: /** @type {Json} */ (error).loc?.start.line ?? 1,
        rule: "lecture",
        level: "error",
        message: `Fichier illisible : ${error.message}`,
      })
    const script = `${descriptor.script?.content ?? ""}\n${descriptor.scriptSetup?.content ?? ""}`
    const byName = new Map(catalog.components.map((/** @type {Json} */ c) => [c.component, c]))
    const used = new Map()
    for (const [alias, name] of importsOf(script))
      if (byName.has(name)) used.set(flat(alias), byName.get(name))
    if (descriptor.template?.ast) walk(descriptor.template.ast, used, catalog, problems)
    for (const block of [descriptor.script, descriptor.scriptSetup])
      if (block) problems.push(...checkTokens(block.content, catalog, block.loc.start.line))
    for (const style of descriptor.styles)
      problems.push(
        ...checkStyle(
          style.content,
          catalog,
          style.loc.start.line,
          !!style.lang && style.lang !== "css",
        ),
      )
  } else problems = checkTokens(source, catalog)

  const lines = source.split("\n")
  const kept = problems.filter(({ line }) => {
    const above = lines[line - 2] ?? ""
    return !IGNORE.test(lines[line - 1] ?? "") && !(COMMENT_LINE.test(above) && IGNORE.test(above))
  })
  return { problems: kept.sort((a, b) => a.line - b.line), ignored: problems.length - kept.length }
}
