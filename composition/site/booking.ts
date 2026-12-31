import { computed, ref } from "vue"

export const centers = [
  { value: "lomme", label: "Norauto Lomme", description: "À 2 km, ouvert jusqu'à 19 h" },
  { value: "englos", label: "Norauto Englos", description: "À 6 km, ouvert jusqu'à 20 h" },
  { value: "seclin", label: "Norauto Seclin", description: "À 14 km, ouvert jusqu'à 19 h" },
]
/** Les jours proposés, les mêmes sur l'accueil et sur la page de rendez-vous. */
export const DAYS = 5
export const center = ref("lomme")
export const day = ref("2027-01-04")
export const time = ref("09:30")
const spoken = (value: string) => value.replace(/^0/, "").replace(":", "\u00a0h\u00a0")
export const times = ["08:30", "09:30", "11:00", "14:00", "15:30", "17:00"].map((value) => ({
  value,
  label: spoken(value),
}))
export const when = computed(
  () =>
    `${new Date(`${day.value}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${spoken(time.value)}`,
)
export const where = computed(() => centers.find((item) => item.value === center.value)?.label)
