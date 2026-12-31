// La semaine d'un atelier, inventée à partir de la journée de `data.ts`. Le jeudi est cette journée
// même ; les autres jours piochent dans les mêmes travaux, toujours dans le même ordre.
import { ref } from "vue"
import { jobs, techs, type Job, type Tech } from "./data"

export const TODAY = "2026-12-31"
const HOLIDAYS: Record<string, string> = {
  "2026-12-25": "Noël",
  "2027-01-01": "Jour de l'An",
}

export type Visit = Pick<Job, "id" | "car" | "customer" | "service" | "kind" | "start" | "duration">
export type Wish = Omit<Visit, "start"> & { asked: string; note: string }
export type Day = { date: string; name: string; number: string; closed?: string; past: boolean }

const utc = (iso: string) => new Date(`${iso}T00:00:00Z`)
export const shift = (iso: string, days: number) =>
  new Date(utc(iso).getTime() + days * 86_400_000).toISOString().slice(0, 10)
export const mondayOf = (iso: string) => shift(iso, -((utc(iso).getUTCDay() + 6) % 7))
/** Les arrêts des flèches : chaque lundi, et aujourd'hui, d'où l'on ne regarde que devant soi. */
export const stopFrom = (from: string, way: 1 | -1) => {
  const monday = shift(mondayOf(from), way > 0 ? 7 : from === mondayOf(from) ? -7 : 0)
  const between = way > 0 ? from < TODAY && TODAY < monday : monday < TODAY && TODAY < from
  return between ? TODAY : monday
}
/** Six jours depuis un lundi ; depuis aujourd'hui, de quoi montrer trois jours ouverts. */
export const daysOf = (from: string): Day[] => {
  const week = Array.from({ length: 7 }, (_, i) => shift(from, i)).filter((date) =>
    utc(date).getUTCDay(),
  )
  const opened = week.filter((date) => !HOLIDAYS[date])
  const last = from === TODAY ? opened[2]! : week[5]!
  return week
    .filter((date) => date <= last)
    .map((date) => {
      const text = (options: Intl.DateTimeFormatOptions) =>
        utc(date).toLocaleDateString("fr-FR", { ...options, timeZone: "UTC" })
      return {
        date,
        name: text({ weekday: "long" }),
        number: text({ day: "numeric", month: "short" }),
        closed: HOLIDAYS[date],
        past: date < TODAY,
      }
    })
}

/** La formation n'a lieu qu'aujourd'hui, la pause tous les jours. */
export const breaksOf = (tech: Tech, date: string) =>
  tech.breaks.filter((b) => date === TODAY || b.duration <= 60)

const free = (tech: Tech, date: string, list: Visit[], start: number, duration: number) =>
  start >= tech.from &&
  start + duration <= tech.to &&
  ![...breaksOf(tech, date), ...list].some(
    (b) => start < b.start + b.duration && start + duration > b.start,
  )

/** Le premier créneau assez long chez ce technicien, à partir d'une heure donnée. */
export const slot = (tech: Tech, date: string, list: Visit[], duration: number, from = 0) => {
  for (let t = Math.max(tech.from, Math.ceil(from / 15) * 15); t + duration <= tech.to; t += 15)
    if (free(tech, date, list, t, duration)) return t
  return undefined
}
export const capacity = (tech: Tech, date: string) =>
  tech.to - tech.from - breaksOf(tech, date).reduce((sum, b) => sum + b.duration, 0)

type Span = { start: number; duration: number }
/** Ce qui reste à vendre, d'une demi-heure au moins ; aujourd'hui, seulement après l'heure qu'il est. */
export const gaps = (tech: Tech, date: string, list: Visit[], now: number): Span[] => {
  if (date < TODAY) return []
  const out: Span[] = []
  let from = Math.max(tech.from, date === TODAY ? Math.ceil(now / 15) * 15 : 0)
  const taken: Span[] = [...breaksOf(tech, date), ...list].sort((a, b) => a.start - b.start)
  for (const { start, duration } of [...taken, { start: tech.to, duration: 0 }]) {
    if (start - from >= 30) out.push({ start: from, duration: start - from })
    from = Math.max(from, start + duration)
  }
  return out
}

/** Plus la date est loin, moins le carnet est rempli. */
const share = (date: string) => {
  const ahead = (utc(date).getTime() - utc(TODAY).getTime()) / 86_400_000
  if (utc(date).getUTCDay() === 6) return ahead > 4 ? 0.45 : 0.8
  return ahead <= 0 ? 0.95 : Math.max(0.15, 0.85 - ahead * 0.045)
}
export const visitsOf = (tech: Tech, date: string): Visit[] => {
  if (HOLIDAYS[date]) return []
  if (date === TODAY) return jobs.filter((job) => job.tech === tech.id).map((job) => ({ ...job }))
  const row = techs.indexOf(tech)
  const seed = Math.abs(utc(date).getTime() / 86_400_000) * 5 + row * 3
  const kinds = new Set(jobs.filter((job) => job.tech === tech.id).map((job) => job.kind))
  const pool = jobs.filter((job) => kinds.has(job.kind))
  const target = capacity(tech, date) * Math.min(1, share(date) - 0.12 + ((seed * 7) % 5) * 0.06)
  const list: Visit[] = []
  let busy = 0
  for (let i = 0; i < pool.length && busy < target; i++) {
    const job = pool[(seed + i) % pool.length]!
    if (busy + job.duration > target + 20 || list.some((v) => v.car === job.car)) continue
    const start = slot(tech, date, list, job.duration, i % 3 === 1 ? 13 * 60 : 0)
    if (start === undefined) continue
    list.push({ ...job, id: `${date}-${tech.id}-${i}`, start })
    busy += job.duration
  }
  return list.sort((a, b) => a.start - b.start)
}

const wishes: Wish[] = [
  {
    id: "d1",
    car: "Renault Twingo",
    customer: "Rachid Amrani",
    service: "Batterie",
    kind: "entretien",
    duration: 45,
    asked: TODAY,
    note: "Sur place",
  },
  {
    id: "d2",
    car: "Citroën C5 Aircross",
    customer: "Virginie Lopez",
    service: "Plaquettes avant",
    kind: "mecanique",
    duration: 60,
    asked: TODAY,
    note: "Dès que possible",
  },
  {
    id: "d3",
    car: "Tesla Model 3",
    customer: "Benoît Schmitt",
    service: "2 pneus avant",
    kind: "pneus",
    duration: 45,
    asked: "2027-01-02",
    note: "Samedi",
  },
  {
    id: "d4",
    car: "Peugeot 5008",
    customer: "Estelle Carpentier",
    service: "Kit de distribution",
    kind: "mecanique",
    duration: 165,
    asked: "2027-01-04",
    note: "Dès le 4 janv.",
  },
]
/** Le carnet et les demandes gardent ce qui a été posé quand on change d'écran. */
export const book = ref<Record<string, Visit[]>>({})
export const pending = ref<Wish[]>(wishes)

/** Qui sait faire quoi. */
export const skills: Record<string, Visit["kind"][]> = {
  karim: ["pneus", "mecanique"],
  julie: ["mecanique", "entretien"],
  thomas: ["mecanique", "entretien"],
  sofia: ["pneus"],
  hugo: ["pneus"],
  ines: ["entretien"],
}
