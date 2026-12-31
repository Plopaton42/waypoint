// Les quatre lectures du catalogue qu'expose le serveur MCP. Fonctions pures : elles prennent le
// catalogue et rendent la réponse, sans rien savoir du protocole.

/** @typedef {{ [key: string]: any }} Json */

/** Minuscules et sans accents : « declenche » trouve « Déclenche ». */
const fold = (/** @type {string} */ text) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
const wordsOf = (/** @type {string | undefined} */ query) =>
  fold(query ?? "")
    .split(/\s+/)
    .filter(Boolean)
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
 * @param {Json} catalog
 * @param {{ category?: string, query?: string }} [filter]
 */
export function listComponents(catalog, filter = {}) {
  const words = wordsOf(filter.query)
  const matches = (/** @type {string} */ text) => {
    const folded = fold(text)
    return words.every((word) => folded.includes(word))
  }
  const direct = (/** @type {Json} */ c) => matches(`${c.name} ${c.title} ${c.summary}`)
  // Les mots cherchés dans le nom et le résumé d'abord, puis dans le texte d'usage.
  const inCategory = catalog.components.filter(
    (/** @type {Json} */ c) => !filter.category || c.category === filter.category,
  )
  const components = [
    ...inCategory.filter(direct),
    ...inCategory.filter((/** @type {Json} */ c) => !direct(c) && matches(c.usage)),
  ].map((/** @type {Json} */ c) => ({
    name: c.name,
    component: c.component,
    category: c.category,
    status: c.status,
    summary: c.summary,
  }))
  return { setup: catalog.setup, rules: catalog.rules, count: components.length, components }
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

/**
 * @param {Json} catalog
 * @param {{ query?: string, tier?: string, type?: string, component?: string, limit?: number }} [filter]
 * @returns {Json}
 */
export function getTokens(catalog, filter = {}) {
  const words = wordsOf(filter.query)
  const owner = filter.component ? findComponent(catalog, filter.component) : undefined
  if (filter.component && !owner) return unknown(catalog, filter.component)
  // Pour un composant : les tokens que son CSS consomme, les siens comme les Semantic.
  const scope = owner ? new Set(owner.tokens) : undefined
  const found = catalog.tokens
    .filter((/** @type {Json} */ t) => !filter.tier || t.tier === filter.tier)
    .filter((/** @type {Json} */ t) => !filter.type || t.type === filter.type)
    .filter((/** @type {Json} */ t) => !scope || scope.has(t.cssVar))
    .filter((/** @type {Json} */ t) =>
      words.every((word) => fold(`${t.name} ${t.cssVar} ${t.value}`).includes(word)),
    )
  const limit = Math.min(Math.max(filter.limit ?? 60, 1), 400)
  return {
    count: found.length,
    ...(found.length > limit
      ? { note: `${limit} premiers sur ${found.length} : précisez query, tier, type ou component.` }
      : {}),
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

/**
 * Règles de composition d'un écran : `composition/rules.md`, mot pour mot.
 * @param {Json} catalog
 */
export const getComposition = (catalog) =>
  catalog.composition
    ? { rules: catalog.composition }
    : { error: "Ce catalogue ne contient pas de règles de composition." }
