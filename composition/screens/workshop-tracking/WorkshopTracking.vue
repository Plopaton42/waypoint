<script setup lang="ts">
// Écran modèle « Suivi en atelier » : le client suit sa voiture et répond aux travaux proposés.
import { computed, reactive, ref, watch } from "vue"
import Button from "../../../components/button/Button.vue"
import Checkbox from "../../../components/checkbox/Checkbox.vue"
import PageHeader from "../../../components/page-header/PageHeader.vue"
import Switch from "../../../components/switch/Switch.vue"
import Tag from "../../../components/tag/Tag.vue"
import { icon } from "../../icons"
import {
  clock,
  currentStep,
  euros,
  garage,
  proposals,
  readyAt,
  service,
  steps,
  vehicle,
} from "./data"
import RollingText from "./RollingText.vue"
import "./workshop-tracking.css"

const Phone = icon("phone")
const Check = icon("wo-check")

const chosen = reactive<Record<string, boolean>>({ brakes: false, wipers: false })
const sent = ref(false)
const reminder = ref(true)
// Changer un choix après coup rouvre la réponse : rien à déverrouiller.
watch(chosen, () => (sent.value = false))

const added = computed(() => proposals.filter((item) => chosen[item.id]))
const total = computed(() => added.value.reduce((sum, item) => sum + item.price, service.price))
const ready = computed(() => added.value.reduce((sum, item) => sum + item.minutes, readyAt))
const action = computed(() =>
  added.value.length === 0 ? "Continuer sans ces travaux" : "Donner mon accord",
)
</script>

<template>
  <div class="tracking">
    <PageHeader
      size="lg"
      :title="`Votre ${vehicle.name} est à l'atelier`"
      :subtitle="`${garage} · ${vehicle.plate} · ${vehicle.mileage}`"
    >
      <template #actions>
        <Button variant="secondary" label="Appeler l'atelier" :leading-icon="Phone" />
      </template>
    </PageHeader>

    <div class="tracking__grid">
      <div class="tracking__main">
        <section class="tracking-card" aria-labelledby="ready-title">
          <div class="tracking-hero">
            <svg class="tracking-hero__mark" viewBox="0 0 252 247" aria-hidden="true">
              <path
                d="M143.6 0C109-.1 75.400 12.400 49.300 35.200 23.100 58 6.100 89.500 1.500 123.900-9.400 198.400 40 247 108.500 247c34.600.2 68-12.200 94.200-34.800 26.100-22.600 43.200-54 48-88.300C260.700 49.400 212.200 0 143.700 0Zm52.300 124c-6.800 47.600-41.700 74.800-80.500 74.800S49.400 171.600 56.200 124c6.800-47.600 41.700-75.800 80.500-75.800s66 28.200 59.200 75.800Z"
              />
            </svg>
            <h2 id="ready-title" class="tracking-hero__label">Prête à partir de</h2>
            <p class="tracking-hero__time" aria-live="polite">
              <RollingText :text="clock(ready)" />
            </p>
            <p class="tracking-hero__note">
              {{ sent ? "Heure confirmée par l'atelier" : "Selon les travaux que vous choisissez" }}
            </p>
          </div>
          <ol class="tracking-steps">
            <li
              v-for="(step, index) in steps"
              :key="step.label"
              class="tracking-step"
              :class="{ 'is-done': index < currentStep, 'is-current': index === currentStep }"
              :aria-current="index === currentStep ? 'step' : undefined"
            >
              <span class="tracking-step__bar"><span /></span>
              <span class="tracking-step__label">{{ step.label }}</span>
              <span class="tracking-step__detail">{{ step.detail || clock(ready) }}</span>
            </li>
          </ol>
        </section>

        <section class="tracking-card" aria-labelledby="proposal-title">
          <div class="tracking-heading">
            <h2 id="proposal-title">L'atelier vous propose deux travaux</h2>
            <p>Ils se font pendant que la voiture est sur le pont.</p>
          </div>
          <div class="tracking-proposals">
            <article v-for="item in proposals" :key="item.id" class="tracking-proposal">
              <Tag
                size="sm"
                :intent="item.urgent ? 'warning' : 'default'"
                :label="item.advice"
                class="tracking-proposal__tag"
              />
              <p class="tracking-proposal__finding">{{ item.finding }}</p>
              <div v-if="item.measure" class="tracking-gauge" aria-hidden="true">
                <span
                  v-for="n in item.measure.max"
                  :key="n"
                  :class="{
                    'is-left': n <= item.measure.value,
                    'is-limit': n === item.measure.limit,
                  }"
                />
              </div>
              <Checkbox
                v-model="chosen[item.id]"
                fill
                :label="item.label"
                :description="`${euros(item.price)}, ${item.minutes} min de plus`"
              />
            </article>
          </div>
        </section>
      </div>

      <aside class="tracking__side">
        <section class="tracking-card" aria-labelledby="bill-title">
          <div class="tracking-heading">
            <h2 id="bill-title">Votre facture</h2>
            <p>Vous réglez au retrait de la voiture.</p>
          </div>
          <TransitionGroup tag="ul" name="bill" class="tracking-bill">
            <li key="service">
              <div class="tracking-bill__line">
                <span>{{ service.label }}</span><strong>{{ euros(service.price) }}</strong>
              </div>
            </li>
            <li v-for="item in added" :key="item.id">
              <div class="tracking-bill__line">
                <span>{{ item.label }}</span><strong>{{ euros(item.price) }}</strong>
              </div>
            </li>
          </TransitionGroup>
          <div class="tracking-total">
            <span>Total</span>
            <strong aria-live="polite"><RollingText :text="euros(total)" /></strong>
          </div>
          <Transition name="swap" mode="out-in">
            <div v-if="!sent" class="tracking-action">
              <Button size="xl" :label="action" @click="sent = true" />
            </div>
            <div v-else class="tracking-sent" role="status">
              <Check class="tracking-sent__icon" />
              <p>
                <strong>L'atelier a votre réponse</strong>
                <span>Changez vos choix quand vous voulez avant le début des travaux.</span>
              </p>
            </div>
          </Transition>
        </section>
        <section class="tracking-card tracking-card--compact">
          <Switch
            v-model="reminder"
            fill
            label-position="start"
            label="M'envoyer un SMS quand elle est prête"
          />
        </section>
      </aside>
    </div>
  </div>
</template>
