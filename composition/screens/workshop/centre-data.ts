// Chiffre d'affaires inventé d'un centre, en milliers d'euros : pneus, mécanique, entretien.
// Les pneus hiver font le pic d'octobre et novembre.
import type { Kind } from "./data"

export type Bar = { label: string; name: string; values: Record<Kind, number>; partial?: boolean }
export type Period = { id: string; label: string; unit: string; peak: number; growth: number }

const bar = (label: string, name: string, p: number, m: number, e: number, partial = false) => ({
  label,
  name,
  values: { pneus: p, mecanique: m, entretien: e },
  partial,
})
export const periods: Period[] = [
  { id: "an", label: "12 mois", unit: "mois", peak: 10, growth: 6.4 },
  { id: "semaines", label: "8 semaines", unit: "semaine", peak: 1, growth: 3.1 },
  { id: "jours", label: "7 jours", unit: "jour", peak: 2, growth: 4.8 },
]
export const revenue: Record<string, Bar[]> = {
  an: [
    bar("Janv.", "Janvier 2026", 67, 51, 34),
    bar("Févr.", "Février 2026", 61, 52, 35),
    bar("Mars", "Mars 2026", 74, 58, 39),
    bar("Avr.", "Avril 2026", 86, 57, 43),
    bar("Mai", "Mai 2026", 68, 55, 42),
    bar("Juin", "Juin 2026", 71, 56, 51),
    bar("Juil.", "Juillet 2026", 79, 54, 63),
    bar("Août", "Août 2026", 58, 44, 50),
    bar("Sept.", "Septembre 2026", 72, 61, 41),
    bar("Oct.", "Octobre 2026", 136, 60, 42),
    bar("Nov.", "Novembre 2026", 181, 62, 43),
    bar("Déc.", "Décembre 2026", 112, 58, 44),
  ],
  semaines: [
    bar("9 nov.", "Semaine du 9 novembre", 43, 14, 10),
    bar("16 nov.", "Semaine du 16 novembre", 47, 15, 11),
    bar("23 nov.", "Semaine du 23 novembre", 41, 15, 10),
    bar("30 nov.", "Semaine du 30 novembre", 34, 14, 11),
    bar("7 déc.", "Semaine du 7 décembre", 30, 14, 11),
    bar("14 déc.", "Semaine du 14 décembre", 27, 15, 12),
    bar("21 déc.", "Semaine du 21 décembre", 19, 9, 8),
    bar("28 déc.", "Semaine du 28 décembre", 13, 8, 6, true),
  ],
  jours: [
    bar("Mer. 23", "Mercredi 23 décembre", 5.1, 2.3, 2.2),
    bar("Jeu. 24", "Jeudi 24 décembre", 4.9, 1.9, 1.2),
    bar("Sam. 26", "Samedi 26 décembre", 5.8, 2.6, 2.4),
    bar("Lun. 28", "Lundi 28 décembre", 3.6, 2.9, 1.7),
    bar("Mar. 29", "Mardi 29 décembre", 3.3, 2.5, 1.6),
    bar("Mer. 30", "Mercredi 30 décembre", 4.4, 2.7, 1.9),
    bar("Jeu. 31", "Aujourd'hui, à 10 h 42", 1.3, 0.4, 0.5, true),
  ],
}
/** Part du chiffre prise sur rendez-vous, le reste vient du passage. */
export const booked: Record<Kind, number> = { pneus: 0.58, mecanique: 0.82, entretien: 0.49 }

/** Les huit derniers jeudis de chaque métier, pour situer la journée. Le dernier est jeudi dernier. */
export type Measure = "total" | "running" | "late" | "money"
export const thursdays: Record<Kind, Record<Measure, number[]>> = {
  pneus: {
    total: [13, 15, 14, 18, 17, 21, 20, 17],
    running: [2, 4, 2, 3, 4, 2, 4, 3],
    late: [1, 0, 0, 2, 1, 0, 0, 1],
    money: [6900, 7300, 6200, 6400, 5100, 5600, 4300, 4900],
  },
  mecanique: {
    total: [7, 6, 8, 7, 6, 5, 8, 7],
    running: [1, 2, 1, 1, 1, 1, 2, 1],
    late: [1, 0, 1, 1, 1, 0, 1, 1],
    money: [1900, 1700, 2200, 1900, 1600, 1300, 2300, 1950],
  },
  entretien: {
    total: [8, 9, 7, 10, 9, 8, 9, 10],
    running: [1, 1, 2, 1, 1, 0, 1, 1],
    late: [0, 1, 0, 0, 1, 0, 0, 1],
    money: [980, 1100, 890, 1250, 1090, 960, 1080, 1190],
  },
}
