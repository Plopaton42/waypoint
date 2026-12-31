// Lance le banc : pour chaque bras, écran et répétition, l'agent code l'écran, la mesure
// tourne, et les problèmes relevés lui sont rendus jusqu'à --fix tours (même boucle pour tous).
//
//   node tools/bench/run.mjs --name=essai --arms=A,B,C --screens=rdv-creneau --runs=5 --fix=3
//   node tools/bench/run.mjs --name=a-blanc --agent=fixture        essai sans agent ni tokens
//
// Une exécution déjà mesurée (result.json présent) est sautée : on peut relancer après une coupure.
import { existsSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { addUsage, firstPrompt, fixPrompt, resumedCost, runClaude, runFixture } from "./agent.mjs"
import { ARMS, RESULTS, SCREENS, copyDir, list, parseArgs, readJson, writeJson } from "./lib.mjs"
import { campaignSpent, reserveFor } from "./budget.mjs"
import { launchBrowser, measureWorkspace } from "./measure.mjs"
import { mcpConfig, prepareWorkspace } from "./workspace.mjs"

const args = parseArgs(process.argv.slice(2))
const name = args.name ?? new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")
const arms = list(args.arms, Object.keys(ARMS))
const screens = list(args.screens, SCREENS)
const runs = Number(args.runs ?? 5)
const maxFix = Number(args.fix ?? 3)
const agent = args.agent ?? "claude"
const model = args.model && args.model !== true ? args.model : undefined

const out = join(RESULTS, name)
const previous = existsSync(join(out, "config.json")) ? readJson(join(out, "config.json")) : null
// Version des règles de composition : fixée au premier lancement d'une campagne, jamais mélangée.
const rules = previous?.rules ?? (args.regles && args.regles !== true ? args.regles : "bench")
if (args.regles && args.regles !== true && args.regles !== rules)
  throw new Error(
    `La campagne ${name} utilise les règles « ${rules} » : changer de nom pour en essayer d'autres.`,
  )
writeJson(join(out, "config.json"), {
  name,
  arms,
  screens,
  runs,
  maxFix,
  agent,
  model: model ?? "défaut de Claude Code",
  rules,
  startedAt: previous?.startedAt ?? new Date().toISOString(),
  lastRunAt: new Date().toISOString(),
})
const mcpPath = mcpConfig(join(out, "mcp.json"), rules)

const browser = await launchBrowser()
let done = 0
const total = arms.length * screens.length * runs
try {
  for (let n = 1; n <= runs; n++) {
    // Plafond : un essai complet ne démarre que s'il tient, avec la réserve de l'évolution et du juge.
    const plafond = Number(args.plafond)
    if (plafond && n > 1) {
      const spent = campaignSpent(name)
      const repCost = spent.essais / (n - 1)
      if (spent.total + repCost + reserveFor(n) > plafond) {
        console.log(
          `Plafond de ${plafond} $ : essai ${n} non lancé (déjà ${spent.total.toFixed(2)} $, un essai coûte environ ${repCost.toFixed(2)} $)`,
        )
        break
      }
    }
    for (const screen of screens) {
      for (const arm of arms) {
        const id = `${arm}-${screen}-${n}`
        const runDir = join(out, "runs", id)
        done++
        if (existsSync(join(runDir, "result.json"))) {
          console.log(`[${done}/${total}] ${id} : déjà mesuré, sauté`)
          continue
        }
        const ws = join(tmpdir(), "waypoint-bench", name, id)
        prepareWorkspace({ dir: ws, arm, screen, rules })
        console.log(`[${done}/${total}] ${id} : génération…`)

        const call = (prompt, resume) =>
          agent === "fixture"
            ? runFixture({ cwd: ws, arm, screen })
            : runClaude({ cwd: ws, prompt, arm, model, resume, mcpConfigPath: mcpPath })

        let usage = await call(firstPrompt(arm))
        const rounds = [{ step: "génération", ...usage }]
        let measures = await measureWorkspace({
          dir: ws,
          screen,
          arm,
          browser,
          screenshotPath: join(runDir, "initial.png"),
        })
        const initial = measures
        let fixes = 0
        while (measures.issues.length && fixes < maxFix && agent !== "fixture" && usage.sessionId) {
          fixes++
          console.log(`    correction ${fixes} : ${measures.issues.length} problème(s)`)
          const r = await call(fixPrompt(measures.issues), usage.sessionId)
          r.costUsd = resumedCost(r.costUsd, usage.costUsd)
          rounds.push({ step: `correction ${fixes}`, issues: measures.issues.length, ...r })
          usage = { ...addUsage(usage, r), sessionId: r.sessionId ?? usage.sessionId }
          measures = await measureWorkspace({
            dir: ws,
            screen,
            arm,
            browser,
            screenshotPath: join(runDir, "final.png"),
          })
        }
        if (!fixes && existsSync(join(runDir, "initial.png")))
          copyDir(join(runDir, "initial.png"), join(runDir, "final.png"))

        copyDir(join(ws, "src"), join(runDir, "src"))
        writeJson(join(runDir, "result.json"), {
          id,
          arm,
          screen,
          n,
          agent,
          // Coût des tours repris compté en différence (voir resumedCost).
          costCounting: "incremental",
          usage,
          rounds,
          fixRounds: fixes,
          cleanAtFirst: initial.issues.length === 0,
          cleanAtEnd: measures.issues.length === 0,
          initial,
          final: measures,
        })
        console.log(
          `    ${measures.issues.length ? measures.issues.length + " problème(s) restant(s)" : "propre"}, ${Math.round(usage.durationMs / 1000)} s, ${usage.outputTokens} tokens produits`,
        )
        if (!args.keep) rmSync(ws, { recursive: true, force: true })
      }
    }
  }
} finally {
  await browser.close()
}
console.log(
  `\nRésultats : bench/results/${name}. Rapport : node tools/bench/report.mjs --name=${name}`,
)
