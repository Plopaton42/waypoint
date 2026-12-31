import { onBeforeUnmount, ref } from "vue"

/** Vrai quand une seule colonne de cartes tient à l'écran. */
export const useNarrow = () => {
  const media = window.matchMedia("(width < 640px)")
  const narrow = ref(media.matches)
  const sync = () => (narrow.value = media.matches)
  media.addEventListener("change", sync)
  onBeforeUnmount(() => media.removeEventListener("change", sync))
  return narrow
}
