import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { CRITERIA, keyboardRowCovered, statusReport, testTitles } from "./status.mjs"

describe("rapport d'avancement", () => {
  it("lit les titres des tests, apostrophes comprises", () => {
    const source = `it("Tab : donne le focus à l'onglet", () => {})\nit('Échap : referme', () => {})`
    expect(testTitles(source)).toEqual(["Tab : donne le focus à l'onglet", "Échap : referme"])
  })

  it("tient une ligne clavier pour jouée quand chaque touche ouvre un titre de test", () => {
    const titles = ["Tab : entre dans le groupe", "Entrée : déplie", "Espace : déplie"]
    expect(keyboardRowCovered("Tab", titles)).toBe(true)
    expect(keyboardRowCovered("Entrée, Espace", titles)).toBe(true)
    expect(keyboardRowCovered("Échap", titles)).toBe(false)
    expect(keyboardRowCovered("Flèches", ["Flèches bas et droite : passent au suivant"])).toBe(true)
    expect(keyboardRowCovered("Flèche bas, Flèche haut", ["Flèche bas : suivant"])).toBe(false)
    // Une touche citée après le « : » ne compte pas.
    expect(keyboardRowCovered("Tab", ["rend un bouton : Tab ensuite"])).toBe(false)
  })

  it("couvre chaque dossier de composant et chaque critère", () => {
    const report = statusReport(resolve(import.meta.dirname, "../.."))
    expect(report.components.length).toBeGreaterThan(0)
    for (const component of report.components) {
      expect(Object.keys(component.checks).sort()).toEqual(CRITERIA.map((c) => c.id).sort())
      const finished = Object.values(component.checks).every(
        (check) => check.state === "ok" || check.state === "na",
      )
      expect(component.done).toBe(finished)
    }
  })
})
