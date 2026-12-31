<script setup>
import { computed, ref } from "vue"
import { AppBar, DayStrip, Radio, Button } from "@plopaton42/waypoint-vue"
import data from "./data.json"

const { today, prestation, centre, jours, creneaux } = data

// La bande montre des jours consécutifs : les jours absents de `jours` sont indisponibles.
function addDays(iso, n) {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
const start = jours[0]
const last = jours[jours.length - 1]
const range = []
for (let d = start; d <= last; d = addDays(d, 1)) range.push(d)
const dayItems = range.map((date) => ({ date, disabled: !jours.includes(date) }))

const jour = ref(jours[0])
const creneau = ref("")

const slotItems = computed(() =>
  creneaux.map((c) => ({ value: c.id, label: c.heure, description: c.detail }))
)

function onBack() {
  window.history.back()
}

function onContinue() {
  // Étape suivante du parcours : hors du périmètre de cet écran.
}
</script>

<template>
  <div class="screen">
    <AppBar title="Prendre rendez-vous" show-back heading bordered @back="onBack" />

    <main class="content">
      <section class="block recap" aria-labelledby="recap-title">
        <p class="rt-text-caption-500-caption-medium recap__eyebrow">Votre prestation</p>
        <h2 id="recap-title" class="rt-text-fluid-sub-heading-sm-700-sub-heading-small recap__name">
          {{ prestation.nom }}
        </h2>
        <p class="rt-text-body-400-body-small recap__meta">
          <span>{{ prestation.duree }}</span>
          <span aria-hidden="true">·</span>
          <span class="rt-text-body-700-body-small">{{ prestation.prix }}</span>
        </p>
        <p class="rt-text-body-500-body-small recap__centre">{{ centre.nom }}</p>
        <p class="rt-text-body-400-body-small recap__address">{{ centre.adresse }}</p>
      </section>

      <section class="field" aria-labelledby="day-title">
        <h2 id="day-title" class="rt-text-fluid-sub-heading-sm-700-sub-heading-small field__label">
          Quel jour ?
        </h2>
        <div class="block block--tight">
          <DayStrip
            v-model="jour"
            data-bench="day-picker"
            :start="start"
            :count="range.length"
            :today="today"
            :items="dayItems"
            format="day/month"
            aria-label="Quel jour ?"
          />
        </div>
      </section>

      <section class="field" aria-labelledby="slot-title">
        <h2 id="slot-title" class="rt-text-fluid-sub-heading-sm-700-sub-heading-small field__label">
          À quelle heure ?
        </h2>
        <Radio
          v-model="creneau"
          data-bench="slot-group"
          :items="slotItems"
          variant="card"
          fill
          aria-label="À quelle heure ?"
        />
      </section>
    </main>

    <footer class="actions">
      <Button
        class="actions__primary"
        data-bench="primary-action"
        label="Continuer"
        variant="primary"
        size="lg"
        :disabled="!creneau"
        @click="onContinue"
      />
    </footer>
  </div>
</template>

<style scoped>
.screen {
  min-height: 100vh;
  background: var(--rt-color-scene-ambient-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
}

.content {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-24);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-16)
    var(--rt-dimension-padding-y-128);
}

.block {
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
  box-shadow: var(--rt-effect-elevation-sm);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-16);
}

.block--tight {
  padding: var(--rt-dimension-padding-y-8) var(--rt-dimension-padding-x-8);
  overflow-x: auto;
}

.recap {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-4);
}

.recap p,
.recap h2,
.field__label {
  margin: var(--rt-dimension-gap-0);
}

.recap__eyebrow {
  color: var(--rt-color-scene-default-on-surface-subtle);
}

.recap__meta {
  display: flex;
  gap: var(--rt-dimension-gap-8);
  color: var(--rt-color-scene-default-on-surface);
}

.recap__centre {
  margin-top: var(--rt-dimension-gap-8) !important;
}

.recap__address {
  color: var(--rt-color-scene-default-on-surface-subtle);
}

.field {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-8);
}

.actions {
  position: fixed;
  left: var(--rt-dimension-gap-0);
  right: var(--rt-dimension-gap-0);
  bottom: var(--rt-dimension-gap-0);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-16);
  background: var(--rt-color-scene-default-surface);
  border-top: var(--rt-dimension-gap-2) solid var(--rt-color-scene-default-border-subtle);
  box-shadow: var(--rt-effect-elevation-lg);
}

.actions__primary {
  width: 100%;
}
</style>
