// Données de la page Tokens, calculées depuis les vrais fichiers de tokens du repo
// (tokens/*.tokens.json et components/button/button.tokens.json). Rien n'est recopié à la main.
import buttonTree from "../../../../components/button/button.tokens.json"
import primitives from "../../../../tokens/primitives.tokens.json"
import semantic from "../../../../tokens/semantic.norauto.tokens.json"

export {
  anatomySegments,
  bodyStyles,
  bodyWeights,
  docTemplates,
  elevations,
  focusRings,
  namingRules,
  technicalNotes,
  textFamilies,
  FIGMA_FILE,
} from "./tokens-editorial"
export type { Scale, SemFamily, SemToken } from "./tokens-editorial"
import type { Scale, SemFamily, SemToken } from "./tokens-editorial"

type Leaf = { $type: string; $value: string | number }
type Tree = { [key: string]: Tree | Leaf }
const isLeaf = (node: Tree | Leaf | undefined): node is Leaf =>
  typeof node === "object" && node !== null && "$value" in node

const all: Tree = {
  ...(primitives as Tree),
  ...(buttonTree as Tree),
  color: { ...(primitives as Tree).color, ...(semantic as Tree).color } as Tree,
  dimension: (semantic as Tree).dimension as Tree,
}
const at = (path: string[]) =>
  path.reduce<Tree | Leaf | undefined>(
    (node, key) => (node && !isLeaf(node) ? node[key] : undefined),
    all,
  )
// Suit la chaîne d'alias jusqu'à la valeur brute.
const resolve = (value: string | number): string | number => {
  if (typeof value !== "string" || !value.startsWith("{")) return value
  const target = at(value.slice(1, -1).split("."))
  return isLeaf(target) ? resolve(target.$value) : value
}
const leaves = (node: Tree | Leaf | undefined, path: string[] = []): [string[], Leaf][] =>
  !node
    ? []
    : isLeaf(node)
      ? [[path, node]]
      : Object.entries(node).flatMap(([key, child]) => leaves(child, [...path, key]))
const count = (tree: unknown) => leaves(tree as Tree).length
const aliasOf = (leaf: Leaf) =>
  typeof leaf.$value === "string" && leaf.$value.startsWith("{")
    ? leaf.$value.slice(1, -1).split(".").join("/")
    : undefined
// Sépare une couleur #rrggbbaa en teinte et alpha (en %).
const split = (hex: string) => ({
  hex: hex.slice(0, 7).toUpperCase(),
  alpha: hex.length === 9 ? Math.round((parseInt(hex.slice(7), 16) / 255) * 100) : undefined,
})

export const stats = [
  { value: String(count(primitives)), label: "primitives" },
  { value: String(count(semantic)), label: "semantic" },
  { value: String(count(buttonTree)), label: "tokens Button" },
]
export const counts = { primitives: count(primitives), semantic: count(semantic) }

const SCALE_NOTES: Record<string, string> = {
  blue: "Échelle de bleu de marque, cœur des actions.",
  neutral: "Gris neutres : chrome par défaut de l’interface.",
  expressive: "Surfaces contextuelles et zones d’ambiance.",
  red: "Danger et erreurs.",
  green: "Succès et états positifs.",
  orange: "Attention et mises en avant.",
  "norauto/primary": "Bleu de la marque Norauto.",
  "norauto/secondary": "Jaune orangé de la marque Norauto.",
}
const colorRoot = (primitives as Tree).color as Tree
const scaleOf = (id: string, node: Tree): Scale => ({
  id,
  name: id.replace(
    /(^|\/)(\w)/g,
    (_, slash: string, letter: string) => (slash ? " " : "") + letter.toUpperCase(),
  ),
  note: SCALE_NOTES[id] ?? "",
  steps: Object.entries(node)
    .filter((entry): entry is [string, Leaf] => isLeaf(entry[1]) && /^\d+$/.test(entry[0]))
    .map(([step, leaf]): [string, string] => [step, String(leaf.$value).toUpperCase()])
    .sort((a, b) => Number(a[0]) - Number(b[0])),
})
export const scales: Scale[] = Object.entries(colorRoot)
  .flatMap(([id, node]) =>
    isLeaf(node)
      ? []
      : Object.values(node).some(isLeaf)
        ? [scaleOf(id, node)]
        : Object.entries(node).map(([sub, child]) => scaleOf(`${id}/${sub}`, child as Tree)),
  )
  .filter((scale) => scale.steps.length > 0)

const ROLES: Record<string, string> = {
  surface: "Fond",
  "surface-hover": "Fond · survol",
  "surface-active": "Fond · pressé",
  "surface-alt": "Fond alternatif",
  "surface-strong": "Fond renforcé",
  "surface-inverse": "Fond inversé",
  "surface-disabled": "Fond · désactivé",
  "on-surface": "Texte / icône",
  "on-surface-alt": "Texte sur fond alternatif",
  "on-surface-subtle": "Texte secondaire",
  "on-surface-extra-subtle": "Texte tertiaire",
  "on-surface-disabled": "Texte · désactivé",
  border: "Bordure",
  "border-subtle": "Bordure discrète",
  "border-strong": "Bordure marquée",
  "border-disabled": "Bordure · désactivée",
  "border-active": "Bordure · active",
  "border-pressed": "Bordure · pressée",
  ring: "Anneau de focus",
}
const USAGES: Record<string, string> = {
  "action/primary":
    "CTA principal : l’action la plus importante d’un écran (Valider, Enregistrer).",
  "scene/default": "Surfaces standard de la page : zones de contenu courantes.",
  "scene/ambient":
    "Surface d’ambiance : une zone mise en contexte dans une mise en page plus large.",
  "scene/highlight":
    "Mise en avant éditoriale ou sélection (date choisie, onglet actif). Jamais pour un élément qui porte une action : utiliser action/*.",
  "feedback/blue": "Statut informatif.",
  "feedback/red": "Danger et erreur (alertes, badges, tags).",
  "feedback/green": "Succès.",
}
const toToken = (path: string[], leaf: Leaf): SemToken => {
  const { hex, alpha } = split(String(resolve(leaf.$value)))
  return {
    name: path.join("/"),
    hex,
    alpha,
    alias: aliasOf(leaf),
    role: ROLES[path.at(-1) ?? ""] ?? path.at(-1) ?? "",
  }
}
const semanticColor = (semantic as Tree).color as Tree
const LABELS: Record<string, string> = { action: "Action", scene: "Scene", feedback: "Feedback" }
export const semanticGroups: { id: string; label: string; families: SemFamily[] }[] = Object.keys(
  LABELS,
).map((group) => ({
  id: group,
  label: LABELS[group] ?? group,
  families: Object.entries(semanticColor[group] as Tree).map(([family, node]) => ({
    id: `${group}/${family}`,
    title: `${group}/${family}`,
    usage: USAGES[`${group}/${family}`] ?? "",
    tokens: leaves(node, ["color", group, family]).map(([path, leaf]) => toToken(path, leaf)),
  })),
}))

export const radii = Object.keys(((semantic as Tree).dimension as Tree).radius as Tree)
  .filter((key) => /^\d+$/.test(key))
  .map(Number)
  .sort((a, b) => a - b)

const button = (buttonTree as Tree).button as Tree
export const buttonTokens = leaves(button.primary, ["button", "primary"]).map(([path, leaf]) => ({
  ...toToken(path, leaf),
  alias: aliasOf(leaf) ?? "",
}))
export const buttonRadii = ["xxl", "xl", "lg", "md", "sm"].map((size) => {
  const leaf = at(["button", "[control]", "radius", size])
  return { size, value: isLeaf(leaf) ? Number(resolve(leaf.$value)) : 0 }
})
