// Construit le package vue : une entrée qui exporte chaque composant public de components/, la
// bibliothèque ES et ses déclarations de types. Un composant est public quand son dossier a un
// contrat : les fichiers internes (scènes, dessins seuls) ne sont pas exportés.
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import vue from "@vitejs/plugin-vue"
import { build } from "vite"

const root = resolve(fileURLToPath(import.meta.url), "../../..")
const pkg = resolve(root, "packages/vue")
const components = resolve(root, "components")
const pascal = (/** @type {string} */ name) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")

/** @param {string} dir @returns {string[]} les noms de dossiers qui ont un contrat et un composant */
export const publicComponents = (dir) =>
  readdirSync(dir)
    .filter(
      (name) =>
        existsSync(join(dir, name, `${name}.contract.json`)) &&
        existsSync(join(dir, name, `${pascal(name)}.vue`)),
    )
    .sort()

/** @param {string[]} names @returns {string} le texte de l'entrée du package */
export const entryOf = (names) =>
  [
    "// Fichier généré par tools/vue/build.mjs : ne pas modifier à la main.",
    ...names.map(
      (name) =>
        `export { default as ${pascal(name)} } from "../../../components/${name}/${pascal(name)}.vue"`,
    ),
    "",
  ].join("\n")

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const names = publicComponents(components)
  mkdirSync(join(pkg, "src"), { recursive: true })
  writeFileSync(join(pkg, "src/index.ts"), entryOf(names))
  rmSync(join(pkg, "dist"), { recursive: true, force: true })

  // Les dépendances du package restent des imports : elles ne sont pas recopiées dans le livrable.
  const manifest = JSON.parse(readFileSync(join(pkg, "package.json"), "utf8"))
  const external = Object.keys({ ...manifest.dependencies, ...manifest.peerDependencies })
  await build({
    root: pkg,
    configFile: false,
    logLevel: "warn",
    plugins: [vue()],
    build: {
      outDir: "dist",
      emptyOutDir: false,
      lib: { entry: join(pkg, "src/index.ts"), formats: ["es"], fileName: "index" },
      rollupOptions: {
        external: (id) => external.some((name) => id === name || id.startsWith(`${name}/`)),
      },
    },
  })
  // Les types : vue-tsc lit les mêmes fichiers et écrit les déclarations à côté de la bibliothèque.
  // Sous Windows, pnpm est un script .cmd : il ne se lance qu'à travers un shell.
  execFileSync("pnpm", ["exec", "vue-tsc", "-p", join(pkg, "tsconfig.build.json")], {
    shell: process.platform === "win32",
    cwd: root,
    stdio: "inherit",
  })
  console.log(`Vue construit : ${names.length} composant(s).`)
}
