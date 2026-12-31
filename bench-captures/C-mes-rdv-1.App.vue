<script setup>
import { computed, nextTick, ref } from "vue"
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

const onglet = ref("avenir")
const onglets = [
  { value: "avenir", label: "À venir" },
  { value: "passes", label: "Passés" },
]

const navItems = data.navigation.map((n) => ({ value: n.id, label: n.label }))
const navActive = ref("rdv")

/* Filtres : `brouillon` dans le panneau, `actifs` appliqués à la liste */
const panneauOuvert = ref(false)
const actifs = ref([])
const brouillon = ref({})
const boutonFiltrer = ref(null)

function ouvrirFiltres() {
  brouillon.value = Object.fromEntries(
    data.filtres.map((f) => [f.id, actifs.value.includes(f.id)]),
  )
  panneauOuvert.value = true
}

function onOpenChange(valeur) {
  if (valeur && !panneauOuvert.value) ouvrirFiltres()
  panneauOuvert.value = valeur
  if (!valeur) rendreFocus()
}

function appliquer() {
  actifs.value = data.filtres.map((f) => f.id).filter((id) => brouillon.value[id])
  panneauOuvert.value = false
  rendreFocus()
}

function reinitialiser() {
  brouillon.value = Object.fromEntries(data.filtres.map((f) => [f.id, false]))
}

function rendreFocus() {
  nextTick(() => {
    const el = boutonFiltrer.value?.$el ?? boutonFiltrer.value
    if (el && typeof el.focus === "function") el.focus()
  })
}

function compter(categorie) {
  return data.rendezVous.filter((r) => r.categorie === categorie && dansOnglet(r)).length
}

function dansOnglet(r) {
  return onglet.value === "avenir" ? r.date >= data.today : r.date < data.today
}

const liste = computed(() =>
  data.rendezVous
    .filter(dansOnglet)
    .filter((r) => actifs.value.length === 0 || actifs.value.includes(r.categorie))
    .sort((a, b) =>
      onglet.value === "avenir" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
    ),
)

const libelleFiltrer = computed(() =>
  actifs.value.length ? `Filtrer (${actifs.value.length})` : "Filtrer",
)

const resumeFiltres = computed(() =>
  data.filtres
    .filter((f) => actifs.value.includes(f.id))
    .map((f) => f.label)
    .join(", "),
)

const formatDate = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})
function dateLisible(iso) {
  const texte = formatDate.format(new Date(`${iso}T00:00:00Z`))
  return texte.charAt(0).toUpperCase() + texte.slice(1)
}

const intents = { "Confirmé": "success", "En attente": "warning", "Terminé": "default" }
</script>

<template>
  <div class="screen">
    <main class="content">
      <PageHeader title="Mes rendez-vous" subtitle="Atelier et pneus" />

      <TabBar
        v-model="onglet"
        :items="onglets"
        fill
        aria-label="Période des rendez-vous"
      />

      <section class="block" aria-labelledby="titre-liste">
        <div class="toolbar">
          <div class="toolbar-text">
            <h2 id="titre-liste" class="rt-text-fluid-sub-heading-sm-700-sub-heading-small title">
              {{ onglet === "avenir" ? "Rendez-vous à venir" : "Rendez-vous passés" }}
            </h2>
            <p v-if="resumeFiltres" class="rt-text-caption-400-caption-medium muted">
              Filtré : {{ resumeFiltres }}
            </p>
          </div>
          <Drawer
            :open="panneauOuvert"
            side="bottom"
            title="Filtrer les rendez-vous"
            description="Choisissez une ou plusieurs catégories."
            @update:open="onOpenChange"
          >
            <template #trigger>
              <Button
                ref="boutonFiltrer"
                data-bench="open-filters"
                :label="libelleFiltrer"
                variant="secondary"
                size="sm"
                aria-haspopup="dialog"
                @click="ouvrirFiltres"
              />
            </template>

            <fieldset class="filters">
              <legend class="rt-text-body-700-body-small legend">Catégorie</legend>
              <Checkbox
                v-for="f in data.filtres"
                :key="f.id"
                v-model="brouillon[f.id]"
                :label="f.label"
                :count="compter(f.id)"
                variant="row"
                fill
              />
            </fieldset>

            <template #footer>
              <Button label="Réinitialiser" variant="ghost" @click="reinitialiser" />
              <Button label="Appliquer" @click="appliquer" />
            </template>
          </Drawer>
        </div>

        <ul v-if="liste.length" class="list">
          <li v-for="r in liste" :key="r.id" class="card">
            <div class="card-head">
              <p class="rt-text-body-700-body-medium strong">
                {{ dateLisible(r.date) }}
              </p>
              <Tag :label="r.statut" :intent="intents[r.statut]" size="sm" />
            </div>
            <p class="rt-text-body-500-body-small strong">{{ r.heure }}</p>
            <p class="rt-text-body-400-body-medium">{{ r.prestation }}</p>
            <p class="rt-text-body-400-body-small muted">{{ r.centre }}</p>
          </li>
        </ul>
        <p v-else class="rt-text-body-400-body-medium muted empty" role="status">
          Aucun rendez-vous ne correspond.
        </p>
      </section>

      <Button
        data-bench="primary-action"
        label="Prendre un rendez-vous"
        size="lg"
        class="primary"
      />
    </main>

    <BottomNav v-model="navActive" :items="navItems" class="nav" />
  </div>
</template>

<style scoped>
.screen {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--rt-color-scene-ambient-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-24);
  padding: var(--rt-dimension-padding-y-24) var(--rt-dimension-padding-x-16);
}

.block {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-16);
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--rt-dimension-gap-8);
}

.toolbar-text {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-4);
}

.title,
.strong {
  color: var(--rt-color-scene-default-on-surface);
}

.muted {
  color: var(--rt-color-scene-default-on-surface-subtle);
}

h2,
p,
ul,
fieldset,
legend {
  margin: var(--rt-dimension-gap-0);
  padding: var(--rt-dimension-gap-0);
}

.list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-12);
}

.card {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-8);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-16);
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--rt-dimension-gap-8);
}

.empty {
  padding: var(--rt-dimension-padding-y-24) var(--rt-dimension-padding-x-16);
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
  text-align: center;
}

.filters {
  border: none;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-4);
}

.legend {
  margin-bottom: var(--rt-dimension-gap-8);
  color: var(--rt-color-scene-default-on-surface);
}

.primary {
  width: 100%;
}

.nav {
  position: sticky;
  bottom: var(--rt-dimension-gap-0);
}
</style>
