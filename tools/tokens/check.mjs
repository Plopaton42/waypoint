// Vérifie que chaque fichier de tokens correspond encore à l'export Figma verrouillé.
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { fnv1a, treeToLines } from "./lines.mjs"
import { checkStyles } from "./styles.mjs"

/**
 * @param {string} tokensDir
 * @returns {string[]} une ligne par erreur
 */
export function checkTokens(tokensDir) {
  /** @type {Record<string, { count: number, fnv1a: string }>} */
  const lock = JSON.parse(readFileSync(resolve(tokensDir, "figma.lock.json"), "utf8"))
  /** @type {string[]} */
  const errors = []
  for (const [file, expected] of Object.entries(lock)) {
    const lines = treeToLines(JSON.parse(readFileSync(resolve(tokensDir, file), "utf8")))
    const count = lines.split("\n").length
    if (count !== expected.count)
      errors.push(`tokens/${file} : ${count} tokens, ${expected.count} dans l'export Figma`)
    else if (fnv1a(lines) !== expected.fnv1a)
      errors.push(`tokens/${file} : contenu différent de l'export Figma (édition manuelle ?)`)
  }
  return errors
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = [...checkTokens(resolve("tokens")), ...checkStyles(resolve("tokens"))]
  for (const error of errors) console.error(error)
  if (errors.length > 0) process.exit(1)
  console.log("Tokens conformes à l'export Figma.")
}
