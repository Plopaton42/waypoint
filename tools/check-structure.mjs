// Garde-fou « un composant = un dossier » : chaque dossier de components/ contient
// exactement les fichiers attendus, nommés d'après le dossier.
import { existsSync, readdirSync, statSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

/** @param {string} kebab */
export const pascal = (kebab) =>
  kebab
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")

/** @param {string} name */
export const requiredFiles = (name) => [
  `${name}.contract.json`,
  `${name}.css`,
  `${pascal(name)}.vue`,
  `${name}.test.ts`,
  `${name}.usage.md`,
  // La page de la vitrine : guide de choix interactif et scène « En contexte ».
  `${name}.docs.json`,
  `${pascal(name)}.context.vue`,
]

/**
 * @param {string} componentsDir
 * @returns {string[]} une ligne par erreur, tableau vide si tout est conforme
 */
export function checkStructure(componentsDir) {
  if (!existsSync(componentsDir)) return []
  /** @type {string[]} */
  const errors = []
  for (const name of readdirSync(componentsDir).sort()) {
    const dir = join(componentsDir, name)
    if (!statSync(dir).isDirectory()) {
      if (name !== "README.md")
        errors.push(`components/${name} : fichier hors dossier de composant`)
      continue
    }
    if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
      errors.push(`components/${name} : le dossier doit être en kebab-case`)
      continue
    }
    for (const file of requiredFiles(name)) {
      if (!existsSync(join(dir, file))) errors.push(`components/${name} : ${file} manquant`)
    }
  }
  return errors
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = checkStructure(resolve("components"))
  for (const error of errors) console.error(error)
  if (errors.length > 0) process.exit(1)
  console.log("Structure des composants conforme.")
}
