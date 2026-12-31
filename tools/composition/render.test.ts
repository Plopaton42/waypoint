import { describe, expect, it } from "vitest"
import { judge } from "./render.mjs"

const good = {
  overflow: 0,
  sizes: [
    { size: 16, chars: 400 },
    { size: 75, chars: 7 },
  ],
  clipped: [],
  small: [],
  primaries: ["Réserver la pose"],
  span: 0.91,
  twins: 1,
}

describe("contrôle de rendu d'un écran", () => {
  it("ne dit rien d'un écran avec un point focal, une action et toute la largeur", () => {
    expect(judge(good, true)).toEqual([])
  })

  it("nomme chaque défaut", () => {
    const issues = judge(
      {
        ...good,
        overflow: 40,
        sizes: [{ size: 16, chars: 400 }],
        primaries: ["Oui", "Non"],
        span: 0.4,
        twins: 4,
      },
      true,
    ).join("\n")
    for (const word of ["déborde", "point focal", "2 actions", "40 %", "4 blocs"])
      expect(issues).toContain(word)
  })

  it("n'exige pas la largeur sur un téléphone", () => {
    expect(judge({ ...good, span: 0.5 }, false)).toEqual([])
  })
})
