<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { ref, type Component } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Button from "../button/Button.vue"
import Drawer from "./Drawer.vue"

defineProps<{ bound: Record<string, unknown>; slots: Record<string, Component> }>()
// Le tiroir est ouvert à l'arrivée, pour montrer le composant sans clic.
const open = ref(true)
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    section="Atelier"
    title="Bons de travaux"
    subtitle="12 bons à traiter aujourd'hui"
  >
    <template #content>
      <div class="filter-bar">
        <Button label="Trier" variant="outlined" size="sm" @click="open = true" />
      </div>
      <div class="agenda-row">
        <span>08:30</span>
        <div><strong>Vidange et filtres</strong><small>Clio V · AB-123-CD</small></div>
      </div>
      <div class="agenda-row">
        <span>09:15</span>
        <div><strong>Plaquettes avant</strong><small>308 · EF-456-GH</small></div>
      </div>
      <div class="agenda-row">
        <span>10:00</span>
        <div><strong>Pneus hiver</strong><small>Kangoo · JK-789-LM</small></div>
      </div>
      <Drawer
        v-model:open="open"
        :side="bound.side as 'bottom'"
        :show-handle="bound.showHandle as boolean"
        :show-back="bound.showBack as boolean"
        :show-close="bound.showClose as boolean"
        :title="bound.title as string"
        :description="bound.description as string"
      >
        <component :is="slots.default" />
        <template v-if="slots.footer" #footer><component :is="slots.footer" /></template>
      </Drawer>
    </template>
  </MobileFrame>
</template>
