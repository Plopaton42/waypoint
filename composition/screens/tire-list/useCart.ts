import { computed, reactive, ref } from "vue"
import { services as offers, tires, type Tire } from "./data"

/** Pneus au maximum par modèle : deux voitures. */
export const MAX = 8

/** Panier de démonstration, en mémoire : quantité et montage par produit. */
export const useCart = () => {
  const lines = reactive(new Map<string, { quantity: number; fitted: boolean }>())
  const services = ref<string[]>([])
  const detail = computed(() =>
    [...lines].flatMap(([id, line]) => {
      const tire = tires.find((item) => item.id === id)
      return tire ? [{ tire, ...line }] : []
    }),
  )
  const add = (tire: Tire, quantity: number, fitted: boolean) => {
    const line = lines.get(tire.id)
    lines.set(tire.id, {
      quantity: Math.min((line?.quantity ?? 0) + quantity, MAX),
      // Un montage déjà choisi ne se perd pas en ajoutant d'autres pneus.
      fitted: fitted || !!line?.fitted,
    })
  }
  const count = computed(() => detail.value.reduce((sum, line) => sum + line.quantity, 0))
  const sums = computed(() => ({
    tires: detail.value.reduce((sum, line) => sum + line.quantity * line.tire.price, 0),
    fitting: detail.value.reduce(
      (sum, line) => sum + (line.fitted ? line.quantity * line.tire.fitting : 0),
      0,
    ),
    services: offers.reduce(
      (sum, offer) => sum + (services.value.includes(offer.id) ? offer.price : 0),
      0,
    ),
  }))
  const total = computed(() => sums.value.tires + sums.value.fitting + sums.value.services)
  const toggleService = (id: string) => {
    services.value = services.value.includes(id)
      ? services.value.filter((item) => item !== id)
      : [...services.value, id]
  }
  const clear = () => {
    lines.clear()
    services.value = []
  }
  const setQuantity = (id: string, quantity: number) => {
    const line = lines.get(id)
    if (!line) return
    if (quantity >= 1) line.quantity = Math.min(quantity, MAX)
    else {
      lines.delete(id)
      if (!lines.size) clear()
    }
  }
  const setFitted = (id: string, fitted: boolean) => {
    const line = lines.get(id)
    if (line) line.fitted = fitted
  }
  return { detail, count, sums, total, services, add, clear, toggleService, setQuantity, setFitted }
}
