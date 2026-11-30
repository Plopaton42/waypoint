<script setup lang="ts">
import { ArrowRight, Calendar, Check, Download, Plus, Trash2 } from "lucide-vue-next"
import { marked } from "marked"
import { computed, onMounted, reactive, ref, type Component } from "vue"
import { STATUS_LABEL, type Entry, type Prop } from "./registry"

const props = defineProps<{ entry: Entry }>()
const contract = props.entry.contract

const ICONS: Record<string, Component> = { ArrowRight, Calendar, Check, Download, Plus, Trash2 }
const TABS = ["Aperçu", "Usage", "Props", "Accessibilité", "Tokens"] as const
const tab = ref<(typeof TABS)[number]>("Aperçu")
const background = ref<"Blanc" | "Gris" | "Sombre">("Blanc")

const vueProps = contract.props.filter((prop) => prop.platform !== "figma")
const stateProp = contract.props.find((prop) => prop.name === "state" && prop.platform === "figma")
const forcedState = ref("default")

const initial = (prop: Prop) => {
  if (prop.default !== undefined) return prop.default
  if (prop.type === "enum") return prop.values?.[0] ?? ""
  if (prop.type === "boolean") return false
  if (prop.name === "label") return "Enregistrer"
  return ""
}
const values = reactive<Record<string, string | boolean | number>>(
  Object.fromEntries(vueProps.map((prop) => [prop.name, initial(prop)])),
)

const bind = (overrides: Record<string, string> = {}) => {
  const bound: Record<string, unknown> = {}
  for (const prop of vueProps) {
    const value = overrides[prop.name] ?? values[prop.name]
    if (value === "" || value === undefined) continue
    bound[prop.name] = prop.type === "component" ? ICONS[String(value)] : value
  }
  const state = forcedState.value
  if (state === "disabled" && "disabled" in values) bound.disabled = true
  else if (state !== "default") bound["data-rt-state"] = state
  return bound
}

const allowed = (candidate: Record<string, unknown>) =>
  (contract.combinations ?? []).every(
    (rule) =>
      !Object.entries(rule.when).every(([name, value]) => candidate[name] === value) ||
      Object.entries(rule.allow).every(([name, list]) => list.includes(String(candidate[name]))),
  )
const valid = computed(() => allowed(values))

const snippet = computed(() => {
  const attributes = vueProps.flatMap((prop) => {
    const value = values[prop.name]
    if (value === "" || value === prop.default) return []
    const name = prop.name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
    if (prop.type === "boolean") return value ? [name] : []
    if (prop.type === "component") return [`:${name}="${value}"`]
    return [`${name}="${value}"`]
  })
  return `<${contract.title}${attributes.map((attribute) => `\n  ${attribute}`).join("")}\n/>`
})

const enumProp = (name: string) =>
  vueProps.find((prop) => prop.name === name && prop.type === "enum")
const rows = computed(() => {
  const intents = enumProp("intent")?.values ?? [""]
  const variants = enumProp("variant")?.values ?? [""]
  return intents
    .flatMap((intent) => variants.map((variant) => ({ intent, variant })))
    .filter((row) => allowed(row))
})
const sizes = enumProp("size")?.values ?? [""]
const rowProps = (row: { intent: string; variant: string }, size: string) =>
  bind(
    Object.fromEntries(
      Object.entries({ ...row, size }).filter(([name, value]) => value && enumProp(name)),
    ),
  )

const usage = computed(() => marked.parse(props.entry.usage, { async: false }))

const tokens = ref<{ name: string; value: string; color: boolean }[]>([])
onMounted(() => {
  const style = getComputedStyle(document.documentElement)
  const names = [...new Set(props.entry.css.match(/--rt-[\w-]+/g) ?? [])].sort()
  tokens.value = names.map((name) => {
    const value = style.getPropertyValue(name).trim()
    return { name, value, color: CSS.supports("color", value) }
  })
})
</script>

<template>
  <header class="docs-header">
    <div>
      <h1>{{ contract.title }}</h1>
      <p class="docs-lead">{{ contract.summary }}</p>
    </div>
    <em class="docs-badge" :data-status="contract.status">{{ STATUS_LABEL[contract.status] }}</em>
  </header>

  <nav class="docs-tabs" aria-label="Sections">
    <button
      v-for="name in TABS"
      :key="name"
      type="button"
      :class="{ 'is-current': tab === name }"
      @click="tab = name"
    >
      {{ name }}
    </button>
  </nav>

  <section v-if="tab === 'Aperçu'">
    <div class="docs-playground">
      <div class="docs-stage" :data-background="background">
        <component :is="entry.component" v-bind="bind()" />
      </div>
      <form class="docs-controls" @submit.prevent>
        <label v-for="prop in vueProps" :key="prop.name">
          <span>{{ prop.name }}</span>
          <select v-if="prop.type === 'enum'" v-model="values[prop.name]">
            <option v-for="value in prop.values" :key="value">{{ value }}</option>
          </select>
          <select v-else-if="prop.type === 'component'" v-model="values[prop.name]">
            <option value="">Aucune</option>
            <option v-for="(_, name) in ICONS" :key="name">{{ name }}</option>
          </select>
          <input v-else-if="prop.type === 'boolean'" v-model="values[prop.name]" type="checkbox" />
          <input v-else v-model="values[prop.name]" type="text" />
        </label>
        <label v-if="stateProp">
          <span>état forcé</span>
          <select v-model="forcedState">
            <option v-for="value in stateProp.values" :key="value">{{ value }}</option>
          </select>
        </label>
        <label>
          <span>fond</span>
          <select v-model="background">
            <option>Blanc</option>
            <option>Gris</option>
            <option>Sombre</option>
          </select>
        </label>
      </form>
    </div>
    <p v-if="!valid" class="docs-warning">
      Cette combinaison n'existe pas dans le design system : le contrat ne l'autorise pas.
    </p>
    <pre class="docs-code"><code>{{ snippet }}</code></pre>

    <h2>Toutes les variantes</h2>
    <p class="docs-hint">
      Le libellé, les icônes et l'état forcé du playground s'appliquent à toute la grille.
    </p>
    <div class="docs-matrix" :data-background="background">
      <table>
        <thead>
          <tr>
            <th></th>
            <th v-for="size in sizes" :key="size">{{ size }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.intent + row.variant">
            <th>{{ [row.intent, row.variant].filter(Boolean).join(" / ") }}</th>
            <td v-for="size in sizes" :key="size">
              <component :is="entry.component" v-bind="rowProps(row, size)" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- eslint-disable-next-line vue/no-v-html : contenu du repo, pas une saisie utilisateur -->
  <section v-else-if="tab === 'Usage'" class="docs-prose" v-html="usage" />

  <section v-else-if="tab === 'Props'">
    <table class="docs-table">
      <thead>
        <tr>
          <th>Prop</th>
          <th>Type</th>
          <th>Défaut</th>
          <th>Où</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="prop in contract.props" :key="prop.name">
          <td>
            <code>{{ prop.name }}</code><span v-if="prop.required" title="Obligatoire"> *</span>
          </td>
          <td>
            <code>{{ prop.type === "enum" ? prop.values?.join(" | ") : prop.type }}</code>
          </td>
          <td>
            <code v-if="prop.default !== undefined">{{ prop.default }}</code>
          </td>
          <td>{{ { both: "Vue + Figma", vue: "Vue", figma: "Figma" }[prop.platform] }}</td>
          <td>{{ prop.description }}</td>
        </tr>
      </tbody>
    </table>
    <template v-if="contract.combinations?.length">
      <h2>Combinaisons</h2>
      <ul>
        <li v-for="(rule, index) in contract.combinations" :key="index">
          <code>{{ JSON.stringify(rule.when) }}</code> existe seulement avec
          <code>{{ JSON.stringify(rule.allow) }}</code>
        </li>
      </ul>
    </template>
  </section>

  <section v-else-if="tab === 'Accessibilité'">
    <p>
      Élément : <code>{{ contract.a11y.element }}</code>
    </p>
    <h2>Clavier</h2>
    <table class="docs-table">
      <tbody>
        <tr v-for="item in contract.a11y.keyboard" :key="item.keys">
          <td>
            <kbd>{{ item.keys }}</kbd>
          </td>
          <td>{{ item.action }}</td>
        </tr>
      </tbody>
    </table>
    <h2>Règles</h2>
    <ul>
      <li v-for="rule in contract.a11y.rules" :key="rule">{{ rule }}</li>
    </ul>
    <template v-if="contract.motion?.length">
      <h2>Motion</h2>
      <table class="docs-table">
        <tbody>
          <tr v-for="item in contract.motion" :key="item.trigger">
            <td>{{ item.trigger }}</td>
            <td>{{ item.property }}</td>
            <td>
              <code>{{ item.duration }}</code>
            </td>
            <td>
              <code>{{ item.easing }}</code>
            </td>
          </tr>
        </tbody>
      </table>
    </template>
  </section>

  <section v-else>
    <p class="docs-hint">Les {{ tokens.length }} tokens lus dans le CSS du composant.</p>
    <table class="docs-table">
      <tbody>
        <tr v-for="token in tokens" :key="token.name">
          <td>
            <code>{{ token.name }}</code>
          </td>
          <td>
            <span v-if="token.color" class="docs-swatch" :style="{ background: token.value }" />
            <code>{{ token.value }}</code>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
