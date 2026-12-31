// Glisser un rendez-vous sur une grille : la vue dit où tombe le pointeur, le reste est commun.
import { onBeforeUnmount, ref } from "vue"
import type { Job } from "./data"

export type Spot = { tech: string; start: number }
export function useDrag(options: {
  spot: (x: number, y: number, job: Job, grab: { x: number; y: number }) => Spot | undefined
  drop: (job: Job, spot: Spot) => void
  click: (job: Job) => void
}) {
  const dragging = ref<{ job: Job; x: number; y: number; h: number; spot?: Spot }>()
  let stop: (() => void) | undefined

  const press = (event: PointerEvent, job: Job) => {
    if (event.button !== 0) return
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
    const from = { x: event.clientX, y: event.clientY }
    const grab = { x: from.x - box.left, y: from.y - box.top }
    // Une carte à placer est plus large que son créneau : on la tient par le début.
    if (!job.tech) grab.x = Math.min(grab.x, 30)
    const locked = job.status === "termine" || job.status === "en-cours"
    // Au doigt, le geste fait défiler la grille : le rendez-vous s'ouvre et se déplace au clavier ou par sa fiche.
    const touch = event.pointerType === "touch"
    const onMove = (e: PointerEvent) => {
      if (locked || touch) return
      if (!dragging.value && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 5) return
      dragging.value = {
        job,
        x: e.clientX - grab.x,
        y: e.clientY - grab.y,
        h: box.height,
        spot: options.spot(e.clientX, e.clientY, job, grab),
      }
    }
    const end = (commit: boolean) => {
      const state = dragging.value
      dragging.value = undefined
      stop?.()
      if (commit && state?.spot) options.drop(job, state.spot)
    }
    const onUp = () => end(true)
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && end(false)
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
    window.addEventListener("keydown", onKey)
    stop = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
      window.removeEventListener("keydown", onKey)
      stop = undefined
    }
  }
  onBeforeUnmount(() => stop?.())
  return { dragging, press }
}
