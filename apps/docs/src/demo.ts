// Contenu de démonstration partagé par la page d'un composant et les miniatures de l'index :
// icône, slots, éléments d'une liste, et props d'une miniature.
import { h, type Component, type FunctionalComponent } from "vue"
import { entries, type Entry, type Prop } from "./registry"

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
const DEMO_SLOT: Record<string, () => unknown> = {
  trigger: () => {
    const Button = button()
    return Button
      ? h(Button, { label: "Déclencheur", variant: "tertiary" })
      : h("button", { type: "button" }, "Déclencheur")
  },
  text: () => h("p", { class: "demo-slot-text" }, "Contenu libre du composant."),
}
/** Slots de démonstration déclarés dans le contrat (`slots[].demo`). */
export const demoSlots = (entry: Entry) =>
  Object.fromEntries(
    (entry.contract.slots ?? [])
      .filter((slot) => slot.demo)
      .map((slot) => [slot.name, DEMO_SLOT[slot.demo as string]]),
  )

/** Valeur de démonstration d'une prop de type list : un champ `component` à true reçoit l'icône. */
export const demoList = (prop: Prop) =>
  (prop.demo ?? []).map((item) =>
    Object.fromEntries(
      Object.entries(item).map(([key, value]) => [
        key,
        prop.item?.find((field) => field.name === key)?.type === "component" && value
          ? Wireframe
          : value,
      ]),
    ),
  )

/** Props d'un exemple : libellé générique, listes de démonstration, bulle ouverte, icônes. */
export const demoProps = (entry: Entry, example: Record<string, unknown> = {}) => {
  const bound: Record<string, unknown> = {}
  const props = entry.contract.props.filter((prop) => prop.platform !== "figma")
  for (const prop of props) {
    if (prop.type === "list") bound[prop.name] = demoList(prop)
    if (prop.name === "label" && prop.type === "string") bound.label = "Label"
    if (prop.name === "modelValue" && prop.type === "string")
      bound.modelValue = String(
        props.find((other) => other.type === "list")?.demo?.[0]?.value ?? "",
      )
    // Une bulle se montre ouverte : hors du playground, personne ne survole le déclencheur.
    if (prop.name === "open" && prop.default === undefined) bound.open = true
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

/** Le composant d'une entrée, rendu avec ses slots de démonstration. */
export const demoOf = (entry: Entry): FunctionalComponent => {
  const slots = demoSlots(entry)
  const Demo: FunctionalComponent = (attrs) => h(entry.component as Component, attrs, slots)
  Demo.inheritAttrs = false
  return Demo
}
