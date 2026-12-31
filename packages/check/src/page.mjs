// Contrôle d'une page rendue : installation de Roadtrip, accessibilité (axe, WCAG 2.2 AA), focus
// visible au clavier et débordement, sur mobile et sur ordinateur. Playwright vient de l'application.
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"
import { pathToFileURL } from "node:url"

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {{ url: string, rule: string, level: "error" | "warning", message: string }} PageProblem */

const SIZES = [
  { width: 390, height: 844 },
  { width: 1366, height: 768 },
]
const TABS = 150
const INNER_STOPS = 20

/** @param {string} cwd */
async function launch(cwd) {
  const require = createRequire(join(cwd, "package.json"))
  for (const name of ["playwright", "@playwright/test", "playwright-core"]) {
    let path
    try {
      path = require.resolve(name)
    } catch {
      continue
    }
    const module = await import(pathToFileURL(path).href)
    return (module.chromium ?? module.default.chromium).launch()
  }
  throw new Error("--url a besoin de Playwright : npm install -D playwright")
}

/**
 * Parcourt la page avec Tab et la photographie avec puis sans focus : si rien ne change à l'écran,
 * le focus est invisible, quel que soit l'élément qui le dessine.
 * @param {Json} page
 * @param {(rule: string, message: string, level?: "error" | "warning") => void} report
 */
async function checkFocus(page, report) {
  // Pendant un défilement fluide, deux photos diffèrent toujours : le focus paraîtrait visible.
  await page.addStyleTag({ content: "*{scroll-behavior:auto!important}" })
  await page.evaluate(() => {
    const own = /** @type {any} */ (window)
    // Repart du début du document : un champ autofocus décalerait le parcours.
    const start = document.createElement("span")
    start.tabIndex = -1
    document.body.prepend(start)
    start.focus()
    start.remove()
    window.scrollTo(0, 0)
    own.waypointSeen = new WeakSet()
    own.waypointFocused = () => {
      let node = document.activeElement
      while (node?.shadowRoot?.activeElement) node = node.shadowRoot.activeElement
      return node
    }
  })
  const photo = () => page.screenshot({ animations: "disabled", caret: "hide" })
  const next = async () => {
    await page.keyboard.press("Tab")
    return page.evaluate(() => {
      const own = /** @type {any} */ (window)
      const el = own.waypointFocused()
      if (!el || el === document.body) return { end: true }
      const text = (el.getAttribute("aria-label") ?? el.innerText ?? "").trim().replace(/\s+/g, " ")
      const name = `<${el.tagName.toLowerCase()}> ${text.slice(0, 40)}`.trim()
      const stuck = own.waypointLast === el && !el.closest("dialog, [role='dialog']")
      own.waypointLast = el
      // Une page embarquée se parcourt, mais son contenu n'est pas celui de l'application.
      if (el.tagName === "IFRAME") return { name, frame: true }
      if (own.waypointSeen.has(el)) return { name, end: true, stuck }
      own.waypointSeen.add(el)
      return { name }
    })
  }
  for (let i = 0; i < TABS; i++) {
    let step = await next()
    // Un champ date ou un lecteur audio a plusieurs arrêts : Tab y passe avant d'en sortir.
    for (let stop = 0; step.stuck && stop < INNER_STOPS; stop++) step = await next()
    if (step.stuck)
      report(
        "piege-clavier",
        `${step.name} : Tab n'en sort pas, la suite de la page est inaccessible.`,
      )
    if (step.end) return
    if (step.frame) continue
    const focused = await photo()
    await page.evaluate(async () => {
      const own = /** @type {any} */ (window)
      own.waypointFocused()?.blur()
      // Le temps qu'un composant Vue retire une classe posée au focus.
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    })
    const rest = await photo()
    await page.evaluate(() =>
      /** @type {any} */ (window).waypointLast?.focus({ preventScroll: true }),
    )
    if (focused.equals(rest))
      report("focus-invisible", `${step.name} : rien ne change à l'écran quand il prend le focus.`)
  }
  report(
    "focus-invisible",
    `Parcours au clavier arrêté après ${TABS} éléments : la suite n'est pas contrôlée.`,
    "warning",
  )
}

/**
 * @param {string[]} urls
 * @param {string} [cwd]
 * @returns {Promise<PageProblem[]>}
 */
export async function checkPages(urls, cwd = process.cwd()) {
  const own = createRequire(import.meta.url)
  const axe = readFileSync(own.resolve("axe-core/axe.min.js"), "utf8")
  const locale = JSON.parse(readFileSync(own.resolve("axe-core/locales/fr.json"), "utf8"))
  const browser = await launch(cwd)
  /** @type {PageProblem[]} */
  const problems = []
  try {
    for (const url of urls) {
      const report = (
        /** @type {string} */ rule,
        /** @type {string} */ message,
        /** @type {"error" | "warning"} */ level = "error",
      ) => {
        // Un même problème sur les deux tailles ne se dit qu'une fois.
        if (!problems.some((p) => p.url === url && p.message === message))
          problems.push({ url, rule, level, message })
      }
      for (const [index, viewport] of SIZES.entries()) {
        const context = await browser.newContext({
          viewport,
          reducedMotion: "reduce",
          bypassCSP: true,
        })
        const page = await context.newPage()
        page.on("pageerror", (/** @type {Error} */ error) =>
          report("erreur-js", `Erreur JavaScript : ${error.message}`),
        )
        const response = await page.goto(url, { waitUntil: "load" })
        if (response && !response.ok()) {
          report("page", `La page répond ${response.status()}.`)
          await context.close()
          break
        }
        await page.waitForTimeout(500)
        const state = await page.evaluate(async () => {
          await document.fonts.ready
          const root = getComputedStyle(document.documentElement)
          return {
            tokens: root.getPropertyValue("--rt-color-scene-default-surface").trim(),
            components: !!document.querySelector("[class^='rt-'], [class*=' rt-']"),
            font: [...document.fonts].some(
              (f) => /DM Sans/.test(f.family) && f.status === "loaded",
            ),
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          }
        })
        if (index === 0) {
          if (!state.tokens)
            report(
              "installation",
              "Les tokens ne sont pas chargés : importez @plopaton42/waypoint-tokens/tokens.css.",
            )
          if (state.components && !state.font)
            report(
              "installation",
              "La fonte DM Sans n'est pas chargée : le texte s'affiche avec une fonte de secours.",
              "warning",
            )
        }
        if (state.overflow > 0)
          report(
            "debordement",
            `La page dépasse de ${state.overflow} px en largeur à ${viewport.width} px.`,
          )
        await page.evaluate(axe)
        const violations = await page.evaluate(async (/** @type {Json} */ french) => {
          ;/** @type {any} */ (window).axe.configure({ locale: french })
          const { violations } = await /** @type {any} */ (window).axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          })
          return violations.map((/** @type {any} */ v) => ({
            id: v.id,
            help: v.help,
            targets: v.nodes.slice(0, 3).map((/** @type {any} */ n) => n.target.join(" ")),
            count: v.nodes.length,
          }))
        }, locale)
        for (const v of violations)
          report("axe", `${v.id} : ${v.help} (${v.count}). ${v.targets.join(" ; ")}`)
        await checkFocus(page, report)
        await context.close()
      }
    }
  } finally {
    await browser.close()
  }
  return problems
}
