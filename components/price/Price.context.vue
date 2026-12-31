<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Price from "./Price.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame
    active-tab="Boutique"
    section="Boutique"
    title="CrossClimate 3"
    subtitle="Pneu 4 saisons, 205/55 R16."
  >
    <template #content>
      <Price :amount="96.9" v-bind="bound" />
    </template>
  </MobileFrame>
</template>
