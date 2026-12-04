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
  <MobileFrame
    active-tab="Agenda"
    section="Mes rendez-vous"
    title="Cette semaine"
    subtitle="Le tag configuré est sur la première ligne."
  >
    <template #content>
      <div class="mobile-section-title"><strong>À venir</strong><span>4 rendez-vous</span></div>
      <ul class="tag-list">
        <li class="tag-list__row">
          <span class="tag-list__time">08:00</span>
          <span class="tag-list__text"><strong>Vidange</strong><small>Norauto Lomme</small></span>
          <Tag v-bind="bound" :label="(bound.label as string) ?? 'Label'" />
        </li>
        <li v-for="visit in visits" :key="visit.title" class="tag-list__row">
          <span class="tag-list__time">{{ visit.time }}</span>
          <span class="tag-list__text"
            ><strong>{{ visit.title }}</strong
            ><small>{{ visit.place }}</small></span
          >
          <Tag
            :variant="bound.variant as 'soft'"
            :size="bound.size as 'xs'"
            :intent="visit.intent"
            :label="visit.label"
          />
        </li>
      </ul>
    </template>
  </MobileFrame>
</template>
