<script setup>
// Solution d'essai écrite à la main (bras B) : sert à vérifier la chaîne de mesure.
import { computed, ref } from "vue"
import {
  BottomNav,
  Button,
  Checkbox,
  Drawer,
  PageHeader,
  TabBar,
  Tag,
} from "@plopaton42/waypoint-vue"
import data from "./data.json"

const tab = ref("avenir")
const open = ref(false)
const picked = ref(Object.fromEntries(data.filtres.map((f) => [f.id, false])))
const applied = ref([])
const nav = ref("rdv")
const tabs = [
  { value: "avenir", label: "À venir" },
  { value: "passes", label: "Passés" },
]
const intent = { Confirmé: "success", "En attente": "warning", Terminé: "default" }
const list = computed(() =>
  data.rendezVous
    .filter((r) => (tab.value === "avenir" ? r.date >= data.today : r.date < data.today))
    .filter((r) => !applied.value.length || applied.value.includes(r.categorie)),
)
const fmt = (iso) =>
  new Date(iso).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })
function apply() {
  applied.value = Object.keys(picked.value).filter((k) => picked.value[k])
  open.value = false
}
</script>

<template>
  <div class="screen">
    <PageHeader title="Mes rendez-vous" subtitle="Atelier et pneus" />
    <main class="content">
      <TabBar v-model="tab" :items="tabs" aria-label="Période" />
      <Drawer v-model:open="open" title="Filtrer" show-close>
        <template #trigger>
          <Button data-bench="open-filters" label="Filtrer" variant="outlined" size="sm" />
        </template>
        <div class="filters">
          <Checkbox
            v-for="f in data.filtres"
            :key="f.id"
            v-model="picked[f.id]"
            :label="f.label"
            variant="row"
            fill
          />
        </div>
        <template #footer>
          <Button label="Appliquer" @click="apply" />
        </template>
      </Drawer>
      <ul class="list">
        <li v-for="r in list" :key="r.id" class="card">
          <Tag :label="r.statut" :intent="intent[r.statut]" size="sm" />
          <p class="rt-text-body-700-body-medium">{{ fmt(r.date) }} à {{ r.heure }}</p>
          <p class="rt-text-body-400-body-medium">{{ r.prestation }}</p>
          <p class="rt-text-body-400-body-small">{{ r.centre }}</p>
        </li>
      </ul>
      <Button data-bench="primary-action" label="Prendre un rendez-vous" size="lg" />
    </main>
    <BottomNav
      v-model="nav"
      :items="data.navigation.map((n) => ({ value: n.id, label: n.label }))"
      aria-label="Navigation principale"
    />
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
  gap: var(--rt-dimension-gap-16);
  padding: var(--rt-dimension-padding-x-16);
}
.list {
  display: grid;
  gap: var(--rt-dimension-gap-12);
  margin: 0;
  padding: 0;
  list-style: none;
}
.card {
  display: grid;
  gap: var(--rt-dimension-gap-4);
  justify-items: start;
  padding: var(--rt-dimension-padding-x-16);
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
}
.card p {
  margin: 0;
}
.filters {
  display: grid;
  gap: var(--rt-dimension-gap-8);
}
</style>
