<script setup>
// Solution d'essai écrite à la main (bras B) : sert à vérifier la chaîne de mesure, pas à juger un agent.
import { computed, ref } from "vue"
import { AppBar, Button, DayStrip, Drawer, Radio } from "@plopaton42/waypoint-vue"
import data from "./data.json"

const day = ref(data.jours[0])
const slot = ref("")
const days = data.jours.map((date) => ({ date }))
const period = ref("all")
const open = ref(false)
const periods = [
  { value: "all", label: "Toute la journée" },
  { value: "am", label: "Matin" },
  { value: "pm", label: "Après-midi" },
]
const slots = computed(() =>
  data.creneaux
    .filter((c) => period.value === "all" || c.id < "1200" === (period.value === "am"))
    .map((c) => ({
      value: c.id,
      label: c.heure,
      description: c.id === "1000" ? "Complet" : c.detail,
      disabled: c.id === "1000",
    })),
)
// Sans déclencheur dans le slot `trigger`, le Drawer ne rend pas le focus tout seul.
const restoreFocus = (isOpen) =>
  !isOpen && setTimeout(() => document.querySelector('[data-bench="primary-action"]').focus(), 400)
const recap = computed(() => {
  const date = new Date(`${day.value}T00:00:00`)
  const label = date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })
  return `${label}, ${data.creneaux.find((c) => c.id === slot.value)?.heure ?? ""}`
})
const canContinue = computed(() => !!slot.value)
</script>

<template>
  <div class="screen">
    <AppBar show-back title="Prendre rendez-vous" />
    <main class="content">
      <section class="block rt-text-body-400-body-medium">
        <p class="rt-text-body-700-body-medium">{{ data.prestation.nom }}</p>
        <p>{{ data.prestation.duree }} · {{ data.prestation.prix }}</p>
        <p>{{ data.centre.nom }}</p>
      </section>
      <section class="block">
        <h2 class="rt-text-body-700-body-large">Quel jour ?</h2>
        <DayStrip
          v-model="day"
          data-bench="day-picker"
          :start="data.jours[0]"
          :count="7"
          :items="days"
          :today="data.today"
          aria-label="Jour du rendez-vous"
        />
      </section>
      <section class="block">
        <h2 id="slot-question" class="rt-text-body-700-body-large">À quelle heure ?</h2>
        <Radio
          v-model="period"
          data-bench="period"
          :items="periods"
          variant="plain"
          aria-label="Période"
        />
        <Radio
          v-model="slot"
          data-bench="slot-group"
          :items="slots"
          fill
          aria-label="À quelle heure ?"
        />
      </section>
    </main>
    <footer class="actions">
      <Button
        data-bench="primary-action"
        label="Continuer"
        size="lg"
        :disabled="!canContinue"
        @click="open = true"
      />
    </footer>
    <Drawer v-model:open="open" @update:open="restoreFocus" title="Votre rendez-vous">
      <p>{{ recap }}</p>
      <template #footer>
        <Button label="Confirmer" size="lg" @click="open = false" />
      </template>
    </Drawer>
  </div>
</template>

<style scoped>
.screen {
  min-height: 100vh;
  background: var(--rt-color-scene-ambient-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
  font-family: "DM Sans", sans-serif;
}
.content {
  display: grid;
  gap: var(--rt-dimension-gap-24);
  padding: var(--rt-dimension-padding-x-16);
}
.block {
  display: grid;
  gap: var(--rt-dimension-gap-8);
  padding: var(--rt-dimension-padding-x-16);
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
}
h2,
p {
  margin: 0;
}
.actions {
  position: sticky;
  bottom: 0;
  display: grid;
  padding: var(--rt-dimension-padding-x-16);
  background: var(--rt-color-scene-default-surface);
}
</style>
