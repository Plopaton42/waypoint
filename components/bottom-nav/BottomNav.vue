<script setup lang="ts">
import { computed, type Component } from "vue"
import Badge from "../badge/Badge.vue"

export type BottomNavItem = {
  value: string
  label: string
  icon?: Component
  badge?: number
  href?: string
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue?: string
    floating?: boolean
    showLabel?: boolean
    items: BottomNavItem[]
    ariaLabel?: string
  }>(),
  { floating: false, showLabel: true, ariaLabel: "Navigation principale" },
)
// Un seul repère pour toute la barre : il glisse d'une destination à l'autre au lieu de
// s'éteindre ici et de se rallumer là.
const activeIndex = computed(() => props.items.findIndex((item) => item.value === props.modelValue))
const emit = defineEmits<{ "update:modelValue": [value: string] }>()
</script>

<template>
  <nav
    class="rt-bottom-nav"
    :class="{ 'rt-bottom-nav--icons': !showLabel, 'rt-bottom-nav--floating': floating }"
    :aria-label="ariaLabel"
    :style="{ '--_count': items.length, '--_index': Math.max(activeIndex, 0) }"
  >
    <span
      class="rt-bottom-nav__indicator"
      :data-state="activeIndex < 0 ? 'hidden' : 'visible'"
      aria-hidden="true"
    />
    <!-- Une destination est un lien quand elle a une adresse, un bouton sinon. -->
    <component
      :is="item.href && !item.disabled ? 'a' : 'button'"
      v-for="item in items"
      :key="item.value"
      class="rt-bottom-nav__item"
      :type="item.href && !item.disabled ? undefined : 'button'"
      :href="item.href && !item.disabled ? item.href : undefined"
      :disabled="item.disabled && !item.href ? true : undefined"
      :aria-disabled="item.disabled ? 'true' : undefined"
      :aria-current="item.value === modelValue ? 'page' : undefined"
      :aria-label="showLabel ? undefined : item.label"
      :data-state="item.value === modelValue ? 'active' : 'inactive'"
      @click="item.disabled || emit('update:modelValue', item.value)"
    >
      <span class="rt-bottom-nav__mark">
        <component
          :is="item.icon"
          v-if="item.icon"
          class="rt-bottom-nav__icon"
          aria-hidden="true"
        />
        <Badge
          v-if="item.badge !== undefined"
          class="rt-bottom-nav__badge"
          intent="danger"
          variant="solid"
          size="sm"
          :count="item.badge"
        />
      </span>
      <span v-if="showLabel" class="rt-bottom-nav__label">{{ item.label }}</span>
    </component>
  </nav>
</template>
