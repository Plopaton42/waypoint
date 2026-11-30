// Construit le package css : un fichier par composant et un fichier global.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(fileURLToPath(import.meta.url), "../../..")
const out = resolve(root, "packages/css/dist")
const components = resolve(root, "components")
mkdirSync(out, { recursive: true })

const parts = []
for (const name of existsSync(components) ? readdirSync(components).sort() : []) {
  const file = join(components, name, `${name}.css`)
  if (!existsSync(file)) continue
  const css = readFileSync(file, "utf8")
  writeFileSync(join(out, `${name}.css`), css)
  parts.push(css)
}
writeFileSync(join(out, "roadtrip.css"), parts.join("\n"))
console.log(`CSS construit : ${parts.length} composant(s).`)
