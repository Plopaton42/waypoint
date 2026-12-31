// Suit les réexports d'une application : `src/ui/index.ts` peut livrer Button sous un autre nom.
// Aucun fichier de configuration n'est lu : un alias (`@/ui`) se retrouve par la fin du chemin.
import { posix } from "node:path"
import { importsIn } from "./code.mjs"
import { withoutComments } from "./style.mjs"

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {ReturnType<typeof importsIn>[number]} Import */
/**
 * Un import résolu. `app` : un composant de l'application ; `lost` : son module n'a pas été lu.
 * @typedef {Import & { app?: boolean, lost?: boolean }} Linked
 */

const PACKAGE = "@plopaton42/waypoint-vue"
/** Un module de l'application : chemin relatif ou alias. */
export const LOCAL = /^(?:\.|\/|~|#|@\/)/
const keyOf = (/** @type {string} */ file) =>
  file.replace(/\.[cm]?[jt]sx?$/, "").replace(/\/index$/, "")

/** @param {string} source */
function exportsIn(source) {
  const code = withoutComments(source)
  const imports = new Map(importsIn(code).map((one) => [one.local, one]))
  /** @type {Map<string, { name: string, from: string }>} */
  const named = new Map()
  /** @type {string[]} */
  const stars = []
  for (const [, space, from = ""] of code.matchAll(
    /export\s*\*\s*(?:as\s+(\w+)\s+)?from\s*["']([^"']+)["']/g,
  ))
    if (space) named.set(space, { name: "*", from })
    else stars.push(from)
  for (const [, list = "", from] of code.matchAll(
    /export\s*\{([^}]*)\}(?:\s*from\s*["']([^"']+)["'])?/g,
  ))
    for (const part of list.split(",")) {
      const [name = "", alias = name] = part.trim().split(/\s+as\s+/)
      const target = from ? { name, from } : imports.get(name)
      if (target) named.set(alias, { name: target.name, from: target.from })
    }
  for (const [, alias = "", name = ""] of code.matchAll(
    /export\s+const\s+(\w+)\s*=\s*(\w+)\s*$/gm,
  )) {
    const target = imports.get(name)
    if (target) named.set(alias, { name: target.name, from: target.from })
  }
  return { named, stars }
}

/**
 * Rend la fonction qui remplace, dans les imports d'un fichier, un composant réexporté par son
 * origine.
 * @param {{ file: string, source: string }[]} sources
 * @param {Json} catalog
 * @returns {(file: string, imports: Import[]) => Linked[]}
 */
export function linkModules(sources, catalog) {
  const known = new Set(catalog.components.map((/** @type {Json} */ c) => c.component))
  const modules = new Map(
    sources
      .filter(({ file }) => /\.[cm]?[jt]sx?$/.test(file))
      .map(({ file, source }) => [keyOf(file), { file, ...exportsIn(source) }]),
  )
  const moduleOf = (/** @type {string} */ from, /** @type {string} */ file) => {
    if (from.startsWith("."))
      return modules.get(keyOf(posix.normalize(posix.join(posix.dirname(file), from))))
    const path = keyOf(from.replace(/^[@~#]?\/?/, ""))
    const key = [...modules.keys()]
      .filter((one) => one === path || one.endsWith(`/${path}`))
      .sort((a, b) => a.length - b.length)[0]
    return key === undefined ? undefined : modules.get(key)
  }
  /** @type {(name: string, from: string, file: string, seen?: Set<string>) => { name: string, from: string } | undefined} */
  const resolve = (name, from, file, seen = new Set()) => {
    if (from.endsWith(".vue") || !LOCAL.test(from)) return { name, from }
    const module = moduleOf(from, file)
    if (!module || seen.has(`${module.file} ${name}`)) return undefined
    seen.add(`${module.file} ${name}`)
    const target = module.named.get(name)
    if (target) return resolve(target.name, target.from, module.file, seen)
    for (const star of module.stars) {
      // Un `export *` d'une autre bibliothèque ne dit pas ses noms : il ne prouve rien.
      if (star === PACKAGE ? known.has(name) : LOCAL.test(star)) {
        const found = resolve(name, star, module.file, seen)
        if (found) return found
      }
    }
    return undefined
  }
  return (file, imports) =>
    imports.map((one) => {
      const found = resolve(one.name, one.from, file)
      if (!found) return { ...one, lost: true }
      return { ...one, ...found, ...(found.from.endsWith(".vue") ? { app: true } : {}) }
    })
}
