import vue from "@vitejs/plugin-vue"
import { fileURLToPath } from "node:url"
import { defineConfig, type Plugin } from "vite"
import { statusReport } from "../../tools/report/status.mjs"

const root = fileURLToPath(new URL("../..", import.meta.url))

// Page « Avancement » : le rapport de tools/report/status.mjs, calculé à chaque build depuis
// les dossiers de composants et servi comme module `virtual:status`.
const status = (): Plugin => ({
  name: "waypoint-status",
  resolveId: (id) => (id === "virtual:status" ? "\0virtual:status" : undefined),
  load: (id) =>
    id === "\0virtual:status" ? `export default ${JSON.stringify(statusReport(root))}` : undefined,
})

// DOCS_BASE : chemin sous lequel le site est servi (GitHub Pages, aperçu de PR).
export default defineConfig({
  base: process.env.DOCS_BASE ?? "/",
  plugins: [vue(), status()],
  server: { fs: { allow: ["../.."] } },
})
