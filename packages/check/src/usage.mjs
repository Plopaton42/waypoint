// Mesure de l'usage : ce qu'une application prend dans Roadtrip, et ce qu'elle refait à la main.
// Le chiffre ne compare que des contrôles comparables ; le reste est listé à part.
import { parse } from "vue/compiler-sfc"
import { finder, flat, importsIn } from "./code.mjs"
import { linkModules } from "./modules.mjs"

/** @typedef {{ [key: string]: any }} Json */
/** @typedef {{ file: string, line: number, tag: string }} Place */

/** Le composant qui remplace un contrôle écrit en HTML, par balise, type de champ ou rôle ARIA. */
const TAGS = /** @type {Record<string, string>} */ ({ button: "Button", details: "Accordion" })
const INPUTS = /** @type {Record<string, string>} */ ({
  button: "Button",
  submit: "Button",
  reset: "Button",
  image: "Button",
  checkbox: "Checkbox",
  radio: "Radio",
})
const ROLES = /** @type {Record<string, string>} */ ({
  button: "Button",
  checkbox: "Checkbox",
  radio: "Radio",
  switch: "Switch",
  tablist: "TabBar",
  tree: "TreeView",
  tooltip: "Tooltip",
})
/** Un élément d'un contrôle déjà compté par son parent, comme un onglet dans sa barre. */
const PARTS = ["tab", "treeitem", "option", "menuitem", "menuitemradio", "menuitemcheckbox"]
/** Des contrôles HTML que Roadtrip ne remplace pas encore. */
const FIELDS = ["input", "select", "textarea", "dialog"]
const COMPARED = [...new Set([TAGS, INPUTS, ROLES].flatMap((map) => Object.values(map)))]

// Composants de Vue, de son routeur et de Nuxt : ils ne dessinent rien.
const FRAMEWORK =
  /^(?:component|slot|transition|transitiongroup|keepalive|suspense|teleport|router(?:link|view)|nuxt\w*|clientonly)$/

const attribute = (/** @type {Json} */ node, /** @type {string} */ name) => {
  const found = node.props.find(
    (/** @type {Json} */ p) =>
      (p.type === 6 && p.name === name) || (p.name === "bind" && p.arg?.content === name),
  )
  // Une valeur calculée ne se connaît pas : `?`.
  return found && (found.type === 6 ? (found.value?.content ?? "").trim().toLowerCase() : "?")
}

// 2 : texte, 5 : interpolation.
const ownText = (/** @type {Json} */ node) =>
  (node.children ?? []).some(
    (/** @type {Json} */ c) => c.type === 5 || (c.type === 2 && c.content.trim()),
  )
/**
 * Le nombre d'éléments qui portent du texte à eux, sous un contrôle.
 * @param {Json} node
 * @returns {number}
 */
const texts = (node) =>
  (node.children ?? []).reduce(
    (/** @type {number} */ sum, /** @type {Json} */ child) => sum + texts(child),
    ownText(node) ? 1 : 0,
  )
// Un texte écrit directement dans le bouton est un libellé, même mis en forme par endroits.
// À partir de trois textes distincts (une heure, un client, un véhicule), un bouton est une ligne ou
// une carte cliquable : Button ne porte qu'un libellé, il ne peut pas la remplacer.
const ROW = 3

/**
 * Lit un contrôle HTML : `component` s'il a un équivalent Roadtrip, sans lui sinon.
 * @param {Json} node
 * @returns {{ tag: string, component?: string | undefined, row?: boolean } | undefined}
 */
function handmade(node) {
  const role = attribute(node, "role")
  if (PARTS.includes(role)) return undefined
  if (ROLES[role]) return { tag: `${node.tag} role=${role}`, component: ROLES[role] }
  if (node.tag === "input") {
    const type = attribute(node, "type") || "text"
    return type === "hidden" ? undefined : { tag: `input type=${type}`, component: INPUTS[type] }
  }
  if (node.tag === "button" && !ownText(node) && texts(node) >= ROW)
    return { tag: node.tag, row: true }
  if (TAGS[node.tag]) return { tag: node.tag, component: TAGS[node.tag] }
  return FIELDS.includes(node.tag) ? { tag: node.tag } : undefined
}

/**
 * @param {{ file: string, source: string }[]} sources
 * @param {Json} catalog
 * @param {{ global?: boolean }} [options]
 */
export function measureUsage(sources, catalog, { global = false } = {}) {
  /** @type {Map<string, number>} */
  const roadtrip = new Map()
  /** @type {(Place & { component: string })[]} */
  const replaceable = []
  /** @type {Place[]} */
  const withoutEquivalent = []
  /** @type {Place[]} */
  const rows = []
  /** @type {Map<string, number>} */
  const libraries = new Map()
  /** @type {Map<string, number>} */
  const unknown = new Map()
  /** @type {string[]} */
  const notRead = []
  const known = new Set(catalog.components.map((/** @type {Json} */ c) => c.component))
  const add = (/** @type {Map<string, number>} */ map, /** @type {string} */ name) =>
    map.set(name, (map.get(name) ?? 0) + 1)
  const link = linkModules(sources, catalog)
  let files = 0
  let filesWithRoadtrip = 0

  for (const { file, source } of sources) {
    if (/\.[jt]sx$/.test(file)) notRead.push(file)
    if (!file.endsWith(".vue")) continue
    const { descriptor, errors } = parse(source, { filename: file, sourceMap: false })
    const { template } = descriptor
    if (!template) {
      // Sans template, le rendu est écrit en JavaScript : ce fichier n'est pas compté.
      notRead.push(file)
      continue
    }
    if (errors.length || !template.ast || (template.lang && template.lang !== "html")) {
      notRead.push(file)
      continue
    }
    files++
    const script = `${descriptor.script?.content ?? ""}\n${descriptor.scriptSetup?.content ?? ""}`
    const imports = link(file, importsIn(script))
    const origin = new Map(imports.map((one) => [flat(one.local), one]))
    const find = finder(imports, catalog, global)
    let used = false

    const visit = (/** @type {Json} */ node) => {
      if (node.type === 1 && node.tagType === 1) {
        const source = origin.get(flat(node.tag.split(".")[0]))
        // Un `Button.vue` de l'application n'est pas celui de Roadtrip, même avec `--global`.
        const component = source?.app ? undefined : find(node.tag)
        if (component) {
          used = true
          add(roadtrip, component.component)
        } else if (!source?.app && !FRAMEWORK.test(flat(node.tag))) {
          // Un import de l'application dont le module n'a pas été lu reste d'origine inconnue.
          if (source && !source.lost) add(libraries, source.from)
          else add(unknown, node.tag)
        }
      } else if (node.type === 1 && node.tagType === 0) {
        const control = handmade(node)
        if (control) {
          const place = { file, line: node.loc.start.line, tag: control.tag }
          if (control.row) rows.push(place)
          else if (control.component && known.has(control.component))
            replaceable.push({ ...place, component: control.component })
          else withoutEquivalent.push(place)
        }
      }
      for (const child of node.children ?? []) visit(child)
    }
    visit(template.ast)
    if (used) filesWithRoadtrip++
  }

  const sorted = (/** @type {Map<string, number>} */ map) =>
    Object.fromEntries([...map].sort(([a, x], [b, y]) => y - x || a.localeCompare(b)))
  const compared = COMPARED.reduce((sum, name) => sum + (roadtrip.get(name) ?? 0), 0)
  const total = compared + replaceable.length
  return {
    /** Part des contrôles comparables qui viennent de Roadtrip, en pour cent ; nulle sans contrôle. */
    share: total ? Math.round((100 * compared) / total) : null,
    compared: { roadtrip: compared, handmade: replaceable.length },
    files,
    filesWithRoadtrip,
    roadtrip: sorted(roadtrip),
    handmade: replaceable,
    withoutEquivalent,
    /** Boutons pris pour des lignes cliquables, écartés du compte : à relire un par un. */
    rows,
    libraries: sorted(libraries),
    unknown: sorted(unknown),
    notRead,
  }
}

/** @param {ReturnType<typeof measureUsage>} usage */
export function formatUsage(usage) {
  const list = (/** @type {Record<string, number>} */ counts) =>
    Object.entries(counts)
      .map(([name, count]) => `${name} ${count}`)
      .join(", ")
  /** @type {Map<string, number>} */
  const tags = new Map()
  for (const { tag } of usage.withoutEquivalent) tags.set(tag, (tags.get(tag) ?? 0) + 1)
  const { roadtrip, handmade } = usage.compared
  const lines = [
    usage.share === null
      ? "Usage de Roadtrip : aucun contrôle à comparer."
      : `Usage de Roadtrip : ${usage.share} % des contrôles (${roadtrip} sur ${roadtrip + handmade}).`,
    `Fichiers avec au moins un composant Roadtrip : ${usage.filesWithRoadtrip} sur ${usage.files}.`,
    `Composants Roadtrip : ${list(usage.roadtrip) || "aucun"}.`,
  ]
  if (usage.handmade.length)
    lines.push(
      "",
      "Refaits à la main, avec le composant à prendre :",
      ...usage.handmade.map(
        ({ file, line, tag, component }) => `  ${file}:${line}  <${tag}>  ${component}`,
      ),
    )
  const others = [
    ...(usage.rows.length
      ? [
          "Boutons à plusieurs textes, pris pour des lignes cliquables (à vérifier) :",
          ...usage.rows.map(({ file, line, tag }) => `  ${file}:${line}  <${tag}>`),
          `  Comptés comme refaits à la main, l'usage serait de ${Math.round((100 * roadtrip) / (roadtrip + handmade + usage.rows.length))} %.`,
        ]
      : []),
    tags.size && `Sans équivalent Roadtrip : ${list(Object.fromEntries(tags))}.`,
    Object.keys(usage.libraries).length && `Autres bibliothèques : ${list(usage.libraries)}.`,
    Object.keys(usage.unknown).length && `Origine inconnue : ${list(usage.unknown)}.`,
    usage.notRead.length && `Fichiers non lus : ${usage.notRead.join(", ")}.`,
  ].filter(Boolean)
  if (others.length) lines.push("", "Hors du pourcentage :", ...others.map((line) => `  ${line}`))
  return lines.join("\n")
}
