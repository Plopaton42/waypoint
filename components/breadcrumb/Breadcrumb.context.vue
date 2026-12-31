<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Breadcrumb from "./Breadcrumb.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame
    active-tab="Boutique"
    section="Boutique"
    title="Pneus voiture"
    subtitle="Le fil d'Ariane est en haut de la page."
  >
    <template #content>
      <Breadcrumb :items="[]" v-bind="bound" />
    </template>
  </MobileFrame>
</template>
