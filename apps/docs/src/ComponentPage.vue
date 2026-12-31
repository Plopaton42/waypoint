<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next"
import { marked } from "marked"
import { computed, onMounted, reactive, ref } from "vue"
import { demoList, demoOf, demoProps, demoSlots, SLOT_LABEL, slotDefaults, Wireframe } from "./demo"
import { entries, STATUS_LABEL, type DocProps, type Entry, type Prop } from "./registry"
import Behavior from "./ui/Behavior.vue"
import DevGuide from "./ui/DevGuide.vue"
import DocChooser from "./ui/DocChooser.vue"
import DoDont from "./ui/DoDont.vue"
import DocNav from "./ui/DocNav.vue"
import DocSection from "./ui/DocSection.vue"
import DocTabs from "./ui/DocTabs.vue"
import DocTag from "./ui/DocTag.vue"
import FigmaLink from "./ui/FigmaLink.vue"
import FitPreview from "./ui/FitPreview.vue"
import Inspector from "./ui/Inspector.vue"
import SpecTable from "./ui/SpecTable.vue"

const props = defineProps<{ entry: Entry }>()
const contract = props.entry.contract

// Le composant avec ses slots de démonstration (`slots[].demo` du contrat). Quand un slot propose
// plusieurs contenus, le playground laisse choisir.
const slotChoice = reactive<Record<string, string>>(slotDefaults(props.entry))
const slotOptions = (contract.slots ?? []).filter((slot) => Array.isArray(slot.demo))
const Demo = demoOf(props.entry, slotChoice)
const Static = demoOf(props.entry)
const view = ref<"isolated" | "mobile">("isolated")
// État montré dans l'inspecteur et dans le comportement : chacun le sien.
const inspected = ref("default")
const behaved = ref("default")

// Icône de démonstration par prop d'icône : les props `component` se pilotent en bascule, comme dans Figma.
const DEMO_ICON = { leadingIcon: Wireframe, trailingIcon: ArrowRight } as Record<string, unknown>
const vueProps = contract.props.filter((prop) => prop.platform !== "figma")
// Le playground ne pilote que ce qui se voit : les props de comportement (type, href, ariaLabel)
// sont documentées dans le tableau des props.
const playable = vueProps.filter((prop) => prop.category !== "behavior")
const stateProp = contract.props.find((prop) => prop.name === "state" && prop.platform === "figma")
const states = stateProp?.values ?? ["default"]
const state = ref("default")

const initial = (prop: Prop) => {
  if (prop.default !== undefined) return prop.default
  if (prop.example !== undefined) return prop.example
  if (prop.type === "enum") return prop.values?.[0] ?? ""
  if (prop.type === "boolean" || prop.type === "component") return false
  // La valeur d'un composant à liste part du premier élément de démonstration.
  if (prop.name === "modelValue" && prop.type === "string")
    return String(vueProps.find((other) => other.type === "list")?.demo?.[0]?.value ?? "")
  return prop.name === "label" ? "Label" : ""
}
const defaults = () => Object.fromEntries(vueProps.map((prop) => [prop.name, initial(prop)]))
const values = reactive<Record<string, string | boolean | number>>(defaults())
const reset = () => {
  Object.assign(values, defaults())
  state.value = "default"
  Object.assign(slotChoice, slotDefaults(props.entry))
}

type Overrides = Record<string, string | boolean | number>
const bind = (overrides: Overrides = {}, forced = state.value) => {
  const bound: Record<string, unknown> = {}
  for (const prop of vueProps) {
    const value = overrides[prop.name] ?? values[prop.name]
    if (value === "" || value === undefined) continue
    // Un booléen sans défaut (ex. `open`) n'est transmis que coché : décoché, le composant reste libre.
    if (prop.type === "boolean" && prop.default === undefined && value === false) continue
    if (prop.type === "component") {
      if (value) bound[prop.name] = DEMO_ICON[prop.name] ?? Wireframe
    } else bound[prop.name] = value
  }
  for (const prop of vueProps) if (prop.type === "list") bound[prop.name] = demoList(prop)
  // Un événement `update:<prop>` du contrat rend la prop pilotable depuis le composant (v-model).
  for (const event of contract.events ?? []) {
    const [kind, name] = event.name.split(":")
    if (kind === "update" && name && !(name in overrides))
      bound[`onUpdate:${name}`] = (value: string | boolean | number) => (values[name] = value)
  }
  // La clé reste toujours présente : sur une racine Reka, un attribut qui disparaît de l'objet
  // n'est pas retiré du DOM, alors qu'une valeur `undefined` l'est.
  bound["data-rt-state"] = undefined
  if (forced === "disabled" && "disabled" in values) bound.disabled = true
  else if (forced !== "default") bound["data-rt-state"] = forced
  return bound
}

// Dans une grille de variantes ou d'états, un composant à liste se montre avec deux éléments :
// le premier actif, le second au repos.
const cell = (overrides: Overrides = {}, forced = "default") => {
  const bound = bind(overrides, forced)
  // Une cellule ne suit pas l'ouverture du playground : sinon, ouvrir un calque les ouvre tous.
  delete bound.open
  delete bound["onUpdate:open"]
  for (const prop of vueProps) {
    if (prop.type !== "list") continue
    const items = (bound[prop.name] as Record<string, unknown>[]).slice(0, 2)
    bound[prop.name] = items
    if ("modelValue" in bound) bound.modelValue = String(items[0]?.value ?? "")
    delete bound["onUpdate:modelValue"]
  }
  return bound
}

// Props d'un exemple de documentation : libellé et listes de démonstration, icônes à true.
const toProps = (example: DocProps) => {
  return demoProps(props.entry, example)
}
const docs = props.entry.docs

const enumProp = (name: string) =>
  vueProps.find((prop) => prop.name === name && prop.type === "enum")
const allowed = (candidate: Record<string, unknown>) =>
  (contract.combinations ?? []).every(
    (rule) =>
      !Object.entries(rule.when).every(([name, value]) => candidate[name] === value) ||
      Object.entries(rule.allow).every(([name, list]) => list.includes(String(candidate[name]))),
  )
// Valeurs proposées pour un enum, compte tenu des autres props : une combinaison absente ne se choisit pas.
const options = (prop: Prop) =>
  (prop.values ?? []).filter((value) => allowed({ ...values, [prop.name]: value }))
const pick = (prop: Prop, value: string) => {
  values[prop.name] = value
  for (const other of vueProps) {
    if (other.type !== "enum" || other === prop) continue
    const possible = options(other)
    if (!possible.includes(String(values[other.name])) && possible[0])
      values[other.name] = possible[0]
  }
}

const enums = playable.filter((prop) => prop.type === "enum")
const texts = playable.filter((prop) => prop.type === "string" || prop.type === "number")
const toggles = playable.filter((prop) => prop.type === "boolean" || prop.type === "component")

const combos = computed(() => {
  const intents = enumProp("intent")?.values ?? [""]
  const variants = enumProp("variant")?.values ?? [""]
  return intents
    .flatMap((intent) => variants.map((variant) => ({ intent, variant })))
    .filter((combo) => allowed(combo))
    .map((combo) =>
      Object.fromEntries(Object.entries(combo).filter(([, value]) => value)),
    ) as Overrides[]
})
const sizes = enumProp("size")?.values ?? []
const sizeColumns = [
  { title: "Libellé", overrides: { leadingIcon: false, trailingIcon: false } },
  { title: "Icône + libellé", overrides: { leadingIcon: true, trailingIcon: false } },
  { title: "Libellé + icône", overrides: { leadingIcon: false, trailingIcon: true } },
].filter((column) => column.title === "Libellé" || toggles.some((prop) => prop.name in DEMO_ICON))

const PLATFORM = { both: "Vue + Figma", vue: "Vue", figma: "Figma" } as const
const propRows = contract.props.map((prop) => [
  prop.name + (prop.required ? " *" : ""),
  prop.type === "enum" ? (prop.values ?? []) : [prop.type],
  prop.default === undefined ? "" : [String(prop.default)],
  {
    tag: PLATFORM[prop.platform],
    tone: prop.platform === "figma" ? ("violet" as const) : ("green" as const),
  },
  prop.description.replace(/`/g, ""),
])
const tokenRows = ref<(string | { tag: string; swatch?: string })[][]>([])
onMounted(() => {
  const style = getComputedStyle(document.documentElement)
  const names = [...new Set(props.entry.css.match(/--rt-[\w-]+/g) ?? [])].sort()
  tokenRows.value = names.map((name) => {
    const value = style.getPropertyValue(name).trim()
    return [name, { tag: value, swatch: CSS.supports("color", value) ? value : undefined }]
  })
})
const specTab = ref("props")
const specTabs = [
  { id: "props", label: "Props" },
  { id: "tokens", label: "Tokens" },
]

// Le titre du fichier d'usage répète celui de la page : on ne le rend pas. Chaque section (`## …`)
// devient un bloc : son texte, et à côté l'illustration que <nom>.docs.json lui donne (`usage`).
const usage = computed(() => {
  const [intro = "", ...parts] = props.entry.usage.replace(/^# .*\n+/, "").split(/^## /m)
  return {
    intro: intro.trim() ? marked.parse(intro, { async: false }) : "",
    blocks: parts.map((part) => {
      const title = part.split("\n", 1)[0]!.trim()
      const figure = docs.usage?.find((item) => item.section === title)
      return {
        title,
        html: marked.parse(`## ${part}`, { async: false }),
        figure,
        cells: cellsOf(figure),
        instead: insteadOf(figure),
      }
    }),
  }
})
type Figure = NonNullable<typeof docs.usage>[number]
// « Quand ne pas l'utiliser » : les composants à prendre à la place, rendus pour de vrai.
const insteadOf = (figure?: Figure) =>
  (figure?.instead ?? []).flatMap((item) => {
    const other = entries.find((entry) => entry.contract.name === item.component)
    if (!other) return []
    const bound = demoProps(other, item.props ?? {})
    // Une liste de démonstration tient en trois éléments dans une vignette.
    for (const prop of other.contract.props)
      if (prop.type === "list" && Array.isArray(bound[prop.name]))
        bound[prop.name] = (bound[prop.name] as unknown[]).slice(0, 3)
    return [{ ...item, title: other.contract.title, demo: demoOf(other), bound }]
  })
const cellsOf = (figure?: Figure) => {
  if (!figure || figure.scene) return []
  const cells = (figure.examples ?? []).map((example) => ({
    label: example.label,
    props: { ...figure.base, ...example.props },
  }))
  const prop = vueProps.find((candidate) => candidate.name === figure.vary)
  if (prop) {
    const values = prop.type === "boolean" ? [false, true] : (prop.values ?? [])
    for (const value of values)
      cells.push({
        label:
          prop.type === "boolean"
            ? `${value ? "avec" : "sans"} ${prop.name}`
            : `${prop.name}="${value}"`,
        props: { ...figure.base, [prop.name]: value },
      })
  }
  return cells
}
// Passer « En contexte » pose les réglages de la scène (`context` de la doc) ; revenir à
// « Isolé » rend les valeurs par défaut.
const setView = (next: "isolated" | "mobile") => {
  view.value = next
  reset()
  if (next !== "mobile") return
  Object.assign(values, props.entry.docs.context?.props ?? {})
  Object.assign(slotChoice, props.entry.docs.context?.slots ?? {})
}
const docItems = [
  { id: "playground", label: "Playground" },
  ...(docs.chooser ? [{ id: "choisir", label: "Comment choisir" }] : []),
  ...(docs.doDont?.length ? [{ id: "do-dont", label: "Do & Don’t" }] : []),
  { id: "usage", label: "Usage" },
  { id: "variantes", label: "Variantes" },
  { id: "comportement", label: "Comportement" },
  { id: "inspecteur", label: "Inspecteur" },
  { id: "specs", label: "Props" },
  { id: "integration", label: "Intégration" },
]
</script>

<template>
  <main class="showcase">
    <header class="showcase-header showcase-header--doc">
      <div>
        <span class="eyebrow">COMPOSANT · {{ contract.title.toUpperCase() }}</span>
        <h1>{{ contract.title }}</h1>
        <p>{{ contract.summary }}</p>
      </div>
      <div class="header-side">
        <span class="status" :class="`status--${contract.status}`">
          {{ STATUS_LABEL[contract.status] }}
        </span>
        <FigmaLink :node="contract.figma" />
      </div>
    </header>

    <DocNav :items="docItems" />

    <div id="playground" class="workspace doc-section">
      <section class="preview-card">
        <div class="section-heading playground-heading">
          <div>
            <span class="section-kicker">PLAYGROUND</span>
            <h2>Aperçu interactif</h2>
          </div>
          <div v-if="entry.context" class="view-tabs">
            <button
              type="button"
              :class="{ 'is-selected': view === 'isolated' }"
              @click="setView('isolated')"
            >
              Isolé
            </button>
            <button
              type="button"
              :class="{ 'is-selected': view === 'mobile' }"
              @click="setView('mobile')"
            >
              En contexte
            </button>
          </div>
        </div>
        <div class="preview-stage" :data-context="view">
          <div class="stage-grid" />
          <component
            :is="entry.context"
            v-if="view === 'mobile'"
            :bound="bind()"
            :slots="demoSlots(entry, slotChoice)"
          />
          <div
            v-else
            class="preview-stage__isolated"
            :style="docs.stage?.width ? { width: `${docs.stage.width}px` } : undefined"
          >
            <component :is="Demo" v-bind="bind()" />
          </div>
        </div>
      </section>

      <aside class="controls-card">
        <div class="section-heading compact">
          <div>
            <span class="section-kicker">PROPS</span>
            <h2>Configuration</h2>
          </div>
          <button class="reset-button" type="button" @click="reset">Réinitialiser</button>
        </div>
        <div class="controls-list">
          <fieldset v-for="prop in enums" :key="prop.name" class="control">
            <legend>{{ prop.name }}</legend>
            <div class="segmented" :class="{ 'segmented--wrap': options(prop).length > 3 }">
              <button
                v-for="option in options(prop)"
                :key="option"
                type="button"
                :class="{ 'is-selected': values[prop.name] === option }"
                @click="pick(prop, option)"
              >
                {{ option }}
              </button>
            </div>
          </fieldset>
          <fieldset v-if="stateProp" class="control">
            <legend>state</legend>
            <div class="segmented segmented--wrap">
              <button
                v-for="option in states"
                :key="option"
                type="button"
                :class="{ 'is-selected': state === option }"
                @click="state = option"
              >
                {{ option }}
              </button>
            </div>
          </fieldset>
          <fieldset v-for="slot in slotOptions" :key="slot.name" class="control">
            <legend>slot{{ slot.name === "default" ? "" : ` ${slot.name}` }} (contenu)</legend>
            <div class="segmented segmented--wrap">
              <button
                v-for="kind in slot.demo as string[]"
                :key="kind"
                type="button"
                :class="{ 'is-selected': slotChoice[slot.name] === kind }"
                @click="slotChoice[slot.name] = kind"
              >
                {{ SLOT_LABEL[kind] ?? kind }}
              </button>
            </div>
          </fieldset>
          <fieldset v-for="prop in texts" :key="prop.name" class="control">
            <legend>{{ prop.name }}</legend>
            <input
              v-model="values[prop.name]"
              class="text-field"
              type="text"
              :aria-label="prop.name"
            />
          </fieldset>
          <div class="toggle-group">
            <label v-for="prop in toggles" :key="prop.name" class="toggle-row">
              <span>{{ prop.name }}</span>
              <button
                type="button"
                class="toggle"
                :data-checked="Boolean(values[prop.name])"
                :aria-pressed="Boolean(values[prop.name])"
                @click="values[prop.name] = !values[prop.name]"
              >
                <span />
              </button>
            </label>
          </div>
        </div>
      </aside>
    </div>

    <DocSection
      v-if="docs.chooser"
      id="choisir"
      kicker="COMMENT CHOISIR"
      :title="`Quel ${contract.title} pour quelle situation ?`"
      :lead="docs.chooser.lead"
    >
      <DocChooser
        :chooser="docs.chooser"
        :contract="contract"
        :component="Static"
        :to-props="toProps"
      />
    </DocSection>

    <DocSection
      v-if="docs.doDont?.length"
      id="do-dont"
      kicker="DO &amp; DON’T"
      title="Bonnes pratiques"
    >
      <DoDont :pairs="docs.doDont" :component="Static" :to-props="toProps" />
    </DocSection>

    <DocSection id="usage" kicker="USAGE" title="Quand l’utiliser, et où">
      <!-- eslint-disable-next-line vue/no-v-html : contenu du repo, pas une saisie utilisateur -->
      <div v-if="usage.intro" class="doc-prose" v-html="usage.intro" />
      <article
        v-for="block in usage.blocks"
        :key="block.title"
        class="usage-block"
        :class="{ 'usage-block--plain': !block.figure }"
      >
        <!-- eslint-disable-next-line vue/no-v-html : contenu du repo, pas une saisie utilisateur -->
        <div class="doc-prose" v-html="block.html" />
        <div v-if="block.figure" class="usage-figure">
          <FitPreview v-if="block.figure.scene && entry.context" :max-height="460">
            <component
              :is="entry.context"
              :bound="bind(docs.context?.props ?? {})"
              :slots="demoSlots(entry, { ...slotChoice, ...docs.context?.slots })"
            />
          </FitPreview>
          <div v-else-if="block.instead.length" class="usage-figure__cells">
            <figure v-for="item in block.instead" :key="item.component" class="usage-cell">
              <div class="usage-cell__stage" inert>
                <component :is="item.demo" v-bind="item.bound" />
              </div>
              <figcaption class="usage-cell__instead">
                {{ item.label }} :
                <a :href="`#/${item.component}`">{{ item.title }}</a>
              </figcaption>
            </figure>
          </div>
          <div v-else class="usage-figure__cells">
            <figure v-for="item in block.cells" :key="item.label" class="usage-cell">
              <div
                class="usage-cell__stage"
                :style="
                  docs.stage?.width ? { width: `${Math.min(docs.stage.width, 300)}px` } : undefined
                "
              >
                <component :is="Static" v-bind="cell(item.props)" />
              </div>
              <figcaption>{{ item.label }}</figcaption>
            </figure>
          </div>
          <p v-if="block.figure.caption" class="usage-figure__caption">
            {{ block.figure.caption }}
          </p>
        </div>
      </article>
    </DocSection>

    <section v-if="sizes.length" id="variantes" class="variants doc-section">
      <div class="section-heading">
        <div>
          <span class="section-kicker">TAILLES</span>
          <h2>{{ sizes.length }} tailles</h2>
        </div>
      </div>
      <div
        class="size-table"
        :style="{
          gridTemplateColumns: `130px repeat(${sizeColumns.length}, minmax(0, 1fr))`,
        }"
      >
        <span />
        <span v-for="column in sizeColumns" :key="column.title" class="switch-matrix__head">
          {{ column.title }}
        </span>
        <template v-for="size in sizes" :key="size">
          <span class="size-table__name">
            <DocTag tone="blue" mono>{{ size }}</DocTag>
          </span>
          <div v-for="column in sizeColumns" :key="column.title" class="size-table__cell">
            <component :is="Static" v-bind="cell({ ...column.overrides, size }, 'default')" />
          </div>
        </template>
      </div>
    </section>

    <section class="variants">
      <div class="section-heading">
        <div>
          <span class="section-kicker">VARIANTES</span>
          <h2>Variantes et états</h2>
        </div>
      </div>
      <div
        class="button-matrix"
        :style="{ gridTemplateColumns: `170px repeat(${states.length}, minmax(0, 1fr))` }"
      >
        <span />
        <span v-for="name in states" :key="name" class="switch-matrix__head">{{ name }}</span>
        <template v-for="combo in combos" :key="JSON.stringify(combo)">
          <span class="button-matrix__name">{{ Object.values(combo).join(" · ") }}</span>
          <div v-for="name in states" :key="name" class="button-matrix__cell">
            <component :is="Static" v-bind="cell(combo, name)" />
          </div>
        </template>
      </div>
    </section>

    <DocSection
      id="comportement"
      kicker="COMPORTEMENT"
      title="États, clavier, accessibilité et mouvement"
      lead="Choisissez un état pour le voir sur le composant réel, puis parcourez ce que le composant fait au clavier, ce qu’il garantit en accessibilité, et comment il bouge."
    >
      <Behavior v-model:state="behaved" :contract="contract" :states="states">
        <div
          :style="docs.stage?.width ? { width: `${Math.min(docs.stage.width, 320)}px` } : undefined"
        >
          <component :is="Demo" v-bind="cell({}, behaved)" />
        </div>
      </Behavior>
    </DocSection>

    <DocSection
      id="inspecteur"
      kicker="INSPECTEUR"
      title="Parties, mesures et tokens"
      lead="Le composant réel, agrandi. Chaque valeur est lue dans le navigateur, et le token qui la pilote est retrouvé dans le CSS du composant : un clic le copie."
    >
      <Inspector
        v-model:state="inspected"
        :name="contract.name"
        :title="contract.title"
        :states="states"
      >
        <div
          :style="docs.stage?.width ? { width: `${Math.min(docs.stage.width, 360)}px` } : undefined"
        >
          <component :is="Demo" v-bind="cell({}, inspected)" />
        </div>
      </Inspector>
    </DocSection>

    <DocSection id="specs" kicker="SPÉCIFICATIONS" title="Props et tokens">
      <div class="specs">
        <div class="specs__meta">
          <DocTag tone="green">Contrat · {{ contract.name }}.contract.json</DocTag>
          <DocTag v-if="contract.figma" tone="blue" mono>{{ contract.figma.nodeId }}</DocTag>
          <DocTag tone="violet">{{ tokenRows.length }} tokens</DocTag>
        </div>
        <DocTabs v-model="specTab" :items="specTabs" />
        <SpecTable
          v-if="specTab === 'props'"
          :columns="['Prop', 'Valeurs', 'Défaut', 'Où', 'Rôle']"
          :rows="propRows"
        />
        <SpecTable
          v-else-if="specTab === 'tokens'"
          :columns="['Token', 'Valeur résolue']"
          :rows="tokenRows"
        />
      </div>
    </DocSection>

    <DocSection
      id="integration"
      kicker="INTÉGRATION"
      title="Pour les devs"
      lead="Le code de l’exemple en cours, les types, les slots et événements, et le HTML rendu."
    >
      <DevGuide :contract="contract" :values="values" :slot-choice="slotChoice">
        <component :is="Demo" v-bind="cell()" />
      </DevGuide>
    </DocSection>
  </main>
</template>
