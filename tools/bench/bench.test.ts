import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterAll, describe, expect, it } from "vitest"
import { BENCH, REQUIRED, SCREENS } from "./lib.mjs"
import { hardcodedValues, issuesOf, roadtripComponents, staticMeasures } from "./measure.mjs"
import { docFiles, loadCatalog, skillFiles } from "./resources.mjs"
import { buildVendorV2 } from "./evolution.mjs"
import { parseResult, resumedCost } from "./agent.mjs"

const catalogBuilt = existsSync(join(BENCH, "../packages/mcp/dist/catalog.json"))
const packagesBuilt = existsSync(join(BENCH, "../packages/css/dist/roadtrip.css"))

describe("mesure statique", () => {
  it("relève les valeurs en dur, hors var(--rt-*)", () => {
    const found = hardcodedValues(
      `<style>.a { color: #fff; padding: 16px; margin: var(--rt-dimension-gap-8); border: 0; transition: opacity 150ms cubic-bezier(0, 0, 1, 1) }</style>`,
    )
    expect(found).toEqual(["#fff", "16px", "150ms", "cubic-bezier("])
  })

  it("ignore les zéros et les variables", () => {
    expect(
      hardcodedValues(`<div style="margin: 0; gap: var(--rt-dimension-gap-8)"></div>`),
    ).toEqual([])
  })

  it("lit les composants importés du package vue", () => {
    const names = roadtripComponents(
      `import { Button, TabBar as Tabs } from "@plopaton42/waypoint-vue"`,
    )
    expect([...names]).toEqual(["Button", "Tabs"])
  })

  it("compte la réutilisation et les valeurs en dur sur les solutions d'essai", () => {
    const measure = (arm: string) => {
      const dir = mkdtempSync(join(tmpdir(), "banc-"))
      cpSync(join(BENCH, "fixtures", arm, "rdv-creneau"), join(dir, "src"), { recursive: true })
      const m = staticMeasures(dir)
      rmSync(dir, { recursive: true, force: true })
      return m
    }
    const a = measure("A")
    const b = measure("B")
    expect(a.reuseRatio).toBe(0)
    expect(a.hardcoded).toBeGreaterThan(0)
    expect(b.reuseRatio).toBe(1)
    expect(b.roadtripComponents).toEqual(["AppBar", "Button", "DayStrip", "Radio"])
    expect(b.hardcoded).toBe(0)
  })
})

describe("consignes", () => {
  it.each(SCREENS)("l'écran %s impose ses attributs data-bench", (screen) => {
    const spec = readFileSync(join(BENCH, "screens", `${screen}.md`), "utf8")
    for (const attr of REQUIRED[screen]) expect(spec).toContain(`data-bench="${attr}"`)
  })
})

describe.runIf(catalogBuilt)("ressources des bras", () => {
  const catalog = catalogBuilt ? loadCatalog() : null

  it("le skill du bras A ne montre aucun import du package", () => {
    const files = skillFiles(catalog)
    expect(Object.keys(files)).toContain("SKILL.md")
    for (const text of Object.values(files)) expect(text).not.toContain("@plopaton42/waypoint-vue")
  })

  it("la doc du bras B couvre les mêmes composants que le skill du bras A", () => {
    const a = Object.keys(skillFiles(catalog))
      .filter((f) => f.startsWith("references/"))
      .map((f) => f.slice(11))
    const b = Object.keys(docFiles(catalog))
      .filter((f) => f.startsWith("components/"))
      .map((f) => f.slice(11))
    expect(b).toEqual(a)
  })
})

describe.runIf(packagesBuilt)("test d'évolution", () => {
  const target = mkdtempSync(join(tmpdir(), "banc-v2-"))
  afterAll(() => rmSync(target, { recursive: true, force: true }))

  it("applique les trois changements aux packages", () => {
    const vendor = buildVendorV2(target)
    expect(readFileSync(join(vendor.tokens, "tokens.css"), "utf8")).toContain(
      "--rt-color-action-primary-surface: var(--rt-color-blue-900);",
    )
    const css = readFileSync(join(vendor.css, "button.css"), "utf8")
    expect(css).toContain("--_radius: var(--rt-dimension-radius-full);")
    expect(css).not.toMatch(/outline: var\(--rt-dimension-stroke-[23]\) solid/)
  })
})

describe("lecture de la sortie de l'agent", () => {
  it("compte une sortie vide comme un échec, pas comme un succès à 0 token", () => {
    expect(parseResult("", Date.now()).ok).toBe(false)
    expect(parseResult("\n  \n", Date.now()).ok).toBe(false)
  })

  it("relève les compteurs d'une sortie JSON", () => {
    const out = JSON.stringify({ is_error: false, num_turns: 3, usage: { output_tokens: 42 } })
    const r = parseResult(out, Date.now())
    expect(r.ok).toBe(true)
    expect(r.outputTokens).toBe(42)
  })
})

describe("bras sans Roadtrip", () => {
  const m = (tokens: boolean) => ({
    tokens,
    build: { ok: true },
    static: { hardcoded: 3, hardcodedSamples: ["16px"] },
    browser: { pageErrors: [], missingAttributes: [], axe: [], focus: {}, keyboard: {} },
  })

  it("mesure les valeurs en dur sans les rendre à l'agent qui n'a pas de tokens", () => {
    expect(issuesOf(m(false))).toEqual([])
    expect(issuesOf(m(true))).toHaveLength(1)
  })
})

describe("coût d'une conversation reprise", () => {
  it("retire le coût déjà compté, puisque Claude Code rend un cumul", () => {
    expect(resumedCost(1.22, 1.12)).toBeCloseTo(0.1)
    expect(resumedCost(0.42, 0)).toBe(0.42)
  })
})

describe("juge visuel", () => {
  it("lit les notes du juge et refuse une réponse incomplète", async () => {
    const { parseNotes } = await import("./juge.mjs")
    const ok = parseNotes(
      'Voici : {"page":2,"action":4,"hierarchie":3,"espacement":4,"typo":3,"etats":5,"finition":2,"globale":6,"defaut":"x"}',
    )
    expect(ok?.globale).toBe(6)
    expect(parseNotes('{"action":9}')).toBeNull()
    expect(parseNotes("pas de JSON")).toBeNull()
  })
})

describe("règles de composition de la campagne", () => {
  it("cache l'outil de contrôle à tous les bras et les noms de tokens au bras 0", async () => {
    const { rulesText } = await import("./workspace.mjs")
    for (const arm of ["0", "A", "B", "C"])
      expect(rulesText("composition", arm)).not.toContain("render.mjs")
    const zero = rulesText("composition", "0")
    expect(zero).not.toMatch(/`(fluid|scene|secondary|tertiary|motion)/)
    expect(rulesText("composition", "B")).toContain("fluid-display")
    expect(rulesText("bench", "A")).toContain("--rt-dimension-gap")
  })
})

describe("plafond de campagne", () => {
  it("compte zéro pour une campagne vide et réserve l'évolution et le juge par essai", async () => {
    const { campaignSpent, reserveFor, fixResumedCost } = await import("./budget.mjs")
    expect(campaignSpent("campagne-inexistante").total).toBe(0)
    expect(reserveFor(3)).toBeCloseTo(9)
    const old = { usage: { costUsd: 2.3 }, rounds: [{ costUsd: 1.1 }, { costUsd: 1.2 }] }
    expect(fixResumedCost(old).usage.costUsd).toBe(1.2)
  })
})
