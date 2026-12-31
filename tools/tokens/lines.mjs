// Format d'échange avec Figma : une ligne par variable, `nom|T|valeur`.
//   T = C (couleur), F (nombre), S (texte)
//   valeur = #hex, nombre, "texte", ou @nom/de/la/cible pour un alias
// Le script d'export côté Figma produit ces lignes et leur empreinte FNV-1a.
// La même empreinte est recalculée ici depuis les fichiers DTCG : si elle diffère,
// le fichier ne correspond plus à ce que Figma a exporté.

const TYPES = /** @type {const} */ ({ C: "color", F: "number", S: "string" })
const LETTERS = /** @type {Record<string, string>} */ ({ color: "C", number: "F", string: "S" })

/**
 * Nom de la variable CSS d'un token. Les marqueurs Figma `[control]` et `(atome)`
 * perdent leurs crochets et parenthèses, interdits dans un identifiant CSS ; la barre d'un
 * `px|py` y devient un tiret.
 * @param {string[]} path
 */
export const cssVarName = (path) =>
  "--" +
  ["rt", ...path.map((segment) => segment.replace(/[[\]()]/g, "").replaceAll("|", "-"))].join("-")

/** @param {string} text */
export function fnv1a(text) {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash.toString(16).padStart(8, "0")
}

/** @typedef {{ $type: string, $value: string | number }} Token */
/** @typedef {{ [key: string]: Tree | Token }} Tree */

/** @param {unknown} node @returns {node is Token} */
const isToken = (node) => typeof node === "object" && node !== null && "$value" in node

/**
 * @param {string} text lignes exportées de Figma
 * @returns {Tree} arbre DTCG
 */
export function linesToTree(text) {
  /** @type {Tree} */
  const tree = {}
  for (const line of text.split("\n")) {
    // Un nom peut contenir une barre (`px|py`) : le type, une lettre seule entre deux barres, sépare.
    const [, name, letter, raw] = /^(.+?)\|([A-Z])\|(.*)$/.exec(line) ?? []
    const type = TYPES[/** @type {keyof typeof TYPES} */ (letter)]
    if (!name || !type || !raw) throw new Error(`Ligne invalide : ${line}`)
    const path = name.split("/")
    if (path.some((segment) => segment === "" || segment.includes(".") || segment.startsWith("$")))
      throw new Error(`Nom de variable non pris en charge : ${name}`)

    /** @type {string | number} */
    let value
    if (raw.startsWith("@")) value = `{${raw.slice(1).split("/").join(".")}}`
    else if (type === "number") value = Number(raw)
    else if (type === "string") value = JSON.parse(raw)
    else value = raw

    let node = tree
    for (const segment of path.slice(0, -1)) {
      const next = (node[segment] ??= {})
      if (isToken(next)) throw new Error(`${name} : un token ne peut pas aussi être un groupe`)
      node = next
    }
    const leaf = /** @type {string} */ (path.at(-1))
    if (leaf in node) throw new Error(`${name} : nom en double ou groupe existant`)
    node[leaf] = { $type: type, $value: value }
  }
  return tree
}

/**
 * @param {Tree} tree arbre DTCG
 * @returns {string} lignes triées, identiques à l'export Figma
 */
export function treeToLines(tree) {
  /** @type {string[]} */
  const lines = []
  /** @param {Tree} node @param {string[]} path */
  const walk = (node, path) => {
    for (const [key, child] of Object.entries(node)) {
      if (!isToken(child)) {
        walk(child, [...path, key])
        continue
      }
      const letter = LETTERS[child.$type]
      if (!letter) throw new Error(`${[...path, key].join("/")} : type ${child.$type} inconnu`)
      const value = child.$value
      let raw
      if (typeof value === "string" && value.startsWith("{"))
        raw = "@" + value.slice(1, -1).split(".").join("/")
      else if (child.$type === "string") raw = JSON.stringify(value)
      else raw = String(value)
      lines.push(`${[...path, key].join("/")}|${letter}|${raw}`)
    }
  }
  walk(tree, [])
  return lines.sort().join("\n")
}
