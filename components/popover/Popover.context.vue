<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { ref, type Component } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Popover from "./Popover.vue"

defineProps<{ bound: Record<string, unknown>; slots: Record<string, Component> }>()
// Le panneau est ouvert à l'arrivée, pour montrer le composant sans clic.
const open = ref(true)
</script>

<template>
  <MobileFrame active-tab="Agenda">
    <template #header>
      <div class="pop-header">
        <div>
          <span class="mobile-overline">MES ÉVÉNEMENTS</span>
          <strong>Atelier planification</strong>
        </div>
        <Popover
          v-model:open="open"
          :side="bound.side as 'top'"
          :align="bound.align as 'end'"
          aria-label="Actions sur l’événement"
        >
          <template #trigger>
            <button
              type="button"
              class="pop-header__more"
              :class="{ 'is-open': open }"
              aria-label="Plus d’actions"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button>
          </template>
          <component :is="slots.default" />
        </Popover>
      </div>
      <p>Jeudi 13 août · 14:30, Paris</p>
    </template>
    <template #content>
      <div class="mobile-section-title"><strong>Programme</strong><span>3 étapes</span></div>
      <div class="agenda-row">
        <span>14:30</span>
        <div><strong>Accueil des participants</strong><small>15 min</small></div>
      </div>
      <div class="agenda-row">
        <span>14:45</span>
        <div><strong>Atelier en sous-groupes</strong><small>45 min</small></div>
      </div>
      <div class="agenda-row">
        <span>15:30</span>
        <div><strong>Restitution</strong><small>20 min</small></div>
      </div>
    </template>
  </MobileFrame>
</template>
