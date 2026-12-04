<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Calendar from "./Calendar.vue"

const props = defineProps<{ bound: Record<string, unknown> }>()
const start = ref("2026-08-18")
const end = ref<string | undefined>(props.bound.selection === "range" ? "2026-08-21" : undefined)
const text = (value: string) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(`${value}T00:00:00Z`),
  )
const summary = computed(() =>
  props.bound.selection === "range"
    ? end.value
      ? `Du ${text(start.value)} au ${text(end.value)}`
      : "Choisissez la date de fin."
    : text(start.value),
)
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    section="Réservation"
    title="Choisir une date"
    subtitle="Norauto Lille–Englos · Révision constructeur"
  >
    <template #content>
      <div class="calendar-scene">
        <Calendar v-bind="bound" v-model="start" v-model:end="end" today="2026-08-13" />
        <p class="calendar-scene__summary">{{ summary }}</p>
      </div>
    </template>
  </MobileFrame>
</template>
