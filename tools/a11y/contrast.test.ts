import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { contrast, pairs } from "./contrast.mjs"

describe("rapport de contraste", () => {
  it("calcule le ratio WCAG", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5)
    expect(contrast("#ffffff", "#ffffff")).toBeCloseTo(1, 5)
    expect(contrast("#ffffff", "#0055ff")).toBeCloseTo(5.61, 1)
  })

  it("compose une couleur translucide sur son fond avant de comparer", () => {
    // Un noir à 50 % sur blanc se lit comme un gris moyen, pas comme du noir.
    expect(contrast("#00000080", "#ffffff")).toBeLessThan(5)
  })

  it("trouve les paires surface / on-surface du repo, la plus faible en tête", () => {
    const found = pairs(resolve(__dirname, "../.."))
    expect(found.length).toBeGreaterThan(50)
    expect(found.some((pair) => pair.surface === "color/action/primary/surface")).toBe(true)
    expect(found[0]!.ratio).toBeLessThanOrEqual(found.at(-1)!.ratio)
    expect(found.every((pair) => !pair.text.includes("disabled"))).toBe(true)
  })
})
