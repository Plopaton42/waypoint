// Contenu de démonstration partagé par la page d'un composant et les miniatures de l'index :
// icône, slots, éléments d'une liste, et props d'une miniature.
import { h, type Component, type FunctionalComponent } from "vue"
import { entries, type Entry, type Prop } from "./registry"
import logo from "./ui/demo/roadtrip.svg"
import SlotMenu from "./ui/demo/SlotMenu.vue"
import SlotSettings from "./ui/demo/SlotSettings.vue"

// L'icône de démonstration est l'icône « wireframe » de Roadtrip - Icons : elle prend la taille
// et la couleur que le composant lui donne.
export const Wireframe: FunctionalComponent<{ class?: unknown }> = (attrs) =>
  h("span", {
    ...attrs,
    class: ["demo-icon", attrs.class],
    style: { "--demo-icon": `url(${import.meta.env.BASE_URL}icons/wireframe-md.svg)` },
    "aria-hidden": "true",
  })
Wireframe.inheritAttrs = false

const button = () => entries.find((entry) => entry.contract.name === "button")?.component
/** Contenus de démonstration d'un slot, par nom (`slots[].demo` du contrat). */
export const SLOT_LABEL: Record<string, string> = {
  settings: "Réglages",
  menu: "Menu",
  text: "Texte",
  empty: "Vide",
  trigger: "Déclencheur",
  actions: "Actions",
  logo: "Logo",
}
const DEMO_SLOT: Record<string, () => unknown> = {
  trigger: () => {
    const Button = button()
    return Button
      ? h(Button, { label: "Déclencheur", variant: "tertiary" })
      : h("button", { type: "button" }, "Déclencheur")
  },
  // Deux actions de bas de calque : l'annulation, puis l'action principale.
  actions: () => {
    const Button = button()
    return Button
      ? [
          h(Button, { label: "Annuler", variant: "outlined" }),
          h(Button, { label: "Valider", variant: "primary" }),
        ]
      : h("button", { type: "button" }, "Valider")
  },
  text: () => h("p", { class: "demo-slot-text" }, "Contenu libre du composant."),
  settings: () => h(SlotSettings),
  menu: () => h(SlotMenu),
  logo: () => h("img", { src: logo, alt: "" }),
}
/** Choix par défaut de chaque slot : la première valeur d'une liste. */
export const slotDefaults = (entry: Entry) =>
  Object.fromEntries(
    (entry.contract.slots ?? [])
      .filter((slot) => slot.demo)
      .map((slot) => [slot.name, Array.isArray(slot.demo) ? slot.demo[0]! : (slot.demo as string)]),
  )
/** Slots de démonstration : le contenu choisi pour chaque slot, ou son défaut. */
export const demoSlots = (entry: Entry, choice: Record<string, string> = {}) =>
  Object.fromEntries(
    Object.entries({ ...slotDefaults(entry), ...choice })
      // Un slot vide n'est pas passé au composant : son emplacement disparaît.
      .filter(([, kind]) => kind !== "empty")
      .map(([name, kind]) => [name, DEMO_SLOT[kind] ?? DEMO_SLOT.text!]),
  )

/** Valeur de démonstration d'une prop de type list : un champ `component` à true reçoit l'icône. */
export const demoList = (prop: Prop) => {
  const fields = prop.item ?? []
  // Un champ `list` d'un élément (les enfants d'un nœud) reprend la forme de l'élément.
  const fill = (items: Record<string, unknown>[]): Record<string, unknown>[] =>
    items.map((item) =>
      Object.fromEntries(
        Object.entries(item).map(([key, value]) => {
          const type = fields.find((field) => field.name === key)?.type
          if (type === "component" && value) return [key, Wireframe]
          if (type === "list" && Array.isArray(value)) return [key, fill(value)]
          return [key, value]
        }),
      ),
    )
  return fill((prop.demo ?? []) as Record<string, unknown>[])
}

/** Props d'un exemple : libellé générique, listes de démonstration, bulle ouverte, icônes. */
export const demoProps = (entry: Entry, example: Record<string, unknown> = {}) => {
  const bound: Record<string, unknown> = {}
  const props = entry.contract.props.filter((prop) => prop.platform !== "figma")
  for (const prop of props) {
    if (prop.type === "list") bound[prop.name] = demoList(prop)
    if (prop.example !== undefined) bound[prop.name] = prop.example
    if (prop.name === "label" && prop.type === "string") bound.label = "Label"
    if (prop.name === "modelValue" && prop.type === "string" && prop.example === undefined)
      bound.modelValue = String(
        props.find((other) => other.type === "list")?.demo?.[0]?.value ?? "",
      )
  }
  for (const [name, value] of Object.entries(example)) {
    const prop = props.find((candidate) => candidate.name === name)
    if (prop?.type === "component") {
      if (value) bound[name] = Wireframe
      else delete bound[name]
    } else bound[name] = value
  }
  return bound
}

/** Le composant d'une entrée, rendu avec ses slots de démonstration (`choice` : contenu par slot). */
export const demoOf = (entry: Entry, choice: Record<string, string> = {}): FunctionalComponent => {
  const stage = entry.docs.stage
  const Demo: FunctionalComponent = (attrs) => {
    const slots = demoSlots(entry, choice)
    if (!stage?.boundary) return h(entry.component as Component, attrs, slots)
    // Scène bornée : le calque s'ouvre dans la scène, pas par-dessus la page. Sans ouverture
    // pilotée (grilles, miniature), il est montré ouvert, figé, sans son déclencheur.
    const fixed = (attrs as Record<string, unknown>).open === undefined
    if (fixed) delete slots.trigger
    return h(
      "div",
      {
        class: "layer-zone",
        "data-rt-boundary": "",
        inert: fixed || undefined,
        style: stage.height ? { height: `${stage.height}px` } : undefined,
      },
      h(entry.component as Component, fixed ? { ...attrs, open: true } : attrs, slots),
    )
  }
  Demo.inheritAttrs = false
  return Demo
}
