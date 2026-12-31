<script setup>
import { ref, computed } from "vue"
import data from "./data.json"

const { prestation, centre, jours, creneaux, today } = data

function parse(iso) {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(y, m - 1, d)
}
const fmtWeekday = new Intl.DateTimeFormat("fr-FR", { weekday: "short" })
const fmtMonth = new Intl.DateTimeFormat("fr-FR", { month: "short" })
const fmtLong = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" })

const days = jours.map((iso) => {
  const d = parse(iso)
  return {
    iso,
    weekday: iso === today ? "Auj." : fmtWeekday.format(d).replace(".", ""),
    day: d.getDate(),
    month: fmtMonth.format(d).replace(".", ""),
    long: (iso === today ? "Aujourd'hui, " : "") + fmtLong.format(d),
  }
})

const selectedDay = ref(jours[0])
const selectedSlot = ref(null)

const selectedDayLabel = computed(() => days.find((d) => d.iso === selectedDay.value)?.long ?? "")
const selectedSlotLabel = computed(() => creneaux.find((c) => c.id === selectedSlot.value)?.heure ?? "")

function onDayChange() {
  selectedSlot.value = null
}

function goBack() {
  history.back()
}

const confirmed = ref(false)
function onContinue() {
  if (!selectedSlot.value) return
  confirmed.value = true
}
</script>

<template>
  <div class="screen">
    <header class="topbar">
      <button type="button" class="icon-btn" aria-label="Retour" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <h1 class="topbar__title">Prendre rendez-vous</h1>
    </header>

    <main class="content">
      <section class="card summary" aria-labelledby="summary-title">
        <p class="caption">Votre prestation</p>
        <h2 id="summary-title" class="summary__name">{{ prestation.nom }}</h2>
        <dl class="summary__meta">
          <div>
            <dt class="sr-only">Durée</dt>
            <dd class="chip">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2" /><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
              {{ prestation.duree }}
            </dd>
          </div>
          <div>
            <dt class="sr-only">Prix</dt>
            <dd class="summary__price">{{ prestation.prix }}</dd>
          </div>
        </dl>
        <div class="summary__centre">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2" /></svg>
          <div>
            <p class="body-strong">{{ centre.nom }}</p>
            <p class="body-muted">{{ centre.adresse }}</p>
          </div>
        </div>
      </section>

      <fieldset class="card block" data-bench="day-picker">
        <legend class="block__title">Quel jour ?</legend>
        <div class="days" role="presentation">
          <label v-for="d in days" :key="d.iso" class="day" :class="{ 'is-selected': selectedDay === d.iso }">
            <input
              v-model="selectedDay"
              class="sr-only"
              type="radio"
              name="jour"
              :value="d.iso"
              :aria-label="d.long"
              @change="onDayChange"
            />
            <span class="day__weekday" aria-hidden="true">{{ d.weekday }}</span>
            <span class="day__num" aria-hidden="true">{{ d.day }}</span>
            <span class="day__month" aria-hidden="true">{{ d.month }}</span>
          </label>
        </div>
      </fieldset>

      <fieldset class="card block" data-bench="slot-group">
        <legend class="block__title">À quelle heure ?</legend>
        <p class="body-muted block__hint">{{ selectedDayLabel }}</p>
        <div class="slots">
          <label v-for="c in creneaux" :key="c.id" class="slot" :class="{ 'is-selected': selectedSlot === c.id }">
            <input v-model="selectedSlot" class="slot__input" type="radio" name="creneau" :value="c.id" />
            <span class="slot__radio" aria-hidden="true"></span>
            <span class="slot__text">
              <span class="slot__hour">{{ c.heure }}</span>
              <span class="slot__detail">{{ c.detail }}</span>
            </span>
          </label>
        </div>
      </fieldset>
    </main>

    <footer class="actionbar">
      <p class="actionbar__recap" aria-live="polite">
        <template v-if="confirmed">Créneau retenu : {{ selectedDayLabel }} à {{ selectedSlotLabel }}</template>
        <template v-else-if="selectedSlot">{{ selectedDayLabel }} à {{ selectedSlotLabel }}</template>
        <template v-else>Choisissez un créneau pour continuer</template>
      </p>
      <button
        type="button"
        class="btn-primary"
        data-bench="primary-action"
        :disabled="!selectedSlot"
        @click="onContinue"
      >
        Continuer
      </button>
    </footer>
  </div>
</template>

<style>
:root {
  --c-bg: #f2f4f8;
  --c-surface: #ffffff;
  --c-text: #14213d;
  --c-muted: #5a6478;
  --c-border: #d7dce5;
  --c-primary: #0047ba;
  --c-primary-dark: #00358c;
  --c-primary-soft: #e6eefb;
  --c-accent: #e2001a;
  --c-disabled-bg: #c9cfda;
  --c-disabled-text: #5a6478;
  --c-focus: #ffb400;

  --fs-title: 20px;
  --fs-heading: 18px;
  --fs-body: 16px;
  --fs-small: 14px;
  --fs-caption: 12px;

  --sp-1: 4px;
  --sp-2: 8px;
  --sp-3: 12px;
  --sp-4: 16px;
  --sp-6: 24px;

  --radius: 16px;
  --radius-sm: 12px;
}
*,
*::before,
*::after {
  box-sizing: border-box;
}
html,
body {
  margin: 0;
  background: var(--c-bg);
  color: var(--c-text);
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: var(--fs-body);
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
}
p,
h1,
h2,
dl,
dd {
  margin: 0;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
:focus-visible {
  outline: 3px solid var(--c-focus);
  outline-offset: 2px;
}
</style>

<style scoped>
.screen {
  min-height: 100vh;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  background: var(--c-bg);
}

/* En-tête */
.topbar {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  height: 56px;
  padding: 0 var(--sp-2);
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
}
.topbar__title {
  font-size: var(--fs-heading);
  font-weight: 700;
}
.icon-btn {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--c-text);
  cursor: pointer;
}
.icon-btn:hover {
  background: var(--c-bg);
}

/* Contenu */
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
  padding: var(--sp-4) var(--sp-4) 160px;
}
.card {
  background: var(--c-surface);
  border-radius: var(--radius);
  padding: var(--sp-4);
  box-shadow: 0 1px 2px rgba(20, 33, 61, 0.06);
}
.caption {
  font-size: var(--fs-caption);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--c-muted);
}
.body-strong {
  font-size: var(--fs-small);
  font-weight: 600;
}
.body-muted {
  font-size: var(--fs-small);
  color: var(--c-muted);
}

/* Récap prestation */
.summary__name {
  margin-top: var(--sp-2);
  font-size: var(--fs-heading);
  font-weight: 700;
  line-height: 1.3;
}
.summary__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--sp-3);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  padding: var(--sp-1) var(--sp-3);
  border-radius: 999px;
  background: var(--c-bg);
  font-size: var(--fs-small);
  font-weight: 500;
}
.summary__price {
  font-size: var(--fs-heading);
  font-weight: 700;
  color: var(--c-primary);
}
.summary__centre {
  display: flex;
  gap: var(--sp-2);
  margin-top: var(--sp-4);
  padding-top: var(--sp-4);
  border-top: 1px solid var(--c-border);
  color: var(--c-muted);
}
.summary__centre svg {
  flex: none;
  margin-top: 1px;
}
.summary__centre .body-strong {
  color: var(--c-text);
}

/* Blocs de choix */
.block {
  border: 0;
  margin: 0;
  min-width: 0;
}
.block__title {
  float: left;
  width: 100%;
  padding: 0;
  font-size: var(--fs-heading);
  font-weight: 700;
}
.block__title + * {
  clear: both;
  padding-top: var(--sp-2);
}
.block__hint::first-letter {
  text-transform: uppercase;
}

/* Jours */
.days {
  display: flex;
  gap: var(--sp-2);
  overflow-x: auto;
  margin: 0 calc(-1 * var(--sp-4));
  padding: var(--sp-2) var(--sp-4) var(--sp-1);
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}
.days::-webkit-scrollbar {
  display: none;
}
.day {
  flex: none;
  width: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: var(--sp-2) 0;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-sm);
  background: var(--c-surface);
  cursor: pointer;
  scroll-snap-align: start;
  transition: background 0.15s, border-color 0.15s;
}
.day:hover {
  border-color: var(--c-primary);
}
.day__weekday,
.day__month {
  font-size: var(--fs-caption);
  color: var(--c-muted);
  text-transform: capitalize;
}
.day__num {
  font-size: var(--fs-title);
  font-weight: 700;
  line-height: 1.2;
}
.day.is-selected {
  background: var(--c-primary);
  border-color: var(--c-primary);
  color: #fff;
}
.day.is-selected .day__weekday,
.day.is-selected .day__month {
  color: #fff;
}
.day:has(input:focus-visible) {
  outline: 3px solid var(--c-focus);
  outline-offset: 2px;
}

/* Créneaux */
.slots {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}
.block__hint + .slots {
  margin-top: var(--sp-3);
}
.slot {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-height: 64px;
  padding: var(--sp-3) var(--sp-4);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.slot:hover {
  border-color: var(--c-primary);
}
.slot__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: 0;
}
.slot__radio {
  flex: none;
  width: 22px;
  height: 22px;
  border: 2px solid var(--c-muted);
  border-radius: 50%;
  display: grid;
  place-items: center;
}
.slot__text {
  display: flex;
  flex-direction: column;
}
.slot__hour {
  font-size: var(--fs-body);
  font-weight: 700;
}
.slot__detail {
  font-size: var(--fs-small);
  color: var(--c-muted);
}
.slot.is-selected {
  border-color: var(--c-primary);
  background: var(--c-primary-soft);
  box-shadow: inset 0 0 0 1px var(--c-primary);
}
.slot.is-selected .slot__radio {
  border-color: var(--c-primary);
}
.slot.is-selected .slot__radio::after {
  content: "";
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--c-primary);
}
.slot:has(.slot__input:focus-visible) {
  outline: 3px solid var(--c-focus);
  outline-offset: 2px;
}

/* Barre d'action */
.actionbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-4) calc(var(--sp-4) + env(safe-area-inset-bottom));
  background: var(--c-surface);
  border-top: 1px solid var(--c-border);
  box-shadow: 0 -4px 16px rgba(20, 33, 61, 0.06);
}
.actionbar__recap {
  font-size: var(--fs-small);
  color: var(--c-muted);
  text-align: center;
}
.actionbar__recap::first-letter {
  text-transform: uppercase;
}
.btn-primary {
  width: 100%;
  height: 52px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--c-primary);
  color: #fff;
  font: inherit;
  font-size: var(--fs-body);
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-primary:hover:not(:disabled) {
  background: var(--c-primary-dark);
}
.btn-primary:disabled {
  background: var(--c-disabled-bg);
  color: var(--c-disabled-text);
  cursor: not-allowed;
}
</style>
