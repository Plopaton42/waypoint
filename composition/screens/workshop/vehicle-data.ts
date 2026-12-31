// Ce que la fiche ajoute à un véhicule de `data.ts` : le contrôle des pneus et les passages d'avant.
// Tout est inventé, mais toujours pareil pour une même plaque.
import type { Job } from "./data"

export type Wheel = { id: string; label: string; depth: number; worn: boolean }
const seedOf = (job: Job) => [...job.plate].reduce((sum, char) => sum + char.charCodeAt(0), 0)

/** La loi impose 1,6 mm ; un centre conseille le changement à partir de 3 mm. */
export const wheelsOf = (job: Job): Wheel[] => {
  const seed = seedOf(job)
  return ["Avant gauche", "Avant droit", "Arrière gauche", "Arrière droit"].map((label, i) => {
    const depth = (i < 2 ? 2.7 : 4.8) + ((seed * (i + 3)) % 9) / 10
    return { id: label, label: i < 2 ? "Avant" : "Arrière", depth, worn: depth < 3 }
  })
}

export type Visit = { date: string; km: number; work: string; price: number }
export const visitsOf = (job: Job): Visit[] => {
  const seed = seedOf(job)
  const past: [string, string, number][] = [
    ["12 mai 2026", "Révision avec contrôle", 189],
    ["3 novembre 2025", "4 pneus hiver", 412],
    ["17 mars 2025", "Plaquettes avant", 129],
    ["9 septembre 2024", "Vidange et filtres", 99],
  ]
  return past.slice(seed % 2, (seed % 2) + 3).map(([date, work, price], i) => ({
    date,
    work,
    price,
    km: Math.round((job.km - (i + 1) * (6200 + (seed % 7) * 310)) / 100) * 100,
  }))
}
/** Le supplément qui bloque un véhicule. */
export const EXTRA = {
  label: "Collecteur d'échappement",
  detail: "Fissuré, à remplacer",
  price: 86,
}
