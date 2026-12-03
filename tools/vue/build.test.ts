import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { entryOf, publicComponents } from "./build.mjs"

describe("build du package vue", () => {
  const names = publicComponents(resolve(__dirname, "../../components"))

  it("retient les dossiers qui ont un contrat et un composant", () => {
    expect(names).toContain("button")
    expect(names).toContain("tab-bar")
    expect(names).not.toContain("README.md")
  })

  it("exporte un composant par dossier, sous son nom en PascalCase", () => {
    const entry = entryOf(["tab-bar", "button"])
    expect(entry).toContain(
      'export { default as TabBar } from "../../../components/tab-bar/TabBar.vue"',
    )
    expect(entry).toContain("export { default as Button } from")
    // Les fichiers internes d'un dossier (scène, dessin seul) ne sont pas exportés.
    expect(entryOf(names)).not.toMatch(/context|Mark/)
  })
})
