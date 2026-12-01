<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { h, type FunctionalComponent } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import IconButton from "./IconButton.vue"

defineProps<{ bound: Record<string, unknown> }>()
const svg =
  (path: string): FunctionalComponent =>
  (attrs) =>
    h(
      "svg",
      {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        ...attrs,
      },
      [h("path", { d: path })],
    )
const Pencil = svg("M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z")
const visits = [
  ["09:30", "Révision constructeur", "Norauto Lille–Englos"],
  ["11:00", "Montage de pneus", "Norauto Lomme"],
  ["14:30", "Contrôle des freins", "Norauto Lille–Englos"],
]
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    section="Atelier"
    title="Mes rendez-vous"
    subtitle="Chaque ligne se modifie d’un geste."
  >
    <template #content>
      <div class="mobile-section-title"><strong>À venir</strong><span>3 rendez-vous</span></div>
      <ul class="tag-list">
        <li v-for="[time, title, place] in visits" :key="title" class="tag-list__row">
          <span class="tag-list__time">{{ time }}</span>
          <span class="tag-list__text"
            ><strong>{{ title }}</strong
            ><small>{{ place }}</small></span
          >
          <IconButton v-bind="bound" :icon="Pencil" size="sm" :ariaLabel="`Modifier : ${title}`" />
        </li>
      </ul>
    </template>
  </MobileFrame>
</template>
