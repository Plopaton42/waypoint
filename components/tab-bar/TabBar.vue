<script setup lang="ts">
import { TabsList, TabsRoot, TabsTrigger } from "reka-ui"
import type { Component } from "vue"

export type TabBarItem = {
  value: string
  label: string
  sublabel?: string
  icon?: Component
  badge?: string | number
  disabled?: boolean
}

withDefaults(
  defineProps<{
    variant?: "primary" | "secondary"
    modelValue?: string
    items: TabBarItem[]
    ariaLabel?: string
  }>(),
  { variant: "primary" },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()
</script>

<template>
  <TabsRoot
    as-child
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <TabsList class="rt-tab-bar" :class="`rt-tab-bar--${variant}`" :aria-label="ariaLabel">
      <TabsTrigger
        v-for="item in items"
        :key="item.value"
        class="rt-tab-bar__item"
        :value="item.value"
        :disabled="item.disabled"
      >
        <component :is="item.icon" v-if="item.icon" class="rt-tab-bar__icon" aria-hidden="true" />
        <span class="rt-tab-bar__text">
          <span class="rt-tab-bar__label">{{ item.label }}</span>
          <span v-if="item.sublabel" class="rt-tab-bar__sublabel">{{ item.sublabel }}</span>
        </span>
        <span v-if="item.badge !== undefined" class="rt-tab-bar__badge">{{ item.badge }}</span>
      </TabsTrigger>
    </TabsList>
  </TabsRoot>
</template>
