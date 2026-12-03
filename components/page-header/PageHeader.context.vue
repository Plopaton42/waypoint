<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import PageHeader from "./PageHeader.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame section="Mon espace">
    <template #header>
      <PageHeader v-bind="bound" :title="String(bound.title ?? '')" />
    </template>
  </MobileFrame>
</template>
