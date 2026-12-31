<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Button from "../button/Button.vue"
import TextField from "./TextField.vue"

defineProps<{ bound: Record<string, unknown> }>()
// Le kilométrage se vérifie quand on quitte le champ, et l'erreur part dès qu'il est bon.
const mileage = ref("48 2OO")
const left = ref(false)
const wrong = computed(() => left.value && !/^[\d\s]+$/.test(mileage.value))
const plate = ref("")
</script>

<template>
  <MobileFrame
    section="Mon garage"
    title="Ajouter un véhicule"
    subtitle="Deux informations suffisent."
  >
    <template #content>
      <section class="question-card">
        <TextField v-bind="bound" v-model="plate" />
        <TextField
          v-model="mileage"
          :size="bound.size as 'lg'"
          label="Kilométrage"
          suffix="km"
          inputmode="numeric"
          :invalid="wrong"
          error-message="Des chiffres seulement, par exemple 48&nbsp;200."
          @blur="left = true"
        />
        <Button size="lg" label="Ajouter" />
      </section>
    </template>
  </MobileFrame>
</template>
