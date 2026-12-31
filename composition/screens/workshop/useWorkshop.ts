// L'état de l'atelier, partagé par les trois essais : une même journée, trois façons de la montrer.
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue"
import { DAY, jobs as seed, techs, type Job, type Status } from "./data"

export const hm = (minutes: number) => {
  const total = Math.round(minutes)
  return `${Math.floor(total / 60)} h ${String(total % 60).padStart(2, "0")}`
}
export const span = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = Math.round(minutes % 60)
  return h === 0 ? `${m} min` : m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, "0")}`
}
export const euros = (value: number) => `${value.toLocaleString("fr-FR")} €`
/** Le modèle sans la marque, quand la place manque. */
export const model = (car: string) => car.replace(/^\S+ /, "")
const brief: Record<string, string> = {
  "Disques et plaquettes arrière": "Freins arrière",
  "4 pneus hiver": "4 pneus",
  "4 pneus toutes saisons": "4 pneus",
  "4 pneus et géométrie": "4 pneus, géo",
  "2 pneus et géométrie": "2 pneus, géo",
  "Vidange express": "Vidange",
  "Plaquettes avant": "Plaquettes",
  "2 pneus avant": "2 pneus",
  "2 pneus arrière": "2 pneus",
  "Réparation d'une crevaison": "Crevaison",
  "Réparation et équilibrage": "Réparation",
  "Permutation et équilibrage": "Permut.",
  "Recharge de climatisation": "Clim",
  "Balais et ampoules": "Balais",
  "Diagnostic voyant moteur": "Diagnostic",
  "Vidange et filtres": "Vidange",
}
/** Le nom complet s'il tient, sinon le modèle seul : jamais un nom coupé. */
export const carName = (car: string, room = 15) => (car.length > room ? model(car) : car)
export const short = (service: string) => brief[service] ?? service
export const endOf = (job: Job) => job.start + job.duration + (job.late ?? 0)

/** L'étape suivante, dite comme le chef d'atelier la dirait. */
export const nextStep: Record<Status, { label: string; to: Status } | undefined> = {
  prevu: { label: "Véhicule arrivé", to: "arrive" },
  arrive: { label: "Démarrer", to: "en-cours" },
  "en-cours": { label: "Terminer", to: "termine" },
  bloque: { label: "Reprendre", to: "en-cours" },
  termine: undefined,
}

export function useWorkshop() {
  const jobs = reactive(seed.map((job) => ({ ...job, lines: job.lines.map((l) => ({ ...l })) })))
  const selectedId = ref<string>()
  const query = ref("")
  const now = ref(DAY.now)
  const toast = ref<{ text: string; tone: "ok" | "error"; undo?: () => void }>()

  let clock = 0
  let hide = 0
  onMounted(() => (clock = window.setInterval(() => (now.value += 1), 60_000)))
  onBeforeUnmount(() => {
    window.clearInterval(clock)
    window.clearTimeout(hide)
  })
  const say = (text: string, tone: "ok" | "error" = "ok", undo?: () => void) => {
    toast.value = { text, tone, undo }
    window.clearTimeout(hide)
    hide = window.setTimeout(() => (toast.value = undefined), 6000)
  }

  const selected = computed(() => jobs.find((job) => job.id === selectedId.value))
  const waiting = computed(() => jobs.filter((job) => !job.tech))
  const needle = computed(() => query.value.trim().toLowerCase().replace(/[\s-]/g, ""))
  const matches = (job: Job) =>
    !needle.value ||
    [job.plate, job.car, job.customer, job.service]
      .join(" ")
      .toLowerCase()
      .replace(/[\s-]/g, "")
      .includes(needle.value)

  const of = (tech: string) =>
    jobs.filter((job) => job.tech === tech).sort((a, b) => a.start - b.start)
  /** Le rendez-vous qui démarrera en retard parce que le précédent déborde. */
  const pushed = (job: Job) => {
    if (!job.tech || job.status === "termine" || job.status === "en-cours") return 0
    const before = of(job.tech).filter((other) => other.start < job.start)
    const last = before[before.length - 1]
    if (!last || last.status === "termine") return 0
    return Math.max(0, endOf(last) - job.start)
  }
  /** L'heure à laquelle le véhicule montera vraiment, retard du précédent compris. */
  const startOf = (job: Job) => job.start + pushed(job)
  /** Le temps encore vendable aujourd'hui : ce qui est passé ne compte plus. */
  const freeAhead = () => {
    let free = 0
    for (const tech of techs)
      for (let t = Math.ceil(now.value / 15) * 15; t < tech.to; t += 15)
        if (
          t >= tech.from &&
          !tech.breaks.some((b) => t >= b.start && t < b.start + b.duration) &&
          !of(tech.id).some(
            (job) => t >= startOf(job) && t < startOf(job) + job.duration + (job.late ?? 0),
          )
        )
          free += 15
    return free
  }
  const history = (job: Job) => {
    const tech = techs.find((t) => t.id === job.tech)
    const list: { time: string; text: string; tone?: "alert" }[] = []
    if (job.status === "bloque")
      list.push({ time: hm(job.start + 24), text: "Devis envoyé, sans réponse", tone: "alert" })
    if (job.status === "termine")
      list.push({ time: hm(job.start + job.duration), text: "Travail terminé et contrôlé" })
    if (["en-cours", "termine", "bloque"].includes(job.status) && tech)
      list.push({ time: hm(job.start), text: `${tech.bay}, avec ${tech.first}` })
    if (job.status !== "prevu")
      list.push({
        time: hm(Math.min(job.start - 10, DAY.now - 6)),
        text: "Clés déposées à l'accueil",
      })
    list.push({ time: "Hier", text: "Rappel envoyé par SMS" })
    list.push({ time: "8 janv.", text: "Rendez-vous pris en ligne" })
    return list
  }
  const progress = (job: Job) =>
    job.status === "termine"
      ? 1
      : job.status === "en-cours"
        ? Math.min(0.97, Math.max(0.04, (now.value - job.start) / (endOf(job) - job.start)))
        : 0

  const load = (id: string) => {
    const tech = techs.find((t) => t.id === id)
    if (!tech) return { booked: 0, capacity: 1, ratio: 0 }
    const capacity = tech.to - tech.from - tech.breaks.reduce((sum, b) => sum + b.duration, 0)
    const booked = of(id).reduce((sum, job) => sum + job.duration, 0)
    return { booked, capacity, ratio: booked / capacity }
  }
  const stats = computed(() => {
    const loads = techs.map((tech) => load(tech.id))
    const booked = loads.reduce((sum, l) => sum + l.booked, 0)
    const capacity = loads.reduce((sum, l) => sum + l.capacity, 0)
    return {
      total: jobs.length,
      done: jobs.filter((job) => job.status === "termine").length,
      running: jobs.filter((job) => job.status === "en-cours").length,
      late: jobs.filter((job) => (job.status === "en-cours" && job.late) || pushed(job) > 0).length,
      blocked: jobs.filter((job) => job.status === "bloque").length,
      onSite: jobs.filter((job) => job.onSite && job.status !== "termine").length,
      waiting: waiting.value.length,
      load: Math.round((booked / capacity) * 100),
      free: freeAhead(),
      revenue: jobs.reduce((sum, job) => sum + (job.tech ? job.price : 0), 0),
    }
  })

  /** Pourquoi ce créneau est impossible, ou rien s'il est libre. */
  const refusal = (job: Job, techId: string, start: number) => {
    const tech = techs.find((t) => t.id === techId)
    if (!tech) return "Personne à cet endroit"
    const end = start + job.duration
    if (start < tech.from || end > tech.to)
      return `${tech.first} travaille de ${hm(tech.from)} à ${hm(tech.to)}`
    const pause = tech.breaks.find((b) => start < b.start + b.duration && end > b.start)
    if (pause)
      return `${tech.first} n'est pas disponible à ${hm(pause.start)} (${pause.label.toLowerCase()})`
    const other = of(techId).find(
      (o) => o.id !== job.id && start < o.start + o.duration && end > o.start,
    )
    if (other) return `${tech.first} a déjà la ${other.car} à ${hm(other.start)}`
    return undefined
  }
  const move = (job: Job, techId: string, start: number) => {
    if (job.tech === techId && job.start === start) return true
    if (job.status === "termine" || job.status === "en-cours") {
      say(
        `La ${job.car} est déjà ${job.status === "termine" ? "terminée" : "sur le pont"}`,
        "error",
      )
      return false
    }
    const reason = refusal(job, techId, start)
    if (reason) {
      say(reason, "error")
      return false
    }
    const before = { tech: job.tech, start: job.start, promised: job.promised }
    Object.assign(job, { tech: techId, start, promised: start + job.duration + 15 })
    const who = techs.find((t) => t.id === techId)?.first
    say(`${job.car} : ${who}, ${hm(start)}`, "ok", () => Object.assign(job, before))
    return true
  }
  /** Le premier créneau libre à partir de maintenant, chez le technicien demandé ou chez tous. */
  const firstSlot = (job: Job) => {
    const from = Math.ceil(now.value / 15) * 15
    for (let start = from; start <= DAY.close - job.duration; start += 15)
      for (const tech of techs) if (!refusal(job, tech.id, start)) return { tech, start }
    return undefined
  }
  const advance = (job: Job) => {
    const step = nextStep[job.status]
    if (!step) return
    const before = { status: job.status, late: job.late }
    job.status = step.to
    if (step.to === "termine") job.late = 0
    say(
      `${job.car} : ${job.status === "arrive" ? "arrivée" : job.status === "termine" ? "terminée" : "sur le pont"}`,
      "ok",
      () => Object.assign(job, before),
    )
  }
  const undo = () => {
    toast.value?.undo?.()
    toast.value = undefined
  }
  return {
    jobs,
    techs,
    selected,
    selectedId,
    query,
    now,
    toast,
    waiting,
    stats,
    matches,
    of,
    pushed,
    startOf,
    history,
    progress,
    load,
    refusal,
    move,
    firstSlot,
    advance,
    undo,
    say,
  }
}
export type Workshop = ReturnType<typeof useWorkshop>
