<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Accordion from "./Accordion.vue"

defineProps<{ bound: Record<string, unknown> }>()
const faq = ref([
  {
    label: "Comment modifier ma réservation ?",
    description: "Gestion des réservations",
    answer:
      "Rendez-vous dans « Mon agenda », ouvrez l’événement puis choisissez « Modifier ». Les changements sont pris en compte immédiatement.",
    open: true,
  },
  {
    label: "Puis-je annuler gratuitement ?",
    description: "Conditions d’annulation",
    answer: "L’annulation est gratuite jusqu’à 24 h avant le début de l’événement.",
    open: false,
  },
  {
    label: "Où trouver mes factures ?",
    description: "Paiement et facturation",
    answer: "Vos factures sont disponibles dans « Profil », rubrique « Paiements ».",
    open: false,
  },
  {
    label: "Comment contacter le support ?",
    description: "Aide et contact",
    answer:
      "Écrivez-nous depuis l’onglet « Aide ». Notre équipe vous répond généralement en moins de 24 h.",
    open: false,
  },
])
</script>

<template>
  <MobileFrame
    active-tab="Profil"
    section="Aide"
    title="Questions fréquentes"
    subtitle="Trouvez rapidement une réponse."
  >
    <template #content>
      <div class="accordion-list">
        <Accordion
          v-for="item in faq"
          :key="item.label"
          v-bind="bound"
          v-model:expanded="item.open"
          :label="item.label"
          :description="bound.description ? item.description : undefined"
        >
          {{ item.answer }}
        </Accordion>
      </div>
    </template>
  </MobileFrame>
</template>
