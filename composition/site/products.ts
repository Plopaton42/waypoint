// Catalogue du site de démonstration. Les pneus viennent de la page publique norauto.fr (voir
// `tire-list/data.ts`) ; les coffres de toit, leurs noms, notes et prix sont des exemples inventés.
import { tires } from "../screens/tire-list/data"

export type Kind = "pneus" | "coffres"
export type Product = {
  id: string
  kind: Kind
  brand: string
  title: string
  description: string
  tag?: string
  rating: number
  reviews: number
  price: number
  previous?: number
  /** Le montage, par produit. */
  fitting: number
  /** La forme rendue en 3D : sculpture d'un pneu, coque d'un coffre. */
  shape: string
  /** Une valeur par filtre de la liste. */
  traits: Record<string, string>
  facts: { label: string; value: string }[]
}

const budget = (price: number, low: number, high: number) =>
  price < low ? `Moins de ${low} €` : price < high ? `De ${low} à ${high} €` : `${high} € et plus`

const wheels: Product[] = tires.map((tire) => ({
  id: `pneu-${tire.id}`,
  kind: "pneus",
  brand: tire.brand,
  title: tire.model,
  description: `${tire.season}, ${tire.index}`,
  tag:
    tire.highlight === "1er prix" ? "Premier prix" : tire.refurbished ? "Reconditionné" : undefined,
  rating: tire.rating,
  reviews: tire.reviews,
  price: tire.price,
  fitting: tire.fitting,
  shape: tire.tread,
  traits: {
    season: tire.season,
    brand: tire.brand,
    budget: budget(tire.price, 60, 80),
    wet: tire.wet ? `Classe ${tire.wet}` : "Non classé",
  },
  facts: [
    { label: "Saison", value: tire.season },
    { label: "Dimension", value: `205/55 R16 ${tire.index}` },
    ...(tire.wet ? [{ label: "Sol mouillé", value: `Classe ${tire.wet}` }] : []),
    ...(tire.fuel ? [{ label: "Consommation", value: `Classe ${tire.fuel}` }] : []),
    ...(tire.noise ? [{ label: "Bruit", value: `${tire.noise} dB` }] : []),
  ],
}))

const box = (
  id: string,
  title: string,
  shape: string,
  liters: number,
  length: number,
  opening: string,
  rating: number,
  reviews: number,
  price: number,
  previous?: number,
): Product => ({
  id: `coffre-${id}`,
  kind: "coffres",
  brand: "Norauto",
  title,
  description: `${liters} litres, ${opening.toLowerCase()}`,
  rating,
  reviews,
  price,
  previous,
  fitting: 29.9,
  shape,
  traits: {
    volume: liters < 400 ? "Moins de 400 litres" : "400 litres et plus",
    opening,
    budget: budget(price, 250, 400),
  },
  facts: [
    { label: "Volume", value: `${liters} litres` },
    { label: "Longueur", value: `${length} cm` },
    { label: "Ouverture", value: opening },
    { label: "Charge", value: "75 kg" },
  ],
})
const boxes: Product[] = [
  box("ligne", "Ligne 460", "sport", 460, 225, "Des deux côtés", 4.6, 212, 399, 459),
  box("compact", "Compact 320", "court", 320, 158, "Côté trottoir", 4.3, 148, 199),
  box("titane", "Titane 460", "titane", 460, 225, "Des deux côtés", 4.7, 96, 429),
  box("polaire", "Polaire 430", "blanc", 430, 205, "Des deux côtés", 4.5, 61, 349),
]

export const products = [...wheels, ...boxes]
export const find = (id: string) => products.find((product) => product.id === id)

export const shelves: Record<
  Kind,
  { title: string; unit: string; quantities: number[]; filters: { id: string; label: string }[] }
> = {
  pneus: {
    title: "Pneus 205/55 R16",
    unit: "pneu",
    quantities: [1, 2, 4],
    filters: [
      { id: "season", label: "Saison" },
      { id: "budget", label: "Prix" },
      { id: "brand", label: "Marque" },
      { id: "wet", label: "Sol mouillé" },
    ],
  },
  coffres: {
    title: "Coffres de toit",
    unit: "coffre",
    quantities: [],
    filters: [
      { id: "volume", label: "Volume" },
      { id: "opening", label: "Ouverture" },
      { id: "budget", label: "Prix" },
    ],
  },
}

export const euros = (value: number) =>
  value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })
/** Quatre pneus montés, au plus bas prix du rayon. */
export const fourFrom = Math.min(...wheels.map((tire) => tire.price + tire.fitting)) * 4
