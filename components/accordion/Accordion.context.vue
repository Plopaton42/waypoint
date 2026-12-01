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
    slot: "reservation",
    open: true,
  },
  {
    label: "Puis-je annuler gratuitement ?",
    description: "Conditions d’annulation",
    slot: "cancellation",
    open: false,
  },
  {
    label: "Où trouver mes factures ?",
    description: "Paiement et facturation",
    slot: "invoices",
    open: false,
  },
  {
    label: "Comment contacter le support ?",
    description: "Aide et contact",
    slot: "support",
    open: false,
  },
])
</script>

<template>
  <MobileFrame active-tab="Profil">
    <template #header>
      <span class="mobile-overline">AIDE</span>
      <strong>Questions fréquentes</strong>
      <p>Trouvez rapidement une réponse.</p>
    </template>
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
          <dl v-if="item.slot === 'reservation'" class="slot-reservation">
            <div>
              <dt>Date</dt>
              <dd>Samedi 18 mai · 10:30</dd>
            </div>
            <div>
              <dt>Centre</dt>
              <dd>Norauto Lille–Englos</dd>
            </div>
          </dl>
          <div v-else-if="item.slot === 'cancellation'" class="slot-cancellation">
            <span>Annulation gratuite</span>
            <div aria-hidden="true"><i /></div>
            <small>Possible jusqu’à 24 h avant le rendez-vous</small>
          </div>
          <ul v-else-if="item.slot === 'invoices'" class="slot-invoices">
            <li>
              <span><strong>Facture 0142</strong><small>12 oct. 2024</small></span
              ><b>84,00 €</b>
            </li>
            <li>
              <span><strong>Facture 0141</strong><small>28 sept. 2024</small></span
              ><b>129,50 €</b>
            </li>
          </ul>
          <div v-else class="slot-support">
            <span aria-hidden="true" />
            <div>
              <strong>Équipe disponible</strong><small>Réponse moyenne en moins de 24 h</small>
            </div>
          </div>
        </Accordion>
      </div>
    </template>
  </MobileFrame>
</template>
