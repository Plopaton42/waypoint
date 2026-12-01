<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import TabBar from "./TabBar.vue"

defineProps<{ bound: Record<string, unknown> }>()
const folders = [
  { value: "recus", label: "Reçus", badge: 8 },
  { value: "envoyes", label: "Envoyés", badge: 3 },
  { value: "archives", label: "Archivés", badge: 21 },
]
const messages: Record<string, [string, string][]> = {
  recus: [
    ["Camille", "Maquettes validées"],
    ["Hugo", "Planning de la semaine"],
    ["Inès", "Nouvelle version disponible"],
  ],
  envoyes: [
    ["Vous", "Re : Budget du trimestre"],
    ["Vous", "Compte rendu de réunion"],
    ["Vous", "Demande d’accès"],
  ],
  archives: [
    ["Léa", "Facture de juillet"],
    ["Marc", "Invitation séminaire"],
    ["Sofia", "Retour sur l’atelier"],
  ],
}
const selected = ref("recus")
const folder = computed(() => folders.find((item) => item.value === selected.value) ?? folders[0]!)
</script>

<template>
  <MobileFrame active-tab="Activité" solid-header>
    <template #header>
      <span class="mobile-overline">MESSAGERIE</span>
      <strong>Boîte de réception</strong>
      <p>Vous avez {{ folders[0]?.badge }} messages non lus.</p>
    </template>
    <TabBar
      v-bind="bound"
      v-model="selected"
      :items="folders"
      show-badge
      fill
      aria-label="Dossiers"
    />
    <template #content>
      <div class="mobile-section-title">
        <strong>{{ folder.label }}</strong><span>{{ folder.badge }} messages</span>
      </div>
      <div v-for="[from, title] in messages[selected]" :key="title" class="agenda-row">
        <span>{{ from }}</span>
        <div>
          <strong>{{ title }}</strong><small>Il y a 2 h</small>
        </div>
      </div>
    </template>
  </MobileFrame>
</template>
