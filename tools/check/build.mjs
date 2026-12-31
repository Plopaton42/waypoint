// Construit le catalogue du contrôle : la part du catalogue MCP qui sert à vérifier du code. Les deux
// packages lisent donc les mêmes contrats et les mêmes tokens.
import { mkdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { buildCatalog } from "../mcp/build.mjs"

/** @typedef {{ [key: string]: any }} Json */

/** @param {string} root */
export function checkCatalog(root) {
  const catalog = buildCatalog(root)
  return {
    components: catalog.components.map((/** @type {Json} */ c) => ({
      component: c.component,
      props: c.props.map((/** @type {Json} */ p) => ({
        name: p.name,
        type: p.type,
        ...(p.values ? { values: p.values } : {}),
        ...(p.required ? { required: true } : {}),
        ...(p.item
          ? {
              item: p.item.map((/** @type {Json} */ { name, type, required }) => ({
                name,
                type,
                ...(required ? { required: true } : {}),
              })),
            }
          : {}),
      })),
      figmaOnly: c.figmaOnlyProps ?? [],
      events: c.events.map((/** @type {Json} */ e) => e.name),
      combinations: c.combinations?.list ?? [],
    })),
    tokens: catalog.tokens.map((/** @type {Json} */ t) => ({
      cssVar: t.cssVar,
      tier: t.tier,
      type: t.type,
      value: t.value,
    })),
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(import.meta.url), "../../..")
  const out = resolve(root, "packages/check/dist")
  mkdirSync(out, { recursive: true })
  const catalog = checkCatalog(root)
  writeFileSync(join(out, "catalog.json"), JSON.stringify(catalog))
  console.log(
    `Contrôle : ${catalog.components.length} composants, ${catalog.tokens.length} tokens connus.`,
  )
}
