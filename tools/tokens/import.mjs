// Importe un export Figma dans tokens/ et met à jour le verrou.
// Usage : node tools/tokens/import.mjs <fichier-cible> <collection Figma> <mode> <lignes.txt> <empreinte>
import { readFileSync, writeFileSync, existsSync } from "node:fs"
import { resolve } from "node:path"
import { fnv1a, linesToTree, treeToLines } from "./lines.mjs"

const [target, collection, mode, linesFile, expected] = process.argv.slice(2)
if (!target || !collection || !mode || !linesFile || !expected) {
  console.error("Usage : import.mjs <fichier-cible> <collection> <mode> <lignes.txt> <empreinte>")
  process.exit(1)
}

const text = readFileSync(linesFile, "utf8").trim()
if (fnv1a(text) !== expected) {
  console.error(
    `Empreinte ${fnv1a(text)} différente de celle de Figma (${expected}) : export altéré.`,
  )
  process.exit(1)
}
const tree = linesToTree(text)
if (treeToLines(tree) !== text) {
  console.error("L'aller-retour lignes -> DTCG -> lignes n'est pas identique.")
  process.exit(1)
}

writeFileSync(resolve("tokens", target), JSON.stringify(tree, null, 2) + "\n")
const lockPath = resolve("tokens", "figma.lock.json")
const lock = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, "utf8")) : {}
lock[target] = { collection, mode, count: text.split("\n").length, fnv1a: expected }
writeFileSync(lockPath, JSON.stringify(lock, null, 2) + "\n")
console.log(`${target} : ${lock[target].count} tokens importés depuis « ${collection} » (${mode}).`)
