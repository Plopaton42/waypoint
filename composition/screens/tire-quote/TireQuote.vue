<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue"
import Button from "../../../components/button/Button.vue"
import Radio from "../../../components/radio/Radio.vue"

interface Tire {
  id: string
  brand: string
  model: string
  season: string
  price: number
  wetGrip: string
  fuel: string
  noise: number
  lifeKm: number
  fact: string
}

const KM_PER_YEAR = 14000
const FITTING = 17.9

const tires: Tire[] = [
  {
    id: "michelin",
    brand: "Michelin",
    model: "CrossClimate 2",
    season: "4 saisons",
    price: 119.9,
    wetGrip: "B",
    fuel: "B",
    noise: 69,
    lifeKm: 45000,
    fact: "le moins cher à l’année",
  },
  {
    id: "continental",
    brand: "Continental",
    model: "EcoContact 6",
    season: "Été",
    price: 104.5,
    wetGrip: "A",
    fuel: "A",
    noise: 71,
    lifeKm: 38000,
    fact: "le meilleur sur sol mouillé",
  },
  {
    id: "norauto",
    brand: "Norauto",
    model: "Prevensys 4",
    season: "Été",
    price: 74.9,
    wetGrip: "B",
    fuel: "C",
    noise: 71,
    lifeKm: 30000,
    fact: "le moins cher à l’achat",
  },
]

const longestLife = Math.max(...tires.map((tire) => tire.lifeKm))
const years = Array.from({ length: Math.floor(longestLife / KM_PER_YEAR) }, (_, i) => i + 1)

// Le pneu vu de face : un dessin posé sur un cylindre, donc resserré vers le haut et le bas.
const TIRE_WIDTH = 64
const TIRE_HEIGHT = 144
type Point = [x: number, angle: number]

function onTread(points: Point[]) {
  return points
    .map(([x, angle], i) => {
      const px = (TIRE_WIDTH / 2) * (1 + x)
      const py = (TIRE_HEIGHT / 2) * (1 + Math.sin((angle * Math.PI) / 180))
      return `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`
    })
    .join("")
}

function repeat(step: number, draw: (angle: number) => Point[][]) {
  const count = Math.floor(180 / step) + 4
  return Array.from({ length: count }, (_, i) => draw(-90 + (i - 2) * step))
    .flat()
    .map((line) => line.map(([x, angle]): Point => [x, Math.max(-90, Math.min(90, angle))]))
    .map(onTread)
    .join("")
}

const straight = (positions: number[]) =>
  positions
    .map((x) =>
      onTread([
        [x, -90],
        [x, 90],
      ]),
    )
    .join("")

// 4 saisons : des V serrés et leurs lamelles. Été : des rainures droites et des épaules pleines.
const treads: Record<string, { grooves: string; sipes: string }> = {
  michelin: {
    grooves: repeat(17, (a) => [
      [
        [0.06, a + 11],
        [0.4, a + 3],
        [1, a - 7],
      ],
      [
        [-0.06, a + 2.5],
        [-0.4, a - 5.5],
        [-1, a - 15.5],
      ],
    ]),
    sipes: repeat(17, (a) => [
      [
        [0.3, a + 14],
        [0.55, a + 8.5],
        [0.92, a + 2.5],
      ],
      [
        [-0.3, a + 5.5],
        [-0.55, a],
        [-0.92, a - 6],
      ],
    ]),
  },
  continental: {
    grooves: straight([-0.52, -0.02, 0.48]),
    sipes: repeat(15, (a) => [
      [
        [-1, a],
        [-0.68, a + 3],
      ],
      [
        [0.64, a + 3],
        [1, a],
      ],
      [
        [-0.4, a + 9],
        [-0.2, a + 5],
      ],
    ]),
  },
  norauto: {
    grooves: straight([-0.6, -0.2, 0.2, 0.6]),
    sipes: repeat(20, (a) => [
      [
        [-1, a - 4],
        [-0.76, a + 3],
      ],
      [
        [0.76, a + 3],
        [1, a + 10],
      ],
    ]),
  },
}

const countItems = [
  { value: "2", label: "2 pneus", description: "Un seul essieu" },
  { value: "4", label: "4 pneus", description: "Les deux essieux" },
]

function spread(tire: Tire) {
  const yearly = perYear(tire)
  return Array.from({ length: Math.ceil(tire.lifeKm / KM_PER_YEAR) }, (_, i) => {
    const part = Math.min(1, tire.lifeKm / KM_PER_YEAR - i)
    return {
      size: share(part * KM_PER_YEAR),
      cost: part >= 0.5 ? wholeEuros(yearly * part) : "",
      label: part === 1 ? (i ? `${i + 1}e année` : "1re année") : `${Math.floor(part * 12)} mois`,
    }
  })
}

const selectedId = ref("michelin")
const count = ref("4")
const booked = ref(false)
const title = ref<HTMLElement>()

const shownTires = computed(() =>
  booked.value ? tires.filter((tire) => tire.id === selectedId.value) : tires,
)
const quantity = computed(() => Number(count.value))
const selected = computed(() => tires.find((tire) => tire.id === selectedId.value) ?? tires[0]!)
const tiresPrice = computed(() => selected.value.price * quantity.value)
const fittingPrice = computed(() => FITTING * quantity.value)
const total = computed(() => tiresPrice.value + fittingPrice.value)

const euros = (value: number) =>
  value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })
const wholeEuros = (value: number) =>
  value.toLocaleString("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
const kilometers = (value: number) => `${value.toLocaleString("fr-FR")}\u00a0km`
const share = (km: number) => `${(km / longestLife) * 100}%`
const perYear = (tire: Tire) =>
  ((tire.price + FITTING) * quantity.value * KM_PER_YEAR) / tire.lifeKm

function lifetime(km: number) {
  const months = Math.floor((km / KM_PER_YEAR) * 12)
  return `${Math.floor(months / 12)}\u00a0ans et ${months % 12}\u00a0mois`
}

// Le total roule jusqu'à sa nouvelle valeur, sauf si la personne demande moins de mouvement.
const shownTotal = ref(total.value)
const announcement = ref("")
let frame = 0
watch(total, (to) => {
  announcement.value = `${euros(to)} pour ${quantity.value} pneus, pose comprise`
  cancelAnimationFrame(frame)
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    shownTotal.value = to
    return
  }
  const from = shownTotal.value
  const duration =
    parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--rt-motion-duration-450"),
    ) || 0
  const start = performance.now()
  const step = (now: number) => {
    const progress = duration ? Math.min(1, Math.max(0, now - start) / duration) : 1
    shownTotal.value = progress === 1 ? to : from + (to - from) * (1 - (1 - progress) ** 3)
    if (progress < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))

async function setBooked(value: boolean) {
  booked.value = value
  await nextTick()
  window.scrollTo({ top: 0 })
  title.value?.focus({ preventScroll: true })
}
</script>

<template>
  <main class="tire-quote" :class="{ 'tire-quote--booked': booked }">
    <header class="tire-quote__head">
      <p class="tire-quote__vehicle">
        Peugeot 208, 205/45 R17, {{ kilometers(KM_PER_YEAR) }} par an
      </p>
      <h1 ref="title" class="tire-quote__title" tabindex="-1">
        <template v-if="booked">Votre 208 est attendue demain à Norauto Lomme</template>
        <template v-else>
          {{ wholeEuros(perYear(selected)) }} par an pendant {{ lifetime(selected.lifeKm) }},
          {{ selected.fact }}
        </template>
      </h1>
    </header>

    <section class="tire-quote__answer" :aria-label="booked ? 'Votre rendez-vous' : 'Votre total'">
      <p class="tire-quote__caption">
        {{ booked ? "Demain, à" : `${quantity} pneus, pose comprise` }}
      </p>
      <p class="tire-quote__figure">{{ booked ? "9 h 30" : euros(shownTotal) }}</p>
      <p class="tire-quote__sr" role="status">{{ announcement }}</p>
    </section>

    <fieldset class="tire-quote__tires">
      <legend class="tire-quote__sr">Quel pneu choisir ?</legend>
      <component
        :is="booked ? 'div' : 'label'"
        v-for="tire in shownTires"
        :key="tire.id"
        class="tire-quote__tire"
        :class="{ 'tire-quote__tire--selected': tire.id === selectedId }"
      >
        <svg
          class="tire-quote__drawing"
          :viewBox="`0 0 ${TIRE_WIDTH} ${TIRE_HEIGHT}`"
          aria-hidden="true"
        >
          <clipPath :id="`tire-quote-${tire.id}`">
            <rect :width="TIRE_WIDTH" :height="TIRE_HEIGHT" rx="13" />
          </clipPath>
          <g :clip-path="`url(#tire-quote-${tire.id})`">
            <rect class="tire-quote__rubber" :width="TIRE_WIDTH" :height="TIRE_HEIGHT" />
            <path class="tire-quote__sipes" :d="treads[tire.id]?.sipes" />
            <path class="tire-quote__grooves" :d="treads[tire.id]?.grooves" />
          </g>
        </svg>
        <span class="tire-quote__content">
          <span class="tire-quote__line">
            <input
              v-if="!booked"
              v-model="selectedId"
              class="tire-quote__input"
              type="radio"
              name="tire-quote-tire"
              :value="tire.id"
            />
            <span class="tire-quote__name">{{ tire.brand }} {{ tire.model }}</span>
            <span class="tire-quote__season">{{ tire.season }}</span>
            <span class="tire-quote__price">{{ euros(tire.price) }} pièce</span>
          </span>
          <span class="tire-quote__track">
            <span
              v-for="year in years.filter((y) => y * KM_PER_YEAR > tire.lifeKm)"
              :key="year"
              class="tire-quote__tick"
              :style="{ insetInlineStart: share(year * KM_PER_YEAR) }"
            />
            <span class="tire-quote__band" :style="{ inlineSize: share(tire.lifeKm) }">
              <span
                v-for="(part, i) in spread(tire)"
                :key="i"
                class="tire-quote__part"
                :style="{ flexGrow: parseFloat(part.size) }"
              >
                <template v-if="part.cost">
                  <span class="tire-quote__cost">{{ part.cost }}</span>
                  <span class="tire-quote__when">{{ part.label }}</span>
                </template>
              </span>
            </span>
          </span>
          <span class="tire-quote__facts">
            <span
              >Sol mouillé <b>{{ tire.wetGrip }}</b></span
            >
            <span
              >Consommation <b>{{ tire.fuel }}</b></span
            >
            <span
              ><b>{{ tire.noise }} dB</b></span
            >
            <span class="tire-quote__life">
              <b>{{ lifetime(tire.lifeKm) }}</b>, {{ kilometers(tire.lifeKm) }}
            </span>
          </span>
        </span>
      </component>
    </fieldset>

    <Radio
      v-if="!booked"
      v-model="count"
      class="tire-quote__count"
      :items="countItems"
      size="lg"
      aria-label="Combien de pneus changer ?"
      fill
    />

    <dl class="tire-quote__bill">
      <div class="tire-quote__row">
        <dt>{{ quantity }} pneus à {{ euros(selected.price) }}</dt>
        <dd>{{ euros(tiresPrice) }}</dd>
      </div>
      <div class="tire-quote__row">
        <dt>Pose et équilibrage</dt>
        <dd>{{ euros(fittingPrice) }}</dd>
      </div>
      <div v-if="booked" class="tire-quote__row tire-quote__row--total">
        <dt>Total</dt>
        <dd>{{ euros(total) }}</dd>
      </div>
    </dl>

    <div class="tire-quote__action">
      <p v-if="!booked" class="tire-quote__slot">Demain à 9 h 30, Norauto Lomme</p>
      <Button
        class="tire-quote__cta"
        size="lg"
        :variant="booked ? 'secondary' : 'primary'"
        :label="booked ? 'Modifier mon choix' : 'Réserver la pose'"
        @click="setBooked(!booked)"
      />
    </div>
  </main>
</template>

<style>
.tire-quote {
  box-sizing: border-box;
  min-block-size: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
  grid-template-rows: auto auto auto 1fr;
  align-content: start;
  gap: var(--rt-dimension-gap-48) var(--rt-dimension-gap-64);
  padding: var(--rt-dimension-padding-y-48) var(--rt-dimension-padding-x-64);
  background: var(--rt-color-scene-default-surface);
  color: var(--rt-color-scene-default-on-surface);
  font: var(--rt-text-body-400-body-medium);
}

:where(.tire-quote) :is(p, h1, dl, dd) {
  margin: 0;
}

.tire-quote__head,
.tire-quote__answer {
  align-self: last baseline;
}

.tire-quote__vehicle,
.tire-quote__caption,
.tire-quote__season,
.tire-quote__facts {
  color: var(--rt-color-scene-default-on-surface-subtle);
}

.tire-quote__title {
  margin-block-start: var(--rt-dimension-gap-8);
  font: var(--rt-text-fluid-heading-xl-700-heading-02);
  max-inline-size: 26ch;
  text-wrap: balance;
  outline: none;
}

.tire-quote__answer {
  position: relative;
}

.tire-quote__figure {
  margin-block-start: var(--rt-dimension-gap-12);
  font: var(--rt-text-fluid-display-xl-1000-display-large);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.tire-quote__sr {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.tire-quote__tires {
  grid-area: 2 / 1 / span 3;
  align-self: start;
  display: grid;
  gap: var(--rt-dimension-gap-8);
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

/* Même carte que Radio, qui n'a pas de slot pour recevoir un dessin. */
.tire-quote__tire {
  position: relative;
  display: flex;
  gap: var(--rt-dimension-gap-24);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-24);
  border: var(--rt-radio-control-border-width) solid var(--rt-radio-container-default-border);
  border-radius: var(--rt-radio-control-radius-container);
  transition:
    background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
    border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
}

label.tire-quote__tire {
  cursor: pointer;
}

label.tire-quote__tire:hover {
  border-color: var(--rt-radio-container-hover-border);
  background: var(--rt-radio-container-hover-surface);
}

label.tire-quote__tire--selected,
label.tire-quote__tire--selected:hover {
  border-color: var(--rt-radio-container-selected-border);
  background: var(--rt-radio-container-selected-surface);
}

.tire-quote__tire:has(:focus-visible) {
  outline: var(--rt-dimension-stroke-2) solid var(--rt-radio-container-selected-border);
  outline-offset: var(--rt-dimension-stroke-2);
}

.tire-quote__drawing {
  flex: none;
  align-self: center;
  block-size: calc(var(--rt-dimension-height-content-h-72) * 2);
}

.tire-quote__rubber {
  fill: var(--rt-color-scene-default-on-surface-subtle);
}

.tire-quote__grooves,
.tire-quote__sipes {
  fill: none;
  stroke: var(--rt-color-scene-default-on-surface);
}

.tire-quote__grooves {
  stroke-width: var(--rt-dimension-stroke-4);
}

.tire-quote__sipes {
  stroke-width: var(--rt-dimension-stroke-1_5);
}

.tire-quote__content {
  flex: 1;
  min-inline-size: 0;
  display: grid;
  align-content: center;
  gap: var(--rt-dimension-gap-12);
}

.tire-quote__line {
  display: flex;
  align-items: center;
  gap: var(--rt-dimension-gap-12);
}

.tire-quote__input {
  appearance: none;
  flex: none;
  box-sizing: border-box;
  inline-size: var(--rt-radio-control-size-control-lg);
  block-size: var(--rt-radio-control-size-control-lg);
  margin: 0;
  border: var(--rt-radio-control-border-width) solid var(--rt-radio-control-default-border);
  border-radius: var(--rt-dimension-radius-full);
  background: var(--rt-radio-control-default-surface);
  outline: none;
  cursor: inherit;
}

.tire-quote__input:checked {
  border: calc((var(--rt-radio-control-size-control-lg) - var(--rt-radio-control-size-dot-lg)) / 2)
    solid var(--rt-radio-control-selected-surface);
  background: var(--rt-radio-control-selected-on-surface);
}

.tire-quote__name {
  font: var(--rt-text-body-700-body-large);
}

.tire-quote__price {
  margin-inline-start: auto;
  font: var(--rt-text-body-500-body-large);
  white-space: nowrap;
}

.tire-quote__track {
  position: relative;
  display: block;
}

.tire-quote__tick {
  position: absolute;
  inset-block: 0;
  inline-size: var(--rt-dimension-stroke-1);
  background: var(--rt-color-scene-default-border-strong);
}

.tire-quote__band {
  position: relative;
  display: flex;
  gap: var(--rt-dimension-gap-2);
  block-size: var(--rt-dimension-height-content-h-72);
  border-radius: var(--rt-dimension-radius-8);
  overflow: hidden;
  white-space: nowrap;
}

.tire-quote__part {
  flex: 1 1 0;
  min-inline-size: 0;
  display: grid;
  align-content: center;
  gap: var(--rt-dimension-gap-2);
  background: var(--rt-color-scene-ambient-surface-strong);
  color: var(--rt-color-scene-ambient-on-surface);
  transition:
    background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
    color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
}

.tire-quote__part > span {
  margin-inline-start: var(--rt-dimension-padding-x-16);
}

.tire-quote__tire--selected .tire-quote__part {
  background: var(--rt-color-action-primary-surface);
  color: var(--rt-color-action-primary-on-surface);
}

.tire-quote__cost {
  font: var(--rt-text-fluid-heading-sm-700-heading-03);
}

.tire-quote__when {
  font: var(--rt-text-body-400-body-small);
}

.tire-quote__facts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--rt-dimension-gap-4) var(--rt-dimension-gap-20);
}

.tire-quote__facts b {
  font-weight: 700;
  color: var(--rt-color-scene-default-on-surface);
}

.tire-quote__life {
  margin-inline-start: auto;
}

.tire-quote__count,
.tire-quote__bill,
.tire-quote__action {
  grid-column: 2;
}

.tire-quote__row {
  display: flex;
  justify-content: space-between;
  gap: var(--rt-dimension-gap-16);
  padding-block: var(--rt-dimension-padding-y-16);
  border-block-end: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
}

.tire-quote__row dd {
  font: var(--rt-text-body-500-body-medium);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.tire-quote__row--total,
.tire-quote__row--total dd {
  font: var(--rt-text-body-700-body-large);
}

.tire-quote__action {
  align-self: start;
  display: grid;
  gap: var(--rt-dimension-gap-16);
}

.tire-quote__slot {
  font: var(--rt-text-body-700-body-large);
}

/* Une fois réservé, le pneu choisi reste seul et prend la place des trois. */
.tire-quote--booked .tire-quote__tire {
  align-items: center;
  gap: var(--rt-dimension-gap-64);
  padding: 0;
  border: 0;
}

.tire-quote--booked .tire-quote__content {
  gap: var(--rt-dimension-gap-24);
}

@media (min-width: 901px) {
  .tire-quote--booked .tire-quote__drawing {
    block-size: calc(var(--rt-dimension-height-content-h-96) * 4);
  }
}

@media (max-width: 900px) {
  .tire-quote {
    display: flex;
    flex-direction: column;
    gap: var(--rt-dimension-gap-32);
    padding: var(--rt-dimension-padding-y-24) var(--rt-dimension-padding-x-20) 0;
  }

  .tire-quote__head,
  .tire-quote__answer,
  .tire-quote__tires,
  .tire-quote__action {
    align-self: stretch;
  }

  .tire-quote__head {
    margin-block-end: calc(-1 * var(--rt-dimension-gap-16));
  }

  .tire-quote__title {
    font: var(--rt-text-fluid-heading-sm-700-heading-04);
  }

  .tire-quote__tire {
    gap: var(--rt-dimension-gap-12);
    padding: var(--rt-dimension-padding-y-12);
  }

  .tire-quote__drawing {
    block-size: var(--rt-dimension-height-content-h-96);
  }

  .tire-quote__content,
  .tire-quote--booked .tire-quote__content {
    gap: var(--rt-dimension-gap-8);
  }

  .tire-quote--booked .tire-quote__tire {
    gap: var(--rt-dimension-gap-16);
  }

  .tire-quote__line {
    flex-wrap: wrap;
    gap: var(--rt-dimension-gap-4) var(--rt-dimension-gap-8);
  }

  .tire-quote__input {
    inline-size: var(--rt-radio-control-size-control-md);
    block-size: var(--rt-radio-control-size-control-md);
  }

  .tire-quote__input:checked {
    border-width: calc(
      (var(--rt-radio-control-size-control-md) - var(--rt-radio-control-size-dot-md)) / 2
    );
  }

  .tire-quote__name {
    flex: 1;
    font: var(--rt-text-body-700-body-medium);
  }

  .tire-quote__line::after {
    content: "";
    flex-basis: 100%;
  }

  .tire-quote__season,
  .tire-quote__price {
    order: 1;
    font: var(--rt-text-body-400-body-small);
  }

  .tire-quote__band {
    block-size: var(--rt-dimension-height-content-h-48);
  }

  .tire-quote__part {
    gap: 0;
  }

  .tire-quote__part > span {
    margin-inline-start: var(--rt-dimension-padding-x-8);
  }

  .tire-quote__cost {
    font: var(--rt-text-body-700-body-medium);
  }

  .tire-quote__facts {
    gap: var(--rt-dimension-gap-2) var(--rt-dimension-gap-8);
    font: var(--rt-text-body-400-body-small);
  }

  .tire-quote__life {
    margin: 0;
  }

  /* Le total ne s'écrit qu'une fois : il reste en bas, avec l'action. */
  .tire-quote__answer {
    order: 1;
    z-index: 1;
    position: sticky;
    inset-block-end: var(--rt-dimension-height-content-h-96);
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: space-between;
    gap: var(--rt-dimension-gap-12);
    margin: auto calc(-1 * var(--rt-dimension-padding-x-20)) calc(-1 * var(--rt-dimension-gap-32));
    padding: var(--rt-dimension-padding-y-10) var(--rt-dimension-padding-x-20) 0;
    border-block-start: var(--rt-dimension-stroke-1) solid
      var(--rt-color-scene-default-border-subtle);
    background: var(--rt-color-scene-default-surface);
  }

  .tire-quote__caption {
    text-align: end;
    font: var(--rt-text-body-400-body-small);
  }

  .tire-quote__figure {
    margin: 0;
    font: var(--rt-text-fluid-display-xl-700-display-medium);
  }

  .tire-quote--booked .tire-quote__answer {
    flex-direction: row;
    justify-content: start;
  }

  .tire-quote__action {
    order: 2;
    z-index: 1;
    position: sticky;
    inset-block-end: 0;
    box-sizing: border-box;
    block-size: var(--rt-dimension-height-content-h-96);
    align-content: start;
    gap: var(--rt-dimension-gap-8);
    margin-inline: calc(-1 * var(--rt-dimension-padding-x-20));
    padding-inline: var(--rt-dimension-padding-x-20);
    background: var(--rt-color-scene-default-surface);
  }

  .tire-quote--booked .tire-quote__action {
    align-content: center;
  }

  .tire-quote__slot {
    font: var(--rt-text-body-500-body-small);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tire-quote__tire,
  .tire-quote__part {
    transition: none;
  }
}
</style>
