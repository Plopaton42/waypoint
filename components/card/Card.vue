<script setup lang="ts">
import type { Component } from "vue"

withDefaults(
  defineProps<{
    size?: "md" | "lg" | "xl"
    bordered?: boolean
    showDivider?: boolean
    title?: string
    subtitle?: string
    leadingIcon?: Component
    href?: string
    level?: 1 | 2 | 3 | 4 | 5 | 6
  }>(),
  { size: "lg", bordered: false, showDivider: false, level: 2 },
)
</script>

<template>
  <div
    class="rt-card"
    :class="[
      `rt-card--${size}`,
      {
        'rt-card--bordered': bordered,
        'rt-card--divided': showDivider,
        'rt-card--link': href && title,
      },
    ]"
  >
    <div v-if="title || $slots.actions" class="rt-card__header">
      <span v-if="leadingIcon" class="rt-card__icon" aria-hidden="true">
        <component :is="leadingIcon" />
      </span>
      <div v-if="title" class="rt-card__text">
        <component :is="`h${level}`" class="rt-card__title">
          <!-- Le lien porte le titre et couvre la carte : un seul arrêt au clavier, un nom court. -->
          <a v-if="href" :href="href" class="rt-card__link">{{ title }}</a>
          <template v-else>{{ title }}</template>
        </component>
        <p v-if="subtitle" class="rt-card__subtitle">{{ subtitle }}</p>
      </div>
      <div v-if="$slots.actions" class="rt-card__actions"><slot name="actions" /></div>
    </div>
    <div v-if="$slots.default" class="rt-card__body"><slot /></div>
    <div v-if="$slots.footer" class="rt-card__footer"><slot name="footer" /></div>
  </div>
</template>
