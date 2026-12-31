// Tableau d'avancement : pour chaque dossier de components/, coche la définition de « terminé »
// à partir des fichiers du dossier. Rien n'est déclaré à la main : chaque case est calculée.
// La vitrine en tire sa page « Avancement » (apps/docs/vite.config.ts).
//   pnpm report:status           tableau dans le terminal
//   pnpm report:status --json    même rapport en JSON
// Ce n'est pas un contrôle bloquant : `pnpm verify` garde ce qui doit l'être.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { pairs } from "../a11y/contrast.mjs"
import { pascal } from "../check-structure.mjs"
import { checkContract, checkDocs, loadTokens } from "../contract/check.mjs"
import { checkCss } from "../css/check.mjs"
import { cssVarName } from "../tokens/lines.mjs"

/**
 * Combinaisons de tokens visées par le plan : 2 marques (Norauto, Auto5), clair et sombre,
 * contraste standard et haut contraste. Chacune sera un fichier `semantic.<mode>.tokens.json`.
 */
export const MODES_TARGET = 8

/**
 * @typedef {"ok" | "ko" | "warn" | "na"} State
 * @typedef {{ state: State, summary: string, details: string[] }} Check
 * @typedef {{ id: string, label: string, description: string }} Criterion
 * @typedef {{ name: string, title: string, category: string, status: string, done: boolean,
 *   checks: Record<string, Check> }} ComponentStatus
 * @typedef {{ criteria: Criterion[], modes: { found: string[], target: number },
 *   components: ComponentStatus[] }} StatusReport
 */

/** @type {Criterion[]} */
export const CRITERIA = [
  {
    id: "contract",
    label: "Contrat",
    description:
      "Le contrat passe le schéma et les règles de props, et ne cite que des tokens qui existent.",
  },
  {
    id: "code",
    label: "Code",
    description:
      "Le Vue et le CSS existent, le CSS n'a ni valeur en dur, ni primitive, ni classe hors préfixe.",
  },
  {
    id: "tests",
    label: "Tests",
    description:
      "Les tests passent axe sur le rendu et jouent chaque ligne du tableau clavier du contrat.",
  },
  {
    id: "doc",
    label: "Doc",
    description:
      "Usage, guide de choix et scène « En contexte » présents, documentation conforme au contrat.",
  },
  {
    id: "contrast",
    label: "Contraste",
    description:
      "Chaque paire texte / fond que le CSS du composant utilise atteint 4,5:1, dans chaque mode importé.",
  },
  {
    id: "modes",
    label: "Modes",
    description: `Les ${MODES_TARGET} combinaisons de tokens (marques, clair et sombre, haut contraste) sont importées.`,
  },
  {
    id: "figma",
    label: "Figma",
    description:
      "Le contrat pointe vers le composant Figma et l'instantané relu (<nom>.figma.json) existe.",
  },
  {
    id: "merged",
    label: "Branche fusionnée",
    description:
      "L'instantané a été relu sur le fichier principal : la branche Figma est fusionnée.",
  },
  {
    id: "qa",
    label: "Relecture QA",
    description:
      "Rapports des relecteurs a11y, UI et UX. Pas encore mesuré : leur emplacement arrive avec le réseau QA.",
  },
  {
    id: "status",
    label: "Statut",
    description: "Le contrat est passé en « stable » à la fusion de la PR du composant.",
  },
]

/** @param {string} file */
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"))
/** @param {string} file */
const readText = (file) => (existsSync(file) ? readFileSync(file, "utf8") : undefined)

/** @param {State} state @param {string} summary @param {string[]} [details] @returns {Check} */
const check = (state, summary, details = []) => ({ state, summary, details })

/** @param {number} n @param {string} one @param {string} many */
const count = (n, one, many) => `${n} ${n > 1 ? many : one}`

/**
 * Titres des tests d'un fichier de tests : le texte de chaque `it("…")`.
 * @param {string} source
 */
export const testTitles = (source) =>
  [...source.matchAll(/\bit\(\s*(["'`])((?:\\.|(?!\1).)*)\1/g)].map((match) => match[2] ?? "")

/**
 * Une ligne du tableau clavier (`keys` : « Entrée, Espace ») est jouée si chacune de ses touches
 * ouvre le titre d'un test, avant le « : » (« Entrée : déplie… », « Entrée et Espace sur… : »).
 * @param {string} keys
 * @param {string[]} titles
 */
export function keyboardRowCovered(keys, titles) {
  const heads = titles
    .filter((title) => title.includes(" :"))
    .map((title) => title.slice(0, title.indexOf(" :")).toLowerCase())
  return keys
    .split(",")
    .map((key) => key.trim().toLowerCase())
    .filter(Boolean)
    .every((key) => heads.some((head) => head.includes(key)))
}

/**
 * @param {string} root racine du repo
 * @returns {StatusReport}
 */
export function statusReport(root) {
  const componentsDir = join(root, "components")
  const tokensDir = join(root, "tokens")
  const tokens = loadTokens(tokensDir, componentsDir)
  const names = existsSync(componentsDir)
    ? readdirSync(componentsDir)
        .filter((name) => statSync(join(componentsDir, name)).isDirectory())
        .sort()
    : []

  /** @type {Map<string, any>} */
  const contracts = new Map()
  for (const name of names) {
    const file = join(componentsDir, name, `${name}.contract.json`)
    if (existsSync(file)) contracts.set(name, readJson(file))
  }

  const modeFiles = readdirSync(tokensDir)
    .filter((file) => /^semantic\.[\w-]+\.tokens\.json$/.test(file))
    .sort()
  const modes = modeFiles.map((file) => file.replace(/^semantic\.|\.tokens\.json$/g, ""))
  const modePairs = modeFiles.map((file, index) => ({
    mode: modes[index],
    pairs: pairs(root, file),
  }))
  /** @param {string} id */
  const cssVar = (id) => cssVarName(id.split("/"))

  /** @type {ComponentStatus[]} */
  const components = []
  for (const name of names) {
    const dir = join(componentsDir, name)
    const at = (/** @type {string} */ file) => join(dir, file)
    const contract = contracts.get(name)
    /** @type {Record<string, Check>} */
    const checks = {}

    // Contrat
    const contractErrors = contract ? checkContract(contract, name, tokens) : []
    checks.contract = !contract
      ? check("ko", "Contrat absent", [`${name}.contract.json manquant`])
      : contractErrors.length
        ? check("ko", count(contractErrors.length, "écart", "écarts"), contractErrors)
        : check("ok", "Conforme")

    // Code
    const vue = existsSync(at(`${pascal(name)}.vue`))
    const css = readText(at(`${name}.css`))
    const cssErrors = css === undefined ? [] : checkCss(css, name, tokens)
    const missingCode = [
      ...(vue ? [] : [`${pascal(name)}.vue manquant`]),
      ...(css === undefined ? [`${name}.css manquant`] : []),
    ]
    checks.code = missingCode.length
      ? check("ko", "Fichier manquant", missingCode)
      : cssErrors.length
        ? check("ko", count(cssErrors.length, "écart CSS", "écarts CSS"), cssErrors)
        : check("ok", "Conforme")

    // Tests
    const tests = readText(at(`${name}.test.ts`))
    if (tests === undefined) checks.tests = check("ko", "Aucun test", [`${name}.test.ts manquant`])
    else {
      const titles = testTitles(tests)
      const keyboard = contract?.a11y?.keyboard ?? []
      const uncovered = keyboard
        .map((/** @type {{ keys: string }} */ row) => row.keys)
        .filter((/** @type {string} */ keys) => !keyboardRowCovered(keys, titles))
      const missing = [
        ...(/\baxe\b/.test(tests) ? [] : ["aucun test axe"]),
        ...uncovered.map((/** @type {string} */ keys) => `touche sans test : ${keys}`),
      ]
      checks.tests = missing.length
        ? check(
            "ko",
            uncovered.length
              ? `${uncovered.length} ${uncovered.length > 1 ? "lignes clavier" : "ligne clavier"} sur ${keyboard.length} sans test`
              : "Pas de test axe",
            missing,
          )
        : check(
            "ok",
            keyboard.length
              ? `axe, ${count(keyboard.length, "ligne clavier", "lignes clavier")}`
              : "axe",
          )
    }

    // Doc
    const docsText = readText(at(`${name}.docs.json`))
    const usage = readText(at(`${name}.usage.md`))
    const docs = docsText === undefined ? undefined : JSON.parse(docsText)
    const missingDoc = [
      ...(usage === undefined ? [`${name}.usage.md manquant`] : []),
      ...(docs === undefined ? [`${name}.docs.json manquant`] : []),
      ...(docs && !docs.chooser ? ["guide de choix absent"] : []),
      ...(existsSync(at(`${pascal(name)}.context.vue`))
        ? []
        : [`${pascal(name)}.context.vue manquant`]),
    ]
    const docErrors =
      docs && contract && contractErrors.length === 0
        ? checkDocs(docs, contract, usage, contracts)
        : []
    checks.doc = missingDoc.length
      ? check("ko", "Incomplète", missingDoc)
      : docErrors.length
        ? check("ko", count(docErrors.length, "écart", "écarts"), docErrors)
        : check("ok", "Complète")

    // Contraste : paires texte / fond dont le CSS utilise les deux variables.
    if (css === undefined) checks.contrast = check("na", "Pas de CSS")
    else {
      const used = new Set([...css.matchAll(/var\((--rt-[\w-]+)/g)].map((match) => match[1]))
      /** @type {string[]} */
      const low = []
      let measured = 0
      for (const { mode, pairs: list } of modePairs) {
        for (const pair of list) {
          if (!used.has(cssVar(pair.surface)) || !used.has(cssVar(pair.text))) continue
          measured++
          if (pair.ratio < 4.5)
            low.push(`${mode} : ${pair.text} sur ${pair.surface}, ${pair.ratio.toFixed(2)}:1`)
        }
      }
      checks.contrast = low.length
        ? check("warn", count(low.length, "paire à vérifier", "paires à vérifier"), low)
        : check(
            "ok",
            measured ? count(measured, "paire mesurée", "paires mesurées") : "Aucune paire",
          )
    }

    // Modes
    checks.modes = check(
      modes.length >= MODES_TARGET ? "ok" : "ko",
      `${modes.length} sur ${MODES_TARGET}`,
      [`Modes importés : ${modes.join(", ") || "aucun"}`],
    )

    // Figma
    const snapshotFile = at(`${name}.figma.json`)
    const snapshot = existsSync(snapshotFile) ? readJson(snapshotFile) : undefined
    const missingFigma = [
      ...(contract?.figma ? [] : ["le contrat ne pointe vers aucun nœud Figma"]),
      ...(existsSync(at(`${name}.figma.js`)) ? [] : [`${name}.figma.js manquant`]),
      ...(snapshot ? [] : [`${name}.figma.json manquant`]),
    ]
    checks.figma = missingFigma.length
      ? check(
          "ko",
          contract?.figma || snapshot ? "Incomplet" : "Pas encore dans Figma",
          missingFigma,
        )
      : check("ok", "Relu dans Figma")

    // Branche fusionnée
    checks.merged = !snapshot
      ? check("na", "Pas d'instantané")
      : snapshot.branch
        ? check("ko", "En relecture", [`Branche Figma ${snapshot.branch.name}`])
        : check("ok", "Fichier principal")

    checks.qa = check("na", "Non mesuré")

    const status = contract?.status ?? "absent"
    checks.status = check(status === "stable" ? "ok" : "ko", status)

    const done = Object.values(checks).every((c) => c.state === "ok" || c.state === "na")
    components.push({
      name,
      title: contract?.title ?? pascal(name),
      category: contract?.category ?? "",
      status,
      done,
      checks,
    })
  }

  return { criteria: CRITERIA, modes: { found: modes, target: MODES_TARGET }, components }
}

/** @type {Record<State, string>} */
const MARK = { ok: "✓", ko: "✗", warn: "!", na: "·" }

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = statusReport(resolve(fileURLToPath(import.meta.url), "../../.."))
  if (process.argv.includes("--json")) {
    console.log(JSON.stringify(report, null, 2))
  } else {
    const width = Math.max(...report.components.map((c) => c.title.length), 10)
    const head = report.criteria.map((c) => c.label.slice(0, 4).padEnd(4)).join(" ")
    console.log(`${"Composant".padEnd(width)}  ${head}  Terminé`)
    for (const component of report.components) {
      const cells = report.criteria
        .map((c) => (MARK[component.checks[c.id]?.state ?? "na"] ?? "·").padEnd(4))
        .join(" ")
      console.log(`${component.title.padEnd(width)}  ${cells}  ${component.done ? "oui" : "non"}`)
    }
    const done = report.components.filter((c) => c.done).length
    console.log(
      `\n${done} sur ${report.components.length} composants terminés. ✓ fait, ✗ manque, ! à vérifier, · non mesuré.`,
    )
    console.log(
      "Le détail de chaque case : pnpm report:status --json, ou la page Avancement de la vitrine.",
    )
  }
}
