<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Switch from "./Switch.vue"

defineProps<{ bound: Record<string, unknown> }>()
const settings = ref([
  { label: "Notifications", active: true },
  { label: "Mode avion", active: false },
  { label: "Localisation", active: true },
])
</script>

<template>
  <MobileFrame active-tab="Profil">
    <template #header>
      <span class="mobile-overline">PROFIL</span>
      <strong>Réglages</strong>
      <p>Gérez vos préférences de l’application.</p>
    </template>
    <template #content>
      <div class="mobile-section-title">
        <strong>Préférences</strong><span>{{ settings.length + 1 }} options</span>
      </div>
      <div class="settings-list">
        <div class="settings-row">
          <Switch v-bind="bound" label="Switch configuré" fill label-position="start" />
        </div>
        <div v-for="item in settings" :key="item.label" class="settings-row">
          <Switch
            v-bind="bound"
            v-model="item.active"
            :label="item.label"
            fill
            label-position="start"
          />
        </div>
      </div>
    </template>
  </MobileFrame>
</template>
