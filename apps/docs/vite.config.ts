import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

// DOCS_BASE : chemin sous lequel le site est servi (GitHub Pages, aperçu de PR).
export default defineConfig({
  base: process.env.DOCS_BASE ?? "/",
  plugins: [vue()],
  server: { fs: { allow: ["../.."] } },
})
