<script setup lang="ts">
import { TreeItem, TreeRoot } from "reka-ui"
import { computed, h, onMounted, ref, watch, type Component, type FunctionalComponent } from "vue"

export interface TreeViewNode {
  id: string
  label: string
  description?: string
  icon?: Component
  disabled?: boolean
  children?: TreeViewNode[]
}
// Un trait de liaison par niveau d'ancêtre : `line` prolonge le trait vers la ligne suivante,
// `elbow` raccorde la ligne à son parent.
interface Guide {
  tone: 1 | 2 | 3
  line: boolean
  elbow: boolean
}

const props = withDefaults(
  defineProps<{
    outlined?: boolean
    expanded?: boolean
    level?: "1" | "2" | "3" | "4" | "5"
    modelValue?: string
    showIcon?: boolean
    showChevron?: boolean
    showDescription?: boolean
    items: TreeViewNode[]
    ariaLabel?: string
  }>(),
  {
    outlined: true,
    expanded: false,
    level: "1",
    showIcon: true,
    showChevron: true,
    showDescription: false,
  },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()

const Chevron: FunctionalComponent = (attrs) =>
  h(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      ...attrs,
    },
    [h("path", { d: "m6 9 6 6 6-6" })],
  )

// Index de l'arbre : nœud et traits de liaison de chaque ligne, par identifiant.
const index = computed(() => {
  const nodes = new Map<string, TreeViewNode>()
  const guides = new Map<string, Guide[]>()
  const walk = (list: TreeViewNode[], ancestors: boolean[]) =>
    list.forEach((node, position) => {
      const last = position === list.length - 1
      nodes.set(node.id, node)
      const depth = ancestors.length
      guides.set(
        node.id,
        depth === 0
          ? []
          : [
              ...ancestors.slice(1).map((ended, column) => ({
                tone: Math.min(column + 1, 3) as Guide["tone"],
                line: !ended,
                elbow: false,
              })),
              { tone: Math.min(depth, 3) as Guide["tone"], line: !last, elbow: true },
            ],
      )
      if (node.children) walk(node.children, [...ancestors, last])
    })
  walk(props.items, [])
  return { nodes, guides }
})

// Nœuds ouverts. `expanded` et `level` fixent l'ouverture de départ, l'utilisateur fait le reste.
const open = ref<string[]>([])
watch(
  // Un nouveau tableau `items` ne referme rien : seuls `expanded` et `level` rejouent l'ouverture.
  () => [props.expanded, props.level] as const,
  () => {
    const next: string[] = []
    // `level` compte les niveaux visibles : les racines s'ouvrent, puis le premier enfant de
    // chaque niveau, jusqu'à la profondeur demandée.
    const walk = (list: TreeViewNode[], depth: number, chain: boolean) =>
      list.forEach((node, position) => {
        if (!node.children?.length) return
        const follow = depth === 1 || (chain && position === 0)
        if (depth < Number(props.level) && follow) next.push(node.id)
        walk(node.children, depth + 1, follow)
      })
    if (props.expanded) walk(props.items, 1, true)
    open.value = next
  },
  { immediate: true },
)
const toggle = (node: TreeViewNode) => {
  if (node.disabled) return
  open.value = open.value.includes(node.id)
    ? open.value.filter((id) => id !== node.id)
    : [...open.value, node.id]
}

const selected = computed(() =>
  props.modelValue === undefined ? undefined : index.value.nodes.get(props.modelValue),
)
// Une ligne qui a des enfants se déplie au lieu d'être choisie.
const onSelect = (event: Event, node: TreeViewNode) => {
  if (!node.children?.length) return
  event.preventDefault()
}
const choose = (node: TreeViewNode | TreeViewNode[] | undefined) => {
  if (node && !Array.isArray(node)) emit("update:modelValue", node.id)
}
const press = (event: KeyboardEvent, node: TreeViewNode) => {
  if (!node.children?.length) return
  event.preventDefault()
  toggle(node)
}

// Les lignes qui apparaissent après le premier rendu entrent avec un léger rebond.
const ready = ref(false)
onMounted(() => (ready.value = true))
</script>

<template>
  <TreeRoot
    v-slot="{ flattenItems }"
    class="rt-tree-view"
    :class="{ 'rt-tree-view--outlined': outlined, 'rt-tree-view--ready': ready }"
    :items="items"
    :get-key="(node: TreeViewNode) => node.id"
    :get-children="(node: TreeViewNode) => (node.children?.length ? node.children : undefined)"
    :model-value="selected"
    :expanded="open"
    :aria-label="ariaLabel"
    @update:model-value="choose"
    @update:expanded="open = $event"
  >
    <TreeItem
      v-for="item in flattenItems"
      :key="item._id"
      v-slot="{ isExpanded, isSelected }"
      v-bind="item.bind"
      class="rt-tree-view__node"
      :disabled="item.value.disabled"
      @select="onSelect($event, item.value)"
      @click="item.hasChildren && toggle(item.value)"
      @keydown.enter.self="press($event, item.value)"
      @keydown.space.self="press($event, item.value)"
    >
      <span
        v-for="(guide, column) in index.guides.get(item.value.id)"
        :key="column"
        class="rt-tree-view__guide"
        :class="[
          `rt-tree-view__guide--${guide.tone}`,
          { 'rt-tree-view__guide--line': guide.line, 'rt-tree-view__guide--elbow': guide.elbow },
        ]"
        aria-hidden="true"
      />
      <span
        class="rt-tree-view__row"
        :class="{
          'rt-tree-view__row--selected': isSelected || (isExpanded && item.level === 1),
          'rt-tree-view__row--expanded': isExpanded,
        }"
      >
        <component
          :is="item.value.icon"
          v-if="showIcon && item.value.icon"
          class="rt-tree-view__icon"
          aria-hidden="true"
        />
        <span class="rt-tree-view__text">
          <span class="rt-tree-view__label">{{ item.value.label }}</span>
          <span
            v-if="showDescription && item.value.description"
            class="rt-tree-view__description"
            >{{ item.value.description }}</span
          >
        </span>
        <Chevron
          v-if="showChevron && item.hasChildren"
          class="rt-tree-view__chevron"
          aria-hidden="true"
        />
      </span>
    </TreeItem>
  </TreeRoot>
</template>
