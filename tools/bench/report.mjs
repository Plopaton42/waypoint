// Rapport du banc : médianes par bras, variance visuelle entre répétitions, test d'évolution.
// Écrit summary.json, summary.md et report.html dans bench/results/<nom>/.
//
//   node tools/bench/report.mjs --name=essai
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import pixelmatch from "pixelmatch"
import { PNG } from "pngjs"
import {
  ARMS,
  RESULTS,
  SCREENS,
  median,
  parseArgs,
  readJson,
  writeJson,
  writeText,
} from "./lib.mjs"

const args = parseArgs(process.argv.slice(2))
if (!args.name) throw new Error("--name=<nom du banc> est obligatoire")
const out = join(RESULTS, args.name)
const config = readJson(join(out, "config.json"))
const runs = readdirSync(join(out, "runs"))
  .filter((id) => existsSync(join(out, "runs", id, "result.json")))
  .map((id) => readJson(join(out, "runs", id, "result.json")))
  .map(fixResumedCost)

// Avant le 31 décembre, le coût d'un tour de correction (conversation reprise, qui rend son coût
// cumulé) était ajouté au précédent. Pour ces exécutions, le vrai coût est celui du dernier tour.
function fixResumedCost(r) {
  if (r.costCounting === "incremental" || !r.rounds?.length || r.rounds.length < 2) return r
  return { ...r, usage: { ...r.usage, costUsd: r.rounds.at(-1).costUsd ?? r.usage.costUsd } }
}

// Écart visuel moyen (en % de pixels) entre toutes les paires de répétitions d'un même bras et écran.
function visualSpread(arm, screen) {
  const shots = runs
    .filter((r) => r.arm === arm && r.screen === screen)
    .map((r) => join(out, "runs", r.id, "final.png"))
    .filter(existsSync)
    .map((p) => PNG.sync.read(readFileSync(p)))
  const diffs = []
  for (let i = 0; i < shots.length; i++)
    for (let j = i + 1; j < shots.length; j++) {
      const a = shots[i]
      const b = shots[j]
      if (a.width !== b.width || a.height !== b.height) {
        diffs.push(100)
        continue
      }
      const n = pixelmatch(a.data, b.data, null, a.width, a.height, { threshold: 0.1 })
      diffs.push((100 * n) / (a.width * a.height))
    }
  return diffs.length ? diffs.reduce((s, d) => s + d, 0) / diffs.length : null
}

const kbRate = (m) =>
  m.browser ? m.browser.keyboardPassed / Math.max(1, m.browser.keyboardTotal) : 0

function armRow(arm, screen) {
  const rs = runs.filter((r) => r.arm === arm && (!screen || r.screen === screen))
  if (!rs.length) return null
  const f = (fn) => median(rs.map(fn))
  return {
    arm,
    screen: screen ?? "tous",
    runs: rs.length,
    durationS: f((r) => r.usage.durationMs / 1000),
    outputTokens: f((r) => r.usage.outputTokens),
    inputTokens: f((r) => r.usage.inputTokens + r.usage.cacheReadTokens + r.usage.cacheWriteTokens),
    costUsd: f((r) => r.usage.costUsd),
    turns: f((r) => r.usage.turns),
    loc: f((r) => r.final.static.loc),
    reuse: f((r) => r.final.static.reuseRatio),
    hardcoded: f((r) => r.final.static.hardcoded),
    buildOk: rs.filter((r) => r.final.build.ok).length / rs.length,
    axeSerious: f((r) => r.final.browser?.axeSerious ?? null),
    keyboard: f((r) => kbRate(r.final)),
    focusMissing: f((r) => r.final.browser?.focus.withoutVisibleFocus ?? null),
    fixRounds: f((r) => r.fixRounds),
    cleanAtFirst: rs.filter((r) => r.cleanAtFirst).length / rs.length,
    cleanAtEnd: rs.filter((r) => r.cleanAtEnd).length / rs.length,
    visualSpread: screen
      ? visualSpread(arm, screen)
      : median(config.screens.map((s) => visualSpread(arm, s))),
  }
}

// Bras et écrans réellement mesurés (le banc peut avoir été lancé en plusieurs fois).
const arms = Object.keys(ARMS).filter((a) => runs.some((r) => r.arm === a))
config.screens = SCREENS.filter((s) => runs.some((r) => r.screen === s))
config.runs = Math.max(0, ...runs.map((r) => r.n))
const overall = arms.map((a) => armRow(a)).filter(Boolean)
const byScreen = config.screens.flatMap((s) => arms.map((a) => armRow(a, s)).filter(Boolean))

let evolution = null
const evoPath = join(out, "evolution/evolution.json")
if (existsSync(evoPath)) {
  const evo = readJson(evoPath)
  evolution = arms.map((arm) => {
    const rs = evo.rows.filter((r) => r.arm === arm)
    const sum = (fn) => rs.reduce((s, r) => s + (fn(r) ?? 0), 0)
    return {
      arm,
      screens: rs.length,
      agentCalls: rs.filter((r) => r.usage.turns > 0).length,
      durationS: sum((r) => r.usage.durationMs) / 1000,
      outputTokens: sum((r) => r.usage.outputTokens),
      costUsd: sum((r) => r.usage.costUsd),
      changedLines: sum((r) => r.changedLines),
      color: rs.filter((r) => r.checks?.color).length,
      shape: rs.filter((r) => r.checks?.shape).length,
      focus: rs.filter((r) => r.checks?.focus).length,
      buildOk: rs.filter((r) => r.build?.ok).length,
    }
  })
}

writeJson(join(out, "summary.json"), { config, overall, byScreen, evolution })

const fmt = (v, d = 0) =>
  v === null || v === undefined
    ? "–"
    : typeof v === "number"
      ? v.toLocaleString("fr-FR", { maximumFractionDigits: d })
      : v
const pct = (v) => (v === null || v === undefined ? "–" : `${Math.round(v * 100)} %`)
const armName = (a) => `${a} · ${ARMS[a].title}`

const mainTable = [
  "| Bras | Exécutions | Temps (s) | Tokens produits | Tokens lus | Coût ($) | Lignes de code | Réutilisation Roadtrip | Valeurs en dur | axe graves | Clavier réussi | Focus invisible | Tours de correction | Propre du premier coup | Propre à la fin | Écart visuel entre répétitions |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ...overall.map(
    (r) =>
      `| ${armName(r.arm)} | ${r.runs} | ${fmt(r.durationS)} | ${fmt(r.outputTokens)} | ${fmt(r.inputTokens)} | ${fmt(r.costUsd, 2)} | ${fmt(r.loc)} | ${pct(r.reuse)} | ${fmt(r.hardcoded)} | ${fmt(r.axeSerious)} | ${pct(r.keyboard)} | ${fmt(r.focusMissing)} | ${fmt(r.fixRounds, 1)} | ${pct(r.cleanAtFirst)} | ${pct(r.cleanAtEnd)} | ${r.visualSpread === null ? "–" : fmt(r.visualSpread, 1) + " %"} |`,
  ),
]
const screenTable = [
  "| Écran | Bras | Temps (s) | Tokens produits | Lignes | Réutilisation | Valeurs en dur | axe graves | Clavier | Tours de correction | Écart visuel |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ...byScreen.map(
    (r) =>
      `| ${r.screen} | ${r.arm} | ${fmt(r.durationS)} | ${fmt(r.outputTokens)} | ${fmt(r.loc)} | ${pct(r.reuse)} | ${fmt(r.hardcoded)} | ${fmt(r.axeSerious)} | ${pct(r.keyboard)} | ${fmt(r.fixRounds, 1)} | ${r.visualSpread === null ? "–" : fmt(r.visualSpread, 1) + " %"} |`,
  ),
]
const evoTable = evolution
  ? [
      "| Bras | Écrans | Appels d'agent | Temps (s) | Tokens produits | Coût ($) | Lignes modifiées | Couleur appliquée | Forme appliquée | Focus appliqué | Build OK |",
      "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
      ...evolution.map(
        (r) =>
          `| ${armName(r.arm)} | ${r.screens} | ${r.agentCalls} | ${fmt(r.durationS)} | ${fmt(r.outputTokens)} | ${fmt(r.costUsd, 2)} | ${fmt(r.changedLines)} | ${r.color}/${r.screens} | ${r.shape}/${r.screens} | ${r.focus}/${r.screens} | ${r.buildOk}/${r.screens} |`,
      ),
    ]
  : ["Test d'évolution pas encore lancé : `node tools/bench/evolve.mjs --name=" + args.name + "`."]

// Totaux et moyennes : la médiane seule peut masquer un écart (B et C au premier tour).
const sumMean = arms.map((a) => {
  const rs = runs.filter((r) => r.arm === a)
  const tot = (fn) => rs.reduce((s, r) => s + (fn(r) ?? 0), 0)
  const perRun = (fn) => tot(fn) / Math.max(1, rs.length)
  return {
    arm: a,
    runs: rs.length,
    durationS: tot((r) => r.usage.durationMs / 1000),
    outputTokens: tot((r) => r.usage.outputTokens),
    costUsd: tot((r) => r.usage.costUsd),
    loc: tot((r) => r.final.static.loc),
    hardcoded: tot((r) => r.final.static.hardcoded),
    meanDurationS: perRun((r) => r.usage.durationMs / 1000),
    meanCostUsd: perRun((r) => r.usage.costUsd),
    meanLoc: perRun((r) => r.final.static.loc),
  }
})
const totalsTable = [
  "| Bras | Exécutions | Temps total (s) | Tokens produits | Coût total ($) | Lignes | Valeurs en dur | Temps moyen (s) | Coût moyen ($) | Lignes en moyenne |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ...sumMean.map(
    (r) =>
      `| ${armName(r.arm)} | ${r.runs} | ${fmt(r.durationS)} | ${fmt(r.outputTokens)} | ${fmt(r.costUsd, 2)} | ${fmt(r.loc)} | ${fmt(r.hardcoded)} | ${fmt(r.meanDurationS)} | ${fmt(r.meanCostUsd, 2)} | ${fmt(r.meanLoc)} |`,
  ),
]

// Juge visuel en aveugle (tools/bench/juge.mjs), compté à part.
const jugePath = join(out, "juge.json")
const juge = existsSync(jugePath) ? readJson(jugePath) : null
const CRIT = ["action", "hierarchie", "espacement", "typo", "etats", "finition", "globale"]
const jugeTable = juge
  ? [
      `| Bras | Captures notées | ${CRIT.join(" | ")} |`,
      `| --- | --- | ${CRIT.map(() => "---").join(" | ")} |`,
      ...arms.map((a) => {
        const ns = juge.notes.filter((n) => n.arm === a && n.notes).map((n) => n.notes)
        const mean = (c) => (ns.length ? ns.reduce((s, n) => s + n[c], 0) / ns.length : null)
        return `| ${armName(a)} | ${ns.length} | ${CRIT.map((c) => fmt(mean(c), 1)).join(" | ")} |`
      }),
      "",
      `Coût du juge, à part : ${fmt(
        juge.notes.reduce((s, n) => s + (n.costUsd ?? 0), 0),
        2,
      )} $ d'équivalent API pour ${juge.notes.length} capture(s). Notes de 1 à 5, globale de 1 à 10, grille : \`bench/rules/grille-visuelle.md\`.`,
    ]
  : ["Juge visuel pas encore lancé : `node tools/bench/juge.mjs --name=" + args.name + "`."]

const md = [
  `# Banc A/B/C : ${args.name}`,
  "",
  `Agent : ${config.agent}, modèle : ${config.model}. ${config.runs} répétition(s), jusqu'à ${config.maxFix} tour(s) de correction. Valeurs médianes par exécution, sauf l'évolution (totaux).`,
  "",
  "## Vue d'ensemble",
  "",
  ...mainTable,
  "",
  "## Totaux et moyennes",
  "",
  ...totalsTable,
  "",
  "À lire avec : le bras 0 ne reçoit ni tokens ni couleurs Norauto, ses valeurs en dur sont donc attendues ; le bras A a la consigne de construire lui-même ses composants, d'où ses lignes ; le coût d'un tour de correction repris n'est compté qu'une fois.",
  "",
  "## Qualité visuelle (juge en aveugle)",
  "",
  ...jugeTable,
  "",
  "## Par écran",
  "",
  ...screenTable,
  "",
  "## Test d'évolution",
  "",
  ...evoTable,
  "",
].join("\n")
writeText(join(out, "summary.md"), md)

// Page HTML : les tableaux et les captures finales, côte à côte par écran.
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
const mdTableToHtml = (lines) => {
  if (!lines[0].startsWith("|")) return `<p>${esc(lines[0])}</p>`
  const rows = lines
    .filter((_, i) => i !== 1)
    .map((l) =>
      l
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim()),
    )
  return `<table><thead><tr>${rows[0].map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows
    .slice(1)
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`
}
const gallery = config.screens
  .map((s) => {
    const cols = arms
      .map((a) => {
        const imgs = runs
          .filter((r) => r.arm === a && r.screen === s)
          .sort((x, y) => x.n - y.n)
          .map(
            (r) =>
              `<figure><img src="runs/${r.id}/final.png" alt="${r.id}" loading="lazy"><figcaption>${r.id}${r.cleanAtEnd ? "" : " · problèmes restants"}</figcaption></figure>`,
          )
          .join("")
        return `<div class="arm"><h4>${esc(armName(a))}</h4><div class="shots">${imgs}</div></div>`
      })
      .join("")
    return `<h3>${esc(s)}</h3><div class="arms">${cols}</div>`
  })
  .join("")
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Banc A/B/C : ${esc(args.name)}</title>
<style>body{font-family:system-ui,sans-serif;margin:32px;color:#1d2433;background:#fff}table{border-collapse:collapse;margin:12px 0 32px;font-size:13px}th,td{border:1px solid #d9deea;padding:6px 8px;text-align:right}th{background:#f4f6fb}td:first-child,th:first-child{text-align:left}.arms{display:grid;grid-template-columns:repeat(${arms.length},1fr);gap:16px}.shots{display:flex;gap:8px;overflow-x:auto}figure{margin:0}img{width:160px;border:1px solid #d9deea;border-radius:8px}figcaption{font-size:11px;color:#5b6477}</style></head><body>
<h1>Banc A/B/C : ${esc(args.name)}</h1><p>${esc(md.split("\n")[2])}</p>
<h2>Vue d'ensemble</h2>${mdTableToHtml(mainTable)}
<h2>Par écran</h2>${mdTableToHtml(screenTable)}
<h2>Test d'évolution</h2>${mdTableToHtml(evoTable)}
<h2>Captures</h2>${gallery}</body></html>`
writeText(join(out, "report.html"), html)
console.log(md)
