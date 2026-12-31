// L'état de l'écran, partagé par ses différentes mises en scène.
import { computed, reactive, ref, watch } from "vue"
import { proposals, readyAt, service } from "./data"

export const useWorkshop = () => {
  const chosen = reactive<Record<string, boolean>>({ brakes: false, wipers: false })
  const sent = ref(false)
  const reminder = ref(true)
  // Changer un choix après coup rouvre la réponse : rien à déverrouiller.
  watch(chosen, () => (sent.value = false))
  const added = computed(() => proposals.filter((item) => chosen[item.id]))
  const total = computed(() => added.value.reduce((sum, item) => sum + item.price, service.price))
  const ready = computed(() => added.value.reduce((sum, item) => sum + item.minutes, readyAt))
  const action = computed(() =>
    added.value.length === 0 ? "Continuer sans ces travaux" : "Donner mon accord",
  )
  return { chosen, sent, reminder, added, total, ready, action }
}
