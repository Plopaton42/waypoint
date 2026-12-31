<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { ref, watch, type Component } from "vue"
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
const rows = [
  ["08:30", "Vidange et filtres", "Clio V · AB-123-CD", "En cours", "info"],
  ["09:15", "Plaquettes avant", "308 · EF-456-GH", "Prêt", "success"],
  ["10:00", "Quatre pneus hiver", "Kangoo · JK-789-LM", "Attend une pièce", "warning"],
] as const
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
      <h2>{{ titles.find((item) => item.value === page)?.label }}</h2>
      <p>Jeudi 10 décembre, trois véhicules ce matin</p>
      <ul>
        <li v-for="[time, work, car, status, intent] in rows" :key="time">
          <time>{{ time }}</time>
          <div>
            <strong>{{ work }}</strong><small>{{ car }}</small>
          </div>
          <Tag :intent="intent" :label="status" />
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
  background: var(--rt-color-scene-ambient-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
  text-align: start;
}
.sidebar-scene__page {
  flex: 1;
  min-width: 0;
  padding: 24px 32px;
}
.sidebar-scene h2 {
  margin: 0 0 4px;
  font: var(--rt-text-body-700-body-large);
}
.sidebar-scene p,
.sidebar-scene small,
.sidebar-scene time {
  margin: 0;
  color: var(--rt-color-scene-default-on-surface-subtle);
  font: var(--rt-text-body-400-body-small);
}
.sidebar-scene time {
  width: 40px;
}
.sidebar-scene__page ul {
  margin: 24px 0 0;
  padding: 0;
  border-radius: 12px;
  background: var(--rt-color-scene-default-surface);
  list-style: none;
}
.sidebar-scene__page li {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
}
.sidebar-scene__page li + li {
  border-top: 1px solid var(--rt-color-scene-ambient-border-subtle);
}
.sidebar-scene__page li div {
  display: grid;
  flex: 1;
  gap: 2px;
  font: var(--rt-text-body-700-body-small);
}
</style>
