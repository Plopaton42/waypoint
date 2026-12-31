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
/** Seuls la vue d'ensemble et le planning sont dessinés. */
export const go = (page: string) => {
  if (page === "centre" || page === "planning") window.location.hash = `#/atelier/${page}`
}
