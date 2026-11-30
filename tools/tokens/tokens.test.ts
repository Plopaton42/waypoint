import { mkdtempSync, readFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { beforeAll, describe, expect, it } from "vitest"
import { buildTokens } from "./build.mjs"
import { checkTokens } from "./check.mjs"
import { fnv1a, linesToTree, treeToLines } from "./lines.mjs"

const tokensDir = resolve(import.meta.dirname, "../../tokens")

describe("format d'échange Figma", () => {
  const lines = [
    'sizing/md|S|"md"',
    "color/action/primary/surface|C|@color/blue/700",
    "color/blue/700|C|#0055ff",
    "spacing/1_25|F|1.25",
  ]
    .sort()
    .join("\n")

  it("fait l'aller-retour lignes, DTCG, lignes sans perte", () => {
    const tree = linesToTree(lines)
    expect(tree).toMatchObject({
      color: { action: { primary: { surface: { $type: "color", $value: "{color.blue.700}" } } } },
      spacing: { "1_25": { $type: "number", $value: 1.25 } },
    })
    expect(treeToLines(tree)).toBe(lines)
  })

  it("calcule la même empreinte FNV-1a que le script Figma", () => {
    expect(fnv1a("")).toBe("811c9dc5")
    expect(fnv1a("a")).toBe("e40c292c")
  })

  it("refuse un token qui serait aussi un groupe", () => {
    expect(() => linesToTree("a/b|F|1\na/b/c|F|2")).toThrow(/groupe/)
    expect(() => linesToTree("a/b/c|F|2\na/b|F|1")).toThrow(/double|groupe/)
  })
})

describe("tokens du repo", () => {
  it("correspondent à l'export Figma verrouillé", () => {
    expect(checkTokens(tokensDir)).toEqual([])
  })
})

describe("build CSS", () => {
  let primitives = ""
  let semantic = ""
  let motion = ""
  beforeAll(async () => {
    const out = mkdtempSync(join(tmpdir(), "waypoint-tokens-"))
    await buildTokens(tokensDir, resolve(tokensDir, "../components"), out)
    primitives = readFileSync(join(out, "primitives.css"), "utf8")
    semantic = readFileSync(join(out, "semantic.norauto.css"), "utf8")
    motion = readFileSync(join(out, "motion.css"), "utf8")
  })

  it("émet les durées et les courbes de motion", () => {
    expect(motion).toContain("--rt-motion-duration-150: 150ms;")
    expect(motion).toContain("--rt-motion-easing-standard: cubic-bezier(0.4, 0, 0.2, 1);")
    expect(motion).toContain("--rt-motion-easing-bounce: cubic-bezier(0.34, 1.3, 0.64, 1);")
  })

  it("pose les primitives sur :root, en pixels pour l'échelle spacing", () => {
    expect(primitives).toContain(":root {")
    expect(primitives).toContain("--rt-color-blue-700: #0055ff;")
    expect(primitives).toContain("--rt-spacing-1_25: 1.25px;")
  })

  it("pose le semantic sur la marque et garde les références aux primitives", () => {
    expect(semantic).toContain(':root, [data-brand="norauto"] {')
    expect(semantic).toContain("--rt-color-action-primary-surface: var(--rt-color-blue-700);")
    expect(semantic).toContain("--rt-dimension-gap-8: var(--rt-spacing-8);")
  })

  it("convertit l'opacité de 0-100 vers 0-1", () => {
    expect(semantic).toContain("--rt-dimension-opacity-20: 0.2;")
    expect(semantic).toContain("--rt-dimension-opacity-100: 1;")
  })

  it("n'émet pas les tokens texte", () => {
    expect(primitives).not.toContain("--rt-sizing-")
    expect(semantic).not.toContain("--rt-dimension-size-control-")
  })

  it("ne contient aucune référence vers une variable absente", () => {
    const defined = new Set(
      [...(primitives + semantic).matchAll(/(--rt-[\w-]+):/g)].map((m) => m[1]),
    )
    const used = [...semantic.matchAll(/var\((--rt-[\w-]+)\)/g)].map((m) => m[1])
    expect(used.length).toBeGreaterThan(200)
    expect(used.filter((name) => !defined.has(name))).toEqual([])
  })
})
