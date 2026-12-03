<script setup lang="ts">
import type { Component } from "vue"
import Badge from "../badge/Badge.vue"

export type BottomNavItem = {
  value: string
  label: string
  icon?: Component
  badge?: number
  href?: string
  disabled?: boolean
}

withDefaults(
  defineProps<{
    modelValue?: string
    showLabel?: boolean
    items: BottomNavItem[]
    ariaLabel?: string
  }>(),
  { showLabel: true, ariaLabel: "Navigation principale" },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()
</script>

<template>
  <nav
    class="rt-bottom-nav"
    :class="{ 'rt-bottom-nav--icons': !showLabel }"
    :aria-label="ariaLabel"
  >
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
        <span class="rt-bottom-nav__pill" aria-hidden="true" />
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
