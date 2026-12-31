import { reactive, ref } from "vue"
import { products, shelves, type Kind, type Product } from "./products"

/** La recherche de la barre du haut, partagée avec la liste affichée. */
export const query = ref("")
/** Les filtres et le tri de chaque rayon : ils se retrouvent en revenant d'une fiche. */
export const choices = reactive<Record<Kind, { picked: Record<string, string[]>; sort: string }>>({
  pneus: { picked: {}, sort: "popular" },
  coffres: { picked: {}, sort: "popular" },
})

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
export const matches = (product: Product) => {
  const text = plain(
    `${shelves[product.kind].title} ${product.brand} ${product.title} ${product.description}`,
  )
  return plain(query.value)
    .split(/\s+/)
    .every((word) => text.includes(word))
}
/** Le rayon qui répond à la recherche : celui qu'on regarde d'abord, sinon l'autre. */
export const shelfFor = (current: string): Kind => {
  const first: Kind = current === "coffres" ? "coffres" : "pneus"
  const other: Kind = first === "pneus" ? "coffres" : "pneus"
  const has = (kind: Kind) => products.some((item) => item.kind === kind && matches(item))
  return !has(first) && has(other) ? other : first
}
