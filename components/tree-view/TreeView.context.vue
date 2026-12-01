<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import TreeView, { type TreeViewNode } from "./TreeView.vue"
import { Wireframe } from "../../apps/docs/src/demo"

defineProps<{ bound: Record<string, unknown> }>()
const file = (id: string, label: string): TreeViewNode => ({
  id,
  label,
  description: "Fichier",
  icon: Wireframe,
})
const folder = (
  id: string,
  label: string,
  count: number,
  children: TreeViewNode[],
): TreeViewNode => ({ id, label, description: `${count} éléments`, icon: Wireframe, children })
const files: TreeViewNode[] = [
  folder("roadtrip", "Roadtrip", 12, [
    folder("maquettes", "Maquettes", 5, [
      folder("ecrans", "Écrans mobiles", 3, [
        file("accueil", "Accueil"),
        file("agenda", "Agenda"),
        file("profil", "Profil"),
      ]),
      folder("composants", "Composants", 2, [
        file("boutons", "Boutons"),
        file("onglets", "Onglets"),
      ]),
    ]),
    folder("documentation", "Documentation", 4, [
      file("guide", "Guide de style"),
      file("ton", "Ton éditorial"),
    ]),
    folder("livrables", "Livrables", 3, [file("v1", "Version 1.0")]),
  ]),
]
</script>

<template>
  <MobileFrame
    active-tab="Accueil"
    solid-header
    section="Mes fichiers"
    title="Documents"
    subtitle="Parcourez vos dossiers de projet."
  >
    <template #content>
      <TreeView v-bind="bound" :items="files" aria-label="Documents" />
    </template>
  </MobileFrame>
</template>
