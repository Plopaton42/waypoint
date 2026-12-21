// Les changements du test d'évolution : la note donnée à l'agent du bras A, et les mêmes
// changements faits dans les packages (ce que serait une nouvelle version de Roadtrip).
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { ROOT, copyDir } from "./lib.mjs"

export const NOTE = `1. La couleur d'action principale change : le token \`--rt-color-action-primary-surface\` vaut désormais \`var(--rt-color-blue-900)\`. Les tokens livrés sont déjà à jour.
2. Tous les boutons passent en forme pilule : leur rayon devient \`--rt-dimension-radius-full\`.
3. L'anneau de focus de tous les éléments interactifs s'épaissit : son épaisseur devient \`--rt-dimension-stroke-4\`.`

const PATCHES = [
  {
    dir: "tokens",
    files: /^(tokens|semantic\.norauto)\.css$/,
    from: /--rt-color-action-primary-surface: var\(--rt-color-blue-700\);/g,
    to: "--rt-color-action-primary-surface: var(--rt-color-blue-900);",
  },
  {
    dir: "css",
    files: /^(button|roadtrip)\.css$/,
    from: /--_radius: var\(--rt-button-control-radius-[a-z]+\);/g,
    to: "--_radius: var(--rt-dimension-radius-full);",
  },
  {
    dir: "css",
    files: /\.css$/,
    from: /outline: var\(--rt-dimension-stroke-[23]\) solid/g,
    to: "outline: var(--rt-dimension-stroke-4) solid",
  },
]

export function buildVendorV2(target) {
  const vendor = {
    tokens: join(target, "tokens"),
    css: join(target, "css"),
    vue: join(target, "vue"),
  }
  copyDir(join(ROOT, "packages/tokens/dist"), vendor.tokens)
  copyDir(join(ROOT, "packages/css/dist"), vendor.css)
  copyDir(join(ROOT, "packages/vue/dist"), vendor.vue)
  for (const p of PATCHES) {
    let hits = 0
    for (const file of readdirSync(vendor[p.dir]).filter((f) => p.files.test(f))) {
      const path = join(vendor[p.dir], file)
      const text = readFileSync(path, "utf8")
      const next = text.replace(p.from, () => (hits++, p.to))
      if (next !== text) writeFileSync(path, next)
    }
    if (!hits) throw new Error(`Changement sans effet dans les packages : ${p.from}`)
  }
  return vendor
}
