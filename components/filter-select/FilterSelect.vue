<script setup lang="ts">
import {
  ListboxContent,
  ListboxItem,
  ListboxRoot,
  PopoverAnchor,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from "reka-ui"
import { computed, h, ref, watch, type Component, type FunctionalComponent } from "vue"
import Badge from "../badge/Badge.vue"
import Button from "../button/Button.vue"

export interface FilterSelectItem {
  value: string
  label: string
  count?: number
  disabled?: boolean
}

// Écart entre le filtre et son panneau : le positionnement se calcule en JavaScript, en pixels.
const GAP = 4

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg"
    multiple?: boolean
    disabled?: boolean
    dismissible?: boolean
    showHeader?: boolean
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
const Check = icon(["M20 6 9 17l-5-5"])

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
watch(
  shown,
  (value) => {
    if (!value) return
    draft.value = [...applied.value]
    boundary.value = root.value?.closest<HTMLElement>("[data-rt-boundary]") ?? undefined
  },
  { immediate: true },
)
const pick = (value: unknown) => {
  if (props.multiple) {
    draft.value = Array.isArray(value) ? (value as string[]) : []
    return
  }
  emit("update:modelValue", typeof value === "string" ? value : undefined)
  setOpen(false)
}
const apply = () => {
  emit("update:modelValue", [...draft.value])
  setOpen(false)
}
const clear = () => emit("update:modelValue", props.multiple ? [] : undefined)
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
    <PopoverPortal>
      <PopoverContent
        class="rt-filter-select__panel"
        :class="`rt-filter-select__panel--${size}`"
        align="start"
        :side-offset="GAP"
        :collision-boundary="boundary"
        :collision-padding="MARGIN"
        :aria-label="label"
      >
        <div v-if="showHeader" class="rt-filter-select__header">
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
        <ListboxRoot
          class="rt-filter-select__list"
          :multiple="multiple"
          :model-value="multiple ? draft : (applied[0] ?? '')"
          selection-behavior="toggle"
          @update:model-value="pick"
        >
          <ListboxContent class="rt-filter-select__options" :aria-label="label">
            <ListboxItem
              v-for="item in items"
              :key="item.value"
              class="rt-filter-select__option"
              :value="item.value"
              :disabled="item.disabled"
            >
              <span
                class="rt-filter-select__mark"
                :class="{ 'rt-filter-select__mark--round': !multiple }"
                aria-hidden="true"
                ><Check
              /></span>
              <span class="rt-filter-select__option-label">{{ item.label }}</span>
              <span v-if="item.count !== undefined" class="rt-filter-select__count">{{
                item.count
              }}</span>
            </ListboxItem>
          </ListboxContent>
        </ListboxRoot>
        <div v-if="multiple" class="rt-filter-select__footer">
          <Button
            variant="ghost"
            :size="size === 'lg' ? 'md' : 'sm'"
            :label="resetLabel"
            :disabled="draft.length === 0"
            @click="draft = []"
          />
          <Button :size="size === 'lg' ? 'md' : 'sm'" :label="applyLabel" @click="apply" />
        </div>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
