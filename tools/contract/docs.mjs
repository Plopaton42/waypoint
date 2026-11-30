// Logique partagée de la documentation structurée (`<nom>.docs.json`) :
// utilisée par le validateur, par la vitrine et par le MCP.

/**
 * @typedef {Record<string, string | boolean | number>} Props
 * @typedef {{ id: string, label: string, hint: string, set?: Props, why?: string, dark?: boolean,
 *   fallback?: { set: Props, why: string } }} ChooserOption
 * @typedef {{ title: string, options: ChooserOption[] }} ChooserStep
 * @typedef {{ when: Record<string, string>, allow: Record<string, string[]> }} Combination
 */

/**
 * Vrai si les props respectent les combinaisons du contrat.
 * @param {Combination[] | undefined} combinations
 * @param {Record<string, unknown>} props
 */
export function isAllowed(combinations, props) {
  return (combinations ?? []).every(
    (rule) =>
      !Object.entries(rule.when).every(([name, value]) => props[name] === value) ||
      Object.entries(rule.allow).every(
        ([name, list]) => props[name] === undefined || list.includes(String(props[name])),
      ),
  )
}

/**
 * Résout le guide de choix : applique dans l'ordre le `set` de chaque option choisie,
 * puis les `fallback` tant que le résultat n'est pas une combinaison du contrat.
 * @param {ChooserStep[]} steps
 * @param {string[]} selection identifiant de l'option choisie à chaque étape
 * @param {Combination[] | undefined} combinations
 * @returns {{ props: Props, why: string[], dark: boolean }}
 */
export function resolveChooser(steps, selection, combinations) {
  /** @type {Props} */
  let props = {}
  /** @type {string[]} */
  const why = []
  let dark = false
  const chosen = steps.map(
    (step, index) =>
      step.options.find((option) => option.id === selection[index]) ?? step.options[0],
  )
  for (const option of chosen) {
    if (!option) continue
    props = { ...props, ...option.set }
    if (option.why) why.push(option.why)
    if (option.dark) dark = true
  }
  for (const option of chosen) {
    if (isAllowed(combinations, props)) break
    if (!option?.fallback) continue
    props = { ...props, ...option.fallback.set }
    why.push(option.fallback.why)
  }
  return { props, why, dark }
}

/** @param {ChooserStep[]} steps @returns {string[][]} toutes les sélections possibles */
export function allSelections(steps) {
  return steps.reduce(
    (/** @type {string[][]} */ acc, step) =>
      acc.flatMap((selection) => step.options.map((option) => [...selection, option.id])),
    [[]],
  )
}
