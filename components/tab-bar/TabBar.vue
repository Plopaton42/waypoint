<script setup lang="ts">
import { TabsList, TabsRoot, TabsTrigger } from "reka-ui"
import { nextTick, onBeforeUnmount, onMounted, ref, watch, type Component } from "vue"

export type TabBarItem = {
  value: string
  label: string
  sublabel?: string
  icon?: Component
  badge?: string | number
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    variant?: "primary" | "secondary"
    modelValue?: string
    showIcon?: boolean
    showBadge?: boolean
    showSublabel?: boolean
    fill?: boolean
    items: TabBarItem[]
    ariaLabel?: string
  }>(),
  { variant: "primary", showIcon: false, showBadge: false, showSublabel: false, fill: false },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()

// Un indicateur unique glisse vers l'onglet actif : on mesure sa place à chaque changement.
const list = ref<{ $el: HTMLElement }>()
const indicator = ref({ left: 0, width: 0, ready: false })
const measure = () => {
  const active = list.value?.$el.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
  indicator.value = active
    ? { left: active.offsetLeft, width: active.offsetWidth, ready: true }
    : { ...indicator.value, width: 0 }
  // Quand la barre défile, l'onglet actif revient au centre.
  const box = list.value?.$el
  if (box && active && box.scrollWidth > box.clientWidth && typeof box.scrollTo === "function")
    box.scrollTo({
      left: active.offsetLeft - (box.clientWidth - active.offsetWidth) / 2,
      // Pas de défilement animé pour qui demande moins de mouvement.
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
}
let observer: ResizeObserver | undefined
onMounted(async () => {
  await nextTick()
  measure()
  if (typeof ResizeObserver === "undefined" || !list.value) return
  observer = new ResizeObserver(measure)
  observer.observe(list.value.$el)
})
onBeforeUnmount(() => observer?.disconnect())
watch(
  () => [
    props.modelValue,
    props.items,
    props.showIcon,
    props.showBadge,
    props.showSublabel,
    props.fill,
  ],
  async () => {
    await nextTick()
    measure()
  },
  { deep: true },
)
</script>

<template>
  <TabsRoot
    as-child
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <TabsList
      ref="list"
      class="rt-tab-bar"
      :class="[
        `rt-tab-bar--${variant}`,
        { 'rt-tab-bar--fill': fill, 'rt-tab-bar--ready': indicator.ready },
      ]"
      :aria-label="ariaLabel"
    >
      <span
        class="rt-tab-bar__indicator"
        aria-hidden="true"
        :style="{ width: `${indicator.width}px`, transform: `translateX(${indicator.left}px)` }"
      />
      <TabsTrigger
        v-for="item in items"
        :key="item.value"
        class="rt-tab-bar__item"
        :value="item.value"
        :disabled="item.disabled"
      >
        <component
          :is="item.icon"
          v-if="showIcon && item.icon"
          class="rt-tab-bar__icon"
          aria-hidden="true"
        />
        <span class="rt-tab-bar__text">
          <span class="rt-tab-bar__label">{{ item.label }}</span>
          <span v-if="showSublabel && item.sublabel" class="rt-tab-bar__sublabel">{{
            item.sublabel
          }}</span>
        </span>
        <span v-if="showBadge && item.badge !== undefined" class="rt-tab-bar__badge">{{
          item.badge
        }}</span>
      </TabsTrigger>
    </TabsList>
  </TabsRoot>
</template>
