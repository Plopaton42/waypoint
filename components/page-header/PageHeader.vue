<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: "md" | "lg"
    bordered?: boolean
    title: string
    subtitle?: string
    overline?: string
    level?: 1 | 2 | 3 | 4 | 5 | 6
  }>(),
  { size: "md", bordered: false, level: 1 },
)
</script>

<template>
  <div
    class="rt-page-header"
    :class="[`rt-page-header--${size}`, { 'rt-page-header--bordered': bordered }]"
  >
    <!-- La clé relance l'animation d'entrée quand l'écran change de titre. -->
    <div :key="title" class="rt-page-header__text">
      <p v-if="overline" class="rt-page-header__overline">{{ overline }}</p>
      <component :is="`h${level}`" class="rt-page-header__title">{{ title }}</component>
      <p v-if="subtitle" class="rt-page-header__subtitle">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.actions" class="rt-page-header__actions">
      <slot name="actions" />
    </div>
  </div>
</template>
