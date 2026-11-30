// Données du système de tokens Roadtrip, extraites du fichier Figma « Roadtrip - Components » (collections Primitives / Semantic / Components).
// Les primitives de couleur sont un extrait des échelles principales ; les compteurs viennent de la page « Design Tokens System ».

export const FIGMA_FILE = "zTOrsaTZ0I7JHoBg7bC46z"

export interface Scale {
  id: string
  name: string
  note: string
  steps: [string, string][]
}
export const scales: Scale[] = [
  {
    id: "blue",
    name: "Blue",
    note: "Échelle de bleu de marque, cœur des actions.",
    steps: [
      ["50", "#EFF6FF"],
      ["100", "#C9E1FF"],
      ["150", "#96CCFF"],
      ["200", "#A6CAF9"],
      ["300", "#5EA1F4"],
      ["400", "#6B86DB"],
      ["500", "#385CCD"],
      ["600", "#0976DB"],
      ["700", "#0055FF"],
      ["800", "#054DEF"],
      ["900", "#0044CB"],
      ["950", "#042EB0"],
    ],
  },
  {
    id: "neutral",
    name: "Neutral",
    note: "Gris neutres : chrome par défaut de l’interface.",
    steps: [
      ["50", "#F8F9FD"],
      ["100", "#F2F2F6"],
      ["200", "#DCDDE0"],
      ["300", "#CFD3D9"],
      ["400", "#9298A0"],
      ["500", "#79879E"],
      ["600", "#626F85"],
      ["650", "#4A5469"],
      ["700", "#4C586D"],
      ["800", "#22293A"],
      ["900", "#0C1B35"],
      ["950", "#061020"],
    ],
  },
  {
    id: "ambient",
    name: "Ambient",
    note: "Surfaces contextuelles et zones d’ambiance (extrait).",
    steps: [
      ["50", "#F5F7FF"],
      ["150", "#E4E8F5"],
      ["200", "#E3E9FF"],
      ["300", "#C9D5EE"],
      ["500", "#8796A9"],
      ["900", "#00376D"],
    ],
  },
  {
    id: "red",
    name: "Red",
    note: "Danger et erreurs.",
    steps: [
      ["50", "#FFF5F5"],
      ["75", "#FFE6E6"],
      ["100", "#FFE0DF"],
      ["200", "#FFB3A5"],
      ["300", "#FF8070"],
      ["400", "#ED4F30"],
      ["500", "#DB2909"],
      ["600", "#C82208"],
      ["700", "#BE1809"],
      ["800", "#991307"],
      ["900", "#721007"],
    ],
  },
  {
    id: "green",
    name: "Green",
    note: "Succès et états positifs.",
    steps: [
      ["50", "#F0FFF0"],
      ["100", "#E4FFE0"],
      ["200", "#A3E09A"],
      ["300", "#80C877"],
      ["400", "#6DB963"],
      ["500", "#59B04C"],
      ["600", "#4A9940"],
      ["700", "#3A7F32"],
      ["800", "#2C6026"],
      ["900", "#1E401A"],
    ],
  },
]

export interface SemToken {
  name: string
  hex: string
  alias?: string
  alpha?: number
  role: string
}
export interface SemFamily {
  id: string
  title: string
  usage: string
  tokens: SemToken[]
}
export const semanticGroups: { id: string; label: string; families: SemFamily[] }[] = [
  {
    id: "action",
    label: "Action",
    families: [
      {
        id: "action/primary",
        title: "action/primary",
        usage: "CTA principal : l’action la plus importante d’un écran (Valider, Enregistrer).",
        tokens: [
          {
            name: "color/action/primary/surface",
            hex: "#0055FF",
            alias: "color/blue/700",
            role: "Fond",
          },
          { name: "color/action/primary/surface-hover", hex: "#226CFF", role: "Fond · survol" },
          {
            name: "color/action/primary/surface-active",
            hex: "#0044CB",
            alias: "color/blue/900",
            role: "Fond · pressé",
          },
          {
            name: "color/action/primary/on-surface",
            hex: "#FFFFFF",
            alias: "color/global/white",
            role: "Texte / icône",
          },
          {
            name: "color/action/primary/border",
            hex: "#FFFFFF",
            alias: "color/global/white-a12",
            alpha: 12,
            role: "Bordure",
          },
        ],
      },
    ],
  },
  {
    id: "scene",
    label: "Scene",
    families: [
      {
        id: "scene/default",
        title: "scene/default",
        usage: "Surfaces standard de la page : zones de contenu courantes.",
        tokens: [
          {
            name: "color/scene/default/surface",
            hex: "#FFFFFF",
            alias: "color/global/white",
            role: "Fond",
          },
          {
            name: "color/scene/default/surface-alt",
            hex: "#F8F9FD",
            alias: "color/neutral/50",
            role: "Fond alternatif",
          },
          {
            name: "color/scene/default/on-surface",
            hex: "#0C1B35",
            alias: "color/neutral/900",
            role: "Texte / icône",
          },
          {
            name: "color/scene/default/border-subtle",
            hex: "#DCDDE0",
            alias: "color/neutral/200",
            role: "Bordure discrète",
          },
          {
            name: "color/scene/default/border",
            hex: "#CFD3D9",
            alias: "color/neutral/300",
            role: "Bordure",
          },
          {
            name: "color/scene/default/border-strong",
            hex: "#9298A0",
            alias: "color/neutral/400",
            role: "Bordure marquée",
          },
        ],
      },
      {
        id: "scene/ambient",
        title: "scene/ambient",
        usage: "Surface d’ambiance : une zone mise en contexte dans une mise en page plus large.",
        tokens: [
          {
            name: "color/scene/ambient/surface-alt",
            hex: "#F5F7FF",
            alias: "color/ambient/50",
            role: "Fond alternatif",
          },
          {
            name: "color/scene/ambient/surface-strong",
            hex: "#E3E9FF",
            alias: "color/ambient/200",
            role: "Fond renforcé",
          },
          {
            name: "color/scene/ambient/on-surface",
            hex: "#00376D",
            alias: "color/ambient/900",
            role: "Texte / icône",
          },
          {
            name: "color/scene/ambient/border-subtle",
            hex: "#E4E8F5",
            alias: "color/ambient/150",
            role: "Bordure discrète",
          },
          {
            name: "color/scene/ambient/border",
            hex: "#C9D5EE",
            alias: "color/ambient/300",
            role: "Bordure",
          },
          {
            name: "color/scene/ambient/border-strong",
            hex: "#8796A9",
            alias: "color/ambient/500",
            role: "Bordure marquée",
          },
        ],
      },
      {
        id: "scene/highlight",
        title: "scene/highlight",
        usage:
          "Mise en avant éditoriale ou sélection (date choisie, onglet actif). Jamais pour un élément qui porte une action : utiliser action/*.",
        tokens: [
          {
            name: "color/scene/highlight/surface",
            hex: "#EFF6FF",
            alias: "color/blue/50",
            role: "Fond",
          },
          {
            name: "color/scene/highlight/on-surface",
            hex: "#042EB0",
            alias: "color/blue/950",
            role: "Texte / icône",
          },
        ],
      },
    ],
  },
  {
    id: "feedback",
    label: "Feedback",
    families: [
      {
        id: "feedback/blue",
        title: "feedback/blue",
        usage: "Statut informatif.",
        tokens: [
          {
            name: "color/feedback/blue/surface",
            hex: "#EFF6FF",
            alias: "color/blue/50",
            role: "Fond",
          },
          { name: "color/feedback/blue/surface-alt", hex: "#006EDB", role: "Fond alternatif" },
        ],
      },
      {
        id: "feedback/red",
        title: "feedback/red",
        usage: "Danger et erreur (alertes, badges, tags).",
        tokens: [
          { name: "color/feedback/red/surface", hex: "#FDE0DB", role: "Fond" },
          { name: "color/feedback/red/surface-alt", hex: "#CC1818", role: "Fond alternatif" },
          { name: "color/feedback/red/on-surface", hex: "#CC1818", role: "Texte / icône" },
        ],
      },
      {
        id: "feedback/green",
        title: "feedback/green",
        usage: "Succès.",
        tokens: [
          { name: "color/feedback/green/surface", hex: "#E3FDE7", role: "Fond" },
          { name: "color/feedback/green/surface-alt", hex: "#008332", role: "Fond alternatif" },
          { name: "color/feedback/green/on-surface", hex: "#008332", role: "Texte / icône" },
          {
            name: "color/feedback/green/on-surface-alt",
            hex: "#FFFFFF",
            alias: "color/global/white",
            role: "Texte sur fond alternatif",
          },
        ],
      },
    ],
  },
]

/** Échelle de rayons Semantic : dimension/radius/N → dimension/N (primitive, nombre brut sans unité). */
export const radii = [0, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 48, 64]

export const buttonTokens: {
  name: string
  hex: string
  alias: string
  alpha?: number
  role: string
}[] = [
  {
    name: "button/primary/surface",
    hex: "#0055FF",
    alias: "color/action/primary/surface",
    role: "Fond",
  },
  {
    name: "button/primary/surface-hover",
    hex: "#226CFF",
    alias: "color/action/primary/surface-hover",
    role: "Fond · survol",
  },
  {
    name: "button/primary/surface-active",
    hex: "#0044CB",
    alias: "color/action/primary/surface-active",
    role: "Fond · pressé",
  },
  {
    name: "button/primary/on-surface",
    hex: "#FFFFFF",
    alias: "color/action/primary/on-surface",
    role: "Texte / icône",
  },
  {
    name: "button/primary/border",
    hex: "#FFFFFF",
    alias: "color/action/primary/border",
    alpha: 12,
    role: "Bordure",
  },
]
export const buttonRadii = [
  { size: "xxl", value: 16 },
  { size: "xl", value: 14 },
  { size: "lg", value: 12 },
  { size: "md", value: 10 },
  { size: "sm", value: 8 },
]

export const textFamilies = [
  { name: "Overline", text: "1 style : texte court en majuscules pour introduire un titre." },
  {
    name: "Fluide",
    text: "Display, Heading, Sub-heading : tailles responsives entre les breakpoints SM/XS et XL/LG/MD, en Bold et Regular.",
  },
  { name: "Body", text: "3 tailles × 3 graisses (Regular, Medium, Bold) pour le texte courant." },
  { name: "Utility", text: "Legal, Caption, Label, Helper : textes fonctionnels courts." },
  { name: "Link", text: "4 tailles × 2 graisses, toujours soulignées." },
  { name: "Button", text: "5 tailles (sm à xxl) pour les libellés de bouton." },
  { name: "Special", text: "Focus, Inline, Italic : traitements ponctuels." },
]
export const bodyStyles = [
  { token: "body-small", size: 14, use: "Information secondaire, moins importante." },
  { token: "body-medium", size: 16, use: "Texte courant." },
  { token: "body-large", size: 18, use: "Texte expressif, mis en avant." },
]
export const bodyWeights = [
  { id: "400", label: "Regular", weight: 400 },
  { id: "250", label: "Medium", weight: 500 },
  { id: "700", label: "Bold", weight: 700 },
]

export const elevations = [
  { name: "elevation/lowest", dp: 1, use: "Card", shadow: "0 1px 2px rgba(12,27,53,.12)" },
  {
    name: "elevation/low",
    dp: 3,
    use: "Dropdown, bouton déplaçable, barre d’app",
    shadow: "0 2px 6px rgba(12,27,53,.14)",
  },
  {
    name: "elevation/average",
    dp: 5,
    use: "FAB, toast, barre de navigation",
    shadow: "0 4px 10px rgba(12,27,53,.16)",
  },
  {
    name: "elevation/high",
    dp: 8,
    use: "Feuille modale, tiroir de navigation",
    shadow: "0 8px 18px rgba(12,27,53,.18)",
  },
  { name: "elevation/highest", dp: 12, use: "Dialogue", shadow: "0 12px 28px rgba(12,27,53,.22)" },
]
export const focusRings = [
  { name: "focus/md", use: "Composants jusqu’à md", gap: 2, ring: 4 },
  { name: "focus/lg", use: "Composants lg", gap: 3, ring: 6 },
  { name: "focus/lg-alt", use: "Composants lg sur fond coloré", gap: 3, ring: 6 },
]

export const namingRules = [
  {
    title: "Pas de stutter",
    text: "Le nom du groupe ne se répète jamais dans la feuille. Logique Tailwind (colors.blue[700]).",
    bad: "color/blue/blue-700",
    good: "color/blue/700",
  },
  {
    title: "Mêmes règles pour les dimensions",
    text: "Radius, padding-x, padding-y, gap, icon-size, stroke, opacity.",
    bad: "dimension/border-radius/radius-16",
    good: "dimension/radius/16",
  },
  {
    title: "Décimales en underscore",
    text: "Figma interdit le point dans les noms de variables : à transformer en « . » côté build.",
    bad: "stroke-1,25",
    good: "1_25",
  },
  {
    title: "Une seule logique d’intensité",
    text: "« strong » reste un axe différent (plus d’emphase, pas moins).",
    bad: "weak / extra-weak / subtle",
    good: "subtle / extra-subtle",
  },
  {
    title: "Notation alpha uniforme",
    text: "Un espace dans un nom casse la génération des custom properties CSS en aval.",
    bad: "white [a12]",
    good: "white-a12",
  },
]

export const anatomySegments = [
  { seg: "button", label: "composant" },
  { seg: "[control]", label: "taille" },
  { seg: "padding", label: "propriété" },
  { seg: "default", label: "mode" },
  { seg: "px", label: "axe" },
  { seg: "md", label: "taille" },
]

export const docTemplates = [
  {
    level: "Primitive",
    text: "Primitive color — #0055FF. Step 700 of the blue scale (core brand blue scale; 50 = lightest, 900 = darkest). Raw palette value — do not consume directly in components, reference via a Semantic token instead.",
  },
  {
    level: "Semantic",
    text: "Semantic color — #0055FF (aliases color/blue/700). Main call-to-action color — highest-emphasis interactive element. Property: background fill. Multi-brand ready: repoint per brand mode later, never bind a component directly to the primitive.",
  },
  {
    level: "Component",
    text: "Component token — Button primary variant, property: surface. Value: #0055FF (aliases color/action/primary/surface). Primary button - highest emphasis CTA.",
  },
]

export const technicalNotes = [
  {
    title: "icon-size et opacity ne sont pas des concepts Tailwind natifs",
    text: "Tailwind réutilise le spacing pour w-/h- et n’a pas de token d’opacité du même genre : ce sont des extensions maison, à ne pas chercher dans la documentation officielle.",
  },
  {
    title: "L’opacité est stockée en 0-100, pas en 0-1",
    text: "dimension/opacity/* est un pourcentage brut (20 = 20 %). Côté CSS, diviser par 100 pour obtenir la valeur attendue (0.2).",
  },
  {
    title: "Les états hover et active sont des tokens dédiés",
    text: "Les variables Figma ne supportent aucune transformation de couleur. Chaque famille action/* a donc son propre surface-hover et surface-active explicites, jamais calculés à la volée.",
  },
  {
    title: "Renommer est sûr, recréer une collection ne l’est pas",
    text: "Renommer préserve l’ID Figma : les liaisons continuent de fonctionner. Supprimer puis recréer une collection génère de nouveaux IDs et casse les liaisons au niveau des calques.",
  },
]
