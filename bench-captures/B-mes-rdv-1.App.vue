<script setup>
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

const vue = ref("avenir")
const onglets = [
  { value: "avenir", label: "À venir" },
  { value: "passes", label: "Passés" },
]

const filtresOuverts = ref(false)
const filtresAppliques = ref([])
const brouillon = ref([])

function ouvrirFiltres(open) {
  if (open) brouillon.value = [...filtresAppliques.value]
  filtresOuverts.value = open
}
function basculer(id, coche) {
  brouillon.value = coche
    ? [...brouillon.value, id]
    : brouillon.value.filter((v) => v !== id)
}
function reinitialiser() {
  brouillon.value = []
}
function appliquer() {
  filtresAppliques.value = [...brouillon.value]
  filtresOuverts.value = false
}

const libelleFiltrer = computed(() =>
  filtresAppliques.value.length
    ? `Filtrer (${filtresAppliques.value.length})`
    : "Filtrer"
)

const liste = computed(() =>
  data.rendezVous
    .filter((r) =>
      vue.value === "avenir" ? r.date >= data.today : r.date < data.today
    )
    .filter(
      (r) =>
        !filtresAppliques.value.length ||
        filtresAppliques.value.includes(r.categorie)
    )
    .sort((a, b) =>
      vue.value === "avenir"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date)
    )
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

const intents = {
  Confirmé: "success",
  "En attente": "warning",
  Terminé: "default",
}

const nav = ref("rdv")
const navItems = data.navigation.map((n) => ({ value: n.id, label: n.label }))
</script>

<template>
  <div class="ecran">
    <main class="contenu">
      <PageHeader title="Mes rendez-vous" subtitle="Atelier et pneus" />

      <TabBar
        v-model="vue"
        :items="onglets"
        fill
        aria-label="Période des rendez-vous"
      />

      <div class="outils">
        <Drawer
          :open="filtresOuverts"
          title="Filtrer par catégorie"
          side="bottom"
          @update:open="ouvrirFiltres"
        >
          <template #trigger>
            <Button
              data-bench="open-filters"
              variant="outlined"
              size="md"
              :label="libelleFiltrer"
              aria-haspopup="dialog"
            />
          </template>

          <div class="choix" role="group" aria-label="Catégories">
            <Checkbox
              v-for="f in data.filtres"
              :key="f.id"
              variant="row"
              fill
              :label="f.label"
              :model-value="brouillon.includes(f.id)"
              @update:model-value="(v) => basculer(f.id, v)"
            />
          </div>

          <template #footer>
            <Button
              variant="outlined"
              size="lg"
              label="Réinitialiser"
              :disabled="!brouillon.length"
              @click="reinitialiser"
            />
            <Button size="lg" label="Appliquer" @click="appliquer" />
          </template>
        </Drawer>
      </div>

      <section class="bloc" aria-live="polite">
        <h2 class="sr-only">
          {{ vue === "avenir" ? "Rendez-vous à venir" : "Rendez-vous passés" }}
        </h2>
        <ul v-if="liste.length" class="liste">
          <li v-for="r in liste" :key="r.id" class="rdv">
            <div class="rdv__tete">
              <p class="rdv__date">{{ dateLisible(r.date) }}</p>
              <Tag :label="r.statut" :intent="intents[r.statut]" size="sm" />
            </div>
            <p class="rdv__heure">{{ r.heure }}</p>
            <p class="rdv__prestation">{{ r.prestation }}</p>
            <p class="rdv__centre">{{ r.centre }}</p>
          </li>
        </ul>
        <p v-else class="vide">Aucun rendez-vous pour ces critères.</p>
      </section>

      <Button
        class="principal"
        data-bench="primary-action"
        size="lg"
        label="Prendre un rendez-vous"
      />
    </main>

    <BottomNav v-model="nav" :items="navItems" class="nav" />
  </div>
</template>

<style>
body {
  margin: 0;
  background: var(--rt-color-scene-default-surface-alt);
}
</style>

<style scoped>
.ecran {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--rt-color-scene-default-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
}

.contenu {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-24);
  padding: var(--rt-dimension-padding-y-24) var(--rt-dimension-padding-x-16);
}

.outils {
  display: flex;
  gap: var(--rt-dimension-gap-8);
}

.choix {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-4);
}

.bloc {
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
  box-shadow: var(--rt-effect-elevation-sm);
  padding: var(--rt-dimension-padding-y-8) var(--rt-dimension-padding-x-16);
}

.liste {
  list-style: none;
  margin: 0;
  padding: 0;
}

.rdv {
  display: flex;
  flex-direction: column;
  gap: var(--rt-dimension-gap-4);
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-0);
}

.rdv + .rdv {
  border-top: var(--rt-dimension-gap-2) solid
    var(--rt-color-scene-default-border-subtle);
}

.rdv p {
  margin: 0;
}

.rdv__tete {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--rt-dimension-gap-8);
  margin-bottom: var(--rt-dimension-gap-4);
}

.rdv__date {
  font: var(--rt-text-fluid-sub-heading-sm-700-sub-heading-small);
}

.rdv__heure {
  font: var(--rt-text-body-700-body-medium);
}

.rdv__prestation {
  font: var(--rt-text-body-400-body-medium);
}

.rdv__centre {
  font: var(--rt-text-body-400-body-small);
  color: var(--rt-color-scene-default-on-surface-subtle);
}

.vide {
  margin: 0;
  padding: var(--rt-dimension-padding-y-16) var(--rt-dimension-padding-x-0);
  font: var(--rt-text-body-400-body-medium);
  color: var(--rt-color-scene-default-on-surface-subtle);
}

.principal {
  width: 100%;
}

.nav {
  position: sticky;
  bottom: var(--rt-dimension-gap-0);
}

.sr-only {
  position: absolute;
  width: var(--rt-dimension-gap-2);
  height: var(--rt-dimension-gap-2);
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  margin: calc(-1 * var(--rt-dimension-gap-2));
  padding: var(--rt-dimension-padding-x-0);
}
</style>
