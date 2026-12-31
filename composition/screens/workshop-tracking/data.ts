// Le même contenu nourrit l'écran d'avant et l'écran d'après : seule la mise en écran change.
export const vehicle = { name: "Peugeot 208", plate: "AB-123-CD", mileage: "48 200 km" }
export const garage = "Norauto Lomme"

export const steps = [
  { label: "Déposée", detail: "8 h 40" },
  { label: "Contrôlée", detail: "9 h 15" },
  { label: "En travaux", detail: "En cours" },
  { label: "Prête", detail: "" },
]
export const currentStep = 2

export const service = { label: "Vidange et filtre à huile", price: 89.9 }

export const proposals = [
  {
    id: "brakes",
    label: "Plaquettes de frein avant",
    price: 129,
    minutes: 45,
    urgent: true,
    advice: "À faire maintenant",
    finding: "Il reste 2 mm de garniture. Sous 3 mm, le freinage s'allonge.",
    measure: { value: 2, limit: 3, max: 12 },
  },
  {
    id: "wipers",
    label: "Balais d'essuie-glace",
    price: 34.9,
    minutes: 10,
    urgent: false,
    advice: "Peut attendre",
    finding: "Le balai gauche laisse des traces. Rien d'urgent.",
    measure: undefined,
  },
]

/** L'heure de fin sans travaux ajoutés, en minutes depuis minuit : 15 h 30. */
export const readyAt = 15 * 60 + 30

export const euros = (value: number) =>
  value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })
export const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`
