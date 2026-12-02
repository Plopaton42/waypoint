<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Badge from "./Badge.vue"

defineProps<{ bound: Record<string, unknown> }>()
const entries = [
  { label: "Devis en attente", hint: "À relancer cette semaine", count: 12, intent: "default" },
  { label: "Bons en retard", hint: "Créneau dépassé", count: 2, intent: "danger" },
  { label: "Bons terminés", hint: "Aujourd'hui", count: 128, intent: "success" },
] as const
</script>

<template>
  <MobileFrame
    active-tab="Activité"
    section="Atelier"
    title="À traiter"
    subtitle="Ce qui attend une action de votre part."
  >
    <template #content>
      <div class="count-list">
        <div class="count-row">
          <div><strong>Bons à affecter</strong><small>Sans technicien</small></div>
          <Badge v-bind="bound" :count="(bound.count as number) ?? 4" />
        </div>
        <div v-for="entry in entries" :key="entry.label" class="count-row">
          <div>
            <strong>{{ entry.label }}</strong><small>{{ entry.hint }}</small>
          </div>
          <Badge
            :variant="bound.variant as 'soft'"
            :size="bound.size as 'md'"
            :intent="entry.intent"
            :count="entry.count"
          />
        </div>
      </div>
    </template>
  </MobileFrame>
</template>
