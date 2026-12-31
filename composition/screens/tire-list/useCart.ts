import { computed, reactive, ref } from "vue"
import { services as offers, tires, type Tire } from "./data"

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
  const count = computed(() => detail.value.reduce((sum, line) => sum + line.quantity, 0))
  const total = computed(() =>
    detail.value.reduce(
      (sum, { tire, quantity, fitted }) =>
        sum + quantity * (tire.price + (fitted ? tire.fitting : 0)),
      offers.reduce((sum, offer) => sum + (services.value.includes(offer.id) ? offer.price : 0), 0),
    ),
  )
  const toggleService = (id: string) => {
    services.value = services.value.includes(id)
      ? services.value.filter((item) => item !== id)
      : [...services.value, id]
  }
  const add = (tire: Tire, quantity: number, fitted: boolean) => {
    const line = lines.get(tire.id)
    lines.set(tire.id, { quantity: (line?.quantity ?? 0) + quantity, fitted })
  }
  const setQuantity = (id: string, quantity: number) => {
    const line = lines.get(id)
    if (!line) return
    if (quantity < 1) {
      lines.delete(id)
      if (!lines.size) services.value = []
    } else line.quantity = Math.min(quantity, 8)
  }
  const setFitted = (id: string, fitted: boolean) => {
    const line = lines.get(id)
    if (line) line.fitted = fitted
  }
  return { detail, count, total, services, add, toggleService, setQuantity, setFitted }
}
