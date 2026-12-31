<script setup lang="ts">
// Essai C, la file du jour : on ne regarde pas une grille, on traite une liste. Ce qui bloque est en
// haut, ce qui est fini se replie, et la fiche reste ouverte à droite.
import { computed, nextTick, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { DAY, statuses, type Job, type Status } from "./data"
import JobRecord from "./JobRecord.vue"
import Plate from "./Plate.vue"
import StatusMark from "./StatusMark.vue"
import Toast from "./Toast.vue"
import { carName, endOf, hm, span, useWorkshop } from "./useWorkshop"
import "./common.css"
import "./queue.css"

const shop = useWorkshop()
const { jobs, techs, selected, selectedId, query, now, stats } = shop
const total = DAY.close - DAY.open
const x = (minutes: number) => `${((minutes - DAY.open) / total) * 100}%`

const Search = icon("search")
const Chevron = icon("chevron-down")
const Plus = icon("navigation-add-more")
const Garage = icon("garage")
const Up = icon("list-chevrons-up-down")

const late = (job: Job) => Boolean((job.status === "en-cours" && job.late) || shop.pushed(job))
type View = {
  id: string
  label: string
  icon: ReturnType<typeof icon>
  test: (job: Job) => boolean
}
const views: View[] = [
  { id: "tout", label: "Toute la journée", icon: icon("calendar-day"), test: () => true },
  { id: "retard", label: "En retard", icon: icon("timer"), test: late },
  {
    id: "place",
    label: "Clients sur place",
    icon: icon("people"),
    test: (j) => Boolean(j.onSite) && j.status !== "termine",
  },
  { id: "placer", label: "Sans technicien", icon: icon("calendar-repeat"), test: (j) => !j.tech },
]
const team = techs.map((tech) => ({
  id: tech.id,
  label: tech.name,
  bay: tech.bay,
  initials: tech.initials,
}))
const viewId = ref("tout")
const view = computed(() => views.find((v) => v.id === viewId.value))
const person = computed(() => team.find((t) => t.id === viewId.value))
const inView = (job: Job) =>
  person.value ? job.tech === person.value.id : (view.value?.test(job) ?? true)
const title = computed(() =>
  viewId.value === "tout" ? "Jeudi 14 janvier" : (person.value?.label ?? view.value?.label),
)

const others = [
  { label: "Devis", icon: icon("file-edit"), count: 5 },
  { label: "Pièces et pneus", icon: icon("package") },
  { label: "Clients", icon: icon("people-card") },
  { label: "Activité", icon: icon("navigation-dashboard") },
]
const order: Status[] = ["bloque", "en-cours", "arrive", "prevu", "termine"]
const closed = ref<Partial<Record<Status, boolean>>>({ termine: true })
const groups = computed(() =>
  order
    .map((status) => ({
      status,
      jobs: jobs
        .filter((job) => job.status === status && inView(job) && shop.matches(job))
        .sort((a, b) => a.start - b.start),
    }))
    .filter((group) => group.jobs.length),
)
// La journée d'un coup d'œil : un trait par véhicule, rangé par état.
const flow: Status[] = ["termine", "en-cours", "bloque", "arrive", "prevu"]
const words = {
  termine: "terminés",
  "en-cours": "en cours",
  bloque: "bloqué",
  arrive: "arrivés",
  prevu: "prévus",
}
const ticks = computed(() =>
  [...jobs].sort((a, b) => flow.indexOf(a.status) - flow.indexOf(b.status) || a.start - b.start),
)
const legend = computed(() =>
  flow.map((status) => ({
    status,
    label: words[status],
    count: jobs.filter((job) => job.status === status).length,
  })),
)
const flat = computed(() => groups.value.flatMap((g) => (closed.value[g.status] ? [] : g.jobs)))
if (window.innerWidth > 1320) selectedId.value = jobs.find((job) => job.late)?.id

const table = ref<HTMLElement>()
const walk = async (event: KeyboardEvent) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  const index = flat.value.findIndex((job) => job.id === selectedId.value)
  const next = flat.value[Math.min(flat.value.length - 1, Math.max(0, index + step))]
  if (!next) return
  selectedId.value = next.id
  await nextTick()
  const button = table.value?.querySelector<HTMLElement>(`[data-job="${next.id}"]`)
  button?.focus({ preventScroll: true })
  button?.closest("tr")?.scrollIntoView({ block: "nearest" })
}
const techOf = (job: Job) => techs.find((t) => t.id === job.tech)
</script>

<template>
  <div class="ws qu">
    <aside class="qu-side">
      <button class="qu-site" type="button">
        <span><Garage /></span><b>Villeneuve-d'Ascq</b><Up />
      </button>
      <nav aria-label="Vues du planning">
        <h2>Atelier</h2>
        <button
          v-for="item in views"
          :key="item.id"
          type="button"
          :aria-current="viewId === item.id ? 'page' : undefined"
          @click="viewId = item.id"
        >
          <component :is="item.icon" />{{ item.label
          }}<span><RollingText :text="String(jobs.filter(item.test).length)" /></span>
        </button>
        <h2>Équipe</h2>
        <button
          v-for="item in team"
          :key="item.id"
          type="button"
          :aria-current="viewId === item.id ? 'page' : undefined"
          @click="viewId = item.id"
        >
          <i>{{ item.initials }}</i>{{ item.label
          }}<span>{{ item.bay.replace("Pont ", "P").replace("Zone rapide", "ZR") }}</span>
        </button>
        <h2>Magasin</h2>
        <a v-for="item in others" :key="item.label" href="#/atelier/file">
          <component :is="item.icon" />{{ item.label
          }}<span v-if="item.count">{{ item.count }}</span>
        </a>
      </nav>
    </aside>

    <main class="qu-main">
      <header class="qu-head">
        <h1>{{ title }}</h1>
        <label class="qu-search"
          ><Search /><span class="ws-sr">Chercher un véhicule ou un client</span
          ><input v-model="query" type="search" placeholder="Plaque, modèle, client…"
        /></label>
        <Button
          label="Rendez-vous"
          size="sm"
          :leading-icon="Plus"
          @click="shop.say('La prise de rendez-vous ne fait pas partie de cet essai')"
        />
      </header>

      <div class="qu-day">
        <div class="qu-ticks" aria-hidden="true">
          <i
            v-for="job in ticks"
            :key="job.id"
            :class="[`is-${job.status}`, { 'is-off': !inView(job) }]"
          />
        </div>
        <p>
          <span v-for="item in legend" :key="item.status" :class="`is-${item.status}`"
            ><i aria-hidden="true" /><b><RollingText :text="String(item.count)" /></b>
            {{ item.label }}</span
          >
          <span class="qu-free"
            ><b><RollingText :text="span(stats.free)" /></b> encore libres</span
          >
        </p>
      </div>

      <div ref="table" class="qu-scroll" @keydown="walk">
        <table>
          <thead>
            <tr>
              <th scope="col">Véhicule</th>
              <th scope="col">Travaux</th>
              <th scope="col">Technicien</th>
              <th scope="col" class="qu-track-head">
                <span class="ws-sr">Place dans la journée</span>
                <div>
                  <span
                    v-for="hour in [8, 10, 12, 14, 16, 18]"
                    :key="hour"
                    aria-hidden="true"
                    :style="{ left: x(hour * 60) }"
                    >{{ hour }} h</span
                  >
                </div>
              </th>
              <th scope="col" class="is-end">Promis</th>
            </tr>
          </thead>
          <tbody v-for="group in groups" :key="group.status">
            <tr class="qu-group">
              <th colspan="5" scope="rowgroup">
                <button
                  type="button"
                  :aria-expanded="!closed[group.status]"
                  @click="closed[group.status] = !closed[group.status]"
                >
                  <Chevron /><StatusMark :status="group.status" :progress="0.6" />{{
                    statuses[group.status]
                  }}<span>{{ group.jobs.length }}</span>
                </button>
              </th>
            </tr>
            <template v-if="!closed[group.status]">
              <tr
                v-for="job in group.jobs"
                :key="job.id"
                class="qu-row"
                :class="[`is-${job.status}`, { 'is-selected': job.id === selectedId }]"
                @click="selectedId = job.id"
              >
                <td>
                  <button
                    type="button"
                    :data-job="job.id"
                    :aria-pressed="job.id === selectedId"
                    :aria-label="`Ouvrir la fiche de la ${job.car}, ${job.plate}`"
                  >
                    <Plate :value="job.plate" size="md" /><b>{{ carName(job.car) }}</b>
                  </button>
                </td>
                <td>{{ job.service }}</td>
                <td>
                  <span v-if="job.tech" class="qu-tech"
                    ><i>{{ techOf(job)?.initials }}</i
                    >{{ techOf(job)?.first }}</span
                  >
                  <button
                    v-else
                    type="button"
                    class="qu-place"
                    @click.stop="
                      ((selectedId = job.id),
                      ((slot) => slot && shop.move(job, slot.tech.id, slot.start))(
                        shop.firstSlot(job),
                      ))
                    "
                  >
                    Placer
                  </button>
                </td>
                <td class="qu-track">
                  <div>
                    <span
                      class="qu-bar"
                      :style="{
                        left: x(shop.startOf(job)),
                        width: `${(job.duration / total) * 100}%`,
                      }"
                      ><b
                        v-if="job.status === 'en-cours'"
                        :style="{ width: `${shop.progress(job) * 100}%` }"
                    /></span>
                    <span
                      v-if="job.late"
                      class="qu-late"
                      :style="{
                        left: x(job.start + job.duration),
                        width: `${(job.late / total) * 100}%`,
                      }"
                    />
                    <span class="qu-now" :style="{ left: x(now) }" />
                  </div>
                </td>
                <td
                  class="is-end"
                  :class="{ 'is-late': endOf(job) + shop.pushed(job) > job.promised }"
                >
                  {{ hm(job.promised) }}
                </td>
              </tr>
            </template>
          </tbody>
        </table>
        <p v-if="!groups.length" class="qu-none">
          Aucun véhicule ne correspond. Essaie avec une partie de la plaque.
        </p>
      </div>
    </main>

    <aside class="qu-panel" :class="{ 'is-open': selected }" aria-label="Fiche">
      <Transition name="qu-swap" mode="out-in">
        <JobRecord
          v-if="selected"
          :key="selected.id"
          :shop="shop"
          :job="selected"
          @close="selectedId = undefined"
        />
        <p v-else class="qu-none">Choisis un véhicule dans la liste.</p>
      </Transition>
    </aside>
    <Toast :shop="shop" />
  </div>
</template>
