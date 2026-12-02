<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Checkbox from "./Checkbox.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    section="Rendez-vous"
    title="Votre rendez-vous"
    subtitle="Vidange et filtres, jeudi 10 décembre"
  >
    <template #content>
      <div class="count-list">
        <Checkbox v-bind="bound" />
        <Checkbox
          label="Garder le véhicule de courtoisie"
          description="Selon disponibilité du centre."
        />
        <Checkbox label="Recevoir la facture par e-mail" :model-value="true" />
      </div>
    </template>
  </MobileFrame>
</template>
