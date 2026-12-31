<script setup>
import { computed, ref } from "vue"
import { AppBar, Button, DayStrip, Radio } from "@plopaton42/waypoint-vue"
import data from "./data.json"

const { prestation, centre, today, jours, creneaux } = data

// La bande couvre tous les jours de la première à la dernière date ouvrable ;
// les jours absents de `jours` (fermeture) sont affichés indisponibles.
const DAY_MS = 86400000
const toTime = (iso) => Date.UTC(...iso.split("-").map((n, i) => (i === 1 ? n - 1 : +n)))
const toIso = (t) => new Date(t).toISOString().slice(0, 10)

const start = jours[0]
const count = Math.round((toTime(jours[jours.length - 1]) - toTime(start)) / DAY_MS) + 1
const dayItems = Array.from({ length: count }, (_, i) => {
  const date = toIso(toTime(start) + i * DAY_MS)
  return jours.includes(date) ? { date } : { date, disabled: true }
})

const jour = ref(jours[0])
const creneau = ref()

const slotItems = creneaux.map((c) => ({
  value: c.id,
  label: c.heure,
  description: c.detail,
}))

const selectedSlot = computed(() => creneaux.find((c) => c.id === creneau.value))

function onDayChange(value) {
  if (value !== jour.value) creneau.value = undefined
  jour.value = value
}

function goBack() {
  if (window.history.length > 1) window.history.back()
}

const confirmation = ref("")
function onContinue() {
  if (!selectedSlot.value) return
  const date = new Date(`${jour.value}T00:00:00`).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })
  confirmation.value = `Créneau retenu : ${date} à ${selectedSlot.value.heure}.`
}
</script>

<template>
  <div class="screen">
    <AppBar title="Prendre rendez-vous" heading show-back bordered @back="goBack" />

    <main class="content">
      <section class="block" aria-labelledby="recap-title">
        <h2 id="recap-title" class="block-title">{{ prestation.nom }}</h2>
        <dl class="recap">
          <div class="recap-row">
            <dt>Durée</dt>
            <dd>{{ prestation.duree }}</dd>
          </div>
          <div class="recap-row">
            <dt>Prix</dt>
            <dd class="price">{{ prestation.prix }}</dd>
          </div>
          <div class="recap-row">
            <dt>Centre</dt>
            <dd>
              {{ centre.nom }}
              <span class="address">{{ centre.adresse }}</span>
            </dd>
          </div>
        </dl>
      </section>

      <section class="block" aria-labelledby="day-title">
        <h2 id="day-title" class="block-title">Quel jour ?</h2>
        <div data-bench="day-picker" class="day-picker">
          <DayStrip
            :model-value="jour"
            :start="start"
            :count="count"
            :today="today"
            :items="dayItems"
            format="day/month"
            aria-label="Quel jour ?"
            @update:model-value="onDayChange"
          />
        </div>
      </section>

      <section class="block" aria-labelledby="slot-title">
        <h2 id="slot-title" class="block-title">À quelle heure ?</h2>
        <div data-bench="slot-group">
          <Radio
            v-model="creneau"
            :items="slotItems"
            variant="card"
            fill
            aria-label="À quelle heure ?"
          />
        </div>
      </section>
    </main>

    <footer class="footer">
      <p class="hint" aria-live="polite">
        {{ confirmation || (selectedSlot ? `${selectedSlot.heure} sélectionné` : "Choisissez un créneau pour continuer") }}
      </p>
      <Button
        data-bench="primary-action"
        class="cta"
        label="Continuer"
        size="lg"
        :disabled="!creneau"
        @click="onContinue"
      />
    </footer>
  </div>
</template>

<style scoped>
.screen {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--rt-color-scene-ambient-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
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
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
  box-shadow: var(--rt-effect-elevation-sm);
  min-width: 0;
}

.block-title {
  margin: 0;
  font: var(--rt-text-fluid-heading-sm-700-heading-04);
  color: var(--rt-color-scene-default-on-surface);
}

.recap {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-8);
}

.recap-row {
  display: flex;
  gap: var(--rt-dimension-gap-16);
  justify-content: space-between;
}

.recap dt {
  font: var(--rt-text-body-400-body-small);
  color: var(--rt-color-scene-default-on-surface-subtle);
}

.recap dd {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: end;
  font: var(--rt-text-body-700-body-small);
}

.recap .price {
  color: var(--rt-color-scene-highlight-on-surface);
}

.address {
  font: var(--rt-text-caption-400-caption-medium);
  color: var(--rt-color-scene-default-on-surface-subtle);
}

.day-picker {
  overflow-x: auto;
  min-width: 0;
}

.footer {
  position: sticky;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-8);
  padding: var(--rt-dimension-padding-y-12) var(--rt-dimension-padding-x-16) var(--rt-dimension-padding-y-16);
  background: var(--rt-color-scene-default-surface);
  border-top: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
  box-shadow: var(--rt-effect-elevation-md);
}

.hint {
  margin: 0;
  font: var(--rt-text-caption-400-caption-medium);
  color: var(--rt-color-scene-default-on-surface-subtle);
  text-align: center;
}

.cta {
  width: 100%;
}
</style>
