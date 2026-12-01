<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Button from "./Button.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame active-tab="Agenda">
    <template #header>
      <span class="mobile-overline">RÉSERVATION</span>
      <strong>Atelier planification</strong>
      <p>Confirmez votre place pour cet événement.</p>
    </template>
    <template #content>
      <div class="mobile-section-title">
        <strong>Récapitulatif</strong><span>Étape 2 sur 3</span>
      </div>
      <div class="agenda-row">
        <span>14:30</span>
        <div><strong>Atelier planification</strong><small>Paris · 45 min</small></div>
      </div>
      <div class="agenda-row">
        <span>1 place</span>
        <div><strong>Camille Martin</strong><small>Tarif standard · Gratuit</small></div>
      </div>
      <div class="button-actions">
        <Button v-bind="bound" :label="(bound.label as string) ?? 'Label'" />
        <Button variant="ghost" :size="bound.size as 'md'" label="Retour" />
      </div>
    </template>
  </MobileFrame>
</template>
