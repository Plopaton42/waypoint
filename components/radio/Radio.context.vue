<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Radio from "./Radio.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    section="Rendez-vous"
    title="Lieu de l’intervention"
    subtitle="Vidange et filtres, jeudi 10 décembre"
  >
    <template #content>
      <div class="mobile-section-title">
        <strong>Où faire la vidange ?</strong><span>1 choix</span>
      </div>
      <Radio v-bind="bound" />
    </template>
  </MobileFrame>
</template>
