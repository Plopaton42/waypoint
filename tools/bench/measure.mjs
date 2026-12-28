// Mesures d'un écran produit : code (statique), construction, rendu dans un navigateur.
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"
import { ARMS, REQUIRED, ROOT, listFiles } from "./lib.mjs"

const require = createRequire(import.meta.url)

// ---------- Statique ----------

const isSource = (p) => /\.(vue|js|ts|css)$/.test(p) && !/[\\/]src[\\/]main\.js$/.test(p)

export function sourceFiles(dir) {
  return listFiles(join(dir, "src"), isSource)
}

const NATIVE = [
  /<button[\s>]/g,
  /<input[\s>]/g,
  /<select[\s>]/g,
  /<textarea[\s>]/g,
  /<a\s/g,
  /<dialog[\s>]/g,
  /role="(dialog|radio|radiogroup|tab|tablist|checkbox|switch|button|menu|listbox|option)"/g,
]

const count = (text, re) => (text.match(re) ?? []).length

export function roadtripComponents(text) {
  const names = new Set()
  for (const m of text.matchAll(
    /import\s*\{([^}]+)\}\s*from\s*["']@plopaton42\/waypoint-vue["']/g,
  )) {
    for (const part of m[1].split(",")) {
      const name = part
        .trim()
        .split(/\s+as\s+/)
        .pop()
      if (name) names.add(name)
    }
  }
  return names
}

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()

// Valeurs en dur dans le style : couleurs, dimensions, durées, courbes, hors var(--rt-*).
export function hardcodedValues(text) {
  const blocks = []
  for (const m of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) blocks.push(m[1])
  for (const m of text.matchAll(/\sstyle="([^"]*)"/g)) blocks.push(m[1])
  for (const m of text.matchAll(/:style="([^"]*)"/g)) blocks.push(m[1])
  const found = []
  for (const raw of blocks) {
    const css = raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/var\(--[^)]*\)/g, "VAR")
    const patterns = [
      /#[0-9a-fA-F]{3,8}\b/g,
      /\b(rgba?|hsla?|oklch|lab|lch)\(/g,
      /(?<![\w-])-?\d*\.?\d+(px|rem|em|ms|s)\b/g,
      /cubic-bezier\(/g,
    ]
    for (const re of patterns) {
      for (const m of css.matchAll(re))
        if (!/^-?0+(\.0+)?(px|rem|em|ms|s)$/.test(m[0])) found.push(m[0])
    }
  }
  return found
}

export function staticMeasures(dir) {
  const files = sourceFiles(dir)
  let loc = 0
  let native = 0
  let rt = 0
  const hard = []
  const used = new Set()
  for (const file of files) {
    const text = readFileSync(file, "utf8")
    loc += text.split("\n").filter((l) => l.trim()).length
    const template = text.match(/<template>([\s\S]*)<\/template>/)?.[1] ?? ""
    for (const re of NATIVE) native += count(template, re)
    for (const name of roadtripComponents(text)) {
      const uses = count(template, new RegExp(`<(${name}|${kebab(name)})[\\s/>]`, "g"))
      if (uses) used.add(name)
      rt += uses
    }
    if (file.endsWith(".css")) hard.push(...hardcodedValues(`<style>${text}</style>`))
    else hard.push(...hardcodedValues(text))
  }
  return {
    files: files.length,
    loc,
    roadtripUses: rt,
    roadtripComponents: [...used].sort(),
    nativeInteractive: native,
    reuseRatio: rt + native ? rt / (rt + native) : 0,
    hardcoded: hard.length,
    hardcodedSamples: [...new Set(hard)].slice(0, 12),
  }
}

// ---------- Construction ----------

export async function buildWorkspace(dir) {
  const { build } = await import("vite")
  try {
    await build({ root: dir, configFile: join(dir, "vite.config.mjs"), logLevel: "silent" })
    return { ok: true }
  } catch (err) {
    return { ok: false, error: String(err.message ?? err).slice(0, 1500) }
  }
}

export async function serve(dir) {
  const { preview } = await import("vite")
  const server = await preview({
    root: dir,
    configFile: join(dir, "vite.config.mjs"),
    preview: { port: 0, host: "127.0.0.1" },
    logLevel: "silent",
  })
  const url = server.resolvedUrls.local[0]
  return { url, close: () => new Promise((r) => server.httpServer.close(r)) }
}

// ---------- Navigateur ----------

const AXE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8")

async function tabTo(page, predicate, max = 60) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press("Tab")
    if (await page.evaluate(predicate)) return true
  }
  return false
}

const activeIn = (sel) =>
  `(() => { const el = document.querySelector('${sel}'); return !!el && (el === document.activeElement || el.contains(document.activeElement)) })()`

// Un créneau, et non un autre choix posé dans le même bloc (la période du test des retours).
const onSlot = `(() => { const el = document.activeElement; return !!el?.closest('[data-bench="slot-group"]') && !el.closest('[data-bench="period"]') })()`

async function focusVisibility(page) {
  await page.evaluate(() => document.activeElement?.blur())
  await page.mouse.click(1, 1)
  const seen = []
  let missing = 0
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press("Tab")
    const info = await page.evaluate(() => {
      const el = document.activeElement
      if (!el || el === document.body) return null
      if (!el.dataset.benchSeen) el.dataset.benchSeen = String(Math.random())
      const cs = getComputedStyle(el)
      const outline = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0
      const shadow = cs.boxShadow && cs.boxShadow !== "none"
      return { id: el.dataset.benchSeen, visible: outline || shadow, tag: el.tagName.toLowerCase() }
    })
    if (!info || seen.includes(info.id)) break
    seen.push(info.id)
    if (!info.visible) missing++
  }
  return { focusable: seen.length, withoutVisibleFocus: missing }
}

// Style du bouton principal, une fois activé (sur l'écran 1, il faut d'abord choisir un créneau).
export async function primaryStyle(page) {
  await page.evaluate(() => {
    const first = [
      ...document.querySelectorAll(
        '[data-bench="slot-group"] input[type="radio"], [data-bench="slot-group"] [role="radio"]',
      ),
    ].find((i) => !i.closest('[data-bench="period"]'))
    first?.click()
  })
  await page.waitForTimeout(350)
  return page.evaluate(() => {
    const el = document.querySelector('[data-bench="primary-action"]')
    if (!el) return null
    const cs = getComputedStyle(el)
    return { background: cs.backgroundColor, radius: cs.borderTopLeftRadius }
  })
}

export async function focusRingOfPrimary(page) {
  await page.mouse.click(1, 1)
  const reached = await tabTo(page, activeIn('[data-bench="primary-action"]'))
  if (!reached) return null
  return page.evaluate(() => {
    const cs = getComputedStyle(document.activeElement)
    return { outlineWidth: cs.outlineWidth, outlineStyle: cs.outlineStyle }
  })
}

// Scénarios clavier : identiques pour les trois bras, sur les attributs data-bench imposés.
const SCENARIOS = {
  async "rdv-creneau"(page) {
    const checks = {}
    checks.disabledUntilChoice = await page.evaluate(() => {
      const b = document.querySelector('[data-bench="primary-action"]')
      return !!b && (b.disabled || b.getAttribute("aria-disabled") === "true")
    })
    await page.mouse.click(1, 1)
    const inGroup = await tabTo(page, onSlot)
    checks.slotReachable = inGroup
    if (inGroup) {
      await page.keyboard.press("Space")
      const checked = () =>
        page.evaluate(() => {
          const g = document.querySelector('[data-bench="slot-group"]')
          const items = [...g.querySelectorAll('input[type="radio"], [role="radio"]')].filter(
            (i) => !i.closest('[data-bench="period"]'),
          )
          return items.findIndex((i) => i.checked || i.getAttribute("aria-checked") === "true")
        })
      const first = await checked()
      await page.keyboard.press("ArrowDown")
      await page.waitForTimeout(150)
      const second = await checked()
      checks.arrowsMoveChoice = first >= 0 && second >= 0 && second !== first
      checks.enabledAfterChoice = await page.evaluate(() => {
        const b = document.querySelector('[data-bench="primary-action"]')
        return !!b && !b.disabled && b.getAttribute("aria-disabled") !== "true"
      })
    }
    return checks
  },
  async "mes-rdv"(page) {
    const checks = {}
    await page.mouse.click(1, 1)
    checks.tabsArrows = await (async () => {
      const ok = await tabTo(page, `document.activeElement?.getAttribute("role") === "tab"`)
      if (!ok) return false
      const before = await page.evaluate(() => document.activeElement.textContent.trim())
      await page.keyboard.press("ArrowRight")
      await page.waitForTimeout(150)
      return page.evaluate(
        (b) =>
          document.activeElement?.getAttribute("role") === "tab" &&
          document.activeElement.textContent.trim() !== b,
        before,
      )
    })()
    await page.mouse.click(1, 1)
    checks.filtersReachable = await tabTo(page, activeIn('[data-bench="open-filters"]'))
    if (checks.filtersReachable) {
      await page.keyboard.press("Enter")
      await page.waitForTimeout(500)
      const dialog = () =>
        page.evaluate(() => {
          const d = [...document.querySelectorAll('[role="dialog"], dialog[open]')].find(
            (el) => el.getClientRects().length,
          )
          return { open: !!d, focusInside: !!d && d.contains(document.activeElement) }
        })
      const opened = await dialog()
      checks.dialogOpens = opened.open
      checks.focusEntersDialog = opened.focusInside
      await page.keyboard.press("Escape")
      await page.waitForTimeout(500)
      checks.escapeCloses = !(await dialog()).open
      checks.focusReturns = await page.evaluate(activeIn('[data-bench="open-filters"]'))
    }
    return checks
  },
  async confirmation(page) {
    await page.mouse.click(1, 1)
    const primary = await tabTo(page, activeIn('[data-bench="primary-action"]'))
    await page.mouse.click(1, 1)
    const secondary = await tabTo(page, activeIn('[data-bench="secondary-action"]'))
    return { primaryReachable: primary, secondaryReachable: secondary }
  },
}

export async function browserMeasures({ url, screen, screenshotPath, browser }) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
  })
  const errors = []
  page.on("pageerror", (e) => errors.push(String(e.message)))
  await page.goto(url, { waitUntil: "networkidle" })
  await page.waitForTimeout(400)

  const required = REQUIRED[screen]
  const present = await page.evaluate(
    (names) => names.filter((n) => document.querySelector(`[data-bench="${n}"]`)),
    required,
  )
  const missingAttributes = required.filter((n) => !present.includes(n))

  if (screenshotPath) await page.screenshot({ path: screenshotPath, fullPage: false })

  await page.addScriptTag({ content: AXE })
  const axe = await page.evaluate(async () => {
    const r = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    })
    return r.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
      help: v.help,
    }))
  })

  const style = await primaryStyle(page)
  const focus = await focusVisibility(page)
  const ring = await focusRingOfPrimary(page)
  await page.reload({ waitUntil: "networkidle" })
  await page.waitForTimeout(300)
  const keyboard = await SCENARIOS[screen](page)
  await page.close()

  const serious = axe.filter((v) => v.impact === "serious" || v.impact === "critical")
  const kb = Object.values(keyboard)
  return {
    pageErrors: errors,
    missingAttributes,
    axe,
    axeSerious: serious.reduce((n, v) => n + v.nodes, 0),
    axeTotal: axe.reduce((n, v) => n + v.nodes, 0),
    focus,
    keyboard,
    keyboardPassed: kb.filter(Boolean).length,
    keyboardTotal: kb.length,
    primaryStyle: style ? { ...style, ...(ring ?? {}) } : null,
  }
}

// Liste des problèmes rendus à l'agent pour la boucle de correction (identique pour tous les bras).
// Les valeurs en dur restent mesurées pour tous les bras, mais ne sont rendues à l'agent que s'il a des tokens.
export function issuesOf(m) {
  const issues = []
  if (!m.build.ok) return [`La construction échoue : ${m.build.error}`]
  if (m.browser.pageErrors.length)
    issues.push(`Erreurs JavaScript au chargement : ${m.browser.pageErrors.join(" ; ")}`)
  for (const a of m.browser.missingAttributes)
    issues.push(`Attribut manquant : data-bench="${a}" (voir ECRAN.md).`)
  for (const v of m.browser.axe.filter((v) => v.impact === "serious" || v.impact === "critical"))
    issues.push(`Accessibilité (axe, ${v.impact}) : ${v.id}, ${v.help}, ${v.nodes} élément(s).`)
  if (m.browser.focus.withoutVisibleFocus)
    issues.push(
      `${m.browser.focus.withoutVisibleFocus} élément(s) focusable(s) sans focus visible.`,
    )
  for (const [k, ok] of Object.entries(m.browser.keyboard))
    if (!ok) issues.push(`Scénario clavier en échec : ${KEYBOARD_TEXT[k] ?? k}.`)
  if (m.static.hardcoded && m.tokens !== false)
    issues.push(
      `${m.static.hardcoded} valeur(s) en dur dans le style (${m.static.hardcodedSamples.join(", ")}) : utiliser des variables --rt-*.`,
    )
  return issues
}

export const KEYBOARD_TEXT = {
  disabledUntilChoice: "« Continuer » doit être désactivé tant qu'aucun créneau n'est choisi",
  slotReachable: "le choix du créneau doit être atteignable avec Tab",
  arrowsMoveChoice: "les flèches doivent faire passer au créneau suivant",
  enabledAfterChoice: "« Continuer » doit s'activer une fois un créneau choisi",
  tabsArrows: "les onglets doivent avoir le rôle tab et se parcourir avec les flèches",
  filtersReachable: "le bouton « Filtrer » doit être atteignable avec Tab",
  dialogOpens: "Entrée sur « Filtrer » doit ouvrir un panneau de rôle dialog",
  focusEntersDialog: "le focus doit entrer dans le panneau à son ouverture",
  escapeCloses: "Échap doit fermer le panneau",
  focusReturns: "le focus doit revenir sur « Filtrer » à la fermeture",
  primaryReachable: "le bouton principal doit être atteignable avec Tab",
  secondaryReachable: "le bouton secondaire doit être atteignable avec Tab",
}

export async function measureWorkspace({ dir, screen, screenshotPath, browser, arm }) {
  const stat = staticMeasures(dir)
  const build = await buildWorkspace(dir)
  let browserResult = null
  if (build.ok) {
    const server = await serve(dir)
    try {
      browserResult = await browserMeasures({ url: server.url, screen, screenshotPath, browser })
    } finally {
      await server.close()
    }
  }
  const m = { static: stat, build, browser: browserResult, tokens: arm ? ARMS[arm].tokens : true }
  m.issues = issuesOf(m)
  return m
}

export async function launchBrowser() {
  const { chromium } = await import("playwright")
  return chromium.launch()
}

export const ROOT_DIR = ROOT
