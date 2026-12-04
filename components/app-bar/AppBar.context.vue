<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { Search } from "../../apps/docs/src/ui/scene-icons"
import { ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Button from "../button/Button.vue"
import AppBar from "./AppBar.vue"

defineProps<{ bound: Record<string, unknown> }>()
// Le retour compte ses appuis : la scène montre que l'événement part bien.
const backs = ref(0)
</script>

<template>
  <MobileFrame
    title="Vidange et filtres"
    subtitle="Jeudi 10 décembre, 9 h 30, Norauto Lille–Englos"
  >
    <template #appbar>
      <AppBar v-bind="bound" :title="String(bound.title ?? '')" @back="backs++">
        <template #actions>
          <Button variant="ghost" icon-only :leading-icon="Search" label="Rechercher" />
        </template>
      </AppBar>
    </template>
    <template #content>
      <div class="mobile-section-title">
        <strong>Votre rendez-vous</strong><span>{{ backs }} retour{{ backs > 1 ? "s" : "" }}</span>
      </div>
      <div
        v-for="[time, title] in [
          ['09:30', 'Dépôt du véhicule'],
          ['10:15', 'Vidange et filtres'],
          ['11:00', 'Restitution'],
        ]"
        :key="time"
        class="agenda-row"
      >
        <span>{{ time }}</span>
        <div>
          <strong>{{ title }}</strong><small>Atelier 2</small>
        </div>
      </div>
    </template>
  </MobileFrame>
</template>
