<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref, watch, type Component } from "vue"
import {
  CalendarDays,
  Car,
  CircleHelp,
  FileText,
  Gauge,
  LogOut,
  UserRound,
  Wrench,
} from "../../apps/docs/src/ui/scene-icons"
import Button from "../button/Button.vue"
import Tag from "../tag/Tag.vue"
import Sidebar from "./Sidebar.vue"

const props = defineProps<{ bound: Record<string, unknown>; slots: Record<string, Component> }>()
const page = ref("2")
const collapsed = ref(false)
watch(
  () => props.bound.modelValue,
  (value) => (page.value = String(value || "2")),
  { immediate: true },
)
watch(
  () => props.bound.collapsed,
  (value) => (collapsed.value = Boolean(value)),
  { immediate: true },
)
const items = [
  { value: "1", label: "Vue d'ensemble", icon: Gauge, category: "Atelier" },
  { value: "2", label: "Planning", icon: CalendarDays, category: "Atelier" },
  {
    value: "3",
    label: "Véhicules",
    icon: Car,
    category: "Atelier",
    children: [
      { value: "3.1", label: "Au centre" },
      { value: "3.2", label: "À restituer" },
      { value: "3.3", label: "Historique" },
    ],
  },
  { value: "4", label: "Devis", icon: FileText, category: "Centre" },
  { value: "5", label: "Pièces", icon: Wrench, category: "Centre" },
]
const footer = [
  { value: "account", label: "Mélanie Dupuis", description: "Cheffe de centre", icon: UserRound },
  { value: "help", label: "Aide et support", icon: CircleHelp },
  { value: "logout", label: "Déconnexion", icon: LogOut, destructive: true },
]
const titles = [...items, ...items.flatMap((item) => item.children ?? [])]
type Row = [
  time: string,
  title: string,
  detail: string,
  plate: string,
  status: string,
  intent: "default" | "info" | "success" | "warning",
]
const day: Row[] = [
  ["08:30", "Vidange et filtres", "Clio V", "AB-123-CD", "En cours", "info"],
  ["09:15", "Plaquettes avant", "Peugeot 308", "EF-456-GH", "Prêt", "success"],
  ["10:00", "Quatre pneus hiver", "Kangoo", "JK-789-LM", "Attend une pièce", "warning"],
  ["11:15", "Batterie", "C3", "NP-012-QR", "En cours", "info"],
  ["13:30", "Géométrie", "Golf 7", "ST-345-UV", "À venir", "default"],
  ["14:15", "Révision", "Duster", "WX-678-YZ", "À venir", "default"],
  ["15:30", "Climatisation", "Yaris", "BC-901-DE", "À venir", "default"],
]
// Chaque page a son contenu : la navigation se juge en changeant de page.
const pages: Record<string, { action: string; rows: Row[] }> = {
  "1": { action: "Voir la semaine", rows: day.slice(0, 5) },
  "2": { action: "Nouveau rendez-vous", rows: day },
  "3.1": { action: "Ajouter un véhicule", rows: day.slice(0, 4) },
  "3.2": {
    action: "Prévenir les clients",
    rows: [
      ["09:15", "Plaquettes avant", "Peugeot 308", "EF-456-GH", "Prêt", "success"],
      ["10:45", "Deux pneus arrière", "Mégane", "FG-234-HJ", "Prêt", "success"],
      ["11:30", "Essuie-glaces", "Fiat 500", "KL-567-MN", "Prêt", "success"],
      ["12:00", "Contrôle des freins", "Tiguan", "PQ-890-RS", "Client prévenu", "info"],
      ["12:15", "Vidange", "Zoé", "TV-123-WX", "Client prévenu", "info"],
    ],
  },
  "3.3": {
    action: "Exporter",
    rows: [
      ["17:40", "Vidange", "Captur", "YZ-456-AB", "Restitué", "default"],
      ["17:10", "Quatre pneus été", "Polo", "CD-789-EF", "Restitué", "default"],
      ["16:30", "Amortisseurs", "Berlingo", "GH-012-JK", "Restitué", "default"],
      ["15:50", "Batterie", "Twingo", "LM-345-NP", "Restitué", "default"],
      ["14:20", "Plaquettes arrière", "Scénic", "QR-678-ST", "Restitué", "default"],
      ["11:05", "Climatisation", "Qashqai", "UV-901-WX", "Restitué", "default"],
    ],
  },
  "4": {
    action: "Nouveau devis",
    rows: [
      ["320 €", "Quatre pneus hiver", "Kangoo", "JK-789-LM", "Accepté", "success"],
      ["185 €", "Plaquettes et disques", "Peugeot 308", "EF-456-GH", "Accepté", "success"],
      ["96 €", "Batterie", "C3", "NP-012-QR", "Envoyé", "info"],
      ["240 €", "Révision", "Duster", "WX-678-YZ", "Envoyé", "info"],
      ["78 €", "Climatisation", "Yaris", "BC-901-DE", "À relancer", "warning"],
    ],
  },
  "5": {
    action: "Commander",
    rows: [
      ["4", "Pneu hiver 195/65 R15", "Kangoo", "JK-789-LM", "Commandé", "warning"],
      ["1", "Batterie 60 Ah", "C3", "NP-012-QR", "En stock", "success"],
      ["2", "Disque de frein avant", "Peugeot 308", "EF-456-GH", "En stock", "success"],
      ["1", "Filtre à huile", "Clio V", "AB-123-CD", "En stock", "success"],
      ["1", "Filtre d'habitacle", "Yaris", "BC-901-DE", "En stock", "success"],
    ],
  },
}
const current = computed(() => pages[page.value] ?? pages["2"]!)
</script>

<template>
  <div class="sidebar-scene">
    <Sidebar
      v-model="page"
      v-model:collapsed="collapsed"
      :collapsible="bound.collapsible as boolean"
      :show-categories="bound.showCategories as boolean"
      title="Villeneuve-d'Ascq"
      :items="items"
      :footer-items="footer"
    >
      <template v-if="slots.logo" #logo><component :is="slots.logo" /></template>
    </Sidebar>
    <div class="sidebar-scene__page">
      <header>
        <h2>{{ titles.find((item) => item.value === page)?.label }}</h2>
        <Button size="sm" :label="current.action" />
      </header>
      <ul>
        <li v-for="[lead, title, detail, plate, status, intent] in current.rows" :key="plate">
          <span class="sidebar-scene__lead">{{ lead }}</span>
          <div>
            <strong>{{ title }}</strong><small>{{ detail }}</small>
          </div>
          <span class="sidebar-scene__plate">{{ plate }}</span>
          <span class="sidebar-scene__status"
            ><Tag :intent="intent" size="sm" :label="status"
          /></span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.sidebar-scene {
  display: flex;
  width: 100%;
  min-width: 720px;
  height: 720px;
  overflow: hidden;
  border: 1px solid var(--rt-color-scene-ambient-border-subtle);
  border-radius: 16px;
  background: var(--rt-color-scene-default-surface);
  color: var(--rt-color-scene-default-on-surface);
  text-align: start;
}
.sidebar-scene__page {
  flex: 1;
  min-width: 0;
}
/* La barre de titre a la hauteur de l'en-tête de la sidebar : un seul filet traverse l'écran. */
.sidebar-scene header {
  display: flex;
  box-sizing: border-box;
  align-items: center;
  justify-content: space-between;
  height: 57px;
  padding: 0 24px 0 32px;
  border-bottom: 1px solid var(--rt-color-scene-ambient-border-subtle);
}
.sidebar-scene h2 {
  margin: 0;
  font: var(--rt-text-body-700-body-large);
}
.sidebar-scene small,
.sidebar-scene__lead {
  color: var(--rt-color-scene-default-on-surface-subtle);
  font: var(--rt-text-body-400-body-small);
}
.sidebar-scene__lead {
  width: 44px;
}
.sidebar-scene__plate {
  padding: 2px 8px;
  border: 1px solid var(--rt-color-scene-ambient-border-subtle);
  border-radius: 6px;
  font: var(--rt-text-body-400-body-small);
}
.sidebar-scene__status {
  display: flex;
  justify-content: flex-end;
  width: 120px;
}
.sidebar-scene__page ul {
  margin: 0;
  padding: 0 24px 0 32px;
  list-style: none;
}
.sidebar-scene__page li {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 88px;
}
.sidebar-scene__page li + li {
  border-top: 1px solid var(--rt-color-scene-ambient-border-subtle);
}
.sidebar-scene__page li div {
  display: grid;
  flex: 1;
  gap: 2px;
  min-width: 0;
  font: var(--rt-text-body-700-body-small);
}
</style>
