// Plafond d'une campagne : ce qu'elle a déjà coûté, en équivalent API, toutes étapes comprises
// (essais, retours, évolution, juge). Chaque étape payante le relit avant de dépenser plus.
import { existsSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { RESULTS, readJson } from "./lib.mjs"

// Avant le 31 décembre, le coût d'un tour de correction (conversation reprise, qui rend son coût
// cumulé) était ajouté au précédent. Pour ces exécutions, le vrai coût est celui du dernier tour.
export function fixResumedCost(r) {
  if (r.costCounting === "incremental" || !r.rounds?.length || r.rounds.length < 2) return r
  return { ...r, usage: { ...r.usage, costUsd: r.rounds.at(-1).costUsd ?? r.usage.costUsd } }
}

const sum = (xs) => xs.reduce((s, x) => s + (Number(x) || 0), 0)

export function campaignSpent(name) {
  const out = join(RESULTS, name)
  const parts = { essais: 0, retours: 0, evolution: 0, juge: 0 }
  const runsDir = join(out, "runs")
  if (existsSync(runsDir))
    parts.essais = sum(
      readdirSync(runsDir)
        .filter((id) => existsSync(join(runsDir, id, "result.json")))
        .map((id) => fixResumedCost(readJson(join(runsDir, id, "result.json"))).usage.costUsd),
    )
  const retours = join(out, "retours")
  if (existsSync(retours))
    for (const arm of readdirSync(retours))
      for (const f of ["result.json", "arret.json"]) {
        const file = join(retours, arm, f)
        if (existsSync(file))
          parts.retours += sum(
            (readJson(file).rows ?? []).flatMap((row) => row.rounds ?? []).map((r) => r.costUsd),
          )
      }
  const evo = join(out, "evolution", "evolution.json")
  if (existsSync(evo)) parts.evolution = sum(readJson(evo).rows.map((r) => r.usage?.costUsd))
  const juge = join(out, "juge.json")
  if (existsSync(juge)) parts.juge = sum(readJson(juge).notes.map((n) => n.costUsd))
  return { total: sum(Object.values(parts)), ...parts }
}

// Réserve gardée pour l'évolution et le juge, par essai déjà mesuré : environ 0,60 $ par écran
// du bras A repassé par l'agent, 0,10 $ par capture notée (3 écrans, 4 bras).
export const reserveFor = (reps) => reps * (3 * 0.6 + 12 * 0.1)
