<script setup lang="ts">
import { ref } from "vue"
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Tooltip from "./Tooltip.vue"

defineProps<{ bound: Record<string, unknown> }>()
// La première bulle est ouverte à l'arrivée, pour montrer le composant sans survol.
const firstOpen = ref(true)
const rows = [
  {
    name: "Visibilité",
    value: "Privé",
    tip: "Seules les personnes invitées peuvent voir l’événement.",
  },
  { name: "Rappel", value: "30 min avant", tip: "Une notification est envoyée avant le début." },
  {
    name: "Participants",
    value: "4 invités",
    tip: "Les invités reçoivent un e-mail de confirmation.",
  },
]
</script>

<template>
  <MobileFrame active-tab="Agenda">
    <template #header>
      <span class="mobile-overline">NOUVEL ÉVÉNEMENT</span>
      <strong>Atelier planification</strong>
      <p>Survolez ou touchez l’icône d’aide.</p>
    </template>
    <template #content>
      <div class="tooltip-form">
        <div v-for="(row, index) in rows" :key="row.name" class="tooltip-form__row">
          <span class="tooltip-form__name">
            {{ row.name }}
            <Tooltip
              :side="bound.side as 'bottom'"
              :align="bound.align as 'center'"
              :label="row.tip"
              :open="index === 0 && firstOpen ? true : undefined"
              @update:open="firstOpen = false"
            >
              <template #trigger>
                <button type="button" class="tooltip-form__info" :aria-label="`Aide : ${row.name}`">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                </button>
              </template>
            </Tooltip>
          </span>
          <strong>{{ row.value }}</strong>
        </div>
      </div>
    </template>
  </MobileFrame>
</template>
