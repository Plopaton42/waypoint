// Contrôle des listes écrites en clair (`items`) : les champs de chaque élément contre le contrat.
import { babelParse } from "vue/compiler-sfc"

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {import("./style.mjs").Problem} Problem */

/** Ce qui enveloppe une valeur sans la changer : `ref([...])`, `computed(() => [...])`, `as const`. */
const WRAPPERS = ["ref", "shallowRef", "reactive", "shallowReactive", "readonly", "computed"]

/**
 * @param {Json | null | undefined} node
 * @returns {Json | undefined}
 */
const unwrap = (node) => {
  if (!node) return undefined
  if (/^(?:TS(?:As|Satisfies|NonNull)|Parenthesized)Expression$/.test(node.type))
    return unwrap(node.expression)
  if (node.type === "CallExpression" && WRAPPERS.includes(node.callee.name)) {
    const [value] = node.arguments
    return unwrap(value?.type === "ArrowFunctionExpression" ? value.body : value)
  }
  return node
}
const parse = (/** @type {string} */ code) => {
  try {
    return /** @type {Json} */ (
      babelParse(code, { sourceType: "module", plugins: ["typescript"] }).program
    ).body
  } catch {
    return [] // Un script illisible est déjà signalé par la lecture du fichier.
  }
}

/**
 * Les listes d'un script, par nom de constante, avec la ligne où commence leur bloc.
 * @param {{ content: string, loc: Json }[]} scripts
 */
export function listsIn(scripts) {
  /** @type {Map<string, { node: Json, line: number }>} */
  const lists = new Map()
  for (const { content, loc } of scripts)
    for (const statement of parse(content))
      for (const { id, init } of statement.declarations ?? []) {
        const node = unwrap(init)
        if (id.name && node?.type === "ArrayExpression")
          lists.set(id.name, { node, line: loc.start.line })
      }
  return lists
}

/**
 * @param {Json} attribute la prop de type liste, telle que le template l'écrit
 * @param {Json} contract
 * @param {string} title
 * @param {ReturnType<typeof listsIn>} lists
 * @returns {Problem[]}
 */
export function checkList(attribute, contract, title, lists) {
  const text = attribute.exp?.content?.trim() ?? ""
  const written = unwrap(parse(`(${text})`)[0]?.expression)
  const list =
    written?.type === "ArrayExpression"
      ? { node: written, line: attribute.exp.loc.start.line }
      : lists.get(text)
  if (!list) return []
  /** @type {Problem[]} */
  const problems = []
  const names = contract.item.map((/** @type {Json} */ field) => field.name)
  const visit = (/** @type {Json} */ array) => {
    for (const element of array.elements) {
      const item = unwrap(element)
      if (item?.type !== "ObjectExpression") continue
      const keys = item.properties.map((/** @type {Json} */ p) =>
        p.type === "SpreadElement" || p.computed ? undefined : (p.key.name ?? String(p.key.value)),
      )
      const report = (
        /** @type {Json} */ node,
        /** @type {string} */ rule,
        /** @type {Problem["level"]} */ level,
        /** @type {string} */ message,
      ) => problems.push({ line: list.line + node.loc.start.line - 1, rule, level, message })
      // Un champ étalé ou calculé peut porter ce qui manque : l'absence ne se prouve plus.
      if (!keys.includes(undefined))
        for (const { name, required } of contract.item)
          if (required && !keys.includes(name))
            report(
              item,
              "champ-manquant",
              "error",
              `${title} : un élément de ${contract.name} n'a pas de champ ${name}, obligatoire. Champs : ${names.join(", ")}.`,
            )
      for (const [i, property] of item.properties.entries()) {
        const key = keys[i]
        if (key !== undefined && !names.includes(key))
          report(
            property,
            "champ-inconnu",
            "warning",
            `${title} ne lit pas le champ ${key} d'un élément de ${contract.name}. Champs : ${names.join(", ")}.`,
          )
        const nested = contract.item.find((/** @type {Json} */ f) => f.name === key)
        const value = nested?.type === "list" ? unwrap(property.value) : undefined
        if (value?.type === "ArrayExpression") visit(value)
      }
    }
  }
  visit(list.node)
  return problems
}
