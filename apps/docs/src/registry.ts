import { iconOf } from "./icons"
// Tout le contenu de la vitrine vient des dossiers de composants : rien n'est écrit ici à la main.
import type { Component as VueComponent } from "vue"

export type Prop = {
  name: string
  category: string
  type: "enum" | "boolean" | "string" | "number" | "component" | "list"
  item?: { name: string; type: string; required?: boolean; description: string }[]
  demo?: Record<string, unknown>[]
  example?: string | number
  values?: string[]
  default?: string | boolean | number
  required?: boolean
  platform: "both" | "vue" | "figma"
  figma?: { name?: string; type?: string }
  description: string
}

export type Contract = {
  name: string
  title: string
  status: "draft" | "stable" | "deprecated"
  category: string
  summary: string
  props: Prop[]
  combinations?: { when: Record<string, string>; allow: Record<string, string[]> }[]
  a11y: {
    element: string
    role?: string
    keyboard: { keys: string; action: string }[]
    rules: string[]
  }
  slots?: { name: string; description: string; demo?: string | string[] }[]
  events?: { name: string; payload?: string; description: string }[]
  motion?: { trigger: string; property: string; duration: string; easing: string }[]
  figma?: { fileKey: string; nodeId: string }
}

export type DocProps = Record<string, string | boolean | number>
export type Chooser = {
  lead?: string
  steps: {
    title: string
    options: {
      id: string
      label: string
      hint: string
      set?: DocProps
      why?: string
      dark?: boolean
      fallback?: { set: DocProps; why: string }
    }[]
  }[]
}
export type DoDontPair = {
  title: string
  do: { caption: string; examples: DocProps[] }
  dont: { caption: string; examples: DocProps[] }
}
export type Docs = {
  chooser?: Chooser
  doDont?: DoDontPair[]
  usage?: {
    section: string
    scene?: boolean
    vary?: string
    base?: DocProps
    examples?: { label: string; props: DocProps }[]
    instead?: { component: string; label: string; props?: DocProps }[]
    caption?: string
  }[]
  thumbnail?: { width?: number; props?: Record<string, unknown>; slots?: Record<string, string> }
  icon?: string
  context?: { props?: Record<string, string | boolean | number>; slots?: Record<string, string> }
  stage?: { width?: number; boundary?: boolean; height?: number }
}

export type Entry = {
  contract: Contract
  component: VueComponent
  context?: VueComponent
  usage: string
  css: string
  docs: Docs
}

const root = "../../../components"
const contracts = import.meta.glob<Contract>("../../../components/*/*.contract.json", {
  eager: true,
  import: "default",
})
const components = import.meta.glob<VueComponent>("../../../components/*/*.vue", {
  eager: true,
  import: "default",
})
const usages = import.meta.glob<string>("../../../components/*/*.usage.md", {
  eager: true,
  query: "?raw",
  import: "default",
})
const sources = import.meta.glob<string>("../../../components/*/*.css", {
  eager: true,
  query: "?raw",
  import: "default",
})
// Scène « En contexte » d'un composant : `<Nom>.context.vue`, dans son dossier.
const contexts = import.meta.glob<VueComponent>("../../../components/*/*.context.vue", {
  eager: true,
  import: "default",
})
const docs = import.meta.glob<Docs>("../../../components/*/*.docs.json", {
  eager: true,
  import: "default",
})
// Charge les feuilles de style des composants dans la page.
import.meta.glob("../../../components/*/*.css", { eager: true })

export const entries: Entry[] = Object.values(contracts)
  .map((contract) => {
    const dir = `${root}/${contract.name}`
    return {
      contract,
      component: components[`${dir}/${contract.title}.vue`] as VueComponent,
      context: contexts[`${dir}/${contract.title}.context.vue`],
      usage: usages[`${dir}/${contract.name}.usage.md`] ?? "",
      css: sources[`${dir}/${contract.name}.css`] ?? "",
      docs: docs[`${dir}/${contract.name}.docs.json`] ?? {},
    }
  })
  .sort((a, b) => a.contract.title.localeCompare(b.contract.title))

export const CATEGORY_LABEL: Record<string, string> = {
  action: "Actions",
  form: "Formulaire",
  navigation: "Navigation",
  feedback: "Feedback",
  overlay: "Calques",
  layout: "Mise en page",
  display: "Affichage",
}

// Vue à plat pour la recherche et le catalogue.
export const catalog = entries.map((entry) => ({
  id: entry.contract.name,
  label: entry.contract.title,
  category: CATEGORY_LABEL[entry.contract.category] ?? entry.contract.category,
  description: entry.contract.summary,
  tags: entry.contract.props.map((prop) => prop.name),
  icon: iconOf(entry.docs.icon),
  entry,
}))

export const STATUS_LABEL = {
  draft: "Brouillon",
  stable: "Stable",
  deprecated: "Déprécié",
} as const
