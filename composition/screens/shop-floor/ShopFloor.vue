<script setup lang="ts">
import { computed, nextTick, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import Radio from "../../../components/radio/Radio.vue"

// Les heures sont en minutes depuis minuit.
const FROM = 13 * 60
const CLOSE = 19 * 60
const NOW = 14 * 60 + 10
const SANDERO_START = 14 * 60 + 15
const SANDERO_LENGTH = 75
const C3_START = 15 * 60
const C3_LENGTH = 45

type Job = {
  id: string
  bay: number
  car: string
  work: string
  start: number
  end: number
  tone: "plain" | "late" | "blocked" | "chosen"
  time?: string
}
type Slot = { bay: number; start: number }
type Step = "place" | "call" | "assign" | "done"

const slots: Slot[] = [
  { bay: 1, start: 15 * 60 + 30 },
  { bay: 3, start: SANDERO_START },
  { bay: 4, start: 17 * 60 },
  { bay: 5, start: 15 * 60 },
]
const bestSlot = slots[1]!

const step = ref<Step>("place")
const placed = ref<Slot | null>(null)
const mechanic = ref("")
const dragging = ref(false)
const heading = ref<HTMLElement | null>(null)

function hour(minutes: number) {
  const rest = minutes % 60
  return `${Math.floor(minutes / 60)}\u00a0h${rest ? `\u00a0${String(rest).padStart(2, "0")}` : ""}`
}
function length(minutes: number) {
  return minutes < 60 ? `${minutes}\u00a0min` : hour(minutes)
}

const shown = computed(() => placed.value ?? bestSlot)
const wait = computed(() => shown.value.start - SANDERO_START)
const c3Start = computed(() =>
  shown.value.bay === 3 ? shown.value.start + SANDERO_LENGTH : C3_START,
)
const c3Late = computed(() => c3Start.value > C3_START)
const lateCar = computed(() => (c3Late.value ? "C3" : "Sandero"))

// Un mécanicien peut prendre la Sandero s'il n'a plus de voiture à l'heure où elle monte.
const mechanics = computed(() => {
  const start = shown.value.start
  const until = (minutes: number) => (start < minutes ? `Pris jusqu’à ${hour(minutes)}` : "Libre")
  const lucasEnd = c3Start.value + C3_LENGTH
  const lucasBusy = start < 15 * 60 || (start < lucasEnd && start >= c3Start.value)
  return [
    {
      value: "Inès",
      label: "Inès",
      description: start === SANDERO_START ? "Libre dès la Clio finie" : "Libre",
      disabled: false,
    },
    { value: "Karim", label: "Karim", description: until(930), disabled: start < 930 },
    {
      value: "Lucas",
      label: "Lucas",
      description: lucasBusy ? `Pris jusqu’à ${hour(start < 900 ? 900 : lucasEnd)}` : "Libre",
      disabled: lucasBusy,
    },
    { value: "Léa", label: "Léa", description: until(1020), disabled: start < 1020 },
  ]
})

const jobs = computed<Job[]>(() => {
  const start = placed.value?.start ?? SANDERO_START
  const c3 = placed.value ? c3Start.value : C3_START
  const work = !placed.value
    ? "Freins, bloquée par la Clio"
    : step.value === "done"
      ? `Freins, ${mechanic.value}`
      : "Freins, mécanicien à affecter"
  return [
    {
      id: "208",
      bay: 1,
      car: "Peugeot 208",
      work: "Vidange, Karim",
      start: 810,
      end: 930,
      tone: "plain",
    },
    {
      id: "clio",
      bay: 2,
      car: "Renault Clio",
      work: "4 pneus, Inès",
      start: 780,
      end: NOW,
      tone: "late",
      time: "Fin prévue à 14\u00a0h",
    },
    {
      id: "c3",
      bay: 3,
      car: "Citroën C3",
      work: "Clim, Lucas",
      start: c3,
      end: c3 + C3_LENGTH,
      tone: "plain",
    },
    {
      id: "golf",
      bay: 4,
      car: "Volkswagen Golf",
      work: "Embrayage, Léa",
      start: 540,
      end: 1020,
      tone: "plain",
    },
    {
      id: "yaris",
      bay: 5,
      car: "Toyota Yaris",
      work: "Révision, Lucas",
      start: 840,
      end: 900,
      tone: "plain",
    },
    {
      id: "sandero",
      bay: placed.value?.bay ?? 2,
      car: "Dacia Sandero",
      work,
      start,
      end: start + SANDERO_LENGTH,
      tone: placed.value ? "chosen" : "blocked",
    },
  ]
})
const time = (job: Job) => job.time ?? `${hour(job.start)} à ${hour(job.end)}`

const bays = computed(() =>
  [1, 2, 3, 4, 5].map((bay) => ({
    bay,
    status:
      bay === 2
        ? "10 min de retard"
        : bay === 3
          ? placed.value?.bay === 3
            ? "Réservé"
            : "Libre"
          : "Occupé",
    jobs: jobs.value.filter((job) => job.bay === bay).sort((a, b) => a.start - b.start),
    slot: placed.value ? undefined : slots.find((slot) => slot.bay === bay),
  })),
)
const freeSlots = computed(() => (placed.value ? [] : slots))

const title = computed(
  () =>
    ({
      place: "Le pont 3 est libre",
      call: `Prévenir le client de la ${lateCar.value}`,
      assign: "Affecter un mécanicien",
      done: `La Sandero monte à ${hour(shown.value.start)}`,
    })[step.value],
)
const lead = computed(() => {
  const { bay, start } = shown.value
  if (step.value === "place")
    return "La Sandero de 14 h 15 est bloquée : la Clio a 10 min de retard sur le pont 2."
  if (step.value === "call")
    return c3Late.value
      ? `La Sandero est au pont 3. La C3 passe de 15 h à ${hour(c3Start.value)}.`
      : `La Sandero passe au pont ${bay}, à ${hour(start)} au lieu de 14 h 15.`
  if (step.value === "assign")
    return `Client de la ${lateCar.value} prévenu. La Sandero monte au pont ${bay} à ${hour(start)}, sans mécanicien.`
  return `Pont ${bay}, avec ${mechanic.value}. Client de la ${lateCar.value} prévenu.`
})
const facts = computed(() => [
  {
    name: "Dacia Sandero",
    value: `${hour(shown.value.start)} à ${hour(shown.value.start + SANDERO_LENGTH)}, ${wait.value ? `${length(wait.value)} d’attente` : "à l’heure"}`,
  },
  {
    name: "Citroën C3",
    value: c3Late.value ? `${hour(c3Start.value)} au lieu de 15 h` : `15 h, à l’heure`,
  },
  {
    name: "Mécanicien de la Sandero",
    value: step.value === "done" ? mechanic.value : "À affecter ensuite",
  },
])

async function go(next: Step) {
  step.value = next
  await nextTick()
  heading.value?.focus({ preventScroll: true })
}
function place(slot: Slot) {
  placed.value = slot
  dragging.value = false
  mechanic.value = mechanics.value.find((person) => !person.disabled)?.value ?? ""
  void go("call")
}
function undo() {
  placed.value = null
  void go("place")
}
function startDrag(event: DragEvent) {
  event.dataTransfer?.setData("text/plain", "sandero")
  dragging.value = true
}

const share = (minutes: number) => `${((minutes - FROM) / (CLOSE - FROM)) * 100}%`
const span = (from: number, to: number) => `${((to - from) / (CLOSE - FROM)) * 100}%`
const visible = (job: Job) => ({
  left: share(Math.max(job.start, FROM)),
  width: span(Math.max(job.start, FROM), job.end),
})
const hours = [13, 14, 15, 16, 17, 18, 19].map((value) => value * 60)
</script>

<template>
  <main class="shop-floor">
    <section class="shop-floor__top">
      <div class="shop-floor__answer">
        <p class="shop-floor__lead" role="status">{{ lead }}</p>
        <h1 ref="heading" class="shop-floor__focal" tabindex="-1">{{ title }}</h1>
      </div>
      <div class="shop-floor__actions">
        <Button
          v-if="placed"
          variant="secondary"
          size="lg"
          label="Annuler"
          aria-label="Annuler et remettre la Sandero au pont 2"
          @click="undo"
        />
        <Button
          v-if="step === 'place'"
          size="lg"
          label="Placer au pont 3"
          @click="place(bestSlot)"
        />
        <Button
          v-else-if="step === 'call'"
          size="lg"
          label="Client prévenu"
          @click="go('assign')"
        />
        <Button
          v-else-if="step === 'assign'"
          size="lg"
          :label="`Affecter ${mechanic}`"
          @click="go('done')"
        />
      </div>
      <Radio
        v-if="step === 'assign'"
        v-model="mechanic"
        class="shop-floor__mechanics"
        :items="mechanics"
        aria-label="Mécanicien de la Sandero"
      />
      <dl v-else class="shop-floor__facts">
        <div v-for="fact in facts" :key="fact.name">
          <dt>{{ fact.name }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
    </section>

    <section class="shop-floor__board" aria-label="Planning des ponts">
      <!-- Grand écran : l'après-midi à l'échelle, le matin replié -->
      <div class="shop-floor__plan" :class="{ 'is-dragging': dragging }">
        <div class="shop-floor__bays">
          <div v-for="row in bays" :key="row.bay" class="shop-floor__bay">
            <strong>Pont {{ row.bay }}</strong>
            <span :class="{ 'is-late': row.bay === 2 }">{{ row.status }}</span>
          </div>
        </div>
        <div class="shop-floor__fold"><span>8 h</span></div>
        <div class="shop-floor__track">
          <span
            v-for="mark in hours"
            :key="mark"
            class="shop-floor__hour"
            :class="{ 'is-hidden': mark === 840, 'is-last': mark === CLOSE }"
            :style="{ left: share(mark) }"
            ><span>{{ hour(mark) }}</span></span
          >
          <span
            v-for="row in bays"
            :key="row.bay"
            class="shop-floor__line"
            :style="{ '--bay': row.bay }"
          />
          <!-- Sous les blocs : la ligne ne barre aucun texte. -->
          <span class="shop-floor__now" :style="{ left: share(NOW) }"
            ><span>{{ hour(NOW) }}</span></span
          >
          <button
            v-for="slot in freeSlots"
            :key="slot.bay"
            type="button"
            class="shop-floor__slot"
            :class="{ 'is-half': slot.bay === 3 }"
            :style="{
              '--bay': slot.bay - 1,
              left: share(slot.start),
              width: span(0, SANDERO_LENGTH),
            }"
            :aria-label="`Placer la Sandero au pont ${slot.bay}, ${hour(slot.start)} à ${hour(slot.start + SANDERO_LENGTH)}${slot.bay === 3 ? ', la C3 recule de 30 min' : ''}`"
            @click="place(slot)"
            @dragover.prevent
            @drop.prevent="place(slot)"
          >
            <strong>Placer la Sandero</strong>
            <span>{{ hour(slot.start) }} à {{ hour(slot.start + SANDERO_LENGTH) }}</span>
            <span v-if="slot.bay !== 3">{{ length(slot.start - SANDERO_START) }} d’attente</span>
            <span
              v-else
              class="shop-floor__clash"
              :style="{ width: `${(30 / SANDERO_LENGTH) * 100}%` }"
            >
              <strong>30 min</strong><span>sur la C3</span>
            </span>
          </button>
          <div
            v-for="job in jobs"
            :key="job.id"
            class="shop-floor__job"
            :class="[
              `is-${job.tone}`,
              { 'is-half is-under': job.id === 'c3' && !placed, 'is-earlier': job.start < FROM },
            ]"
            :style="{ '--bay': job.bay - 1, ...visible(job) }"
            :draggable="job.id === 'sandero' && !placed"
            @dragstart="startDrag"
            @dragend="dragging = false"
          >
            <span
              v-if="job.tone === 'late'"
              class="shop-floor__overrun"
              :style="{ width: `${(10 / 70) * 100}%` }"
            />
            <strong>{{ job.car }}</strong>
            <span>{{ job.work }}</span>
            <span v-if="job.id !== 'c3' || placed">{{ time(job) }}</span>
          </div>
        </div>
      </div>

      <!-- Petit écran : un pont par rangée, chacune avec son échelle -->
      <ul class="shop-floor__list">
        <li v-for="row in bays" :key="row.bay" class="shop-floor__row">
          <div class="shop-floor__row-head">
            <strong>Pont {{ row.bay }}</strong>
            <span :class="{ 'is-late': row.bay === 2 }">{{ row.status }}</span>
          </div>
          <div class="shop-floor__mini" aria-hidden="true">
            <span
              v-for="job in row.jobs"
              :key="job.id"
              class="shop-floor__mini-job"
              :class="`is-${job.tone}`"
              :style="visible(job)"
            />
            <template v-for="mark in hours" :key="mark">
              <i :style="{ left: share(mark) }" />
              <small
                v-if="mark % 120 === 60"
                :class="{ 'is-first': mark === FROM, 'is-last': mark === CLOSE }"
                :style="{ left: share(mark) }"
                >{{ hour(mark) }}</small
              >
            </template>
            <b :style="{ left: share(NOW) }" />
          </div>
          <div v-for="job in row.jobs" :key="job.id" class="shop-floor__row-job">
            <div>
              <strong>{{ job.car }}</strong>
              <span>{{ job.work }}</span>
            </div>
            <span>{{ time(job) }}</span>
          </div>
          <Button
            v-if="row.slot && row.bay !== 3"
            variant="tertiary"
            size="sm"
            :label="`Placer la Sandero à ${hour(row.slot.start)}`"
            :aria-label="`Placer la Sandero à ${hour(row.slot.start)} au pont ${row.bay}`"
            @click="place(row.slot)"
          />
        </li>
      </ul>
    </section>
  </main>
</template>

<style>
.shop-floor {
  --lane: calc(var(--rt-dimension-height-content-h-96) + var(--rt-dimension-gap-16));
  --axis: var(--rt-dimension-height-content-h-28);
  --inset: var(--rt-dimension-gap-6);
  --block: calc(var(--lane) - 2 * var(--inset));
  --half: calc((var(--block) - var(--rt-dimension-gap-4)) / 2);
  box-sizing: border-box;
  min-height: 100vh;
  padding: var(--rt-dimension-padding-y-40) var(--rt-dimension-padding-x-64);
  background: var(--rt-color-scene-default-surface);
  color: var(--rt-color-scene-default-on-surface);
  font: var(--rt-text-body-400-body-medium);
}
.shop-floor *,
.shop-floor *::before {
  box-sizing: border-box;
}
.shop-floor :where(p, h1, dl, dd, ul) {
  margin: 0;
  padding: 0;
}
.shop-floor__top {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--rt-dimension-gap-24) var(--rt-dimension-gap-32);
  align-items: end;
}
.shop-floor__answer {
  display: grid;
  gap: var(--rt-dimension-gap-8);
}
.shop-floor__focal {
  font: var(--rt-text-fluid-display-xl-1000-display-small);
  outline: none;
}
.shop-floor__actions {
  display: flex;
  gap: var(--rt-dimension-gap-12);
}
.shop-floor__facts,
.shop-floor__mechanics {
  grid-column: 1 / -1;
  min-height: var(--rt-dimension-height-content-h-64);
}
.shop-floor__facts {
  display: flex;
  align-items: center;
  gap: var(--rt-dimension-gap-64);
}
.shop-floor__facts > div {
  display: grid;
  gap: var(--rt-dimension-gap-4);
}
.shop-floor__facts dt {
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.shop-floor__facts dd {
  font: var(--rt-text-body-700-body-medium);
}
.shop-floor .shop-floor__mechanics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--rt-dimension-gap-12);
}

.shop-floor__board {
  margin-top: var(--rt-dimension-gap-48);
  font: var(--rt-text-body-400-body-small);
}
.shop-floor__board strong {
  font: var(--rt-text-body-700-body-small);
}
.shop-floor__plan {
  display: grid;
  grid-template-columns: var(--rt-dimension-gap-160) var(--rt-dimension-height-content-h-48) 1fr;
}
.shop-floor__bays {
  padding-top: var(--axis);
}
.shop-floor__bay {
  display: grid;
  align-content: center;
  gap: var(--rt-dimension-gap-4);
  height: var(--lane);
  border-bottom: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.shop-floor__bay strong {
  color: var(--rt-color-scene-default-on-surface);
}
.shop-floor__bay .is-late,
.shop-floor__row-head .is-late {
  color: var(--rt-color-feedback-red-on-surface);
}
/* Le matin, replié : une bande hors échelle, que traverse la Golf. */
.shop-floor__fold {
  margin-top: var(--axis);
  position: relative;
  background: var(--rt-color-scene-default-surface-inverse);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.shop-floor__fold > span {
  position: absolute;
  bottom: 100%;
  padding-bottom: var(--rt-dimension-padding-y-8);
}
.shop-floor__track {
  position: relative;
  height: calc(var(--axis) + 5 * var(--lane));
}
.shop-floor__hour {
  position: absolute;
  top: var(--axis);
  bottom: 0;
  border-left: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.shop-floor__hour > span,
.shop-floor__now > span {
  position: absolute;
  bottom: 100%;
  padding-bottom: var(--rt-dimension-padding-y-8);
  white-space: nowrap;
  transform: translateX(-50%);
}
.shop-floor__hour.is-last > span {
  transform: translateX(-100%);
}
/* L'heure courante remplace le repère de 14 h, trop proche pour deux textes. */
.shop-floor__hour.is-hidden > span {
  display: none;
}
.shop-floor__line {
  position: absolute;
  top: calc(var(--axis) + var(--bay) * var(--lane) - var(--rt-dimension-stroke-1));
  width: 100%;
  border-top: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
}
.shop-floor__now {
  position: absolute;
  top: var(--axis);
  bottom: 0;
  border-left: var(--rt-dimension-stroke-2) solid var(--rt-color-scene-default-on-surface);
}
.shop-floor__now > span {
  font: var(--rt-text-body-700-body-small);
}
.shop-floor__job,
.shop-floor__slot {
  position: absolute;
  top: calc(var(--axis) + var(--bay) * var(--lane) + var(--inset));
  display: grid;
  align-content: center;
  justify-items: start;
  gap: var(--rt-dimension-gap-2);
  height: var(--block);
  padding: 0 var(--rt-dimension-padding-x-12);
  border-radius: var(--rt-dimension-radius-8);
  overflow: hidden;
  white-space: nowrap;
}
.shop-floor__job {
  background: var(--rt-color-scene-ambient-surface-strong);
  color: var(--rt-color-scene-ambient-on-surface);
  transition:
    top var(--rt-motion-duration-450) var(--rt-motion-easing-standard),
    left var(--rt-motion-duration-450) var(--rt-motion-easing-standard),
    height var(--rt-motion-duration-450) var(--rt-motion-easing-standard);
}
.shop-floor .is-half {
  gap: 0;
  height: var(--half);
}
.shop-floor__job.is-under {
  top: calc(
    var(--axis) + var(--bay) * var(--lane) + var(--inset) + var(--half) + var(--rt-dimension-gap-4)
  );
}
.shop-floor__job.is-earlier {
  margin-left: calc(-1 * var(--rt-dimension-height-content-h-48));
  padding: 0 0 0 var(--rt-dimension-height-content-h-48);
  box-sizing: content-box;
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}
.shop-floor__job.is-earlier > * {
  margin-left: var(--rt-dimension-padding-x-12);
}
.shop-floor__job.is-late {
  background: var(--rt-color-feedback-red-surface);
  color: var(--rt-color-scene-default-on-surface);
}
.shop-floor__overrun {
  position: absolute;
  inset: 0 0 0 auto;
  background: var(--rt-color-feedback-red-surface-alt);
}
.shop-floor__job.is-blocked {
  background: var(--rt-color-feedback-orange-surface);
  color: var(--rt-color-feedback-orange-on-surface);
}
.shop-floor__job.is-chosen {
  z-index: 1;
  background: var(--rt-color-action-primary-surface);
  color: var(--rt-color-action-primary-on-surface);
}
.shop-floor__job[draggable="true"] {
  cursor: grab;
}
.shop-floor__slot {
  border: var(--rt-dimension-stroke-1) dashed var(--rt-color-action-secondary-border);
  background: var(--rt-color-scene-default-surface);
  color: var(--rt-color-action-secondary-on-surface);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
}
.shop-floor__clash {
  position: absolute;
  inset: 0 0 0 auto;
  display: grid;
  align-content: center;
  padding-left: var(--rt-dimension-padding-x-12);
  background: var(--rt-color-feedback-orange-surface);
  color: var(--rt-color-feedback-orange-on-surface);
}
.shop-floor__slot:hover,
.is-dragging .shop-floor__slot {
  background: var(--rt-color-action-secondary-surface);
}
.shop-floor__slot:focus-visible {
  outline: none;
  box-shadow: var(--rt-effect-focus-md);
}
.shop-floor__list {
  display: none;
  list-style: none;
}

@media (max-width: 1099px) {
  .shop-floor {
    padding: var(--rt-dimension-padding-y-24) var(--rt-dimension-padding-x-20)
      var(--rt-dimension-padding-y-96);
  }
  .shop-floor__top {
    grid-template-columns: 1fr;
  }
  .shop-floor__focal {
    font: var(--rt-text-fluid-display-sm-700-display-medium);
  }
  .shop-floor__facts {
    display: grid;
    gap: var(--rt-dimension-gap-16);
  }
  .shop-floor .shop-floor__mechanics {
    grid-template-columns: 1fr;
  }
  .shop-floor__actions {
    position: fixed;
    z-index: 2;
    inset: auto 0 0;
    padding: var(--rt-dimension-padding-y-12) var(--rt-dimension-padding-x-20);
    background: var(--rt-color-scene-default-surface);
    border-top: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
  }
  .shop-floor__actions > :last-child {
    flex: 1;
  }
  .shop-floor__board {
    margin-top: var(--rt-dimension-gap-32);
  }
  .shop-floor__plan {
    display: none;
  }
  .shop-floor__list {
    display: block;
  }
  .shop-floor__row {
    display: grid;
    gap: var(--rt-dimension-gap-8);
    justify-items: start;
    padding: var(--rt-dimension-padding-y-16) 0;
    border-bottom: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
  }
  .shop-floor__row > div {
    width: 100%;
  }
  .shop-floor__row-head,
  .shop-floor__row-job {
    display: flex;
    justify-content: space-between;
    gap: var(--rt-dimension-gap-16);
  }
  .shop-floor__row-job > div {
    display: grid;
    gap: var(--rt-dimension-gap-2);
  }
  .shop-floor__row-job > span {
    white-space: nowrap;
  }
  .shop-floor__mini {
    position: relative;
    height: var(--rt-dimension-height-content-h-20);
    margin-bottom: var(--rt-dimension-gap-24);
    background: var(--rt-color-scene-default-surface-inverse);
  }
  .shop-floor__mini > * {
    position: absolute;
    inset-block: 0;
  }
  .shop-floor__mini-job {
    background: var(--rt-color-scene-ambient-border-strong);
    transition: left var(--rt-motion-duration-450) var(--rt-motion-easing-standard);
  }
  .shop-floor__mini-job.is-late {
    background: var(--rt-color-feedback-red-surface-alt);
  }
  .shop-floor__mini-job.is-blocked {
    background: var(--rt-color-feedback-orange-surface-alt);
  }
  .shop-floor__mini-job.is-chosen {
    background: var(--rt-color-action-primary-surface);
  }
  .shop-floor__mini > i {
    border-left: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-surface);
  }
  .shop-floor__mini > b {
    border-left: var(--rt-dimension-stroke-2) solid var(--rt-color-scene-default-on-surface);
  }
  .shop-floor__mini > small {
    inset-block: 100% auto;
    padding-top: var(--rt-dimension-padding-y-4);
    color: var(--rt-color-scene-default-on-surface-subtle);
    font: var(--rt-text-caption-400-caption-medium);
    transform: translateX(-50%);
  }
  .shop-floor__mini > small.is-first {
    transform: none;
  }
  .shop-floor__mini > small.is-last {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .shop-floor__job,
  .shop-floor__slot,
  .shop-floor__mini-job {
    transition: none;
  }
}
</style>
