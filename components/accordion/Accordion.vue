<script setup lang="ts">
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from "reka-ui"
import type { Component } from "vue"

withDefaults(
  defineProps<{
    variant?: "secondary" | "outlined" | "ghost"
    size?: "sm" | "lg"
    expanded?: boolean
    showDivider?: boolean
    tintedBody?: boolean
    label: string
    description?: string
    leadingIcon?: Component
  }>(),
  { variant: "outlined", size: "sm", expanded: false, showDivider: false, tintedBody: false },
)
const emit = defineEmits<{ "update:expanded": [value: boolean] }>()
</script>

<template>
  <CollapsibleRoot
    class="rt-accordion"
    :class="[
      `rt-accordion--${variant}`,
      `rt-accordion--${size}`,
      { 'rt-accordion--tinted': tintedBody },
    ]"
    :open="expanded"
    @update:open="emit('update:expanded', $event)"
  >
    <CollapsibleTrigger class="rt-accordion__header">
      <component
        :is="leadingIcon"
        v-if="leadingIcon"
        class="rt-accordion__icon"
        aria-hidden="true"
      />
      <span class="rt-accordion__text">
        <span class="rt-accordion__label">{{ label }}</span>
        <span v-if="description" class="rt-accordion__description">{{ description }}</span>
      </span>
      <svg
        class="rt-accordion__chevron"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </CollapsibleTrigger>
    <!-- Le contenu reste monté, inerte quand il est replié. Sa hauteur s'anime sur un élément à
         part : Reka UI coupe les transitions du sien pour le mesurer. -->
    <CollapsibleContent force-mount>
      <div
        class="rt-accordion__panel"
        :class="{ 'rt-accordion__panel--open': expanded }"
        :inert="!expanded || undefined"
      >
        <div class="rt-accordion__panel-inner">
          <div v-if="showDivider" class="rt-accordion__divider" />
          <div class="rt-accordion__body"><slot /></div>
        </div>
      </div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
