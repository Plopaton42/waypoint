<script setup lang="ts">
// La fiche d'un véhicule : quand il sera rendu, où il en est, ce qu'on lui fait. Une seule action
// pleine, celle qui le fait avancer.
import { computed, onBeforeUnmount, onMounted, ref } from "vue"
import BottomNav from "../../../components/bottom-nav/BottomNav.vue"
import Button from "../../../components/button/Button.vue"
import Card from "../../../components/card/Card.vue"
import PageHeader from "../../../components/page-header/PageHeader.vue"
import TabBar from "../../../components/tab-bar/TabBar.vue"
import Tag from "../../../components/tag/Tag.vue"
import RollingText from "../../RollingText.vue"
import { DAY, statuses, type Line } from "./data"
import { bottom, fileOf, go } from "./nav"
import SideNav from "./SideNav.vue"
import Toast from "./Toast.vue"
import { euros, hm, model, nextStep, useWorkshop } from "./useWorkshop"
import { EXTRA, visitsOf, wheelsOf } from "./vehicle-data"
import "./common.css"
import "./centre.css"
import "./vehicle.css"

const shop = useWorkshop()
const route = ref("")
const read = () => (route.value = window.location.hash.split("/")[3] ?? "")
read()
onMounted(() => window.addEventListener("hashchange", read))
onBeforeUnmount(() => window.removeEventListener("hashchange", read))

const job = computed(
  () =>
    shop.jobs.find((one) => one.id === route.value) ??
    shop.jobs.find((one) => one.status === "bloque") ??
    shop.jobs[0]!,
)
const tech = computed(() => shop.techs.find((one) => one.id === job.value.tech))
const blocked = computed(() => job.value.status === "bloque")
const start = computed(() => shop.startOf(job.value))
const end = computed(() => start.value + job.value.duration + (job.value.late ?? 0))
const ready = computed(() => Math.max(job.value.promised, end.value))
const late = computed(() => ready.value - job.value.promised)

// Sous le titre, les véhicules présents : on passe de l'un à l'autre sans revenir à la vue d'ensemble.
const tabs = computed(() =>
  shop.jobs
    .filter(
      (one) => one.id === job.value.id || ["arrive", "en-cours", "bloque"].includes(one.status),
    )
    .map((one) => ({ value: one.id, label: model(one.car) })),
)
const open = (id: string | number) => (window.location.hash = fileOf(String(id)))

// Le trajet du jour : quatre moments, et l'endroit où le véhicule se trouve.
const steps = computed(() => {
  // Un client déjà là est arrivé avant maintenant, même si son pont se libère plus tard.
  const came = Math.min(start.value - 10, job.value.status === "prevu" ? Infinity : DAY.now - 12)
  return [
    { label: "Arrivée", time: hm(came) },
    { label: tech.value?.bay ?? "Pont", time: tech.value ? hm(start.value) : "À trouver" },
    { label: "Fin du travail", time: tech.value ? hm(end.value) : "" },
    { label: "Restitution", time: hm(ready.value) },
  ]
})
const reached = computed(
  () => ({ prevu: 0, arrive: 1, "en-cours": 2, bloque: 2, termine: 4 })[job.value.status],
)
const along = computed(() => {
  if (job.value.status === "termine") return 1
  if (reached.value < 2) return 0
  const part = (shop.now.value - start.value) / (end.value - start.value)
  return (1 + Math.min(0.95, Math.max(0.05, part))) / 3
})

const states: Record<Line["state"], string> = {
  stock: "En stock",
  monte: "Fait",
  attente: "En attente",
}
const added = ref(new Set<string>())
const total = computed(() => job.value.price + (added.value.has(job.value.id) ? EXTRA.price : 0))
const wheels = computed(() => wheelsOf(job.value))
const past = computed(() => visitsOf(job.value))
const mm = (depth: number) => `${depth.toFixed(1).replace(".", ",")} mm`

const action = computed(() => {
  if (blocked.value) return "Accord reçu"
  if (!tech.value) return "Trouver un pont"
  // Le pont est encore pris : rien à faire avant l'heure prévue.
  if (job.value.status === "arrive" && start.value > shop.now.value) return undefined
  return nextStep[job.value.status]?.label
})
const act = () => {
  const one = job.value
  if (!tech.value) {
    const slot = shop.firstSlot(one)
    if (slot) shop.move(one, slot.tech.id, slot.start)
    else shop.say("Aucun créneau assez long aujourd'hui", "error")
    return
  }
  const agreed = blocked.value
  shop.advance(one)
  if (!agreed) return
  added.value.add(one.id)
  const back = shop.toast.value?.undo
  shop.say(`${one.car} : accord reçu, le travail reprend`, "ok", () => {
    back?.()
    added.value.delete(one.id)
  })
}
</script>

<template>
  <div class="ws ce ve">
    <SideNav class="ce-side" current="vehicule" />
    <main class="ce-main">
      <header class="ce-head">
        <nav class="ve-path" aria-label="Fil d'Ariane">
          <a class="ce-link" href="#/atelier/centre">Vue d'ensemble</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ job.plate }}</span>
        </nav>
        <PageHeader :title="job.car">
          <template v-if="action" #actions>
            <Button size="lg" :label="action" @click="act" />
          </template>
        </PageHeader>
        <div class="ce-sub">
          <TabBar
            :model-value="job.id"
            :items="tabs"
            aria-label="Véhicules à l'atelier"
            @update:model-value="open"
          />
          <Tag
            :label="blocked ? 'Attend un accord' : statuses[job.status]"
            :intent="blocked ? 'warning' : job.status === 'termine' ? 'success' : 'info'"
          />
        </div>
      </header>

      <div class="ce-page ve-page">
        <Card size="md" class="ve-trip">
          <div class="ve-ready">
            <h2 class="ce-label">
              {{ job.status === "termine" ? "Prêt depuis" : tech ? "Prêt à" : "Promis à" }}
            </h2>
            <strong><RollingText :text="hm(job.status === 'termine' ? end : ready)" /></strong>
            <p class="ce-note">
              <template v-if="!tech">Pas encore de pont</template>
              <template v-else>{{
                late ? `${late} min après l'heure promise` : `Promis à ${hm(job.promised)}`
              }}</template>
            </p>
          </div>
          <ol class="ve-track" :class="{ 'is-warm': blocked }" :style="{ '--at': along }">
            <li v-for="(step, i) in steps" :key="step.label" :class="{ 'is-done': i < reached }">
              <b>{{ step.label }}</b>{{ step.time }}
            </li>
          </ol>
        </Card>

        <Card size="md" class="ve-work" title="Travaux">
          <template #actions
            ><span class="ce-note">{{ tech ? `Avec ${tech.first}` : "À placer" }}</span></template
          >
          <ul class="ve-list">
            <li v-for="line in job.lines" :key="line.label">
              <span
                ><strong>{{ line.label }}</strong
                >{{ line.detail }}</span
              >
              <span>{{ states[line.state === "attente" ? "stock" : line.state] }}</span>
            </li>
            <li v-if="blocked || added.has(job.id)" :class="{ 'is-asked': blocked }">
              <span
                ><strong>{{ EXTRA.label }}</strong
                >{{ EXTRA.detail }}</span
              >
              <span>{{ blocked ? `Devis de ${euros(EXTRA.price)}` : "Accepté" }}</span>
            </li>
          </ul>
          <p class="ve-total">
            Total
            <strong class="ce-number"><RollingText :text="euros(total)" /></strong>
          </p>
        </Card>

        <Card size="md" class="ve-tyres" title="Pneus">
          <template #actions><span class="ce-note">Minimum légal : 1,6 mm</span></template>
          <div class="ve-car">
            <svg viewBox="0 0 120 200" aria-hidden="true">
              <rect
                v-for="(wheel, i) in wheels"
                :key="wheel.id"
                :x="i % 2 ? 101 : 5"
                :y="i < 2 ? 32 : 134"
                width="14"
                height="36"
                rx="5"
                :class="{ 'is-worn': wheel.worn }"
              />
              <path
                class="ve-body"
                d="M60 4c24 0 40 8 42 26l2 40v82c0 28-14 44-44 44s-44-16-44-44V70l2-40C20 12 36 4 60 4Z"
              />
              <path
                class="ve-glass"
                d="M28 70c10-7 54-7 64 0l-7 22c-12-4-38-4-50 0ZM33 164c12 4 42 4 54 0l5 14c-14 8-50 8-64 0Z"
              />
            </svg>
            <ul>
              <li v-for="wheel in wheels" :key="wheel.id" :class="{ 'is-worn': wheel.worn }">
                <strong>{{ mm(wheel.depth) }}</strong>{{ wheel.worn ? "À prévoir" : wheel.label }}
              </li>
            </ul>
          </div>
        </Card>

        <Card size="md" class="ve-who" title="Client">
          <strong>{{ job.customer }}</strong>
          <a class="ce-link" :href="`tel:${job.phone.replace(/ /g, '')}`">{{ job.phone }}</a>
          <dl>
            <div>
              <dt>Attend ici</dt>
              <dd>{{ job.onSite ? "Oui" : "Non" }}</dd>
            </div>
            <div>
              <dt>Plaque</dt>
              <dd>{{ job.plate }}</dd>
            </div>
            <div>
              <dt>Année</dt>
              <dd>{{ job.year }}</dd>
            </div>
            <div>
              <dt>Compteur</dt>
              <dd>{{ job.km.toLocaleString("fr-FR") }} km</dd>
            </div>
          </dl>
        </Card>

        <Card size="md" class="ve-past" title="Derniers passages">
          <ol>
            <li v-for="visit in past" :key="visit.date">
              <span class="ce-note">{{ visit.date }}</span>
              <strong>{{ visit.work }}</strong>
              {{ visit.km.toLocaleString("fr-FR") }} km, {{ euros(visit.price) }}
            </li>
          </ol>
        </Card>
      </div>
    </main>
    <BottomNav class="ce-bottom" model-value="vehicules" :items="bottom" @update:model-value="go" />
    <Toast :shop="shop" />
  </div>
</template>
