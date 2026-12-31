<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import ProductCard from "./ProductCard.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame active-tab="Boutique" section="Boutique" title="Pneus" subtitle="205/55 R16 91V">
    <template #content>
      <ProductCard title="CrossClimate 3" :amount="96.9" v-bind="bound" />
    </template>
  </MobileFrame>
</template>
