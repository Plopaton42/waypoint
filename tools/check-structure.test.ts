import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { checkStructure, pascal, requiredFiles } from "./check-structure.mjs"

const makeComponent = (root: string, name: string, files: string[]) => {
  mkdirSync(join(root, name), { recursive: true })
  for (const file of files) writeFileSync(join(root, name, file), "")
}

describe("check-structure", () => {
  it("convertit le kebab-case en PascalCase", () => {
    expect(pascal("radio-group")).toBe("RadioGroup")
  })

  it("accepte un dossier absent ou vide", () => {
    expect(checkStructure(join(tmpdir(), "waypoint-absent"))).toEqual([])
    expect(checkStructure(mkdtempSync(join(tmpdir(), "waypoint-")))).toEqual([])
  })

  it("accepte un composant complet", () => {
    const root = mkdtempSync(join(tmpdir(), "waypoint-"))
    makeComponent(root, "radio-group", requiredFiles("radio-group"))
    expect(checkStructure(root)).toEqual([])
  })

  it("signale chaque fichier manquant", () => {
    const root = mkdtempSync(join(tmpdir(), "waypoint-"))
    makeComponent(root, "button", ["Button.vue", "button.css"])
    expect(checkStructure(root)).toEqual([
      "components/button : button.contract.json manquant",
      "components/button : button.test.ts manquant",
      "components/button : button.usage.md manquant",
      "components/button : button.docs.json manquant",
      "components/button : Button.context.vue manquant",
    ])
  })

  it("refuse un dossier mal nommé et un fichier isolé", () => {
    const root = mkdtempSync(join(tmpdir(), "waypoint-"))
    makeComponent(root, "RadioGroup", [])
    writeFileSync(join(root, "notes.txt"), "")
    expect(checkStructure(root)).toEqual([
      "components/RadioGroup : le dossier doit être en kebab-case",
      "components/notes.txt : fichier hors dossier de composant",
    ])
  })
})
