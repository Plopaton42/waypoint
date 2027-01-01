<script setup lang="ts">
import { PopoverAnchor, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from "reka-ui"
import {
  computed,
  defineComponent,
  h,
  nextTick,
  ref,
  watch,
  type Component,
  type FunctionalComponent,
} from "vue"
import Badge from "../badge/Badge.vue"
import Button from "../button/Button.vue"
import Checkbox from "../checkbox/Checkbox.vue"
import Drawer from "../drawer/Drawer.vue"
import Radio from "../radio/Radio.vue"

export interface FilterSelectItem {
  value: string
  label: string
  count?: number
  disabled?: boolean
}

// Écart entre le filtre et son panneau : le positionnement se calcule en JavaScript, en pixels.
const GAP = 4
// Largeur sous laquelle les choix s'ouvrent dans un tiroir plutôt qu'un panneau ancré (`panel="auto"`,
// le défaut). Seuil provisoire, à remplacer par le point de rupture du design system.
const NARROW = 768

// Le panneau ancré au filtre : le contenu, puis les actions. Le tiroir a la même forme (contenu
// par défaut, slot `footer`) : les choix s'écrivent une fois, pour l'un comme pour l'autre.
const Anchored = defineComponent({
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(PopoverPortal, null, () =>
        h(PopoverContent, attrs, () => [
          slots.default?.(),
          slots.footer && h("div", { class: "rt-filter-select__footer" }, slots.footer()),
        ]),
      )
  },
})

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg"
    multiple?: boolean
    disabled?: boolean
    dismissible?: boolean
    showHeader?: boolean
    panel?: "popover" | "drawer" | "auto"
    modelValue?: string | string[] | boolean
    open?: boolean
    label: string
    leadingIcon?: Component
    badge?: number
    badgeIntent?: "default" | "info" | "success" | "warning" | "danger" | "special"
    items?: FilterSelectItem[]
    clearLabel?: string
    closeLabel?: string
    resetLabel?: string
    applyLabel?: string
  }>(),
  {
    size: "sm",
    items: () => [],
    multiple: false,
    disabled: false,
    dismissible: false,
    showHeader: false,
    panel: "auto",
    badgeIntent: "info",
    open: undefined,
    clearLabel: "Effacer le filtre",
    closeLabel: "Fermer",
    resetLabel: "Réinitialiser",
    applyLabel: "Appliquer",
  },
)
const emit = defineEmits<{
  "update:modelValue": [value: string | string[] | boolean | undefined]
  "update:open": [value: boolean]
}>()

const icon = (paths: string[]): FunctionalComponent => {
  const Icon: FunctionalComponent = (attrs) =>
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
      paths.map((d) => h("path", { d })),
    )
  return Icon
}
const Chevron = icon(["m6 9 6 6 6-6"])
const Cross = icon(["M18 6 6 18", "m6 6 12 12"])

// Valeur appliquée, toujours lue comme une liste : vide, le filtre ne filtre rien.
const applied = computed(() =>
  props.modelValue === undefined || props.modelValue === "" || typeof props.modelValue === "boolean"
    ? []
    : Array.isArray(props.modelValue)
      ? props.modelValue
      : [props.modelValue],
)
const chosen = computed(() => props.items.filter((item) => applied.value.includes(item.value)))
// Sans choix, ou avec un seul, il n'y a rien à dérouler : la puce est un filtre qu'on allume et
// qu'on éteint, sans chevron ni panneau.
const toggle = computed(() => props.items.length <= 1)
const selected = computed(() =>
  toggle.value && !props.items.length ? props.modelValue === true : chosen.value.length > 0,
)
const flip = () => {
  const only = props.items[0]
  if (!only) emit("update:modelValue", !selected.value)
  else if (props.multiple) emit("update:modelValue", selected.value ? [] : [only.value])
  else emit("update:modelValue", selected.value ? undefined : only.value)
}
// Un choix unique s'affiche à la place du nom du filtre ; un choix multiple se compte.
const text = computed(() =>
  !toggle.value && !props.multiple && chosen.value[0] ? chosen.value[0].label : props.label,
)
const name = computed(() =>
  selected.value && !toggle.value
    ? `${props.label} : ${chosen.value.map((item) => item.label).join(", ")}`
    : props.label,
)
const total = computed(() =>
  props.items.some((item) => item.count !== undefined)
    ? props.items.reduce((sum, item) => sum + (item.count ?? 0), 0)
    : undefined,
)

// Le panneau reste dans la zone qui contient le filtre quand un parent la borne avec
// `data-rt-boundary` (un tiroir, une colonne, un cadre d'aperçu) ; sinon, dans la fenêtre.
const root = ref<HTMLElement>()
const boundary = ref<HTMLElement>()
const MARGIN = 8

// Le badge de la puce : un nombre donné par l'écran (des bons affectés, des résultats). Il suit
// la taille de la puce. En choix multiple posé, le compteur des choix prend sa place.
const BADGE_SIZE = { sm: "md", md: "lg", lg: "xl" } as const
const counter = computed(() =>
  props.multiple && selected.value && !toggle.value
    ? undefined
    : (props.badge ?? (toggle.value ? props.items[0]?.count : undefined)),
)

// Ouverture, pilotable par `v-model:open`.
const shown = ref(props.open ?? false)
watch(
  () => props.open,
  (value) => {
    if (value !== undefined) shown.value = value
  },
)
const setOpen = (value: boolean) => {
  shown.value = value
  emit("update:open", value)
}

// En choix multiple, les cases se cochent dans un brouillon : rien ne change avant « Appliquer ».
const draft = ref<string[]>([])
// En choix unique, le choix atteint aux flèches attend Entrée (voir `pick`).
const pending = ref<string>()
const walking = ref(false)
const narrow = ref(false)
// Les choix s'ouvrent dans un panneau ancré au filtre, ou dans un tiroir : toujours avec
// `panel="drawer"`, sur une zone étroite seulement avec `panel="auto"`.
const asDrawer = computed(
  () => props.panel === "drawer" || (props.panel === "auto" && narrow.value),
)
// Un tiroir qui arrive déjà ouvert dans la page ne prend pas le focus (voir Drawer). Quand la mesure
// vient de remplacer le panneau ancré par un tiroir, il se pose donc fermé, puis s'ouvre.
const settled = ref(true)
watch(
  shown,
  async (value, before) => {
    if (!value) return
    draft.value = [...applied.value]
    pending.value = undefined
    boundary.value = root.value?.closest<HTMLElement>("[data-rt-boundary]") ?? undefined
    const wasDrawer = asDrawer.value
    narrow.value =
      typeof window !== "undefined" && (boundary.value?.clientWidth ?? window.innerWidth) < NARROW
    if (before === undefined || wasDrawer === asDrawer.value) return
    settled.value = false
    await nextTick()
    settled.value = true
  },
  { immediate: true },
)
// Choix unique : le choix s'applique au clic, à Espace ou à Entrée, et referme. Les flèches, elles,
// parcourent la liste sans rien appliquer : un bouton radio natif se coche en recevant le focus,
// ce choix reste en attente jusqu'à Entrée. Choix multiple : chaque case modifie le brouillon,
// appliqué par le bouton du pied.
const ARROWS = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"]
const pick = (value: string) => {
  if (walking.value) {
    pending.value = value
    return
  }
  emit("update:modelValue", value)
  setOpen(false)
}
const onListKey = (event: KeyboardEvent) => {
  walking.value = ARROWS.includes(event.key)
  if (event.key !== "Enter") return
  const target = event.target as HTMLElement
  if (props.multiple) {
    // Entrée coche comme Espace : la case de Reka ne réagit qu'à Espace.
    const box = target.closest<HTMLElement>('[role="checkbox"]')
    if (!box) return
    event.preventDefault()
    box.click()
  } else if (target.matches('input[type="radio"]')) {
    event.preventDefault()
    // Sans choix en attente, Entrée prend le choix qui a le focus.
    const inputs = [...(event.currentTarget as HTMLElement).querySelectorAll("input[type=radio]")]
    const value = pending.value ?? props.items?.[inputs.indexOf(target)]?.value
    walking.value = false
    if (value) pick(value)
  }
}
const tick = (value: string, on: boolean) => {
  draft.value = on ? [...draft.value, value] : draft.value.filter((item) => item !== value)
}
const apply = () => {
  emit("update:modelValue", [...draft.value])
  setOpen(false)
}
const clear = () => emit("update:modelValue", props.multiple ? [] : undefined)

const surface = computed(() =>
  asDrawer.value
    ? {
        open: shown.value && settled.value,
        title: props.label,
        closeLabel: props.closeLabel,
        "onUpdate:open": setOpen,
      }
    : {
        class: ["rt-filter-select__panel", `rt-filter-select__panel--${props.size}`],
        align: "start",
        sideOffset: GAP,
        collisionBoundary: boundary.value,
        collisionPadding: MARGIN,
        "aria-label": props.label,
      },
)
// Les choix sont de vrais Radio (choix unique) et Checkbox (choix multiple), en ligne légère. Dans
// un tiroir, ils prennent la hauteur d'une cible tactile.
const rowSize = computed(() => (asDrawer.value ? "lg" : props.size))
// Dans un tiroir, les actions prennent la taille d'un bouton tactile.
const actionSize = computed(() => (asDrawer.value || props.size === "lg" ? "md" : "sm"))
</script>

<template>
  <span
    v-if="toggle"
    class="rt-filter-select rt-filter-select--toggle"
    :class="{
      [`rt-filter-select--${size}`]: true,
      'rt-filter-select--selected': selected,
      'rt-filter-select--dismissible': dismissible,
      'rt-filter-select--disabled': disabled,
    }"
    v-bind="$attrs"
  >
    <button
      type="button"
      class="rt-filter-select__trigger"
      :disabled="disabled"
      :aria-pressed="selected"
      @click="flip"
    >
      <component
        :is="leadingIcon"
        v-if="leadingIcon"
        class="rt-filter-select__icon"
        aria-hidden="true"
      />
      <span class="rt-filter-select__value">{{ label }}</span>
      <Badge
        v-if="counter !== undefined"
        :count="counter"
        :intent="badgeIntent"
        :size="BADGE_SIZE[size]"
      />
      <!-- Avec `dismissible`, la puce allumée montre la croix : le clic l'éteint. -->
      <span v-if="selected && dismissible" class="rt-filter-select__chevron" aria-hidden="true"
        ><Cross
      /></span>
    </button>
  </span>
  <PopoverRoot v-else :open="shown" @update:open="setOpen">
    <PopoverAnchor as-child>
      <span
        ref="root"
        class="rt-filter-select"
        :class="{
          [`rt-filter-select--${size}`]: true,
          'rt-filter-select--selected': selected,
          'rt-filter-select--dismissible': dismissible,
          'rt-filter-select--open': shown,
          'rt-filter-select--disabled': disabled,
        }"
        v-bind="$attrs"
      >
        <PopoverTrigger class="rt-filter-select__trigger" :disabled="disabled" :aria-label="name">
          <component
            :is="leadingIcon"
            v-if="leadingIcon"
            class="rt-filter-select__icon"
            aria-hidden="true"
          />
          <span class="rt-filter-select__value">{{ text }}</span>
          <span v-if="multiple && selected" class="rt-filter-select__badge" aria-hidden="true">{{
            chosen.length
          }}</span>
          <Badge
            v-else-if="counter !== undefined"
            :count="counter"
            :intent="badgeIntent"
            :size="BADGE_SIZE[size]"
          />
          <span class="rt-filter-select__chevron" aria-hidden="true"><Chevron /></span>
        </PopoverTrigger>
        <!-- Avec `dismissible`, la croix remplace le chevron d'un filtre posé, au survol ou au clavier. -->
        <button
          v-if="selected && dismissible && !disabled"
          type="button"
          class="rt-filter-select__clear"
          :aria-label="`${clearLabel} : ${label}`"
          @click="clear"
        >
          <Cross aria-hidden="true" />
        </button>
      </span>
    </PopoverAnchor>
    <component :is="asDrawer ? Drawer : Anchored" v-bind="surface">
      <div v-if="showHeader && !asDrawer" class="rt-filter-select__header">
        <span class="rt-filter-select__title"
          >{{ label }}
          <span v-if="total !== undefined" class="rt-filter-select__total"
            >({{ total }})</span
          ></span
        >
        <button
          type="button"
          class="rt-filter-select__close"
          :aria-label="closeLabel"
          @click="setOpen(false)"
        >
          <Cross aria-hidden="true" />
        </button>
      </div>
      <div class="rt-filter-select__list" :class="{ 'rt-filter-select__list--touch': asDrawer }">
        <div
          class="rt-filter-select__options"
          @keydown.capture="onListKey"
          @keyup.capture="walking = false"
          @pointerdown.capture="walking = false"
        >
          <div v-if="multiple" class="rt-filter-select__group" role="group" :aria-label="label">
            <Checkbox
              v-for="item in items"
              :key="item.value"
              variant="row"
              fill
              :size="rowSize"
              :label="item.label"
              :count="item.count"
              :disabled="item.disabled"
              :model-value="draft.includes(item.value)"
              @update:model-value="tick(item.value, $event)"
            />
          </div>
          <Radio
            v-else
            variant="row"
            fill
            :size="rowSize"
            :items="items"
            :model-value="pending ?? applied[0]"
            :aria-label="label"
            @update:model-value="pick"
          />
        </div>
      </div>
      <template v-if="multiple" #footer>
        <Button
          :variant="asDrawer ? 'outlined' : 'ghost'"
          :size="actionSize"
          :label="resetLabel"
          :disabled="draft.length === 0"
          @click="draft = []"
        />
        <Button :size="actionSize" :label="applyLabel" @click="apply" />
      </template>
    </component>
  </PopoverRoot>
</template>
