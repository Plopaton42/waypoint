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
const TABS = 80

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

/** Dans la page : tout ce qui peut montrer le focus, de l'élément jusqu'à trois parents. */
const paint = () => {
  /** @type {string[]} */
  const seen = []
  /** @type {Element | null} */
  let node = document.activeElement
  for (
    let depth = 0;
    node && node !== document.body && depth < 4;
    depth++, node = node.parentElement
  )
    for (const target of [node, ...(depth ? [] : (node.parentElement?.children ?? []))])
      for (const pseudo of [null, "::before", "::after"]) {
        const s = getComputedStyle(target, pseudo)
        seen.push(
          [
            s.outlineStyle === "none" ? "" : s.outline,
            s.boxShadow,
            s.borderColor,
            s.backgroundColor,
            s.textDecorationLine,
            s.color,
          ].join("|"),
        )
      }
  return seen.join("\n")
}

/**
 * Parcourt la page avec Tab et compare chaque élément avec et sans focus.
 * @param {Json} page
 */
async function focusProblems(page) {
  await page.addStyleTag({
    content: "*,::before,::after{transition:none!important;animation:none!important}",
  })
  await page.evaluate(() => /** @type {any} */ (window).scrollTo(0, 0))
  /** @type {string[]} */
  const hidden = []
  for (let i = 0; i < TABS; i++) {
    await page.keyboard.press("Tab")
    const name = await page.evaluate(() => {
      const el = /** @type {HTMLElement | null} */ (document.activeElement)
      if (!el || el === document.body || el.dataset.waypointSeen) return null
      el.dataset.waypointSeen = "1"
      const text = (el.getAttribute("aria-label") ?? el.innerText ?? "").trim().replace(/\s+/g, " ")
      return `<${el.tagName.toLowerCase()}> ${text.slice(0, 40)}`.trim()
    })
    if (name === null) break
    const focused = await page.evaluate(paint)
    // Sans focus, au même endroit : on retire le focus, on relit, on le rend.
    const rest = await page.evaluate((/** @type {string} */ source) => {
      const el = /** @type {HTMLElement} */ (document.activeElement)
      const read = new Function("document", `return (${source})()`)
      el.blur()
      const result = read(
        new Proxy(document, {
          get: (target, key) => {
            if (key === "activeElement") return el
            const value = Reflect.get(target, key)
            return typeof value === "function" ? value.bind(target) : value
          },
        }),
      )
      el.focus({ preventScroll: true })
      return result
    }, paint.toString())
    if (focused === rest) hidden.push(name)
  }
  return hidden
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
            components: !!document.querySelector("[class*='rt-']"),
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
        for (const name of await focusProblems(page))
          report("focus-invisible", `${name} : rien ne change à l'écran quand il prend le focus.`)
        await context.close()
      }
    }
  } finally {
    await browser.close()
  }
  return problems
}
