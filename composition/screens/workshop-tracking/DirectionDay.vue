<script setup lang="ts">
// Direction « La journée » : la question du client est « quand ? ». L'écran est une règle d'heures,
// chaque travail accepté y pose un bloc et pousse l'heure de retrait.
import { computed } from "vue"
import Button from "../../../components/button/Button.vue"
import Tag from "../../../components/tag/Tag.vue"
import Switch from "../../../components/switch/Switch.vue"
import { icon } from "../../icons"
import { clock, euros, garage, proposals, readyAt, service, vehicle } from "./data"
import RollingText from "./RollingText.vue"
import { useWorkshop } from "./useWorkshop"

const Check = icon("check-wide")
const { chosen, sent, added, total, ready, action } = useWorkshop()

const from = 13 * 60
const to = 18 * 60
const at = (minutes: number) => `${((minutes - from) / (to - from)) * 100}%`
const span = (minutes: number) => `${(minutes / (to - from)) * 100}%`
const marks = Array.from({ length: (to - from) / 15 + 1 }, (_, i) => from + i * 15)
const noon = 14 * 60 + 10
const start = 13 * 60 + 30

// Les travaux s'enchaînent dans l'ordre où l'atelier les fait.
const blocks = computed(() => {
  let cursor = readyAt
  return added.value.map((item) => {
    const block = { ...item, start: cursor }
    cursor += item.minutes
    return block
  })
})
</script>

<template>
  <div class="day">
    <header class="day__head">
      <p>{{ vehicle.name }}, {{ vehicle.plate }}</p>
      <p>{{ garage }}</p>
    </header>

    <section class="day__rail" aria-label="La journée de votre voiture">
      <h1 class="day__title" :style="{ '--at': at(ready) }">
        <span>Prête à</span>
        <strong aria-live="polite"><RollingText :text="clock(ready)" /></strong>
      </h1>
      <div class="day__track">
        <span class="day__flag" :style="{ left: at(ready) }" />
        <span
          class="day__block day__block--base"
          :style="{
            left: at(start),
            width: span(readyAt - start),
            '--done': `${((noon - start) / (readyAt - start)) * 100}%`,
          }"
          ><span>{{ service.label }}</span></span
        >
        <TransitionGroup name="block">
          <span
            v-for="block in blocks"
            :key="block.id"
            class="day__block"
            :class="`day__block--${block.id}`"
            :style="{ left: at(block.start), width: span(block.minutes) }"
            >+{{ block.minutes }}{{ block.minutes > 20 ? " min" : "" }}</span
          >
        </TransitionGroup>
        <span class="day__now" :style="{ left: at(noon) }"><em>Maintenant</em></span>
      </div>
      <div class="day__scale" aria-hidden="true">
        <span
          v-for="mark in marks"
          :key="mark"
          :class="{ 'is-hour': mark % 60 === 0 }"
          :style="{ left: at(mark) }"
          ><em v-if="mark % 60 === 0">{{ mark / 60 }} h</em></span
        >
      </div>
    </section>

    <section class="day__list" aria-label="Travaux">
      <div class="day__row day__row--done">
        <h2>{{ service.label }}</h2>
        <p>Prévu au rendez-vous. Compris dans le total.</p>
        <span class="day__time">2 h</span>
        <strong>{{ euros(service.price) }}</strong>
        <Tag intent="info" label="En cours" />
      </div>
      <label
        v-for="item in proposals"
        :key="item.id"
        class="day__row"
        :class="{ 'is-on': chosen[item.id] }"
      >
        <h2>{{ item.label }}</h2>
        <p>
          <b :class="{ 'is-urgent': item.urgent }">{{ item.advice }}.</b> {{ item.finding }}
        </p>
        <span class="day__time">{{ item.minutes }} min</span>
        <strong>{{ euros(item.price) }}</strong>
        <Switch v-model="chosen[item.id]" :label="item.label" :show-label="false" />
      </label>
    </section>

    <footer class="day__foot">
      <p>
        Vous réglerez
        <strong aria-live="polite"><RollingText :text="euros(total)" /></strong>
        au retrait.
      </p>
      <Button
        size="xxl"
        :label="sent ? 'Accord envoyé' : action"
        :leading-icon="sent ? Check : undefined"
        @click="sent = true"
      />
    </footer>
  </div>
</template>

<style>
.day {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 40px 64px 48px;
  background: var(--rt-color-scene-default-surface);
  color: var(--rt-color-scene-default-on-surface);
}
.day :is(h1, h2, p) {
  margin: 0;
  letter-spacing: normal;
}
.day em {
  font-style: normal;
}
.day__head {
  display: flex;
  justify-content: space-between;
  font: var(--rt-text-body-500-body-medium);
}
.day__head p + p {
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.day__rail {
  margin-top: 40px;
}
.day .day__title {
  position: relative;
  left: var(--at);
  display: inline-grid;
  white-space: nowrap;
  transform: translateX(-50%);
  transition: left var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
}
.day__title > span {
  font: var(--rt-text-body-500-body-large);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.day__title strong {
  font:
    700 clamp(72px, 10.5vw, 168px) / 0.95 "DM Sans",
    sans-serif;
  letter-spacing: -0.055em;
}
.day__track {
  position: relative;
  height: 120px;
  margin-top: var(--rt-dimension-gap-24);
}
.day__flag {
  position: absolute;
  z-index: 2;
  top: -16px;
  bottom: -12px;
  width: 3px;
  background: var(--rt-color-scene-default-on-surface);
  transition: left var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
}
.day__block {
  position: absolute;
  top: 0;
  bottom: 0;
  box-sizing: border-box;
  overflow: hidden;
  padding: var(--rt-dimension-padding-y-14) var(--rt-dimension-padding-x-16);
  border-right: 3px solid var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-8);
  background: var(--rt-color-action-primary-surface);
  color: var(--rt-color-action-primary-on-surface);
  box-shadow: inset 0 -10px 0
    color-mix(in srgb, var(--rt-color-scene-default-on-surface) 18%, transparent);
  font: var(--rt-text-body-700-body-medium);
  white-space: nowrap;
  transform-origin: left;
  transition: left var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
}
.day__block--base {
  background: linear-gradient(
    90deg,
    var(--rt-color-action-secondary-surface-hover) var(--done),
    var(--rt-color-scene-ambient-surface-inverse) var(--done)
  );
  color: var(--rt-color-scene-ambient-on-surface);
}
.day__block--base span {
  position: absolute;
  right: var(--rt-dimension-padding-x-8);
  left: calc(var(--done) + var(--rt-dimension-padding-x-12));
}
.day__block--wipers {
  padding-inline: var(--rt-dimension-padding-x-8);
  background: var(--rt-color-scene-ambient-on-surface);
}
.block-enter-active,
.block-leave-active {
  transition:
    transform var(--rt-motion-duration-450) var(--rt-motion-easing-bounce),
    left var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
}
.block-enter-from,
.block-leave-to {
  transform: scaleX(0);
}
.day__now {
  position: absolute;
  top: -10px;
  bottom: -10px;
  width: 0;
  border-left: 2px dashed var(--rt-color-scene-default-on-surface);
}
.day__now em {
  position: absolute;
  bottom: 100%;
  left: 0;
  translate: -50% -4px;
  font: var(--rt-text-body-500-body-small);
}
.day__scale {
  position: relative;
  height: 44px;
  margin-top: var(--rt-dimension-gap-12);
}
.day__scale span {
  position: absolute;
  width: 1px;
  height: 8px;
  background: var(--rt-color-scene-default-border);
}
.day__scale .is-hour {
  height: 16px;
  background: var(--rt-color-scene-default-on-surface);
}
.day__scale em {
  position: absolute;
  top: 20px;
  left: 50%;
  translate: -50%;
  font: var(--rt-text-body-500-body-small);
  color: var(--rt-color-scene-default-on-surface-subtle);
  white-space: nowrap;
}
.day__list {
  margin-top: 36px;
  border-top: 2px solid var(--rt-color-scene-default-on-surface);
}
.day__row {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 5fr) 80px 110px 88px;
  align-items: center;
  gap: var(--rt-dimension-gap-24);
  min-height: 76px;
  border-bottom: 1px solid var(--rt-color-scene-default-border-subtle);
  font: var(--rt-text-body-400-body-medium);
}
label.day__row {
  cursor: pointer;
}
.day__row h2 {
  font: var(--rt-text-fluid-heading-sm-700-heading-03);
  letter-spacing: -0.02em;
  transition: translate var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
}
label.day__row:hover h2 {
  translate: 6px;
}
.day__row p,
.day__time {
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.day__row b {
  color: var(--rt-color-scene-default-on-surface);
}
.day__row .is-urgent {
  color: var(--rt-color-feedback-orange-on-surface);
}
.day__time,
.day__row > strong {
  text-align: right;
}
.day__row > :last-child {
  justify-self: end;
}
.day__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--rt-dimension-gap-24);
  margin-top: auto;
  padding-top: var(--rt-dimension-padding-y-32);
  font: var(--rt-text-fluid-sub-heading-sm-1000-sub-heading-large);
  color: var(--rt-color-scene-default-on-surface-subtle);
}
.day__foot strong {
  color: var(--rt-color-scene-default-on-surface);
  font-weight: 700;
}
@media (width <= 800px) {
  .day {
    padding: 24px 20px;
  }
  .day .day__title {
    left: 0;
    transform: none;
  }
  .day .day__title {
    margin-bottom: var(--rt-dimension-gap-40);
  }
  .day__block {
    padding-inline: var(--rt-dimension-padding-x-8);
    font: var(--rt-text-body-700-body-small);
    white-space: normal;
  }
  .day__block--wipers {
    font-size: 0;
  }
  .day__row {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--rt-dimension-gap-4) var(--rt-dimension-gap-16);
    padding: var(--rt-dimension-padding-y-16) 0;
  }
  .day__row h2 {
    grid-column: 1;
  }
  .day__row p {
    grid-column: 1;
  }
  .day__row > strong {
    grid-area: 1 / 2;
  }
  .day__row > :last-child {
    grid-area: 2 / 2;
  }
  .day__time {
    display: none;
  }
  .day__foot {
    flex-direction: column;
    align-items: stretch;
  }
}
@media (prefers-reduced-motion: reduce) {
  .day * {
    transition: none !important;
  }
}
</style>
