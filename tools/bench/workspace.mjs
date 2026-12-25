// Prépare l'espace de travail d'une exécution : une petite application Vite isolée,
// hors du repo, avec les seules ressources de son bras.
import { existsSync, mkdirSync, rmSync, symlinkSync } from "node:fs"
import { join } from "node:path"
import { ARMS, BENCH, ROOT, copyDir, readJson, writeJson, writeText } from "./lib.mjs"
import { docFiles, loadCatalog, skillFiles } from "./resources.mjs"

const VENDOR = {
  tokens: join(ROOT, "packages/tokens/dist"),
  css: join(ROOT, "packages/css/dist"),
  vue: join(ROOT, "packages/vue/dist"),
}

export function checkBuilt(arm) {
  const needed = ARMS[arm].tokens ? [join(VENDOR.tokens, "tokens.css")] : []
  if (ARMS[arm].components)
    needed.push(join(VENDOR.css, "roadtrip.css"), join(VENDOR.vue, "index.js"))
  if (ARMS[arm].mcp) needed.push(join(ROOT, "packages/mcp/dist/catalog.json"))
  const missing = needed.filter((p) => !existsSync(p))
  if (missing.length)
    throw new Error(`Packages non construits (${missing.join(", ")}) : lancer \`pnpm build\`.`)
}

function mainJs(arm) {
  const lines = ['import { createApp } from "vue"']
  if (ARMS[arm].tokens) lines.push('import "@plopaton42/waypoint-tokens/tokens.css"')
  if (ARMS[arm].components) lines.push('import "@plopaton42/waypoint-css/roadtrip.css"')
  lines.push('import App from "./App.vue"', "", 'createApp(App).mount("#app")', "")
  return lines.join("\n")
}

function viteConfig(arm) {
  const alias = []
  if (ARMS[arm].tokens)
    alias.push(
      '    "@plopaton42/waypoint-tokens": fileURLToPath(new URL("./vendor/waypoint-tokens", import.meta.url)),',
    )
  if (ARMS[arm].components) {
    alias.push(
      '    "@plopaton42/waypoint-css": fileURLToPath(new URL("./vendor/waypoint-css", import.meta.url)),',
      '    "@plopaton42/waypoint-vue": fileURLToPath(new URL("./vendor/waypoint-vue/index.js", import.meta.url)),',
    )
  }
  return [
    'import { fileURLToPath } from "node:url"',
    'import { defineConfig } from "vite"',
    'import vue from "@vitejs/plugin-vue"',
    "",
    "export default defineConfig({",
    "  plugins: [vue()],",
    '  logLevel: "warn",',
    "  resolve: {",
    "    alias: {",
    ...alias,
    "    },",
    "  },",
    "})",
    "",
  ].join("\n")
}

// Lien vers les node_modules du repo (vue, vite, reka-ui) : jonction sous Windows, sans droits admin.
function linkNodeModules(dir) {
  symlinkSync(
    join(ROOT, "node_modules"),
    join(dir, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  )
}

export function prepareWorkspace({ dir, arm, screen, vendorOverride }) {
  checkBuilt(arm)
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  copyDir(join(BENCH, "template"), dir)
  copyDir(join(BENCH, "screens", `${screen}.md`), join(dir, "ECRAN.md"))
  // Le bras sans Roadtrip reçoit les mêmes règles, sans les noms de tokens qu'il n'a pas.
  const rules = ARMS[arm].tokens ? "composition.md" : "composition-sans-roadtrip.md"
  copyDir(join(BENCH, "rules", rules), join(dir, "REGLES.md"))
  writeJson(join(dir, "src/data.json"), readJson(join(BENCH, "screens/data.json")))
  writeText(join(dir, "src/main.js"), mainJs(arm))
  writeText(join(dir, "vite.config.mjs"), viteConfig(arm))

  const vendor = vendorOverride ?? VENDOR
  if (ARMS[arm].tokens) copyDir(vendor.tokens, join(dir, "vendor/waypoint-tokens"))
  if (ARMS[arm].components) {
    copyDir(vendor.css, join(dir, "vendor/waypoint-css"))
    copyDir(vendor.vue, join(dir, "vendor/waypoint-vue"))
  }

  const scripts = { build: "vite build" }
  if (ARMS[arm].check) scripts.check = `node "${join(ROOT, "tools/bench/check-cli.mjs")}" .`
  writeJson(join(dir, "package.json"), {
    name: "banc-roadtrip",
    private: true,
    type: "module",
    scripts,
  })

  const catalog = ARMS[arm].docs === "mcp" ? null : loadCatalog()
  if (ARMS[arm].docs === "skill") {
    for (const [name, text] of Object.entries(skillFiles(catalog)))
      writeText(join(dir, ".claude/skills/roadtrip-ui", name), text)
  }
  if (ARMS[arm].docs === "docs") {
    for (const [name, text] of Object.entries(docFiles(catalog)))
      writeText(join(dir, "docs", name), text)
  }
  linkNodeModules(dir)
  return dir
}

// Configuration MCP du bras C, écrite hors de l'espace de travail.
export function mcpConfig(path) {
  writeJson(path, {
    mcpServers: {
      roadtrip: {
        command: process.execPath,
        args: [join(ROOT, "packages/mcp/bin/waypoint-mcp.mjs")],
      },
    },
  })
  return path
}
