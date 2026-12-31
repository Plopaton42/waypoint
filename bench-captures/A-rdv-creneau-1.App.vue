<script setup>
import { computed, ref } from "vue"
import data from "./data.json"
import AppBar from "./components/AppBar.vue"
import DayStrip from "./components/DayStrip.vue"
import RadioGroup from "./components/RadioGroup.vue"
import RtButton from "./components/RtButton.vue"

const { prestation, centre, jours, creneaux, today } = data

// La bande avance jour par jour : les jours sans ouverture (absents de `jours`) restent visibles mais grisés.
const DAY_MS = 86400000
const toMs = (iso) => Date.parse(`${iso}T00:00:00Z`)
const start = jours[0]
const count = Math.round((toMs(jours[jours.length - 1]) - toMs(start)) / DAY_MS) + 1
const dayItems = Array.from({ length: count }, (_, i) => {
  const iso = new Date(toMs(start) + i * DAY_MS).toISOString().slice(0, 10)
  return { date: iso, disabled: !jours.includes(iso) }
}).filter((d) => d.disabled)

const jour = ref(jours[0])
const creneau = ref("")

const slotItems = creneaux.map((c) => ({ value: c.id, label: c.heure, description: c.detail }))
const canContinue = computed(() => !!creneau.value)

function goBack() {
  window.history.back()
}
function onContinue() {
  if (!canContinue.value) return
}
</script>

<template>
  <div class="screen">
    <AppBar title="Prendre rendez-vous" show-back heading bordered @back="goBack" />

    <main class="content">
      <section class="block" aria-labelledby="recap-title">
        <h2 id="recap-title" class="block__overline">Votre prestation</h2>
        <p class="recap__name">{{ prestation.nom }}</p>
        <p class="recap__meta">
          <span>{{ prestation.duree }}</span>
          <span aria-hidden="true">·</span>
          <span class="recap__price">{{ prestation.prix }}</span>
        </p>
        <div class="recap__centre">
          <p class="recap__centre-name">{{ centre.nom }}</p>
          <p class="recap__centre-address">{{ centre.adresse }}</p>
        </div>
      </section>

      <section class="block" aria-labelledby="day-title">
        <h2 id="day-title" class="block__title">Quel jour ?</h2>
        <DayStrip
          v-model="jour"
          data-bench="day-picker"
          :start="start"
          :count="count"
          :today="today"
          :items="dayItems"
          aria-label="Quel jour ?"
        />
      </section>

      <section class="block" aria-labelledby="slot-title">
        <h2 id="slot-title" class="block__title">À quelle heure ?</h2>
        <RadioGroup
          v-model="creneau"
          data-bench="slot-group"
          aria-labelledby="slot-title"
          aria-label="À quelle heure ?"
          :items="slotItems"
          variant="card"
          fill
        />
      </section>
    </main>

    <footer class="footer">
      <p v-if="!canContinue" id="continue-hint" class="footer__hint">Choisissez un créneau pour continuer.</p>
      <RtButton
        data-bench="primary-action"
        class="footer__action"
        label="Continuer"
        variant="primary"
        size="lg"
        :disabled="!canContinue"
        :aria-describedby="canContinue ? undefined : 'continue-hint'"
        @click="onContinue"
      />
    </footer>
  </div>
</template>

<style>
html,
body {
  margin: 0;
  background: var(--rt-color-scene-default-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
  font: var(--rt-text-body-400-body-medium);
}
*,
*::before,
*::after {
  box-sizing: border-box;
}
</style>

<style scoped>
.screen {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--rt-color-scene-default-surface-alt);
}
.screen > header {
  position: sticky;
  top: 0;
  z-index: 1;
}
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-24);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-16);
}
.block {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-8);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-16);
  border-radius: var(--rt-dimension-radius-16);
  background: var(--rt-color-scene-default-surface);
  box-shadow: var(--rt-effect-elevation-sm);
}
.block p,
.block h2 {
  margin: 0;
}
.block__overline {
  font: var(--rt-text-caption-500-caption-medium);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.block__title {
  font: var(--rt-text-fluid-sub-heading-sm-700-sub-heading-medium);
}
.recap__name {
  font: var(--rt-text-body-700-body-medium);
}
.recap__meta {
  display: flex;
  gap: var(--rt-dimension-gap-8);
  font: var(--rt-text-body-400-body-small);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.recap__price {
  font: var(--rt-text-body-700-body-small);
  color: var(--rt-color-scene-default-on-surface);
}
.recap__centre {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-2);
  padding-top: var(--rt-dimension-padding-y-8);
  border-top: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
}
.recap__centre-name {
  font: var(--rt-text-body-500-body-small);
}
.recap__centre-address {
  font: var(--rt-text-body-400-body-small);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.footer {
  position: sticky;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-8);
  padding: var(--rt-dimension-padding-y-12) var(--rt-dimension-padding-x-16)
    calc(var(--rt-dimension-padding-y-12) + env(safe-area-inset-bottom));
  background: var(--rt-color-scene-default-surface);
  border-top: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
  box-shadow: var(--rt-effect-elevation-md);
}
.footer__hint {
  margin: 0;
  font: var(--rt-text-body-400-body-small);
  color: var(--rt-color-scene-default-on-surface-subtle);
  text-align: center;
}
.footer__action {
  inline-size: 100%;
}
</style>
