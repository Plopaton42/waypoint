// Les quatre lectures du catalogue qu'expose le serveur MCP. Fonctions pures : elles prennent le
// catalogue et rendent la réponse, sans rien savoir du protocole.

import { fold, tokenTest, wordsOf } from "./words.mjs"

/** @typedef {{ [key: string]: any }} Json */

const flat = (/** @type {string} */ text) => text.toLowerCase().replace(/[^a-z0-9]/g, "")

/**
 * Retrouve un composant par son nom, quelle que soit sa forme : `tab-bar`, `TabBar`, `tabbar`.
 * @param {Json} catalog
 * @param {string} name
 * @returns {Json | undefined}
 */
export const findComponent = (catalog, name) =>
  catalog.components.find(
    (/** @type {Json} */ c) => flat(c.name) === flat(name) || flat(c.title) === flat(name),
  )

const unknown = (/** @type {Json} */ catalog, /** @type {string} */ name) => ({
  error: `Aucun composant « ${name} ».`,
  available: catalog.components.map((/** @type {Json} */ c) => c.name),
})

/**
 * Les composants qui répondent à une recherche. Si rien ne répond, la réponse le dit : ce qui
 * n'existe pas encore, et la liste de ce qui existe, pour ne pas laisser un agent l'inventer.
 * @param {Json} catalog
 * @param {{ category?: string, query?: string }} [filter]
 */
export function listComponents(catalog, filter = {}) {
  const words = wordsOf(filter.query)
  const matches = (/** @type {string} */ text) => {
    const folded = fold(text)
    return words.every((word) => folded.includes(word))
  }
  const inCategory = catalog.components.filter(
    (/** @type {Json} */ c) => !filter.category || c.category === filter.category,
  )
  const named = (/** @type {Json} */ c) =>
    [c.name, c.title, ...(c.keywords ?? [])].some((name) => matches(name))
  const summed = (/** @type {Json} */ c) =>
    matches(`${c.name} ${c.title} ${(c.keywords ?? []).join(" ")} ${c.summary}`)
  const gapsWhere = (/** @type {(text: string) => boolean} */ test) =>
    words.length
      ? (catalog.missing ?? []).filter((/** @type {Json} */ gap) =>
          test([gap.need, ...gap.keywords].join(" | ")),
        )
      : []
  let gaps = gapsWhere(matches)
  // « liste carte » : aucun nom ne porte les deux mots, mais la carte manque bel et bien.
  const found = inCategory.some((/** @type {Json} */ c) => named(c) || summed(c))
  if (!gaps.length && !found)
    gaps = gapsWhere((text) =>
      words.some((word) =>
        fold(text)
          .split(/[^a-z]+/)
          .includes(word),
      ),
    )
  // Le nom d'abord, puis le résumé, puis le texte d'usage. Un besoin connu et sans composant ne va
  // pas chercher ses mots dans l'usage : il en sortirait des composants sans rapport.
  const levels = [
    named,
    summed,
    ...(gaps.length ? [] : [(/** @type {Json} */ c) => matches(c.usage)]),
  ]
  const components = [...new Set(levels.flatMap((level) => inCategory.filter(level)))].map(
    (/** @type {Json} */ c) => ({
      name: c.name,
      component: c.component,
      category: c.category,
      status: c.status,
      summary: c.summary,
    }),
  )
  return {
    setup: catalog.setup,
    rules: catalog.rules,
    count: components.length,
    components,
    ...(gaps.length
      ? {
          missing: gaps.map((/** @type {Json} */ { need, near }) => ({
            need,
            ...(near ? { near } : {}),
          })),
          note: "Roadtrip n'a pas encore de composant pour `missing`. Écrire l'élément HTML natif avec les tokens Roadtrip, sans imiter un composant qui n'existe pas, et le signaler.",
        }
      : {}),
    ...(!components.length && !gaps.length
      ? {
          note: `Aucun composant pour « ${filter.query ?? filter.category} ». Essayez un seul mot, ou prenez dans \`available\`.`,
        }
      : {}),
    ...(components.length
      ? {}
      : { available: catalog.components.map((/** @type {Json} */ c) => c.name) }),
  }
}

/**
 * Tout ce qu'il faut pour coder avec un composant : import, props, slots, événements,
 * accessibilité, guide de choix. Les règles d'usage rédigées sont dans `get_usage_rules`.
 * @param {Json} catalog
 * @param {string} name
 * @returns {Json}
 */
export function getComponent(catalog, name) {
  const component = findComponent(catalog, name)
  if (!component) return unknown(catalog, name)
  // Les tokens consommés ne servent pas à coder avec le composant : on en donne le nombre, et
  // `get_tokens` les détaille à la demande.
  return {
    ...Object.fromEntries(
      Object.entries(component).filter(([key]) => !["usage", "doDont", "tokens"].includes(key)),
    ),
    tokens: `${component.tokens.length} tokens consommés : get_tokens avec component "${component.name}" les détaille.`,
  }
}

const BREAKPOINT = /^(?:breakpoint|media|responsive|rupture|viewport)$/
const TIERS = ["semantic", "style", "motion", "component", "primitive"]
/** Dans les Semantic, `scene` vient en tête : ce sont les fonds, textes et bordures d'une page. */
const rank = (/** @type {Json} */ token) =>
  TIERS.indexOf(token.tier) - (token.name.startsWith("color/scene/default/") ? 0.5 : 0)

/**
 * @param {Json} catalog
 * @param {{ query?: string, tier?: string, type?: string, component?: string, limit?: number }} [filter]
 * @returns {Json}
 */
export function getTokens(catalog, filter = {}) {
  const tests = wordsOf(filter.query).map(tokenTest)
  const owner = filter.component ? findComponent(catalog, filter.component) : undefined
  if (filter.component && !owner) return unknown(catalog, filter.component)
  // Pour un composant : les tokens que son CSS consomme, les siens comme les Semantic.
  const scope = owner ? new Set(owner.tokens) : undefined
  const found = catalog.tokens
    .filter((/** @type {Json} */ t) => !filter.tier || t.tier === filter.tier)
    .filter((/** @type {Json} */ t) => !filter.type || t.type === filter.type)
    .filter((/** @type {Json} */ t) => !scope || scope.has(t.cssVar))
    .filter((/** @type {Json} */ t) => {
      const text = fold(`${t.name} ${t.cssVar} ${t.value}`)
      return tests.every((test) => test(text))
    })
  // Une recherche montre d'abord ce qui s'écrit dans un écran : une primitive n'y a pas sa place.
  if (tests.length) found.sort((/** @type {Json} */ a, /** @type {Json} */ b) => rank(a) - rank(b))
  const breakpoint = wordsOf(filter.query).some((word) => BREAKPOINT.test(word))
  const limit = Math.min(Math.max(filter.limit ?? 60, 1), 400)
  return {
    count: found.length,
    ...(found.length > limit
      ? { note: `${limit} premiers sur ${found.length} : précisez query, tier, type ou component.` }
      : {}),
    ...(found.length
      ? {}
      : {
          note: breakpoint
            ? "Roadtrip n'a pas encore de token de point de rupture. Drawer et FilterSelect passent de la forme mobile à la forme large à 768 px : prendre cette valeur dans les `@media` de l'écran."
            : `Aucun token pour « ${filter.query ?? ""} » avec ces filtres. Essayez un seul mot : couleur, fond, texte, bordure, épaisseur, espacement, arrondi, ombre, taille, titre, durée. Ne pas inventer de variable.`,
        }),
    tokens: found.slice(0, limit),
  }
}

/**
 * Les règles d'usage rédigées d'un composant, avec ses paires à faire / à éviter.
 * @param {Json} catalog
 * @param {string} name
 * @returns {Json}
 */
export function getUsageRules(catalog, name) {
  const component = findComponent(catalog, name)
  if (!component) return unknown(catalog, name)
  return {
    name: component.name,
    usage: component.usage,
    doDont: component.doDont,
    accessibility: component.a11y?.rules ?? [],
  }
}
