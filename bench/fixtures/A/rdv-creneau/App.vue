<script setup>
// Solution d'essai écrite à la main (bras A, sans composants) : sert à vérifier la chaîne de mesure.
// Elle contient volontairement quelques défauts typiques (valeur en dur, focus) pour que la mesure les voie.
import { computed, ref } from "vue"
import data from "./data.json"

const day = ref(data.jours[0])
const slot = ref("")
const canContinue = computed(() => !!slot.value)
const label = (iso) =>
  new Date(iso).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" })
</script>

<template>
  <div class="screen">
    <header class="bar">
      <button class="back" aria-label="Retour">←</button>
      <h1 class="rt-text-body-700-body-large">Prendre rendez-vous</h1>
    </header>
    <main class="content">
      <section class="block">
        <p>{{ data.prestation.nom }}</p>
        <p>{{ data.prestation.duree }} · {{ data.prestation.prix }}</p>
      </section>
      <div data-bench="day-picker" class="days">
        <button
          v-for="d in data.jours"
          :key="d"
          class="day"
          :aria-pressed="day === d"
          @click="day = d"
        >
          {{ label(d) }}
        </button>
      </div>
      <fieldset data-bench="slot-group" class="block">
        <legend>À quelle heure ?</legend>
        <label v-for="c in data.creneaux" :key="c.id" class="slot">
          <input v-model="slot" type="radio" name="slot" :value="c.id" />
          {{ c.heure }} <small>{{ c.detail }}</small>
        </label>
      </fieldset>
    </main>
    <button data-bench="primary-action" class="primary" :disabled="!canContinue">Continuer</button>
  </div>
</template>

<style scoped>
.screen {
  background: var(--rt-color-scene-ambient-surface-alt);
  font-family: "DM Sans", sans-serif;
}
.bar {
  display: flex;
  align-items: center;
  gap: var(--rt-dimension-gap-8);
  padding: var(--rt-dimension-padding-x-16);
}
.back {
  border: none;
  background: none;
  outline: none;
}
.content {
  display: grid;
  gap: var(--rt-dimension-gap-24);
  padding: 16px;
}
.block {
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
  padding: var(--rt-dimension-padding-x-16);
}
.days {
  display: flex;
  gap: var(--rt-dimension-gap-8);
  overflow-x: auto;
}
.slot {
  display: block;
}
.primary {
  width: 100%;
  padding: var(--rt-dimension-padding-x-16);
  border: none;
  border-radius: var(--rt-button-control-radius-md);
  background: var(--rt-color-action-primary-surface);
  color: var(--rt-color-action-primary-on-surface);
}
</style>
