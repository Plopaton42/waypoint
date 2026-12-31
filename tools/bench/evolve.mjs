// Test d'évolution : trois changements du design system appliqués aux écrans déjà produits.
// Bras B et C : nouvelle version des packages, aucun appel d'agent. Bras A : un agent repasse
// sur chaque écran avec la note de changement. On mesure le coût et ce qui a vraiment changé.
//
//   node tools/bench/evolve.mjs --name=essai [--agent=fixture] [--model=...]
import { existsSync, readdirSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { evolutionPrompt, runClaude } from "./agent.mjs"
import { ARMS, RESULTS, copyDir, listFiles, parseArgs, readJson, writeJson } from "./lib.mjs"
import { NOTE, buildVendorV2 } from "./evolution.mjs"
import { campaignSpent } from "./budget.mjs"
import {
  buildWorkspace,
  focusRingOfPrimary,
  launchBrowser,
  primaryStyle,
  serve,
} from "./measure.mjs"
import { campaignRules, mcpConfig, prepareWorkspace } from "./workspace.mjs"

async function expected(page) {
  return page.evaluate(() => {
    const probe = document.createElement("div")
    probe.style.cssText =
      "position:absolute;background:var(--rt-color-action-primary-surface);border-radius:var(--rt-dimension-radius-full);outline:var(--rt-dimension-stroke-4) solid"
    document.body.append(probe)
    const cs = getComputedStyle(probe)
    const out = {
      background: cs.backgroundColor,
      radius: cs.borderTopLeftRadius,
      outlineWidth: cs.outlineWidth,
    }
    probe.remove()
    return out
  })
}

async function observe(dir, screenshotPath, browser) {
  const build = await buildWorkspace(dir)
  if (!build.ok) return { build }
  const server = await serve(dir)
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(server.url, { waitUntil: "networkidle" })
    await page.waitForTimeout(300)
    const want = await expected(page)
    const style = await primaryStyle(page)
    if (screenshotPath) await page.screenshot({ path: screenshotPath })
    const ring = await focusRingOfPrimary(page)
    await page.close()
    const checks = {
      color: !!style && style.background === want.background,
      shape: !!style && style.radius === want.radius,
      focus: !!ring && ring.outlineWidth === want.outlineWidth,
    }
    return {
      build,
      want,
      got: { ...style, ...ring },
      checks,
      applied: Object.values(checks).filter(Boolean).length,
    }
  } finally {
    await server.close()
  }
}

const args = parseArgs(process.argv.slice(2))
if (!args.name) throw new Error("--name=<nom du banc> est obligatoire")
const out = join(RESULTS, args.name)
const runsDir = join(out, "runs")
const evoDir = join(out, "evolution")
const vendor = buildVendorV2(join(evoDir, "packages-v2"))
const mcpPath = mcpConfig(join(out, "mcp.json"), campaignRules(args.name))
const model = args.model && args.model !== true ? args.model : undefined

const browser = await launchBrowser()
const rows = []
let evoSpent = 0
try {
  for (const id of readdirSync(runsDir).sort()) {
    const result = readJson(join(runsDir, id, "result.json"))
    if (!existsSync(join(runsDir, id, "src"))) continue
    // Le bras sans Roadtrip n'a aucun lien avec le design system : rien ne peut s'y propager.
    if (!ARMS[result.arm].tokens) continue
    const ws = join(tmpdir(), "waypoint-bench", args.name, "evolution", id)
    prepareWorkspace({
      dir: ws,
      arm: result.arm,
      screen: result.screen,
      vendorOverride: vendor,
      rules: campaignRules(args.name),
    })
    copyDir(join(runsDir, id, "src"), join(ws, "src"))
    const before = listFiles(join(ws, "src"))
      .map((f) => readFileSync(f, "utf8"))
      .join("\n")

    let usage = { durationMs: 0, outputTokens: 0, inputTokens: 0, costUsd: 0, turns: 0, ok: true }
    const plafond = Number(args.plafond)
    const overCap = plafond && campaignSpent(args.name).total + evoSpent + 0.6 > plafond
    if (overCap) console.log(`${id} : plafond de ${plafond} $ atteint, agent non lancé`)
    if (result.arm === "A" && args.agent !== "fixture" && !overCap) {
      console.log(`${id} : l'agent applique le changement…`)
      usage = await runClaude({
        cwd: ws,
        prompt: evolutionPrompt(NOTE),
        arm: "A",
        model,
        mcpConfigPath: mcpPath,
      })
      evoSpent += usage.costUsd ?? 0
    } else {
      console.log(`${id} : nouvelle version des packages, aucun agent`)
    }
    const after = listFiles(join(ws, "src"))
      .map((f) => readFileSync(f, "utf8"))
      .join("\n")
    const changedLines = diffLines(before, after)
    const seen = await observe(ws, join(evoDir, `${id}.png`), browser)
    rows.push({
      id,
      arm: result.arm,
      screen: result.screen,
      n: result.n,
      usage,
      changedLines,
      ...seen,
    })
    copyDir(join(ws, "src"), join(evoDir, "src", id))
    if (!args.keep) rmSync(ws, { recursive: true, force: true })
  }
} finally {
  await browser.close()
}
writeJson(join(evoDir, "evolution.json"), { note: NOTE, arms: Object.keys(ARMS), rows })
console.log(`\nÉvolution mesurée : bench/results/${args.name}/evolution/evolution.json`)

function diffLines(a, b) {
  const left = a.split("\n")
  const right = new Set(b.split("\n"))
  const removed = left.filter((l) => !right.has(l)).length
  const added = b.split("\n").filter((l) => !new Set(left).has(l)).length
  return removed + added
}
