// La liste de pneus sans son dessin : recherche, filtres, tri, quantité, montage et panier.
import { computed, nextTick, ref } from "vue"
import { groups, tires, type Tire } from "../tire-list/data"
import { useCart } from "../tire-list/useCart"

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
/** « Ou » dans un groupe, « et » entre les groupes. */
const passes = (tire: Tire, keys: string[], ignore?: string) =>
  groups.every((group) => {
    const wanted = group.options.filter((option) => keys.includes(`${group.id}:${option.label}`))
    return group.id === ignore || !wanted.length || wanted.some((option) => option.test(tire))
  })

export const useTireList = () => {
  const query = ref("")
  const picked = ref<string[]>([])
  const sort = ref("popular")
  const pack = ref("1")
  const fitted = ref(false)
  const cartOpen = ref(false)
  const list = ref<HTMLElement>()
  const cart = useCart()

  const found = computed(() =>
    tires.filter((tire) =>
      plain(query.value)
        .split(/\s+/)
        .every((word) => plain(`${tire.brand} ${tire.model} ${tire.season}`).includes(word)),
    ),
  )
  const counts = computed(() =>
    Object.fromEntries(
      groups.flatMap((group) =>
        group.options.map((option) => [
          `${group.id}:${option.label}`,
          found.value.filter((tire) => option.test(tire) && passes(tire, picked.value, group.id))
            .length,
        ]),
      ),
    ),
  )
  const shown = computed(() => {
    const kept = found.value.filter((tire) => passes(tire, picked.value))
    if (sort.value === "cheap") return [...kept].sort((a, b) => a.price - b.price)
    if (sort.value === "dear") return [...kept].sort((a, b) => b.price - a.price)
    if (sort.value === "rated") return [...kept].sort((a, b) => b.rating - a.rating)
    return kept
  })
  const goToList = async () => {
    await nextTick()
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    list.value?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" })
    list.value?.focus({ preventScroll: true })
  }
  const toggle = (key: string) => {
    picked.value = picked.value.includes(key)
      ? picked.value.filter((item) => item !== key)
      : [...picked.value, key]
  }
  const clear = () => {
    picked.value = []
    query.value = ""
  }
  const pickSeason = (season?: string) => {
    query.value = ""
    picked.value = season ? [`season:${season}`] : []
    goToList()
  }
  /** Le prix affiché suit la quantité et le montage choisis. */
  const priceOf = (tire: Tire) =>
    (tire.price + (fitted.value ? tire.fitting : 0)) * Number(pack.value)
  const add = (tire: Tire) => {
    cart.add(tire, Number(pack.value), fitted.value)
    cartOpen.value = true
  }
  const results = computed(() => `${shown.value.length} pneu${shown.value.length > 1 ? "s" : ""}`)
  return {
    query,
    picked,
    sort,
    pack,
    fitted,
    cartOpen,
    list,
    cart,
    counts,
    shown,
    results,
    goToList,
    toggle,
    clear,
    pickSeason,
    priceOf,
    add,
  }
}
