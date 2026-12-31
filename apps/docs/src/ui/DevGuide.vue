<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue"
import type { Contract, Prop } from "../registry"

// Guide d'intégration pour les devs : le code Vue complet de l'exemple en cours, les types
// générés depuis le contrat, les slots et événements, et le HTML rendu pour un usage CSS seul.
const props = defineProps<{
  contract: Contract
  values: Record<string, string | boolean | number>
  slotChoice: Record<string, string>
}>()

const tabs = [
  { id: "vue", label: "Vue" },
  { id: "types", label: "Types" },
  { id: "api", label: "Slots et événements" },
  { id: "html", label: "HTML et classes" },
]
const tab = ref("vue")
const vueProps = computed(() => props.contract.props.filter((prop) => prop.platform !== "figma"))
const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
const models = computed(() =>
  (props.contract.events ?? [])
    .map((event) => event.name.split(":"))
    .filter(([kind]) => kind === "update")
    .map(([, name]) => name as string),
)
const literal = (value: unknown) => (typeof value === "string" ? `"${value}"` : String(value))

// --- Vue : imports, état, gabarit --------------------------------------------------------------
const vue = computed(() => {
  const title = props.contract.title
  const lists = vueProps.value.filter((prop) => prop.type === "list")
  const icons = vueProps.value.filter(
    (prop) => prop.type === "component" && props.values[prop.name],
  )
  const attributes: string[] = []
  const state: string[] = []
  for (const prop of vueProps.value) {
    const value = props.values[prop.name]
    if (models.value.includes(prop.name)) {
      const variable = prop.name === "modelValue" ? "value" : prop.name
      attributes.push(
        prop.name === "modelValue"
          ? `v-model="${variable}"`
          : `v-model:${kebab(prop.name)}="${variable}"`,
      )
      const initial = prop.type === "boolean" ? Boolean(value) : value === "" ? undefined : value
      state.push(`const ${variable} = ref(${initial === undefined ? "" : literal(initial)})`)
      continue
    }
    if (prop.type === "list") {
      attributes.push(`:${kebab(prop.name)}="${prop.name}"`)
      continue
    }
    if (value === "" || value === undefined || value === prop.default || value === false) continue
    if (prop.type === "boolean") attributes.push(kebab(prop.name))
    else if (prop.type === "component") attributes.push(`:${kebab(prop.name)}="MonIcone"`)
    else if (prop.type === "number") attributes.push(`:${kebab(prop.name)}="${value}"`)
    else attributes.push(`${kebab(prop.name)}="${value}"`)
  }
  for (const list of lists) {
    const items = (list.demo ?? []).slice(0, 3).map((item) => {
      const fields = Object.entries(item)
        .filter(([key]) => list.item?.find((field) => field.name === key)?.type !== "component")
        .map(([key, value]) => `${key}: ${literal(value)}`)
      return `  { ${fields.join(", ")} },`
    })
    state.push(`const ${list.name} = [\n${items.join("\n")}\n]`)
  }
  const slots = (props.contract.slots ?? []).map((slot) =>
    slot.name === "default"
      ? "  <!-- contenu libre -->"
      : `  <template #${slot.name}>\n    <!-- ${slot.description.split(".")[0]} -->\n  </template>`,
  )
  const open = `<${title}${attributes.map((attribute) => `\n    ${attribute}`).join("")}`
  const template = slots.length
    ? `${open}\n  >\n${slots.map((slot) => slot.replace(/^/gm, "  ")).join("\n")}\n  </${title}>`
    : `${open}\n  />`
  const imports = [
    ...(state.some((line) => line.includes("ref(")) ? ['import { ref } from "vue"'] : []),
    `import { ${title} } from "@plopaton42/waypoint-vue"`,
    ...(icons.length ? ['import MonIcone from "./MonIcone.vue"'] : []),
  ]
  return (
    `<script setup lang="ts">\n${imports.join("\n")}${state.length ? `\n\n${state.join("\n")}` : ""}\n</` +
    `script>\n\n<template>\n  ${template}\n</template>`
  )
})
const setup = `// Une fois, à l'entrée de l'application : les tokens de la marque, puis les styles des composants.
import "@plopaton42/waypoint-tokens/tokens.css"
import "@plopaton42/waypoint-css/roadtrip.css"`

// --- Types : l'interface des props, générée depuis le contrat --------------------------------------
const tsType = (prop: Prop | { type: string; values?: string[]; name: string }) => {
  if (prop.type === "enum") return (prop.values ?? []).map((value) => `"${value}"`).join(" | ")
  if (prop.type === "component") return "Component"
  if (prop.type === "list") return `${props.contract.title}Item[]`
  return prop.type
}
const types = computed(() => {
  const title = props.contract.title
  const out: string[] = []
  for (const list of vueProps.value.filter((prop) => prop.type === "list")) {
    out.push(`export type ${title}Item = {`)
    for (const field of list.item ?? [])
      out.push(
        `  /** ${field.description} */`,
        `  ${field.name}${field.required ? "" : "?"}: ${tsType(field)}`,
      )
    out.push("}", "")
  }
  out.push(`export interface ${title}Props {`)
  for (const prop of vueProps.value) {
    const fallback = prop.default === undefined ? "" : ` Défaut : ${literal(prop.default)}.`
    out.push(`  /** ${prop.description.replace(/`/g, "")}${fallback} */`)
    out.push(`  ${prop.name}${prop.required ? "" : "?"}: ${tsType(prop)}`)
  }
  out.push("}")
  return out.join("\n")
})

// --- HTML : le balisage réellement rendu, pour un usage sans Vue ---------------------------------
const mount = ref<HTMLElement>()
const html = ref("")
const format = (markup: string) => {
  const tokens = markup
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(
      / (data-v-[\w-]+|data-reka-[\w-]+|id="reka-[^"]*"|aria-controls="reka-[^"]*"|style="--reka[^"]*")(="")?/g,
      "",
    )
    .replace(/></g, ">\n<")
    .split("\n")
  let depth = 0
  return tokens
    .map((line) => {
      if (/^<\//.test(line)) depth = Math.max(0, depth - 1)
      const out = "  ".repeat(depth) + line
      if (
        /^<[^/!][^>]*[^/]>$/.test(line) &&
        !/^<(path|circle|input|img|br)\b/.test(line) &&
        !/<\/[^>]+>$/.test(line)
      )
        depth++
      return out
    })
    .join("\n")
}
const read = async () => {
  await nextTick()
  html.value = format(mount.value?.innerHTML ?? "")
}
onMounted(read)
watch(() => [props.values, props.slotChoice, tab.value], read, { deep: true })
const classes = computed(() => {
  const found = new Set<string>()
  for (const [name] of html.value.matchAll(/rt-[\w-]+/g)) found.add(name)
  const base = `rt-${props.contract.name}`
  return {
    modifiers: [...found].filter((name) => name.startsWith(`${base}--`)),
    parts: [...found].filter((name) => name.startsWith(`${base}__`)),
  }
})

const current = computed(() =>
  tab.value === "vue" ? vue.value : tab.value === "types" ? types.value : html.value,
)
const copied = ref(false)
const copy = async () => {
  await navigator.clipboard.writeText(current.value)
  copied.value = true
  window.setTimeout(() => (copied.value = false), 1400)
}
</script>

<template>
  <div class="dev">
    <div class="dev__tabs" role="tablist">
      <button
        v-for="item in tabs"
        :key="item.id"
        type="button"
        role="tab"
        :aria-selected="tab === item.id"
        :class="{ 'is-selected': tab === item.id }"
        @click="tab = item.id"
      >
        {{ item.label }}
      </button>
    </div>

    <template v-if="tab === 'vue'">
      <p class="dev__lead">
        Le code suit le playground : changez une prop plus haut, l’exemple se met à jour. Les props
        à leur valeur par défaut ne sont pas écrites.
      </p>
      <div class="dev__code">
        <button type="button" class="dev__copy" @click="copy">
          {{ copied ? "Copié" : "Copier" }}
        </button>
        <pre tabindex="0"><code>{{ vue }}</code></pre>
      </div>
      <div class="dev__code dev__code--quiet">
        <pre tabindex="0"><code>{{ setup }}</code></pre>
      </div>
      <p class="dev__note">
        Les paquets <code>@plopaton42/waypoint-*</code> ne sont pas encore publiés : ces imports
        sont ceux de la première version.
      </p>
    </template>

    <template v-else-if="tab === 'types'">
      <p class="dev__lead">
        Interface générée depuis le contrat : elle ne peut pas diverger du composant.
      </p>
      <div class="dev__code">
        <button type="button" class="dev__copy" @click="copy">
          {{ copied ? "Copié" : "Copier" }}
        </button>
        <pre tabindex="0"><code>{{ types }}</code></pre>
      </div>
    </template>

    <template v-else-if="tab === 'api'">
      <div class="dev__api">
        <section>
          <h4>Slots</h4>
          <dl v-if="contract.slots?.length">
            <div v-for="slot in contract.slots" :key="slot.name">
              <dt>
                <code>#{{ slot.name }}</code>
              </dt>
              <dd>{{ slot.description }}</dd>
            </div>
          </dl>
          <p v-else>Aucun slot : le contenu passe par les props.</p>
        </section>
        <section>
          <h4>Événements</h4>
          <dl v-if="contract.events?.length">
            <div v-for="event in contract.events" :key="event.name">
              <dt>
                <code>{{ event.name }}</code>
                <small v-if="event.payload">{{ event.payload }}</small>
              </dt>
              <dd>{{ event.description }}</dd>
            </div>
          </dl>
          <p v-else>
            Aucun événement propre : les événements natifs de l’élément passent tels quels.
          </p>
        </section>
        <section v-if="models.length">
          <h4>v-model</h4>
          <dl>
            <div v-for="name in models" :key="name">
              <dt>
                <code>{{ name === "modelValue" ? "v-model" : `v-model:${kebab(name)}` }}</code>
              </dt>
              <dd>
                Lie <code>{{ name }}</code> dans les deux sens.
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </template>

    <template v-else>
      <p class="dev__lead">
        Le balisage rendu par l’exemple en cours. Sans Vue, ce HTML et la feuille
        <code>@plopaton42/waypoint-css</code> suffisent ; le comportement (clavier, ouverture) reste
        à écrire.
      </p>
      <div class="dev__classes">
        <span
          ><b>Bloc</b> <code>.rt-{{ contract.name }}</code></span
        >
        <span v-if="classes.modifiers.length"
          ><b>Modificateurs</b>
          <code v-for="name in classes.modifiers" :key="name">.{{ name }}</code></span
        >
        <span v-if="classes.parts.length"
          ><b>Parties</b> <code v-for="name in classes.parts" :key="name">.{{ name }}</code></span
        >
      </div>
      <div class="dev__code">
        <button type="button" class="dev__copy" @click="copy">
          {{ copied ? "Copié" : "Copier" }}
        </button>
        <pre tabindex="0"><code>{{ html }}</code></pre>
      </div>
    </template>

    <!-- Rendu hors écran, lu pour l'onglet HTML. -->
    <div ref="mount" class="dev__mount" aria-hidden="true" inert><slot /></div>
  </div>
</template>

<style>
.dev {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}
.dev__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  width: fit-content;
  padding: 3px;
  border-radius: 10px;
  background: #f1f4fb;
}
.dev__tabs button {
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 13px;
  color: var(--ink-muted);
}
.dev__tabs button.is-selected {
  background: #fff;
  box-shadow: 0 1px 2px rgba(35, 55, 90, 0.12);
  color: var(--ink);
  font-weight: 500;
}
.dev__lead,
.dev__note {
  max-width: 760px;
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--ink-muted);
}
.dev__note {
  font-size: 12.5px;
}
.dev code {
  font-size: 12px;
}
.dev__code {
  position: relative;
  border: 1px solid #e6ebf7;
  border-radius: 12px;
  background: #f8f9fd;
}
.dev__code--quiet {
  background: #fff;
}
.dev__code pre {
  max-height: 420px;
  margin: 0;
  padding: 16px 20px;
  overflow: auto;
  font-size: 12.5px;
  line-height: 1.6;
}
.dev__copy {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 4px 10px;
  border: 1px solid var(--line);
  border-radius: 99px;
  background: #fff;
  font-size: 12px;
  color: var(--blue);
}
.dev__api {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}
.dev__api section {
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
}
.dev__api h4 {
  margin: 0 0 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-muted);
}
.dev__api dl {
  display: grid;
  gap: 12px;
  margin: 0;
}
.dev__api dt {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
}
.dev__api dt code,
.dev__classes code {
  padding: 1px 7px;
  border-radius: 6px;
  background: #f1e9ff;
  color: #5a22c2;
}
.dev__api dt small {
  font:
    11px/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: var(--ink-muted);
}
.dev__api dd,
.dev__api p {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--ink-muted);
}
.dev__classes {
  display: grid;
  gap: 8px;
  font-size: 13px;
}
.dev__classes span {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.dev__classes b {
  min-width: 96px;
  font-weight: 500;
  color: var(--ink-muted);
}
.dev__mount {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  visibility: hidden;
}
</style>
