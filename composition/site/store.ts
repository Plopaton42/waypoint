// Panier de démonstration, en mémoire : une ligne par produit. Il s'ouvre avec quatre pneus, pour
// que la page Panier et le rendez-vous se jugent sans parcours préalable. `?panier=vide` avant le `#`
// l'ouvre vide, pour filmer ou tester un achat depuis le début.
import { computed, reactive, ref } from "vue"
import { find, type Product } from "./products"

export const MAX = 8
const empty = new URLSearchParams(window.location.search).get("panier") === "vide"
const lines = reactive(
  new Map<string, { quantity: number; fitted: boolean }>(
    empty ? [] : [["pneu-1", { quantity: 4, fitted: true }]],
  ),
)

export const cart = computed(() =>
  [...lines].flatMap(([id, line]) => {
    const product = find(id)
    return product ? [{ product, ...line }] : []
  }),
)
export const count = computed(() => cart.value.reduce((sum, line) => sum + line.quantity, 0))
export const goods = computed(() =>
  cart.value.reduce((sum, line) => sum + line.quantity * line.product.price, 0),
)
export const fitting = computed(() =>
  cart.value.reduce(
    (sum, line) => sum + (line.fitted ? line.quantity * line.product.fitting : 0),
    0,
  ),
)
export const total = computed(() => goods.value + fitting.value)
/** Le dernier ajout, montré dans le tiroir de confirmation. */
export const added = ref<Product>()

export const add = (product: Product, quantity = 1, fitted = false) => {
  const line = lines.get(product.id)
  lines.set(product.id, {
    quantity: Math.min((line?.quantity ?? 0) + quantity, MAX),
    // Un montage déjà choisi ne se perd pas en ajoutant d'autres produits.
    fitted: fitted || !!line?.fitted,
  })
  added.value = product
}
export const change = (id: string, next: Partial<{ quantity: number; fitted: boolean }>) => {
  const line = lines.get(id)
  if (line) lines.set(id, { ...line, ...next })
}
export const remove = (id: string) => lines.delete(id)
export const clear = () => lines.clear()
