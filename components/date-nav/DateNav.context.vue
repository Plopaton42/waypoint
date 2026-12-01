<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import DateNav from "./DateNav.vue"

const props = defineProps<{ bound: Record<string, unknown> }>()
const today = "2026-08-13"
const day = ref(today)
// L'étiquette du playground ne s'affiche que sur le jour de départ : elle situe la date.
const tag = computed(() => (day.value === today ? (props.bound.tag as string) : undefined))
const agenda: Record<string, [string, string, string][]> = {
  "2026-08-12": [
    ["10:00", "Contrôle technique", "Norauto Lomme"],
    ["16:15", "Pose d’attelage", "Norauto Lille–Englos"],
  ],
  "2026-08-13": [
    ["09:30", "Révision constructeur", "Norauto Lille–Englos"],
    ["11:00", "Montage de pneus", "Norauto Lomme"],
    ["14:30", "Contrôle des freins", "Norauto Lille–Englos"],
  ],
  "2026-08-14": [["08:45", "Vidange", "Norauto Lomme"]],
}
const visits = computed(() => agenda[day.value] ?? [])
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    solid-header
    section="Atelier"
    title="Mes rendez-vous"
    subtitle="Passez d’un jour à l’autre avec les flèches."
  >
    <DateNav v-bind="bound" v-model="day" :end="undefined" :tag="tag" min="2026-08-10" />
    <template #content>
      <div class="mobile-section-title">
        <strong>Ce jour</strong><span>{{ visits.length }} rendez-vous</span>
      </div>
      <div v-for="[time, title, place] in visits" :key="title" class="agenda-row">
        <span>{{ time }}</span>
        <div>
          <strong>{{ title }}</strong><small>{{ place }}</small>
        </div>
      </div>
      <p v-if="!visits.length" class="mobile-empty">Aucun rendez-vous ce jour-là.</p>
    </template>
  </MobileFrame>
</template>
