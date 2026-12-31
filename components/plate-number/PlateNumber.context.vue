<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import PlateNumber from "./PlateNumber.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame
    active-tab="Boutique"
    section="Boutique"
    title="Mon véhicule"
    subtitle="Peugeot 308, 1.2 PureTech."
  >
    <template #content>
      <PlateNumber label="AB-123-CD" v-bind="bound" />
    </template>
  </MobileFrame>
</template>
