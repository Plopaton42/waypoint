<script setup lang="ts">
// Le tableau de bord du centre : une question par écran. Où en est la journée, comparée à une journée
// ordinaire, et qui la porte. Un grand tracé, une liste, rien d'autre.
import { computed, ref } from "vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { DAY } from "./data"
import Face from "./Face.vue"
import { endOf, euros, hm, span, useWorkshop } from "./useWorkshop"
import "./common.css"
import "./queue.css"
import "./activity.css"

const shop = useWorkshop()
const { jobs, techs, now, stats } = shop

const Garage = icon("garage")
const Up = icon("list-chevrons-up-down")
const menu = [
  { label: "Planning", icon: icon("calendar-week"), href: "#/atelier/pilotage" },
  { label: "Véhicules du jour", icon: icon("vehicule-car"), href: "#/atelier/file" },
  { label: "Devis", icon: icon("file-edit"), href: "#/atelier/activite", count: 5 },
  { label: "Pièces et pneus", icon: icon("package"), href: "#/atelier/activite" },
  { label: "Clients", icon: icon("people-card"), href: "#/atelier/activite" },
  {
    label: "Activité",
    icon: icon("navigation-dashboard"),
    href: "#/atelier/activite",
    current: true,
  },
]

type Series = {
  title: string
  versus: string
  /** Une étiquette par point, et celles que l'axe écrit. */
  points: { label: string; axis?: string }[]
  /** Le dernier point déjà vécu, à une fraction près. */
  at: number
  real: number[]
  usual: number[]
}
const sum = (values: number[]) => {
  let total = 0
  return values.map((value) => (total += value))
}
const day = computed<Series>(() => {
  const times = Array.from({ length: (DAY.close - DAY.open) / 30 + 1 }, (_, i) => DAY.open + i * 30)
  const ends = jobs
    .filter((job) => job.tech)
    .map((job) => ({ end: endOf(job) + shop.pushed(job), price: job.price }))
  const real = times.map((t) => ends.reduce((s, job) => s + (job.end <= t ? job.price : 0), 0))
  const usual = [
    0, 0, 130, 370, 690, 1090, 1510, 2000, 2480, 2820, 3080, 3440, 3970, 4560, 5130, 5730, 6320,
    6960, 7460, 7800, 8010, 8090, 8120,
  ]
  return {
    title: "Aujourd'hui",
    versus: "Un jeudi ordinaire",
    points: times.map((t) => ({ label: hm(t), axis: t % 120 === 0 ? `${t / 60} h` : undefined })),
    at: (now.value - DAY.open) / 30,
    real,
    usual,
  }
})
const weekdays = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"]
const week = computed<Series>(() => ({
  title: "Cette semaine",
  versus: "Une semaine ordinaire",
  points: ["", ...weekdays].map((label) => ({ label, axis: label })),
  at: 3.25,
  real: sum([0, 4870, 5320, 6480, stats.value.revenue, 6150, 7900]),
  usual: sum([0, 5100, 5260, 5890, 8120, 6020, 8240]),
}))
const month = computed<Series>(() => ({
  title: "Ce mois-ci",
  versus: "Janvier 2026",
  points: Array.from({ length: 31 }, (_, i) => ({
    label: `${i + 1} janvier`,
    axis: i % 5 === 0 ? `${i + 1}` : undefined,
  })),
  at: 13.25,
  real: sum(
    Array.from({ length: 31 }, (_, i) => (i % 7 === 2 ? 0 : 4700 + ((i * 1733) % 2600) + i * 22)),
  ),
  usual: sum(Array.from({ length: 31 }, (_, i) => (i % 7 === 1 ? 0 : 4600 + ((i * 1291) % 2500)))),
}))
const periods = [
  { id: "jour", label: "Jour" },
  { id: "semaine", label: "Semaine" },
  { id: "mois", label: "Mois" },
] as const
const period = ref<(typeof periods)[number]["id"]>("jour")
const series = computed(
  () => ({ jour: day.value, semaine: week.value, mois: month.value })[period.value],
)

const W = 1000
const H = 280
const last = computed(() => series.value.points.length - 1)
const top = computed(() => Math.max(...series.value.real, ...series.value.usual) * 1.04)
const px = (i: number) => (i / last.value) * W
const py = (value: number) => H - (value / top.value) * H
const between = (values: number[], i: number) => {
  const low = Math.floor(i)
  const a = values[low] ?? 0
  return a + ((values[low + 1] ?? a) - a) * (i - low)
}
const path = (values: number[], from: number, to: number) => {
  const stops = [from]
  for (let i = Math.floor(from) + 1; i < to; i++) stops.push(i)
  stops.push(to)
  return stops.map((i, n) => `${n ? "L" : "M"}${px(i)} ${py(between(values, i))}`).join("")
}
const lines = computed(() => {
  const s = series.value
  const done = path(s.real, 0, s.at)
  return {
    done,
    area: `${done}L${px(s.at)} ${H}L0 ${H}Z`,
    next: path(s.real, s.at, last.value),
    usual: path(s.usual, 0, last.value),
  }
})
const steps = computed(() => {
  const unit = [1000, 2000, 5000, 10000, 20000, 50000].find((u) => top.value / u <= 5) ?? 100000
  return Array.from({ length: Math.floor(top.value / unit) }, (_, i) => (i + 1) * unit)
})
const goal = computed(() => series.value.real[last.value] ?? 0)
const gap = computed(() => {
  const usual = series.value.usual[last.value] ?? 1
  return Math.round((goal.value / usual - 1) * 100)
})
const than = computed(
  () =>
    ({
      jour: "qu'un jeudi ordinaire",
      semaine: "qu'une semaine ordinaire",
      mois: "qu'en janvier 2026",
    })[period.value],
)
const billed = computed(() => Math.round(between(series.value.real, series.value.at) / 10) * 10)

// Lire un point : au survol, ou aux flèches quand le tracé a le focus.
const read = ref<number>()
const plot = ref<HTMLElement>()
const follow = (event: PointerEvent) => {
  const box = plot.value?.getBoundingClientRect()
  if (box) read.value = Math.round(((event.clientX - box.left) / box.width) * last.value)
}
const walk = (event: KeyboardEvent) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
  if (!step) return
  event.preventDefault()
  const from = read.value ?? Math.floor(series.value.at)
  read.value = Math.min(last.value, Math.max(0, from + step))
}

const team = computed(() =>
  techs
    .map((tech) => ({
      tech,
      ...shop.load(tech.id),
      count: shop.of(tech.id).length,
      done: shop.of(tech.id).filter((job) => job.status === "termine").length,
      price: shop.of(tech.id).reduce((s, job) => s + job.price, 0),
    }))
    .sort((a, b) => b.price - a.price),
)
</script>

<template>
  <div class="ws qu ac">
    <aside class="qu-side">
      <button class="qu-site" type="button">
        <span><Garage /></span><b>Villeneuve-d'Ascq</b><Up />
      </button>
      <nav aria-label="Navigation principale">
        <a
          v-for="item in menu"
          :key="item.label"
          :href="item.href"
          :aria-current="item.current ? 'page' : undefined"
        >
          <component :is="item.icon" />{{ item.label
          }}<span v-if="item.count">{{ item.count }}</span>
        </a>
      </nav>
    </aside>

    <main class="ac-main">
      <header class="ac-head">
        <div>
          <h1>{{ series.title }}</h1>
          <p class="ac-figure"><RollingText :text="euros(goal)" /></p>
          <p class="ac-note">
            attendus, {{ Math.abs(gap) }} % de {{ gap >= 0 ? "plus" : "moins" }} {{ than }}.
            {{ euros(billed) }} sont déjà facturés.
          </p>
        </div>
        <div class="ac-periods" role="group" aria-label="Période">
          <button
            v-for="item in periods"
            :key="item.id"
            type="button"
            :aria-pressed="period === item.id"
            @click="((period = item.id), (read = undefined))"
          >
            {{ item.label }}
          </button>
        </div>
      </header>

      <figure class="ac-chart">
        <div
          ref="plot"
          class="ac-plot"
          tabindex="0"
          role="img"
          :aria-label="`${series.title} : ${euros(goal)} prévus, ${euros(billed)} déjà facturés`"
          @pointermove="follow"
          @pointerleave="read = undefined"
          @keydown="walk"
          @blur="read = undefined"
        >
          <span
            v-for="value in steps"
            :key="value"
            class="ac-step"
            :style="{ top: `${(py(value) / H) * 100}%` }"
            ><em>{{ euros(value) }}</em></span
          >
          <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none" aria-hidden="true">
            <path class="is-area" :d="lines.area" />
            <path class="is-usual" :d="lines.usual" />
            <path class="is-next" :d="lines.next" />
            <path class="is-done" :d="lines.done" />
          </svg>
          <i
            class="ac-dot"
            :style="{
              left: `${(px(series.at) / W) * 100}%`,
              top: `${(py(between(series.real, series.at)) / H) * 100}%`,
            }"
          />
          <template v-if="read !== undefined">
            <span class="ac-cursor" :style="{ left: `${(read / last) * 100}%` }" />
            <div
              class="ac-tip"
              :class="{ 'is-left': read > last / 2 }"
              :style="{ left: `${(read / last) * 100}%` }"
            >
              <b>{{ series.points[read]?.label || "Ouverture" }}</b>
              <span
                ><i class="is-real" />{{ read > series.at ? "Attendu" : "Facturé"
                }}<em>{{ euros(series.real[read] ?? 0) }}</em></span
              >
              <span
                ><i />Ordinaire<em>{{ euros(series.usual[read] ?? 0) }}</em></span
              >
            </div>
          </template>
          <template v-else>
            <span
              class="ac-name is-now"
              :style="{
                left: `${(px(series.at) / W) * 100}%`,
                top: `${(py(between(series.real, series.at)) / H) * 100}%`,
              }"
              >Facturé</span
            >
            <span class="ac-name is-real" :style="{ top: `${(py(goal) / H) * 100}%` }"
              >Attendu</span
            >
            <span
              class="ac-name is-usual"
              :style="{ top: `${(py(series.usual[last] ?? 0) / H) * 100}%` }"
              >{{ series.versus }}</span
            >
          </template>
        </div>
        <div class="ac-axis" aria-hidden="true">
          <span
            v-for="(point, i) in series.points"
            v-show="point.axis"
            :key="i"
            :style="{ left: `${(i / last) * 100}%` }"
            :class="{ 'is-first': i === 0, 'is-last': i === last }"
            >{{ point.axis }}</span
          >
        </div>
      </figure>

      <table class="ac-team">
        <caption>
          L'équipe aujourd'hui
        </caption>
        <thead class="ws-sr">
          <tr>
            <th scope="col">Technicien</th>
            <th scope="col">Poste</th>
            <th scope="col">Véhicules</th>
            <th scope="col">Occupation</th>
            <th scope="col">Montant</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in team" :key="row.tech.id">
            <th scope="row">
              <span class="qu-tech"><Face :id="row.tech.id" />{{ row.tech.name }}</span>
            </th>
            <td>{{ row.tech.bay }}</td>
            <td>{{ row.done }} sur {{ row.count }} véhicules</td>
            <td>
              <span class="ac-load" :title="`${span(row.booked)} prises sur ${span(row.capacity)}`"
                ><i><b :style="{ width: `${row.ratio * 100}%` }" /></i
                >{{ Math.round(row.ratio * 100) }} %</span
              >
            </td>
            <td>{{ euros(row.price) }}</td>
          </tr>
        </tbody>
      </table>
    </main>
  </div>
</template>
