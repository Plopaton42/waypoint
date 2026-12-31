// Contrôle de rendu d'un écran : ouvre une page à 1440 et à 390 px et mesure ce qui, dans
// composition/rules.md, se mesure. Il ne dit pas qu'un écran est beau, il dit qu'il est raté.
//   node tools/composition/render.mjs <url> [sélecteur de l'écran]
// Playwright n'est pas une dépendance du repo : l'outil se sert de celui de la machine.
import { createRequire } from "node:module"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"

/**
 * @typedef {{ overflow: number, sizes: { size: number, chars: number }[], clipped: string[],
 *   small: string[], primaries: string[], span: number, twins: number }} Measures
 */

/** Mesures d'une page. S'exécute dans le navigateur. @param {string} selector @returns {Measures} */
/* eslint-disable no-undef */
export const measure = (selector) => {
  const root = document.querySelector(selector) ?? document.body
  const seen = (/** @type {Element} */ el) =>
    el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
    !el.closest("[aria-hidden='true']:not(.rolling__cells)")
  /** @type {Map<number, number>} */
  const sizes = new Map()
  /** @type {string[]} */
  const clipped = []
  /** @type {string[]} */
  const small = []
  let left = Infinity
  let right = 0
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const text = (walker.currentNode.textContent ?? "").trim()
    const el = walker.currentNode.parentElement
    if (!text || !el || !seen(el)) continue
    const range = document.createRange()
    range.selectNodeContents(walker.currentNode)
    const box = range.getBoundingClientRect()
    const own = el.getBoundingClientRect()
    // Un texte réservé aux lecteurs d'écran tient dans un pixel.
    if (own.width < 2 || own.height < 2) continue
    left = Math.min(left, box.left)
    right = Math.max(right, box.right)
    const size = Math.round(parseFloat(getComputedStyle(el).fontSize))
    sizes.set(size, (sizes.get(size) ?? 0) + text.length)
    if (size < 12) small.push(`${size} px : ${text.slice(0, 40)}`)
    const style = getComputedStyle(el)
    if (style.overflowX !== "visible" && el.scrollWidth > el.clientWidth + 1)
      clipped.push(text.slice(0, 40))
    else if (box.right > innerWidth + 1 || box.left < -1) clipped.push(text.slice(0, 40))
  }
  // Un bloc : un fond ou un contour, un rayon, une vraie surface.
  const blocks = [...root.querySelectorAll("*")].filter((el) => {
    const style = getComputedStyle(el)
    const box = el.getBoundingClientRect()
    return (
      seen(el) &&
      box.width > 160 &&
      box.height > 100 &&
      parseFloat(style.borderRadius) >= 8 &&
      (style.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(style.borderWidth) > 0) &&
      !el.matches("button, a, input, label, li")
    )
  })
  /** @type {Map<string, number>} */
  const looks = new Map()
  for (const el of blocks) {
    const style = getComputedStyle(el)
    const width = Math.round(el.getBoundingClientRect().width / 8)
    const key = [width, style.backgroundColor, style.borderRadius].join()
    looks.set(key, (looks.get(key) ?? 0) + 1)
  }
  return {
    overflow: document.documentElement.scrollWidth - innerWidth,
    sizes: [...sizes].map(([size, chars]) => ({ size, chars })),
    clipped,
    small,
    primaries: [...root.querySelectorAll(".rt-button--primary")]
      .filter((el) => seen(el) && !el.closest(".rt-button--outlined, .rt-button--ghost"))
      .map((el) => (el.textContent ?? "").trim()),
    span: right > left ? (right - left) / innerWidth : 0,
    twins: Math.max(0, ...looks.values()),
  }
}
/* eslint-enable no-undef */

/**
 * Ce qui ne va pas, en phrases.
 * @param {Measures} m
 * @param {boolean} wide
 */
export const judge = (m, wide) => {
  const body = m.sizes.reduce((a, b) => (b.chars > a.chars ? b : a), { size: 16, chars: 0 }).size
  const top = Math.max(...m.sizes.map((s) => s.size), 0)
  const ratio = top / body
  const need = wide ? 3.5 : 3
  return [
    m.overflow > 1 && `la page déborde de ${m.overflow} px en largeur`,
    m.clipped.length > 0 && `texte coupé : ${m.clipped.join(" ; ")}`,
    m.small.length > 0 && `texte sous 12 px : ${m.small.join(" ; ")}`,
    ratio < need &&
      `pas de point focal : le plus grand texte fait ${top} px pour ${body} px de texte courant (${ratio.toFixed(1)} fois, il en faut ${need})`,
    m.primaries.length > 1 &&
      `${m.primaries.length} actions principales : ${m.primaries.join(", ")}`,
    wide && m.span < 0.7 && `le contenu n'occupe que ${Math.round(m.span * 100)} % de la largeur`,
    m.twins > 2 && `${m.twins} blocs identiques empilés`,
  ].filter((line) => typeof line === "string")
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [url, selector = "body"] = process.argv.slice(2)
  if (!url) {
    console.error("Usage : node tools/composition/render.mjs <url> [sélecteur]")
    process.exit(2)
  }
  const load = createRequire(import.meta.url)
  let playwright
  try {
    playwright = load("playwright")
  } catch {
    console.error("Playwright est introuvable sur cette machine : npm install -g playwright")
    process.exit(2)
  }
  const browser = await playwright.chromium.launch()
  let failed = false
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } })
    await page.goto(url, { waitUntil: "load" })
    await page.waitForTimeout(800)
    const issues = judge(await page.evaluate(measure, selector), width > 900)
    console.log(`${width} px : ${issues.length ? "" : "rien à signaler"}`)
    for (const issue of issues) console.log(`  - ${issue}`)
    failed ||= issues.length > 0
    await page.close()
  }
  await browser.close()
  process.exit(failed ? 1 : 0)
}
