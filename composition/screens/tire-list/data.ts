// Contenu de démonstration : produits, notes et prix relevés sur la page publique norauto.fr
// « Pneus 205/55 R16 91V » le 31 décembre 2026. Les photos sont des rendus 3D sans marque.
const photos = import.meta.glob<string>("./img/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
})

export type Grade = "A" | "B" | "C" | "D" | "E"
export type Tire = {
  id: string
  brand: string
  model: string
  /** Charge et vitesse : peut dépasser le 91V demandé, jamais l'inverse. */
  index: string
  season: "4 saisons" | "Été"
  highlight?: string
  warranty?: string
  rating: number
  reviews: number
  fuel?: Grade
  wet?: Grade
  noise?: number
  price: number
  fitting: number
  delivery: boolean
  ev?: boolean
  refurbished?: boolean
  photo: string
  /** La sculpture, pour la vue de face. */
  tread: string
}

const VALUE = "Meilleur rapport qualité / prix"
const rows: (Omit<Tire, "id" | "index" | "tread"> & { index?: string })[] = [
  {
    brand: "Norauto",
    model: "4 Seasons 2",
    index: "94V XL",
    season: "4 saisons",
    highlight: VALUE,
    warranty: "Garantie 50\u00a0000\u00a0km",
    rating: 4.5,
    reviews: 1010,
    fuel: "B",
    wet: "B",
    noise: 72,
    price: 78.5,
    fitting: 13.95,
    delivery: true,
    photo: "vee",
  },
  {
    brand: "Michelin",
    model: "CrossClimate 3",
    season: "4 saisons",
    highlight: "Premium",
    rating: 4.7,
    reviews: 365,
    fuel: "C",
    wet: "B",
    noise: 72,
    price: 96.9,
    fitting: 13.95,
    delivery: true,
    ev: true,
    photo: "vee2",
  },
  {
    brand: "Norauto",
    model: "Prevensys 5",
    season: "Été",
    highlight: VALUE,
    warranty: "Garantie 50\u00a0000\u00a0km",
    rating: 4.5,
    reviews: 440,
    fuel: "B",
    wet: "A",
    noise: 71,
    price: 74.9,
    fitting: 13.95,
    delivery: true,
    ev: true,
    photo: "asym",
  },
  {
    brand: "Trazano",
    model: "Z-107",
    season: "Été",
    highlight: "1er prix",
    rating: 4.4,
    reviews: 1354,
    fuel: "D",
    wet: "B",
    noise: 71,
    price: 48.9,
    fitting: 10.95,
    delivery: true,
    photo: "rib",
  },
  {
    brand: "Michelin",
    model: "Primacy 5",
    season: "Été",
    highlight: "Premium",
    rating: 4.8,
    reviews: 549,
    fuel: "B",
    wet: "A",
    noise: 70,
    price: 94.9,
    fitting: 13.95,
    delivery: true,
    ev: true,
    photo: "asym-b",
  },
  {
    brand: "Goodyear",
    model: "EfficientGrip Performance 2",
    season: "Été",
    rating: 4.5,
    reviews: 1936,
    fuel: "B",
    wet: "A",
    noise: 69,
    price: 82.9,
    fitting: 13.95,
    delivery: true,
    photo: "sport",
  },
  {
    brand: "Hankook",
    model: "Kinergy 4S2",
    season: "4 saisons",
    rating: 4.5,
    reviews: 924,
    fuel: "C",
    wet: "B",
    noise: 72,
    price: 83.9,
    fitting: 13.95,
    delivery: true,
    photo: "vee-b",
  },
  {
    brand: "Trazano",
    model: "Z-401",
    season: "4 saisons",
    highlight: "1er prix",
    rating: 4.2,
    reviews: 77,
    fuel: "C",
    wet: "C",
    noise: 72,
    price: 56.9,
    fitting: 10.95,
    delivery: true,
    photo: "block",
  },
  {
    brand: "Zmax",
    model: "X-Spider A/S",
    season: "4 saisons",
    highlight: "1er prix",
    rating: 4.2,
    reviews: 109,
    fuel: "C",
    wet: "C",
    noise: 71,
    price: 61.9,
    fitting: 10.95,
    delivery: true,
    ev: true,
    photo: "vee2-b",
  },
  {
    brand: "Leonard",
    model: "4Seasons",
    season: "4 saisons",
    highlight: "Reconditionné",
    rating: 4.2,
    reviews: 296,
    price: 66.9,
    fitting: 10.95,
    delivery: false,
    refurbished: true,
    photo: "block-b",
  },
  {
    brand: "Roadrider",
    model: "Versa",
    season: "4 saisons",
    highlight: "1er prix",
    rating: 4.1,
    reviews: 27,
    fuel: "D",
    wet: "C",
    noise: 72,
    price: 56.9,
    fitting: 10.95,
    delivery: true,
    photo: "sport-b",
  },
  {
    brand: "Leonard",
    model: "Summer 01",
    season: "Été",
    highlight: "Reconditionné",
    rating: 4.4,
    reviews: 177,
    price: 61.9,
    fitting: 10.95,
    delivery: false,
    refurbished: true,
    photo: "rib-b",
  },
]
export const tires: Tire[] = rows.map((row, index) => ({
  index: "91V",
  ...row,
  id: String(index),
  tread: row.photo,
  photo: photos[`./img/${row.photo}.webp`] ?? "",
}))

export const euros = (value: number) =>
  value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })

export const groups = [
  {
    id: "season",
    title: "Saison",
    options: [
      {
        label: "4 saisons",
        hint: "Conforme à la loi montagne",
        test: (t: Tire) => t.season === "4 saisons",
      },
      { label: "Été", hint: "", test: (t: Tire) => t.season === "Été" },
    ],
  },
  {
    id: "price",
    title: "Prix d'un pneu",
    options: [
      { label: "Moins de 60 €", hint: "", test: (t: Tire) => t.price < 60 },
      { label: "De 60 à 80 €", hint: "", test: (t: Tire) => t.price >= 60 && t.price < 80 },
      { label: "80 € et plus", hint: "", test: (t: Tire) => t.price >= 80 },
    ],
  },
  {
    id: "brand",
    title: "Marque",
    options: [...new Set(rows.map((row) => row.brand))].map((brand) => ({
      label: brand,
      hint: "",
      test: (t: Tire) => t.brand === brand,
    })),
  },
  {
    id: "wet",
    title: "Adhérence sur sol mouillé",
    options: (["A", "B", "C"] as const).map((grade) => ({
      label: `Classe ${grade}`,
      hint: "",
      test: (t: Tire) => t.wet === grade,
    })),
  },
  {
    id: "more",
    title: "Particularités",
    options: [
      { label: "Premier prix", hint: "", test: (t: Tire) => t.highlight === "1er prix" },
      { label: "Pour véhicule électrique", hint: "", test: (t: Tire) => !!t.ev },
      { label: "Reconditionné", hint: "", test: (t: Tire) => !!t.refurbished },
    ],
  },
]

export const services = [
  {
    id: "geometry",
    label: "Géométrie et parallélisme",
    hint: "Évite une usure inégale des pneus neufs",
    price: 69.95,
  },
  {
    id: "insurance",
    label: "Assurance dommages 2 ans",
    hint: "Crevaison, hernie, vandalisme",
    price: 5.95,
  },
]

export const sorts = [
  { value: "popular", label: "Popularité" },
  { value: "cheap", label: "Prix croissant" },
  { value: "dear", label: "Prix décroissant" },
  { value: "rated", label: "Mieux notés" },
]

export const menu = [
  {
    label: "Rendez-vous atelier",
    columns: [
      ["Prendre rendez-vous", "Trouver un centre", "Suivre mon véhicule"],
      ["Révision constructeur", "Freins", "Batterie", "Climatisation"],
    ],
  },
  {
    label: "Pneus",
    columns: [
      ["Tous les pneus", "Pneus 4 saisons", "Pneus été", "Pneus hiver", "Pneus premier prix"],
      [
        "Montage de pneus",
        "Réparation d'une crevaison",
        "Géométrie et parallélisme",
        "Gonflage à l'azote",
      ],
      ["Jantes alu", "Chaînes et chaussettes", "Valves et écrous", "Trouver ma dimension"],
    ],
  },
  {
    label: "Révision, vidange",
    columns: [
      ["Vidange", "Révision constructeur", "Pack niveaux"],
      ["Huile moteur", "Filtre à huile", "Filtre à air"],
    ],
  },
  {
    label: "Pièces auto",
    columns: [
      ["Freinage", "Batterie", "Éclairage", "Essuie-glaces"],
      ["Distribution", "Échappement", "Suspension"],
    ],
  },
  {
    label: "Équiper ma voiture",
    columns: [
      ["Coffres de toit", "Porte-vélos", "Attelages"],
      ["Sièges auto", "Tapis", "Autoradio et GPS"],
    ],
  },
  {
    label: "Sélection hiver",
    columns: [
      ["Chaînes et chaussettes", "Pneus hiver", "Batteries"],
      ["Liquide lave-glace", "Dégivrant", "Balais d'essuie-glace"],
    ],
  },
  {
    label: "Bons plans",
    columns: [["Montage dès 10,95 €", "Diagnostic de batterie offert", "Pneus premier prix"]],
  },
]

export const footer = [
  {
    title: "Mes achats",
    links: [
      "Suivi de commande",
      "Livraisons et retours",
      "Modes de paiement",
      "Programme de fidélité",
    ],
  },
  {
    title: "Nos services",
    links: [
      "Montage de pneus",
      "Réparation de pare-brise",
      "Réparation de carrosserie",
      "Norauto Solutions Pro",
    ],
  },
  {
    title: "Nos produits",
    links: ["Pneus pas chers", "Pneus Michelin", "Jantes alu", "Dimensions de pneus"],
  },
  {
    title: "À propos de Norauto",
    links: ["Trouver un centre", "Norauto Conseils", "Mobivia Foundation", "Recrutement"],
  },
  {
    title: "Besoin d'aide ?",
    links: [
      "Questions fréquentes",
      "Formulaire de contact",
      "Droit de rétractation",
      "Sourds et malentendants",
    ],
  },
]
