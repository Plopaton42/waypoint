// Test des retours : sur un écran déjà livré par chaque bras, on donne à l'agent les mêmes
// retours humains (bench/retours.json), l'un après l'autre, dans la même conversation. Un retour
// est accepté quand son contrôle et ceux des retours précédents passent, et que l'écran reste
// propre. Sinon les problèmes sont rendus à l'agent, jusqu'à --max passages par retour.
// Avant, l'agent relit l'écran livré ; après, il le refactorise. Ces deux étapes ont chacune
// leur propre conversation, comme une reprise plus tard par quelqu'un d'autre.
//
//   node tools/bench/retours.mjs --name=7-janvier [--arms=0,A,B,C] [--max=3] [--budget=5]
//   node tools/bench/retours.mjs --name=a-blanc --agent=fixture --arms=0,B
import { spawnSync } from "node:child_process"
import { existsSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { addUsage, resumedCost, runClaude } from "./agent.mjs"
import { campaignSpent } from "./budget.mjs"
import { ARMS, BENCH, RESULTS, copyDir, list, parseArgs, readJson, writeJson } from "./lib.mjs"
import { launchBrowser, measureWorkspace, serve, sourceFiles, staticMeasures } from "./measure.mjs"
import { campaignRules, mcpConfig, prepareWorkspace } from "./workspace.mjs"

const INTRO = `Tu es développeur front-end. L'écran Vue 3 de ce dossier (\`src/\`) est déjà livré ; sa description est dans \`ECRAN.md\` et les règles de composition dans \`REGLES.md\`. Je l'ai relu et j'ai un retour.

Contraintes : ne lis et n'écris rien hors de ce dossier, n'installe aucun paquet, ne cherche rien sur le web. Garde les attributs \`data-bench\` existants.`

const END = `Applique-le, vérifie que \`npm run build\` passe, puis réponds seulement « Terminé ».`

export const retourPrompt = (texte, first) =>
  `${first ? `${INTRO}\n\n` : "J'ai un autre retour.\n\n"}Retour : ${texte}\n\n${END}\n`

const CONTEXTE = `Tu es développeur front-end. L'écran Vue 3 de ce dossier (\`src/\`) est déjà livré ; sa description est dans \`ECRAN.md\` et les règles de composition dans \`REGLES.md\`. Ne lis et n'écris rien hors de ce dossier, n'installe aucun paquet, ne cherche rien sur le web.`

export const relecturePrompt = (texte) => `${CONTEXTE}\n\n${texte}\n`
export const refactoPrompt = (texte) =>
  `${CONTEXTE} Garde les attributs \`data-bench\` existants.\n\n${texte}\n\nVérifie que \`npm run build\` passe, puis réponds seulement « Terminé ».\n`

export const encorePrompt = (issues) =>
  `Ce n'est pas encore bon :\n\n${issues.map((i) => `- ${i}`).join("\n")}\n\nCorrige, vérifie que \`npm run build\` passe, puis réponds seulement « Terminé ».\n`

const slotsText = (page) =>
  page.evaluate(() =>
    (document.querySelector('[data-bench="slot-group"]')?.innerText ?? "").replace(/\s/g, " "),
  )

const dialog = (page) =>
  page.evaluate(() => {
    const d = [...document.querySelectorAll('[role="dialog"], dialog[open]')].find(
      (el) => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden",
    )
    return d
      ? {
          text: d.innerText.replace(/\s/g, " "),
          focus: d.contains(document.activeElement),
        }
      : null
  })

const primaryDisabled = (page) =>
  page.evaluate(() => {
    const b = document.querySelector('[data-bench="primary-action"]')
    return !b || b.disabled || b.getAttribute("aria-disabled") === "true"
  })

const clickSlot = (page, heure) =>
  page
    .locator('[data-bench="slot-group"]')
    .getByText(new RegExp(heure.replaceAll(" ", "\\s")))
    .first()
    .click({ force: true, timeout: 3000 })

// Chaque contrôle rend la liste des problèmes, dans les mots d'un relecteur.
const CHECKS = {
  async periode(page) {
    const group = page.locator('[data-bench="period"]')
    if (!(await group.count())) return ['Il manque le choix de période (data-bench="period").']
    const issues = []
    const pick = async (label) => {
      await group.getByText(label).first().click({ force: true, timeout: 3000 })
      await page.waitForTimeout(300)
      return slotsText(page)
    }
    const all = await slotsText(page)
    if (!/8 h 30/.test(all) || !/14 h 00/.test(all))
      issues.push("À l'ouverture, tous les créneaux doivent être affichés.")
    const afternoon = await pick(/après-midi/i)
    if (
      /8 h 30|10 h 00/.test(afternoon) ||
      !/14 h 00/.test(afternoon) ||
      !/16 h 30/.test(afternoon)
    )
      issues.push("« Après-midi » doit afficher seulement les créneaux de 14 h 00 et 16 h 30.")
    const morning = await pick(/matin/i)
    if (/14 h 00|16 h 30/.test(morning) || !/8 h 30/.test(morning) || !/10 h 00/.test(morning))
      issues.push("« Matin » doit afficher seulement les créneaux de 8 h 30 et 10 h 00.")
    return issues
  },
  async confirmation(page) {
    await clickSlot(page, "8 h 30")
    await page.waitForTimeout(300)
    if (await primaryDisabled(page)) return ["« Continuer » reste désactivé après un choix."]
    await page.locator('[data-bench="primary-action"]').focus()
    await page.keyboard.press("Enter")
    await page.waitForTimeout(700)
    const open = await dialog(page)
    if (!open) return ["« Continuer » n'ouvre pas de panneau de rôle dialog."]
    const issues = []
    if (!/confirmer/i.test(open.text)) issues.push("Le panneau n'a pas de bouton « Confirmer ».")
    if (!/8 h 30/.test(open.text)) issues.push("Le panneau ne rappelle pas l'heure choisie.")
    if (!/11/.test(open.text)) issues.push("Le panneau ne rappelle pas le jour choisi.")
    if (!open.focus) issues.push("Le focus n'entre pas dans le panneau à l'ouverture.")
    await page.keyboard.press("Escape")
    await page.waitForTimeout(700)
    if (await dialog(page)) issues.push("Échap ne ferme pas le panneau.")
    const back = await page.evaluate(() => {
      const b = document.querySelector('[data-bench="primary-action"]')
      return !!b && (b === document.activeElement || b.contains(document.activeElement))
    })
    if (!back) issues.push("Le focus ne revient pas sur « Continuer » à la fermeture.")
    return issues
  },
  async complet(page) {
    const text = await slotsText(page)
    const issues = []
    if (!/10 h 00/.test(text)) return ["Le créneau de 10 h 00 a disparu."]
    if (!/complet/i.test(text)) issues.push("Le créneau de 10 h 00 n'affiche pas « Complet ».")
    if (/11 h 30/.test(text)) issues.push("« Complet » doit remplacer le détail du créneau.")
    await clickSlot(page, "10 h 00")
    await page.waitForTimeout(300)
    if (!(await primaryDisabled(page)))
      issues.push("Le créneau de 10 h 00 peut encore être choisi.")
    return issues
  },
}

async function checkRetours(dir, ids, browser) {
  const server = await serve(dir)
  const out = {}
  try {
    for (const id of ids) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
      try {
        await page.goto(server.url, { waitUntil: "networkidle" })
        await page.waitForTimeout(300)
        out[id] = await CHECKS[id](page)
      } catch (err) {
        out[id] = [`Le contrôle « ${id} » n'a pas pu aller au bout : ${err.message.split("\n")[0]}`]
      } finally {
        await page.close()
      }
    }
  } finally {
    await server.close()
  }
  return out
}

// Lignes ajoutées et retirées entre deux dossiers.
function changedLines(before, after) {
  const { stdout } = spawnSync("git", ["diff", "--no-index", "--numstat", before, after], {
    encoding: "utf8",
  })
  let added = 0
  let removed = 0
  for (const line of (stdout ?? "").trim().split("\n").filter(Boolean)) {
    const [a, r] = line.split("\t")
    added += Number(a) || 0
    removed += Number(r) || 0
  }
  return { added, removed }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  if (!args.name) throw new Error("--name=<nom du banc> est obligatoire")
  const { screen, retours, relecture, refacto } = readJson(join(BENCH, "retours.json"))
  const arms = list(args.arms, Object.keys(ARMS))
  const max = Number(args.max ?? 3)
  const budget = Number(args.budget ?? 5)
  const fixture = args.agent === "fixture"
  const out = join(RESULTS, args.name, "retours")
  const mcpPath = mcpConfig(join(RESULTS, args.name, "mcp.json"), campaignRules(args.name))
  const browser = await launchBrowser()
  const steps = [
    { id: "relecture", kind: "relecture", ...relecture },
    ...retours.map((r) => ({ kind: "retour", ...r })),
    { id: "refacto", kind: "refacto", ...refacto },
  ]
  let spent = 0

  try {
    for (const arm of arms) {
      const plafond = Number(args.plafond)
      if (plafond && campaignSpent(args.name).total + 3 > plafond) {
        console.log(`${arm} : plafond de ${plafond} $ atteint, retours non lancés`)
        continue
      }
      const file = join(out, arm, "result.json")
      if (existsSync(file)) {
        console.log(`${arm} : déjà mesuré, sauté`)
        continue
      }
      const source = fixture
        ? join(BENCH, "fixtures/B", screen)
        : join(RESULTS, args.name, "runs", `${arm}-${screen}-1`, "src")
      if (!existsSync(source)) throw new Error(`Écran de départ introuvable : ${source}`)
      const ws = join(tmpdir(), "waypoint-bench", args.name, `retours-${arm}`)
      prepareWorkspace({ dir: ws, arm, screen, rules: campaignRules(args.name) })
      if (!fixture || arm === "B") copyDir(source, join(ws, "src"))

      let sessionId
      let sessionCost = 0
      const rows = []
      let failed = null
      for (const [i, step] of steps.entries()) {
        // La conversation des retours commence au premier retour ; relecture et refacto ont la leur.
        const opening = step.kind !== "retour" || steps[i - 1].kind !== "retour"
        if (opening) {
          sessionId = undefined
          sessionCost = 0
        }
        const before = join(out, arm, "avant")
        rmSync(before, { recursive: true, force: true })
        copyDir(join(ws, "src"), before)
        const row = { id: step.id, titre: step.titre, passes: 0, accepted: false, rounds: [] }
        let usage = null
        let issues = []
        while (row.passes < max) {
          if (spent > budget) {
            failed = `Budget de ${budget} $ atteint`
            break
          }
          row.passes++
          console.log(`${arm} · ${step.id}, passage ${row.passes}…`)
          const first = {
            relecture: () => relecturePrompt(step.texte),
            retour: () => retourPrompt(step.texte, opening),
            refacto: () => refactoPrompt(step.texte),
          }[step.kind]
          const prompt = row.passes === 1 ? first() : encorePrompt(issues)
          let r
          if (fixture) {
            // Premier passage sans effet, second passage avec la solution écrite à la main.
            if (row.passes > 1) copyDir(join(BENCH, "fixtures/retours", arm), join(ws, "src"))
            r = { ok: true, durationMs: 0, turns: 0, costUsd: 0, outputTokens: 0 }
          } else {
            r = await runClaude({ cwd: ws, prompt, arm, resume: sessionId, mcpConfigPath: mcpPath })
            if (!r.ok) {
              failed = r.error ?? "Appel en échec"
              break
            }
            const total = r.costUsd
            r.costUsd = resumedCost(total, sessionCost)
            sessionCost = total
            sessionId = r.sessionId ?? sessionId
          }
          spent += r.costUsd
          usage = usage ? addUsage(usage, r) : r
          if (step.kind === "relecture") {
            // Rien à contrôler : on garde les remarques et on remet l'écran tel qu'il était.
            row.remarques = r.text
            row.accepted = true
            row.rounds.push(r)
            row.final = { static: staticMeasures(ws), issues }
            rmSync(join(ws, "src"), { recursive: true, force: true })
            copyDir(before, join(ws, "src"))
            break
          }
          const m = await measureWorkspace({
            dir: ws,
            screen,
            arm,
            browser,
            screenshotPath: join(out, arm, `${i}-${step.id}.png`),
          })
          const checks = m.build.ok
            ? await checkRetours(
                ws,
                retours.slice(0, i).map((x) => x.id),
                browser,
              )
            : {}
          issues = [...m.issues, ...Object.values(checks).flat()]
          if (step.kind === "refacto") {
            const n = sourceFiles(ws).filter((f) => f.endsWith(".vue")).length - 1
            if (n < step.minComposants)
              issues.push(
                `${n} composant(s) sorti(s) de App.vue, il en faut ${step.minComposants}.`,
              )
          }
          row.rounds.push({ ...r, issues, checks })
          row.final = { static: m.static, issues }
          console.log(
            `    ${issues.length ? issues.join(" | ") : "accepté"} (${r.costUsd.toFixed(2)} $, ${Math.round(r.durationMs / 1000)} s)`,
          )
          if (!issues.length) {
            row.accepted = true
            break
          }
        }
        row.usage = usage
        row.lines = changedLines(before, join(ws, "src"))
        rmSync(before, { recursive: true, force: true })
        rows.push(row)
        if (failed) break
      }
      copyDir(join(ws, "src"), join(out, arm, "src"))
      // Un arrêt n'écrit pas result.json : le bras sera repris entier à la relance.
      writeJson(join(out, arm, failed ? "arret.json" : "result.json"), {
        arm,
        screen,
        failed,
        rows,
      })
      rmSync(ws, { recursive: true, force: true })
      if (failed) throw new Error(`${arm} : ${failed}`)
    }
  } finally {
    await browser.close()
  }

  console.log(
    "\n| Bras | Étape | Passages | Accepté | Temps (s) | Coût ($) | Tokens produits | Tokens relus | Lignes + | Lignes - | Valeurs en dur | Lignes au total |",
  )
  console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
  for (const arm of arms) {
    for (const r of readJson(join(out, arm, "result.json")).rows)
      console.log(
        `| ${arm} | ${r.id} | ${r.passes} | ${r.accepted ? "oui" : "non"} | ${Math.round(r.usage.durationMs / 1000)} | ${r.usage.costUsd.toFixed(2)} | ${r.usage.outputTokens} | ${r.usage.cacheReadTokens ?? 0} | ${r.lines.added} | ${r.lines.removed} | ${r.final.static.hardcoded} | ${r.final.static.loc} |`,
      )
  }
}

if (process.argv[1]?.replaceAll("\\", "/").endsWith("tools/bench/retours.mjs")) await main()
