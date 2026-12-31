<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. La carte entière s'ouvre : son lien reste ici sur la page. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Tag from "../tag/Tag.vue"
import Card from "./Card.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame section="Mon garage" title="Peugeot 208" subtitle="AB-123-CD, 48 200 km">
    <template #content>
      <Card v-bind="bound" href="#/card">
        <template #actions><Tag label="Confirmé" intent="success" /></template>
        <p>Prête vers 11 h 30. 89,90 € à régler au retrait.</p>
      </Card>
      <div class="mobile-section-title"><strong>Entretien passé</strong></div>
      <div class="agenda-row">
        <span>Mars</span>
        <div><strong>Deux pneus avant</strong><small>Norauto Lomme · 244,80 €</small></div>
      </div>
    </template>
  </MobileFrame>
</template>

<style>
.rt-card + .mobile-section-title {
  margin-top: 24px;
}
</style>
