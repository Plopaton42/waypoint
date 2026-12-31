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
  { id: "an", label: "12 mois", unit: "mois", peak: 9, growth: 6.4 },
  { id: "semaines", label: "8 semaines", unit: "semaine", peak: 1, growth: 3.1 },
  { id: "jours", label: "7 jours", unit: "jour", peak: 5, growth: 4.8 },
]
export const revenue: Record<string, Bar[]> = {
  an: [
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
    bar("Janv.", "Janvier, au 14", 42, 31, 23, true),
  ],
  semaines: [
    bar("23 nov.", "Semaine du 23 novembre", 41, 15, 10),
    bar("30 nov.", "Semaine du 30 novembre", 43, 14, 11),
    bar("7 déc.", "Semaine du 7 décembre", 30, 14, 11),
    bar("14 déc.", "Semaine du 14 décembre", 27, 15, 12),
    bar("21 déc.", "Semaine du 21 décembre", 19, 9, 8),
    bar("28 déc.", "Semaine du 28 décembre", 15, 9, 7),
    bar("4 janv.", "Semaine du 4 janvier", 21, 16, 12),
    bar("11 janv.", "Semaine du 11 janvier", 14, 10, 7, true),
  ],
  jours: [
    bar("Jeu. 7", "Jeudi 7 janvier", 3.9, 2.4, 1.5),
    bar("Ven. 8", "Vendredi 8 janvier", 4.4, 2.7, 1.9),
    bar("Sam. 9", "Samedi 9 janvier", 5.8, 2.6, 2.4),
    bar("Lun. 11", "Lundi 11 janvier", 3.6, 2.9, 1.7),
    bar("Mar. 12", "Mardi 12 janvier", 3.3, 2.5, 1.6),
    bar("Mer. 13", "Mercredi 13 janvier", 5.1, 2.3, 2.2),
    bar("Jeu. 14", "Aujourd'hui, à 10 h 42", 1.3, 0.4, 0.5, true),
  ],
}
/** Part du chiffre prise sur rendez-vous, le reste vient du passage. */
export const booked: Record<Kind, number> = { pneus: 0.58, mecanique: 0.82, entretien: 0.49 }

/** Les huit derniers jeudis de chaque métier, pour situer la journée. Le dernier est jeudi dernier. */
export type Measure = "total" | "running" | "late" | "money"
export const thursdays: Record<Kind, Record<Measure, number[]>> = {
  pneus: {
    total: [22, 25, 20, 21, 15, 12, 16, 17],
    running: [3, 4, 3, 3, 2, 2, 3, 3],
    late: [1, 1, 2, 1, 0, 0, 1, 1],
    money: [6900, 7700, 6100, 6400, 4600, 3900, 4800, 4900],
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
