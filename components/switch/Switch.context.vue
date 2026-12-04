<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Switch from "./Switch.vue"

const props = defineProps<{ bound: Record<string, unknown> }>()
// Seule la première ligne est le switch du playground : les autres gardent leur propre valeur,
// sans renvoyer leurs changements au panneau.
const shared = computed(() =>
  Object.fromEntries(
    Object.entries(props.bound).filter(
      ([key]) => key !== "modelValue" && key !== "onUpdate:modelValue",
    ),
  ),
)
const settings = ref([
  { label: "Notifications", active: true },
  { label: "Mode avion", active: false },
  { label: "Localisation", active: true },
])
</script>

<template>
  <MobileFrame
    active-tab="Profil"
    section="Profil"
    title="Réglages"
    subtitle="Gérez vos préférences de l’application."
  >
    <template #content>
      <div class="mobile-section-title">
        <strong>Préférences</strong><span>{{ settings.length + 1 }} options</span>
      </div>
      <div class="settings-list">
        <div class="settings-row">
          <Switch v-bind="bound" label="Switch configuré" />
        </div>
        <div v-for="item in settings" :key="item.label" class="settings-row">
          <Switch v-bind="shared" v-model="item.active" :label="item.label" />
        </div>
      </div>
    </template>
  </MobileFrame>
</template>
