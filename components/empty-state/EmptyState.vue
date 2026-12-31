<script setup lang="ts">
import type { Component } from "vue"

withDefaults(
  defineProps<{
    size?: "md" | "lg"
    title: string
    description?: string
    leadingIcon?: Component
    level?: 1 | 2 | 3 | 4 | 5 | 6
  }>(),
  { size: "lg", level: 2 },
)
</script>

<template>
  <div class="rt-empty-state" :class="`rt-empty-state--${size}`">
    <div v-if="$slots.media || leadingIcon" class="rt-empty-state__media">
      <slot name="media">
        <component :is="leadingIcon" class="rt-empty-state__icon" aria-hidden="true" />
      </slot>
    </div>
    <div class="rt-empty-state__text">
      <component :is="`h${level}`" class="rt-empty-state__title">{{ title }}</component>
      <p v-if="description" class="rt-empty-state__description">{{ description }}</p>
    </div>
    <div v-if="$slots.actions" class="rt-empty-state__actions"><slot name="actions" /></div>
  </div>
</template>
