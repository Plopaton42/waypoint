<script setup lang="ts">
import { h, type Component } from "vue"
import Button from "../button/Button.vue"

withDefaults(
  defineProps<{
    bordered?: boolean
    heading?: boolean
    showBack?: boolean
    title: string
    logo?: Component
    backLabel?: string
  }>(),
  { bordered: false, heading: false, showBack: false, backLabel: "Retour" },
)
const emit = defineEmits<{ back: [] }>()

// Le chevron du retour : le fichier d'icônes n'a pas de chevron gauche importable, il est tracé ici.
const Back = () =>
  h(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    },
    [h("path", { d: "m15 18-6-6 6-6" })],
  )
</script>

<template>
  <header class="rt-app-bar" :class="{ 'rt-app-bar--bordered': bordered }">
    <div class="rt-app-bar__leading">
      <Button
        v-if="showBack"
        variant="ghost"
        size="md"
        icon-only
        :leading-icon="Back"
        :label="backLabel"
        @click="emit('back')"
      />
      <component :is="logo" v-else-if="logo" class="rt-app-bar__logo" aria-hidden="true" />
    </div>
    <!-- La clé relance l'animation d'entrée quand le titre change d'écran. -->
    <component :is="heading ? 'h1' : 'div'" :key="title" class="rt-app-bar__title">
      {{ title }}
    </component>
    <div class="rt-app-bar__actions">
      <slot name="actions" />
    </div>
  </header>
</template>
