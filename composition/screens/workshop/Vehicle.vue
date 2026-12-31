<script setup lang="ts">
// La fiche d'un véhicule : ce qui compte maintenant, en une phrase, avec l'action qui le fait avancer.
import { computed, onBeforeUnmount, onMounted, ref } from "vue"
import BottomNav from "../../../components/bottom-nav/BottomNav.vue"
import Button from "../../../components/button/Button.vue"
import Card from "../../../components/card/Card.vue"
import PageHeader from "../../../components/page-header/PageHeader.vue"
import PlateNumber from "../../../components/plate-number/PlateNumber.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { DAY, type Line } from "./data"
import { bottom, fileOf, go } from "./nav"
import SideNav from "./SideNav.vue"
import Toast from "./Toast.vue"
import { euros, hm, nextStep, useWorkshop } from "./useWorkshop"
import { EXTRA, visitsOf, wheelsOf } from "./vehicle-data"
import "./common.css"
import "./centre.css"
import "./vehicle.css"

const shop = useWorkshop()
const Previous = icon("chevron-left")
const Next = icon("chevron-right")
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

// Les véhicules présents, dans l'ordre de leur passage : on les parcourt sans revenir en arrière.
const present = computed(() =>
  shop.jobs
    .filter(
      (one) => one.id === job.value.id || ["arrive", "en-cours", "bloque"].includes(one.status),
    )
    .sort((a, b) => shop.startOf(a) - shop.startOf(b)),
)
const rank = computed(() => present.value.findIndex((one) => one.id === job.value.id))
const beside = (step: 1 | -1) => {
  const count = present.value.length
  return present.value[(rank.value + step + count) % count]!
}

// La phrase du haut : le blocage quand il y en a un, sinon l'heure.
const lead = computed(() => {
  const one = job.value
  if (blocked.value)
    return {
      text: "Attend l'accord du client,",
      figure: euros(EXTRA.price),
      note: `${EXTRA.label} fissuré. Véhicule promis à ${hm(one.promised)}.`,
    }
  if (!tech.value)
    return {
      text: "Sans pont, promis à",
      figure: hm(one.promised),
      note: one.onSite ? "Le client attend sur place." : "Le client repasse.",
    }
  if (one.status === "termine")
    return { text: "Prêt depuis", figure: hm(end.value), note: `Promis à ${hm(one.promised)}.` }
  const waits = one.status === "arrive" && start.value > shop.now.value
  return {
    text: "Prêt à",
    figure: hm(ready.value),
    note: late.value
      ? `${late.value} min après l'heure promise.`
      : waits
        ? `${tech.value.bay} se libère à ${hm(start.value)}.`
        : "À l'heure promise.",
  }
})

// Le trajet du jour : quatre moments, et l'endroit où le véhicule se trouve.
const steps = computed(() => {
  // Un client déjà là est arrivé avant maintenant, même si son pont se libère plus tard.
  const came = Math.min(start.value - 10, job.value.status === "prevu" ? Infinity : DAY.now - 12)
  return [
    { label: "Arrivée", time: hm(came) },
    { label: tech.value?.bay ?? "Pont", time: tech.value ? hm(start.value) : "À trouver" },
    { label: "Fin", time: tech.value ? hm(end.value) : "" },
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
const thinnest = computed(() =>
  wheels.value.reduce((least, wheel) => (wheel.depth < least.depth ? wheel : least)),
)
const past = computed(() => visitsOf(job.value))
const mm = (depth: number) => `${depth.toFixed(1).replace(".", ",")} mm`

const action = computed(() => {
  if (blocked.value) return "Valider le devis"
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
  shop.say(`${one.car} : devis validé, le travail reprend`, "ok", () => {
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
          <span aria-current="page">{{ job.car }}</span>
        </nav>
        <div class="ve-title">
          <PageHeader :title="job.car" />
          <PlateNumber size="md" :label="job.plate" />
        </div>
        <div class="ce-sub">
          <p class="ve-facts">
            <span>{{ job.year }}</span>
            <span>{{ job.km.toLocaleString("fr-FR") }} km</span>
          </p>
          <nav class="ve-step" aria-label="Véhicules à l'atelier">
            <Button
              variant="ghost"
              size="sm"
              icon-only
              :leading-icon="Previous"
              :label="`Précédent : ${beside(-1).car}`"
              :href="fileOf(beside(-1).id)"
            />
            <span>{{ rank + 1 }} sur {{ present.length }} à l'atelier</span>
            <Button
              variant="ghost"
              size="sm"
              icon-only
              :leading-icon="Next"
              :label="`Suivant : ${beside(1).car}`"
              :href="fileOf(beside(1).id)"
            />
          </nav>
        </div>
      </header>

      <div class="ce-page ve-page">
        <Card size="md" class="ve-trip">
          <div class="ve-lead">
            <div>
              <h2>{{ lead.text }} <RollingText :text="lead.figure" /></h2>
              <p class="ce-note">{{ lead.note }}</p>
            </div>
            <Button v-if="action" size="lg" :label="action" @click="act" />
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
            {{
              blocked ? "Total sans le devis" : added.has(job.id) ? "Total, devis compris" : "Total"
            }}
            <strong class="ce-number"><RollingText :text="euros(total)" /></strong>
          </p>
        </Card>

        <Card size="md" class="ve-tyres" title="Pneus">
          <template #actions><span class="ce-note">Minimum légal : 1,6 mm</span></template>
          <ul class="ve-wheels">
            <li
              v-for="wheel in wheels"
              :key="wheel.id"
              :class="{ 'is-thinnest': wheel === thinnest, 'is-worn': wheel.worn }"
            >
              {{ wheel.id }}
              <strong>{{ mm(wheel.depth) }}</strong>
              <span v-if="wheel === thinnest">{{ wheel.worn ? "À prévoir" : "Le plus usé" }}</span>
            </li>
          </ul>
        </Card>

        <Card size="md" class="ve-who" title="Client">
          <template #actions
            ><span class="ce-note">{{
              job.onSite ? "Attend sur place" : "Absent du centre"
            }}</span></template
          >
          <strong>{{ job.customer }}</strong>
          <a class="ce-link" :href="`tel:${job.phone.replace(/ /g, '')}`">{{ job.phone }}</a>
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
