// Le graphe de tous les tokens du repo, pour les pages Tokens : primitives, Semantic et tokens de
// composant, avec leur chaîne d'alias, leur valeur résolue, leur variable CSS et les composants
// dont le CSS les consomme. Tout est calculé depuis les vrais fichiers, rien n'est recopié.
import primitives from "../../../../tokens/primitives.tokens.json"
import semantic from "../../../../tokens/semantic.norauto.tokens.json"

type Leaf = { $type?: string; $value: string | number }
type Tree = { [key: string]: Tree | Leaf }
const isLeaf = (node: Tree | Leaf): node is Leaf => "$value" in node

export type Tier = "primitive" | "semantic" | "component"
export type Kind = "color" | "dimension" | "other"
export type Token = {
  id: string
  tier: Tier
  kind: Kind
  /** Composant propriétaire, pour un token de composant. */
  component?: string
  /** Cible directe de l'alias, s'il y en a un. */
  alias?: string
  /** De ce token jusqu'à la valeur brute, lui compris. */
  chain: string[]
  value: string | number
  hex?: string
  /** Opacité de la couleur, de 0 à 1. */
  alpha?: number
  cssVar: string
  /** Composants dont le CSS cite directement la variable. */
  usedBy: string[]
  /** Tokens qui pointent vers celui-ci, directement ou non. */
  dependents: string[]
  /** Composants touchés si la valeur change : usages directs et usages de ses dépendants. */
  impact: string[]
}

const componentTrees = import.meta.glob<Tree>("../../../../components/*/*.tokens.json", {
  eager: true,
  import: "default",
})
const componentCss = import.meta.glob<string>("../../../../components/*/*.css", {
  eager: true,
  query: "?raw",
  import: "default",
})
const folder = (path: string) => path.split("/").at(-2) ?? ""

const raw = new Map<string, { tier: Tier; component?: string; leaf: Leaf }>()
const walk = (node: Tree, path: string[], tier: Tier, component?: string) => {
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) continue
    if (isLeaf(child)) raw.set([...path, key].join("/"), { tier, component, leaf: child })
    else walk(child, [...path, key], tier, component)
  }
}
walk(primitives as Tree, [], "primitive")
walk(semantic as Tree, [], "semantic")
for (const [path, tree] of Object.entries(componentTrees)) walk(tree, [], "component", folder(path))

const aliasOf = (leaf: Leaf) =>
  typeof leaf.$value === "string" && leaf.$value.startsWith("{")
    ? leaf.$value.slice(1, -1).split(".").join("/")
    : undefined
// Même règle que le build : les marqueurs `[control]` et `(atome)` perdent crochets et parenthèses.
export const cssVarOf = (id: string) =>
  `--rt-${id
    .replace(/[[\]()]/g, "")
    .split("/")
    .join("-")}`

const uses = new Map<string, Set<string>>()
for (const [path, css] of Object.entries(componentCss))
  for (const match of css.matchAll(/var\((--rt-[a-zA-Z0-9_-]+)/g)) {
    const name = match[1] ?? ""
    if (!uses.has(name)) uses.set(name, new Set())
    uses.get(name)?.add(folder(path))
  }

const chainOf = (id: string): string[] => {
  const chain = [id]
  let alias = aliasOf(raw.get(id)?.leaf ?? { $value: "" })
  while (alias && raw.has(alias) && !chain.includes(alias)) {
    chain.push(alias)
    alias = aliasOf(raw.get(alias)?.leaf ?? { $value: "" })
  }
  return chain
}

export const tokens: Token[] = [...raw.entries()].map(([id, { tier, component, leaf }]) => {
  const chain = chainOf(id)
  const value = raw.get(chain.at(-1) ?? id)?.leaf.$value ?? leaf.$value
  const isColor = typeof value === "string" && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(value)
  const cssVar = cssVarOf(id)
  return {
    id,
    tier,
    component,
    kind: isColor ? "color" : typeof value === "number" ? "dimension" : "other",
    alias: aliasOf(leaf),
    chain,
    value,
    hex: isColor ? String(value).slice(0, 7).toUpperCase() : undefined,
    alpha:
      isColor && String(value).length === 9
        ? parseInt(String(value).slice(7), 16) / 255
        : undefined,
    cssVar,
    usedBy: [...(uses.get(cssVar) ?? [])].sort(),
    dependents: [],
    impact: [],
  }
})
export const byId = new Map(tokens.map((token) => [token.id, token]))
for (const token of tokens)
  for (const ancestor of token.chain.slice(1)) byId.get(ancestor)?.dependents.push(token.id)
for (const token of tokens)
  token.impact = [
    ...new Set([...token.usedBy, ...token.dependents.flatMap((id) => byId.get(id)?.usedBy ?? [])]),
  ].sort()

export const TIER_LABEL: Record<Tier, string> = {
  primitive: "Primitive",
  semantic: "Semantic",
  component: "Component",
}
/** Couleur d'aperçu d'un token, opacité comprise. */
export const paint = (token: Token) =>
  token.hex
    ? token.alpha === undefined
      ? token.hex
      : `rgba(${[1, 3, 5].map((i) => parseInt(token.hex?.slice(i, i + 2) ?? "0", 16)).join(", ")}, ${token.alpha.toFixed(2)})`
    : "transparent"
export const display = (token: Token) =>
  token.kind === "color"
    ? `${token.hex}${token.alpha === undefined ? "" : ` · ${Math.round(token.alpha * 100)} %`}`
    : token.kind === "dimension"
      ? `${token.value}`
      : String(token.value)
export const components = [...new Set(tokens.flatMap((token) => token.usedBy))].sort()
export const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
