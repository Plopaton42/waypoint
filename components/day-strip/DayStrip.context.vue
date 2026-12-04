<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import DayStrip from "./DayStrip.vue"

defineProps<{ bound: Record<string, unknown> }>()
const slots: Record<string, string[]> = {
  "2026-10-12": ["09:30", "11:00", "14:30", "16:00"],
  "2026-10-13": ["08:45", "10:15"],
  "2026-10-14": [],
  "2026-10-15": ["09:00", "13:30", "17:15"],
  "2026-10-16": ["11:45"],
}
const items = Object.entries(slots).map(([date, times]) => ({
  date,
  badge: times.length,
  disabled: times.length === 0,
}))
const day = ref("2026-10-12")
const times = computed(() => slots[day.value] ?? [])
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    solid-header
    section="Réservation"
    title="Choisir un créneau"
    subtitle="Norauto Lille–Englos · Révision constructeur"
  >
    <DayStrip
      v-bind="bound"
      v-model="day"
      start="2026-10-12"
      today="2026-10-12"
      :items="items"
      aria-label="Jour du rendez-vous"
    />
    <template #content>
      <div class="mobile-section-title">
        <strong>Créneaux libres</strong><span>{{ times.length }} disponibles</span>
      </div>
      <div v-for="time in times" :key="time" class="agenda-row">
        <span>{{ time }}</span>
        <div><strong>Révision constructeur</strong><small>Environ 1 h 30</small></div>
      </div>
    </template>
  </MobileFrame>
</template>
