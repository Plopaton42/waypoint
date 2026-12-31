<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import Button from "../button/Button.vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Alert from "./Alert.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame
    section="Atelier"
    title="Cet après-midi"
    subtitle="Cinq ponts, une voiture en attente."
  >
    <template #content>
      <Alert v-bind="bound">
        <template #actions
          ><Button size="sm" variant="outlined" label="Placer au pont&nbsp;3"
        /></template>
      </Alert>
      <div class="mobile-section-title"><strong>Pont 2</strong><span>2 voitures</span></div>
      <div class="agenda-row">
        <span>13:00</span>
        <div><strong>Renault Clio</strong><small>4 pneus · Inès</small></div>
      </div>
      <div class="agenda-row">
        <span>14:15</span>
        <div><strong>Dacia Sandero</strong><small>Freins · Karim</small></div>
      </div>
    </template>
  </MobileFrame>
</template>

<style>
.rt-alert + .mobile-section-title {
  margin-top: 24px;
}
</style>
