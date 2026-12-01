<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Tag from "./Tag.vue"

defineProps<{ bound: Record<string, unknown> }>()
const visits = [
  {
    time: "09:30",
    title: "Révision constructeur",
    place: "Norauto Lille–Englos",
    label: "Confirmé",
    intent: "success",
  },
  {
    time: "11:00",
    title: "Montage de pneus",
    place: "Norauto Lomme",
    label: "En attente",
    intent: "warning",
  },
  {
    time: "14:30",
    title: "Contrôle des freins",
    place: "Norauto Lille–Englos",
    label: "Annulé",
    intent: "danger",
  },
] as const
</script>

<template>
  <MobileFrame active-tab="Agenda">
    <template #header>
      <span class="mobile-overline">MES RENDEZ-VOUS</span>
      <strong>Cette semaine</strong>
      <p>Le tag configuré est sur la première ligne.</p>
    </template>
    <template #content>
      <div class="mobile-section-title"><strong>À venir</strong><span>4 rendez-vous</span></div>
      <div class="tag-rows">
        <div class="agenda-row">
          <span>08:00</span>
          <div><strong>Vidange</strong><small>Norauto Lomme</small></div>
          <Tag v-bind="bound" :label="(bound.label as string) ?? 'Label'" />
        </div>
        <div v-for="visit in visits" :key="visit.title" class="agenda-row">
          <span>{{ visit.time }}</span>
          <div>
            <strong>{{ visit.title }}</strong><small>{{ visit.place }}</small>
          </div>
          <Tag
            :variant="bound.variant as 'soft'"
            :size="bound.size as 'xs'"
            :intent="visit.intent"
            :label="visit.label"
          />
        </div>
      </div>
    </template>
  </MobileFrame>
</template>
