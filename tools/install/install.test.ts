import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { checkCatalog } from "../check/build.mjs"
import { checkSource } from "../../packages/check/src/code.mjs"

const root = resolve(__dirname, "../..")
const read = (file: string) => readFileSync(resolve(root, file), "utf8")

describe("page d'installation", () => {
  const blocks = [
    ...read("docs/installer.md").matchAll(/<!-- fichier: (\S+) -->\s+```\w+\n([\s\S]*?)```/g),
  ]

  it("montre le code de l'exemple, mot pour mot", () => {
    expect(blocks.map(([, file]) => file)).toEqual(["src/main.ts", "src/App.vue"])
    for (const [, file, code] of blocks) expect(code).toBe(read(`examples/demarrer/${file}`))
  })

  it("donne en exemple un code que le contrôle accepte", () => {
    const catalog = checkCatalog(root)
    for (const [, file = "", code = ""] of blocks)
      expect(checkSource(code, file, catalog).problems).toEqual([])
  })
})
