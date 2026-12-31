// Ce que les écrans du centre partagent : les onglets par métier et la barre du téléphone.
import { icon } from "../../icons"
import type { Kind } from "./data"

export const kinds: { id: Kind; label: string }[] = [
  { id: "pneus", label: "Pneus" },
  { id: "mecanique", label: "Mécanique" },
  { id: "entretien", label: "Entretien" },
]
export const tabs = [
  { value: "tout", label: "Tout l'atelier" },
  ...kinds.map((kind) => ({ value: kind.id, label: kind.label })),
]
export const bottom = [
  { value: "centre", label: "Centre", icon: icon("navigation-dashboard") },
  { value: "planning", label: "Planning", icon: icon("calendar-week") },
  { value: "vehicules", label: "Véhicules", icon: icon("vehicule-car") },
  { value: "devis", label: "Devis", icon: icon("file-edit"), badge: 5 },
]
/** La fiche d'un véhicule. Sans numéro, celle du véhicule bloqué. */
export const fileOf = (id = "OR-4130") => `#/atelier/vehicule/${id}`
/** Les devis ne sont pas dessinés. */
export const go = (page: string) => {
  if (page === "vehicules") window.location.hash = fileOf()
  if (page === "centre" || page === "planning") window.location.hash = `#/atelier/${page}`
}
