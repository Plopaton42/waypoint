<script setup lang="ts">
// Le poste de pilotage : le temps va de gauche à droite, un pont par ligne, les véhicules à placer
// en bas. La charge de l'atelier court au-dessus, sur la même échelle.
import { computed, nextTick, onMounted, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { DAY, statuses, type Job } from "./data"
import Face from "./Face.vue"
import JobRecord from "./JobRecord.vue"
import Toast from "./Toast.vue"
import { useDrag } from "./useDrag"
import { endOf, hm, model, short, span, useWorkshop } from "./useWorkshop"
import "./common.css"
import "./board.css"

const shop = useWorkshop()
const { techs, jobs, selected, selectedId, query, now, stats, waiting } = shop
const total = DAY.close - DAY.open
const pc = (minutes: number) => `${(minutes / total) * 100}%`
const x = (minutes: number) => pc(minutes - DAY.open)
const hours = Array.from({ length: total / 60 + 1 }, (_, i) => DAY.open + i * 60)

const rail = [
  { label: "Planning", icon: icon("calendar-week"), current: true },
  { label: "Véhicules", icon: icon("vehicule-car"), href: "#/atelier/file" },
  { label: "Devis", icon: icon("file-edit") },
  { label: "Pièces", icon: icon("package") },
  { label: "Clients", icon: icon("people") },
  { label: "Activité", icon: icon("navigation-dashboard"), href: "#/atelier/activite" },
]
const Search = icon("search")
const Garage = icon("garage")
const Grip = icon("grip-vertical")
const Left = icon("chevron-left")
const Right = icon("chevron-right")
const Plus = icon("navigation-add-more")

type Focus = "tout" | "late" | "blocked" | "onSite"
const focus = ref<Focus>("tout")
const chips = computed(() => [
  { id: "late" as const, label: "en retard", value: stats.value.late },
  { id: "blocked" as const, label: "bloqué", value: stats.value.blocked },
  { id: "onSite" as const, label: "clients sur place", value: stats.value.onSite },
])
const lit = (job: Job) =>
  shop.matches(job) &&
  (focus.value === "tout" ||
    (focus.value === "late" &&
      Boolean((job.status === "en-cours" && job.late) || shop.pushed(job))) ||
    (focus.value === "blocked" && job.status === "bloque") ||
    (focus.value === "onSite" && Boolean(job.onSite) && job.status !== "termine"))

// Ponts occupés et ponts tenus, quart d'heure par quart d'heure.
const curve = computed(() =>
  Array.from({ length: total / 15 }, (_, i) => {
    const t = DAY.open + i * 15
    const open = techs.filter(
      (tech) =>
        t >= tech.from &&
        t < tech.to &&
        !tech.breaks.some((b) => t >= b.start && t < b.start + b.duration),
    ).length
    const busy = jobs.filter(
      (job) => job.tech && t >= shop.startOf(job) && t < endOf(job) + shop.pushed(job),
    ).length
    return { t, open, busy: Math.min(busy, techs.length) }
  }),
)
/** La part des postes occupés, en une ligne : elle monte, il n'y a plus de place. */
const line = computed(() =>
  curve.value
    .map((p, i) => {
      const y = 22 - (p.busy / techs.length) * 20
      return `L${i * 15} ${y}L${i * 15 + 15} ${y}`
    })
    .join("")
    .replace(/^/, "M0 24")
    .concat(`L${total} 24`),
)
const rows = computed(() =>
  techs.map((tech) => ({
    id: tech.id,
    name: tech.bay,
    note: tech.name,
    jobs: shop.of(tech.id),
    off: [
      { start: DAY.open, duration: tech.from - DAY.open, label: "" },
      { start: tech.to, duration: DAY.close - tech.to, label: "" },
      ...tech.breaks,
    ].filter((off) => off.duration > 0),
  })),
)
const scroller = ref<HTMLElement>()
onMounted(async () => {
  await nextTick()
  // Sur un petit écran, la journée s'ouvre sur l'heure qu'il est.
  const el = scroller.value
  if (el && el.clientWidth < 700)
    el.scrollLeft = ((now.value - DAY.open - 45) / total) * (el.scrollWidth - 120)
})
const hover = ref<number>()
const reading = computed(() => {
  const t = hover.value ?? now.value
  return curve.value.find((point) => t >= point.t && t < point.t + 15) ?? curve.value[0]
})
const lanes = ref<HTMLElement>()
const readTime = (event: PointerEvent) => {
  const box = lanes.value?.getBoundingClientRect()
  if (!box) return
  const t = DAY.open + ((event.clientX - box.left) / box.width) * total
  hover.value = t >= DAY.open && t <= DAY.close ? t : undefined
}

const { dragging, press } = useDrag({
  spot: (px, py, job, grab) => {
    const row = document
      .elementsFromPoint(px, py)
      .map((el) => el.closest<HTMLElement>("[data-tech]"))
      .find(Boolean)
    const box = lanes.value?.getBoundingClientRect()
    if (!row?.dataset.tech || !box) return undefined
    const raw = DAY.open + ((px - grab.x - box.left) / box.width) * total
    return { tech: row.dataset.tech, start: Math.round(raw / 15) * 15 }
  },
  drop: (job, spot) => shop.move(job, spot.tech, spot.start),
  click: () => undefined,
})
const refused = computed(() => {
  const d = dragging.value
  return d?.spot ? shop.refusal(d.job, d.spot.tech, d.spot.start) : undefined
})
const nudge = (event: KeyboardEvent, job: Job) => {
  if (!event.altKey || !job.tech) return
  const step = { ArrowLeft: -15, ArrowRight: 15 }[event.key]
  const side = { ArrowUp: -1, ArrowDown: 1 }[event.key]
  if (!step && !side) return
  event.preventDefault()
  const tech = techs[techs.findIndex((t) => t.id === job.tech) + (side ?? 0)]
  if (tech) shop.move(job, tech.id, job.start + (step ?? 0))
}
// Un véhicule qui déborde sur la pause en cache le mot : on le retire plutôt que de le couper.
const covered = (tech: string, pause: { start: number; duration: number }) =>
  shop
    .of(tech)
    .some(
      (job) =>
        shop.startOf(job) < pause.start + pause.duration &&
        shop.startOf(job) + job.duration + (job.late ?? 0) > pause.start,
    )
</script>

<template>
  <div class="ws bo" :class="{ 'has-panel': selected }">
    <nav class="bo-rail" aria-label="Navigation principale">
      <span class="bo-brand"><Garage /></span>
      <a
        v-for="item in rail"
        :key="item.label"
        :href="item.href ?? '#/atelier/pilotage'"
        :aria-current="item.current ? 'page' : undefined"
      >
        <component :is="item.icon" /><span>{{ item.label }}</span>
      </a>
    </nav>

    <main class="bo-main">
      <header class="bo-head">
        <h1>Jeudi 14 janvier</h1>
        <div class="bo-date">
          <button type="button" aria-label="Jour précédent"><Left /></button>
          <button type="button" aria-label="Jour suivant"><Right /></button>
        </div>
        <div class="bo-chips" role="group" aria-label="Mettre en évidence">
          <button
            v-for="chip in chips"
            :key="chip.id"
            type="button"
            :class="`is-${chip.id}`"
            :aria-pressed="focus === chip.id"
            @click="focus = focus === chip.id ? 'tout' : chip.id"
          >
            <RollingText :text="String(chip.value)" /> {{ chip.label }}
          </button>
        </div>
        <label class="ws-search"
          ><Search /><span class="ws-sr">Chercher un véhicule ou un client</span
          ><input v-model="query" type="search" placeholder="Plaque, client…"
        /></label>
        <Button
          label="Rendez-vous"
          size="sm"
          :variant="selected ? 'outlined' : 'primary'"
          :leading-icon="Plus"
          @click="shop.say('La prise de rendez-vous ne fait pas partie de cet essai')"
        />
      </header>

      <div ref="scroller" class="bo-scroll">
        <div class="bo-board" @pointermove="readTime" @pointerleave="hover = undefined">
          <div class="bo-charge">
            <div class="bo-label">
              <span>Charge</span>
              <span v-if="hover && reading">{{ reading.busy }} sur {{ reading.open }}</span>
              <span v-else><RollingText :text="`${stats.load} %`" /></span>
            </div>
            <svg
              :viewBox="`0 0 ${total} 24`"
              preserveAspectRatio="none"
              role="img"
              :aria-label="`Charge du jour : ${stats.load} %`"
            >
              <path :d="line" />
            </svg>
          </div>
          <div class="bo-axis" aria-hidden="true">
            <span class="bo-label" />
            <div>
              <span
                v-for="hour in hours.slice(0, -1)"
                v-show="Math.abs(hour - now) > 15"
                :key="hour"
                :style="{ left: x(hour) }"
                >{{ hour / 60 }} h</span
              >
            </div>
          </div>

          <div v-for="row in rows" :key="row.name" class="bo-row">
            <div class="bo-label">
              <Face :id="row.id" />
              <div>
                <b>{{ row.name }}</b><span>{{ row.note }}</span>
              </div>
            </div>
            <section class="bo-lane" :data-tech="row.id" :aria-label="`${row.name}, ${row.note}`">
              <span
                v-for="off in row.off"
                :key="off.start"
                class="bo-off"
                :class="{ 'is-pause': off.label }"
                :style="{ left: x(off.start), width: pc(off.duration) }"
                >{{ covered(row.id, off) ? "" : off.label }}</span
              >
              <button
                v-for="job in row.jobs"
                :key="job.id"
                type="button"
                class="bo-job"
                :class="[
                  `is-${job.status}`,
                  {
                    'is-selected': job.id === selectedId,
                    'is-dim': !lit(job),
                    'is-held': dragging?.job.id === job.id,
                  },
                ]"
                :style="{ left: x(shop.startOf(job)), width: pc(job.duration + (job.late ?? 0)) }"
                :title="`${job.plate}, ${job.car}, ${job.service}`"
                :aria-label="`${hm(job.start)}, ${job.car}, ${job.plate}, ${job.service}, ${statuses[job.status]}`"
                @pointerdown="press($event, job)"
                @click="selectedId = job.id"
                @keydown="nudge($event, job)"
              >
                <span
                  v-if="job.status === 'en-cours'"
                  class="bo-job__done"
                  :style="{ width: `${shop.progress(job) * 100}%` }"
                />
                <b>{{ job.duration > 75 ? job.car : model(job.car) }}</b>
                <span v-if="job.late || shop.pushed(job)" class="is-late"
                  >+{{ span(job.late || shop.pushed(job)) }}</span
                >
                <span v-else>{{ job.duration > 75 ? job.service : short(job.service) }}</span>
                <span class="bo-job__plate">{{ job.plate }}</span>
              </button>
              <span
                v-if="dragging?.spot?.tech === row.id"
                class="ws-target bo-target"
                :class="{ 'is-refused': refused, 'is-end': dragging.spot.start > 14 * 60 }"
                :style="{ left: x(dragging.spot.start), width: pc(dragging.job.duration) }"
                ><span>{{ refused ?? hm(dragging.spot.start) }}</span></span
              >
            </section>
          </div>

          <div class="bo-over">
            <div ref="lanes">
              <span class="bo-now" :style="{ left: x(now) }"
                ><em>{{ hm(now) }}</em></span
              >
              <span v-if="hover" class="bo-hover" :style="{ left: x(hover) }" />
            </div>
          </div>
        </div>
      </div>

      <section class="bo-tray" aria-labelledby="bo-tray">
        <h2 id="bo-tray">
          À placer <span><RollingText :text="String(waiting.length)" /></span>
        </h2>
        <TransitionGroup v-if="waiting.length" name="bo-tray" tag="ul">
          <li
            v-for="job in waiting"
            :key="job.id"
            :class="{ 'is-held': dragging?.job.id === job.id }"
          >
            <button
              type="button"
              :aria-pressed="job.id === selectedId"
              @pointerdown="press($event, job)"
              @click="selectedId = job.id"
            >
              <Grip /><b>{{ job.car }}</b
              ><span>{{ job.service }}, {{ span(job.duration) }}</span>
              <span>{{ job.plate }}</span>
              <span>{{ job.onSite ? "Client sur place" : `Souhaité à ${hm(job.start)}` }}</span>
            </button>
          </li>
        </TransitionGroup>
        <p v-else>Tous les véhicules du jour ont un pont.</p>
      </section>
    </main>

    <aside v-if="selected" class="bo-panel" aria-label="Fiche">
      <JobRecord :key="selected.id" :shop="shop" :job="selected" @close="selectedId = undefined" />
    </aside>

    <div
      v-if="dragging"
      class="ws-ghost bo-job"
      :style="{
        width: `${((lanes?.clientWidth ?? 0) * dragging.job.duration) / total}px`,
        height: `${dragging.h}px`,
        transform: `translate(${dragging.x}px, ${dragging.y}px)`,
      }"
    >
      <b>{{ model(dragging.job.car) }}</b><span>{{ short(dragging.job.service) }}</span>
      <span class="bo-job__plate">{{ dragging.job.plate }}</span>
    </div>
    <Toast :shop="shop" />
  </div>
</template>
