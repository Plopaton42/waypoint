<script setup>
// Solution d'essai écrite à la main, sans Roadtrip : sert à vérifier les contrôles du test des retours.
import { computed, ref } from "vue"
import data from "./data.json"

const day = ref(data.jours[0])
const slot = ref("")
const period = ref("all")
const panel = ref(null)
const slots = computed(() =>
  data.creneaux.filter((c) => period.value === "all" || c.id < "1200" === (period.value === "am")),
)
const heure = computed(() => data.creneaux.find((c) => c.id === slot.value)?.heure)
</script>

<template>
  <main>
    <h1>Prendre rendez-vous</h1>
    <fieldset data-bench="day-picker">
      <legend>Quel jour ?</legend>
      <label v-for="d in data.jours" :key="d"
        ><input v-model="day" type="radio" name="day" :value="d" />{{ d }}</label
      >
    </fieldset>
    <fieldset data-bench="slot-group">
      <legend>À quelle heure ?</legend>
      <fieldset data-bench="period">
        <legend>Période</legend>
        <label
          ><input v-model="period" type="radio" name="period" value="all" />Toute la journée</label
        >
        <label><input v-model="period" type="radio" name="period" value="am" />Matin</label>
        <label><input v-model="period" type="radio" name="period" value="pm" />Après-midi</label>
      </fieldset>
      <label v-for="c in slots" :key="c.id">
        <input v-model="slot" type="radio" name="slot" :value="c.id" :disabled="c.id === '1000'" />
        {{ c.heure }} {{ c.id === "1000" ? "Complet" : c.detail }}
      </label>
    </fieldset>
    <button type="button" data-bench="primary-action" :disabled="!slot" @click="panel.showModal()">
      Continuer
    </button>
    <dialog ref="panel" aria-label="Votre rendez-vous">
      <p>{{ day }}, {{ heure }}</p>
      <button type="button" @click="panel.close()">Confirmer</button>
    </dialog>
  </main>
</template>

<style scoped>
label {
  display: block;
  padding: 8px;
}
:focus-visible {
  outline: 3px solid #0a4a9e;
}
</style>
