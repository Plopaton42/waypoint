<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import TreeView, { type TreeViewNode } from "./TreeView.vue"

defineProps<{ bound: Record<string, unknown> }>()
const catalogue: TreeViewNode[] = [
  {
    id: "entretien",
    label: "Entretien",
    children: [
      { id: "revision", label: "Révision", description: "À partir de 89 €" },
      { id: "vidange", label: "Vidange", description: "À partir de 59 €" },
      { id: "freinage", label: "Freinage", description: "À partir de 79 €" },
    ],
  },
  {
    id: "pneus",
    label: "Pneus",
    children: [
      { id: "pneus-ete", label: "Pneus été" },
      { id: "pneus-hiver", label: "Pneus hiver", disabled: true },
    ],
  },
  { id: "batterie", label: "Batterie" },
]
const chosen = ref("vidange")
const names: Record<string, string> = {
  revision: "Révision",
  vidange: "Vidange",
  freinage: "Freinage",
  "pneus-ete": "Pneus été",
  "pneus-hiver": "Pneus hiver",
  batterie: "Batterie",
}
const name = computed(() => names[chosen.value] ?? "")
</script>

<template>
  <MobileFrame
    active-tab="Accueil"
    solid-header
    section="Rendez-vous"
    title="Choisir une prestation"
    :subtitle="name ? `Prestation choisie : ${name}.` : 'Aucune prestation choisie.'"
  >
    <template #content>
      <TreeView v-bind="bound" v-model="chosen" :items="catalogue" aria-label="Prestations" />
    </template>
  </MobileFrame>
</template>
