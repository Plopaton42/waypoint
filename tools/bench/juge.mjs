// Juge visuel en aveugle : un agent à part note chaque capture finale sur la grille fixée
// (bench/rules/grille-visuelle.md), sans savoir quelle approche l'a produite. Il ne voit qu'une
// image renommée et la grille, dans un dossier vide. Son coût est compté à part.
//
//   node tools/bench/juge.mjs --name=7-janvier [--budget=10]
//   node tools/bench/juge.mjs --name=a-blanc --agent=fixture
import { randomBytes } from "node:crypto"
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { runClaude } from "./agent.mjs"
import { campaignSpent } from "./budget.mjs"
import { BENCH, RESULTS, copyDir, parseArgs, readJson, writeJson } from "./lib.mjs"

export const CRITERES = ["page", "action", "hierarchie", "espacement", "typo", "etats", "finition"]

const PROMPT = `Tu es directeur artistique, exigeant, spécialiste des interfaces mobiles. Lis \`GRILLE.md\`, puis regarde l'image \`capture.png\` : un écran mobile de site ou d'application. Note-la sur la grille, sans complaisance. Tu ne sais pas comment l'écran a été produit et tu n'as pas à le deviner.

Réponds seulement par un objet JSON, sans texte autour :
{"page": n, "action": n, "hierarchie": n, "espacement": n, "typo": n, "etats": n, "finition": n, "globale": n, "defaut": "le défaut le plus visible, en une phrase"}`

// Lit la dernière accolade JSON de la réponse et vérifie les notes.
export function parseNotes(text) {
  const match = String(text ?? "").match(/\{[\s\S]*\}/)
  if (!match) return null
  try {
    const j = JSON.parse(match[0])
    const ok =
      CRITERES.every((c) => Number.isInteger(j[c]) && j[c] >= 1 && j[c] <= 5) &&
      Number.isInteger(j.globale) &&
      j.globale >= 1 &&
      j.globale <= 10
    return ok ? j : null
  } catch {
    return null
  }
}

const isMain = /juge\.mjs$/.test(process.argv[1] ?? "")
if (isMain) {
  const args = parseArgs(process.argv.slice(2))
  if (!args.name) throw new Error("--name=<nom du banc> est obligatoire")
  const out = join(RESULTS, args.name)
  const budget = Number(args.budget ?? 10)
  const fixture = args.agent === "fixture"
  const file = join(out, "juge.json")
  const done = existsSync(file)
    ? readJson(file)
    : { grille: "bench/rules/grille-visuelle.md", notes: [] }
  const seen = new Set(done.notes.map((n) => n.id))
  const ids = readdirSync(join(out, "runs"))
    .filter((id) => existsSync(join(out, "runs", id, "final.png")) && !seen.has(id))
    // Ordre tiré au hasard : le juge ne voit pas les bras regroupés.
    .map((id) => ({ id, k: randomBytes(4).toString("hex") }))
    .sort((a, b) => a.k.localeCompare(b.k))
    .map((x) => x.id)

  let spent = done.notes.reduce((s, n) => s + (n.costUsd ?? 0), 0)
  for (const id of ids) {
    const plafond = Number(args.plafond)
    if (plafond && campaignSpent(args.name).total >= plafond) {
      console.log(`Plafond de ${plafond} $ atteint, juge arrêté`)
      break
    }
    if (spent >= budget) {
      console.log(`Budget du juge atteint (${spent.toFixed(2)} $), arrêt`)
      break
    }
    const result = readJson(join(out, "runs", id, "result.json"))
    const ws = join(tmpdir(), "waypoint-bench", args.name, `juge-${randomBytes(3).toString("hex")}`)
    mkdirSync(ws, { recursive: true })
    copyDir(join(out, "runs", id, "final.png"), join(ws, "capture.png"))
    copyDir(join(BENCH, "rules/grille-visuelle.md"), join(ws, "GRILLE.md"))
    const r = fixture
      ? {
          ok: true,
          costUsd: 0,
          durationMs: 0,
          outputTokens: 0,
          text: '{"page":3,"action":3,"hierarchie":3,"espacement":3,"typo":3,"etats":3,"finition":3,"globale":5,"defaut":"essai"}',
        }
      : await runClaude({ cwd: ws, prompt: PROMPT, allowedTools: "Read" })
    rmSync(ws, { recursive: true, force: true })
    const notes = parseNotes(r.text)
    spent += r.costUsd ?? 0
    done.notes.push({
      id,
      arm: result.arm,
      screen: result.screen,
      n: result.n,
      notes,
      erreur: notes ? undefined : (r.error ?? "Réponse illisible"),
      costUsd: r.costUsd ?? 0,
      durationMs: r.durationMs ?? 0,
      outputTokens: r.outputTokens ?? 0,
    })
    writeJson(file, done)
    console.log(`${id} : ${notes ? `${notes.globale}/10` : "illisible"}`)
  }
  console.log(
    `\nJuge : ${done.notes.length} capture(s) notée(s), ${spent.toFixed(2)} $ d'équivalent API`,
  )
}
