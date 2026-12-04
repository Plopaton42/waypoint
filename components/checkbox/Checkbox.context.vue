<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Checkbox from "./Checkbox.vue"

const props = defineProps<{ bound: Record<string, unknown> }>()
// Seule la première case est celle du playground : les autres reprennent sa forme (taille, cadre,
// position du texte) et gardent leur propre valeur.
const shared = computed<Record<string, unknown>>(() =>
  Object.fromEntries(
    Object.entries(props.bound).filter(([key]) =>
      ["variant", "size", "labelPosition", "fill"].includes(key),
    ),
  ),
)
const options = ref([
  {
    label: "Garder un véhicule de courtoisie",
    description: "Selon disponibilité du centre.",
    on: false,
  },
  {
    label: "Recevoir la facture par e-mail",
    description: "À l’adresse de votre compte.",
    on: true,
  },
])
</script>

<template>
  <MobileFrame
    active-tab="Agenda"
    section="Rendez-vous"
    title="Options du rendez-vous"
    subtitle="Vidange et filtres, jeudi 10 décembre"
  >
    <template #content>
      <section class="question-card">
        <div class="question-card__head">
          <strong>Que souhaitez-vous en plus ?</strong>
          <span>Plusieurs choix possibles, sans supplément.</span>
        </div>
        <div class="choice-list">
          <Checkbox v-bind="bound" />
          <Checkbox
            v-for="option in options"
            :key="option.label"
            v-bind="shared"
            v-model="option.on"
            :label="option.label"
            :description="option.description"
          />
        </div>
      </section>
    </template>
  </MobileFrame>
</template>
