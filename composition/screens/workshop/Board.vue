<script setup lang="ts">
// Essai B, le poste de pilotage : le temps va de gauche à droite, un pont par ligne, et la charge
// de l'atelier au-dessus, sur la même échelle. Tout se tient sur un écran, sans défiler.
import { computed, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { DAY, statuses, type Job } from "./data"
import Plate from "./Plate.vue"
import StatusMark from "./StatusMark.vue"
import Toast from "./Toast.vue"
import { useDrag } from "./useDrag"
import { endOf, euros, hm, model, nextStep, short, span, useWorkshop } from "./useWorkshop"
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
  { label: "Véhicules", icon: icon("vehicule-car") },
  { label: "Devis", icon: icon("file-edit"), alert: true },
  { label: "Pièces", icon: icon("package") },
  { label: "Clients", icon: icon("people") },
  { label: "Activité", icon: icon("navigation-dashboard") },
]
const Search = icon("search")
const Garage = icon("garage")
const Left = icon("chevron-left")
const Right = icon("chevron-right")
const Plus = icon("navigation-add-more")
const Phone = icon("phone")
const Close = icon("navigation-close")

type Focus = "tout" | "late" | "blocked" | "onSite"
const focus = ref<Focus>("tout")
const chips = computed(() => [
  { id: "late" as const, label: "En retard", value: stats.value.late },
  { id: "blocked" as const, label: "Bloqué", value: stats.value.blocked },
  { id: "onSite" as const, label: "Clients sur place", value: stats.value.onSite },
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
    const raw = DAY.open + ((px - Math.min(grab.x, 40) - box.left) / box.width) * total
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
selectedId.value = jobs.find((job) => job.status === "bloque")?.id
const step = computed(() => (selected.value ? nextStep[selected.value.status] : undefined))
const slot = computed(() =>
  selected.value && !selected.value.tech ? shop.firstSlot(selected.value) : undefined,
)
const selectedTech = computed(() => techs.find((t) => t.id === selected.value?.tech))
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
  <div class="ws bo">
    <nav class="bo-rail" aria-label="Navigation principale">
      <span class="bo-brand"><Garage /></span>
      <a
        v-for="item in rail"
        :key="item.label"
        href="#/atelier/pilotage"
        :aria-current="item.current ? 'page' : undefined"
      >
        <component :is="item.icon" /><span>{{ item.label }}</span
        ><i v-if="item.alert" />
      </a>
      <button type="button" class="bo-face" aria-label="Mélanie Dupuis, cheffe d'atelier">
        MD
      </button>
    </nav>

    <main class="bo-sheet">
      <header class="bo-head">
        <div class="bo-title">
          <p>Villeneuve-d'Ascq</p>
          <h1>Planning de l'atelier</h1>
        </div>
        <div class="bo-date">
          <button type="button" aria-label="Jour précédent"><Left /></button>
          <span>Jeudi 14 janvier</span>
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
            <b><RollingText :text="String(chip.value)" /></b>{{ chip.label }}
          </button>
        </div>
        <label class="bo-search"
          ><Search /><span class="ws-sr">Chercher un véhicule ou un client</span
          ><input v-model="query" type="search" placeholder="Plaque, client…"
        /></label>
        <Button
          label="Rendez-vous"
          size="sm"
          :leading-icon="Plus"
          @click="shop.say('La prise de rendez-vous ne fait pas partie de cet essai')"
        />
      </header>

      <div class="bo-board" @pointermove="readTime" @pointerleave="hover = undefined">
        <div class="bo-charge">
          <div class="bo-charge__read">
            <span>Charge du jour</span>
            <strong><RollingText :text="String(stats.load)" /><small>%</small></strong>
            <span v-if="reading"
              >{{ hm(hover ?? now) }} : {{ reading.busy }} sur {{ reading.open }}</span
            >
          </div>
          <div class="bo-curve" aria-hidden="true">
            <em>{{ techs.length }}</em>
            <span
              v-for="point in curve"
              :key="point.t"
              :class="{
                'is-past': point.t + 15 <= now,
                'is-over': point.busy > point.open,
                'is-read': reading?.t === point.t,
              }"
            >
              <i :style="{ height: `${(point.open / techs.length) * 100}%` }" /><b
                :style="{
                  height: `${(point.busy / techs.length) * 100}%`,
                  '--fit': `${(point.open / point.busy) * 100}%`,
                }"
              />
            </span>
          </div>
        </div>
        <div class="bo-axis" aria-hidden="true">
          <span class="bo-axis__gap" />
          <div>
            <span
              v-for="hour in hours.filter((h) => h !== now)"
              :key="hour"
              :class="{ 'is-first': hour === DAY.open, 'is-last': hour === DAY.close }"
              :style="{ left: x(hour) }"
              >{{ hour / 60 }} h</span
            >
          </div>
        </div>

        <div class="bo-rows">
          <div v-for="tech in techs" :key="tech.id" class="bo-row">
            <div class="bo-row__head">
              <b>{{ tech.bay }}</b><span>{{ tech.name }}</span>
              <i
                :style="{ '--load': shop.load(tech.id).ratio }"
                :title="`${span(shop.load(tech.id).booked)} prises sur ${span(shop.load(tech.id).capacity)}`"
              />
            </div>
            <section class="bo-lane" :data-tech="tech.id" :aria-label="`${tech.bay}, ${tech.name}`">
              <span
                v-if="tech.from > DAY.open"
                class="bo-off"
                :style="{ left: 0, width: pc(tech.from - DAY.open) }"
              />
              <span
                v-if="tech.to < DAY.close"
                class="bo-off"
                :style="{ left: x(tech.to), width: pc(DAY.close - tech.to) }"
              />
              <span
                v-for="pause in tech.breaks"
                :key="pause.start"
                class="bo-off is-pause"
                :style="{ left: x(pause.start), width: pc(pause.duration) }"
                >{{ covered(tech.id, pause) ? "" : pause.label }}</span
              >
              <button
                v-for="job in shop.of(tech.id)"
                :key="job.id"
                type="button"
                class="bo-job"
                :class="[
                  `is-${job.status}`,
                  {
                    'is-selected': job.id === selectedId,
                    'is-dim': !lit(job),
                    'is-held': dragging?.job.id === job.id,
                    'is-pushed': shop.pushed(job),
                  },
                ]"
                :style="{ left: x(shop.startOf(job)), width: pc(job.duration + (job.late ?? 0)) }"
                :title="`${job.car}, ${job.service}`"
                :aria-label="`${hm(job.start)}, ${job.car}, ${job.plate}, ${job.service}, ${statuses[job.status]}`"
                @pointerdown="press($event, job)"
                @click="selectedId = job.id"
                @keydown="nudge($event, job)"
              >
                <span
                  v-if="job.late"
                  class="bo-job__late"
                  :style="{ width: `${(job.late / (job.duration + job.late)) * 100}%` }"
                />
                <span
                  v-if="job.status === 'en-cours'"
                  class="bo-job__done"
                  :style="{ width: `${shop.progress(job) * 100}%` }"
                />
                <b>{{ job.duration > 75 ? job.car : model(job.car) }}</b>
                <span class="bo-job__line">{{
                  job.duration > 60 && !job.late ? job.service : short(job.service)
                }}</span>
                <span v-if="job.duration >= 45" class="bo-job__foot"
                  ><Plate :value="job.plate" /><em
                    v-if="(job.late || shop.pushed(job)) && job.duration + (job.late ?? 0) > 75"
                    >+{{ job.late || shop.pushed(job) }} min</em
                  ></span
                >
              </button>
              <span
                v-if="dragging?.spot?.tech === tech.id"
                class="ws-target bo-target"
                :class="{ 'is-refused': refused, 'is-end': dragging.spot.start > 14 * 60 }"
                :style="{ left: x(dragging.spot.start), width: pc(dragging.job.duration) }"
                ><span>{{ refused ?? hm(dragging.spot.start) }}</span></span
              >
            </section>
          </div>
        </div>
        <div class="bo-over">
          <div ref="lanes">
            <span class="bo-now" :style="{ left: x(now) }"
              ><em :class="{ 'is-left': now % 60 > 30 }">{{ hm(now) }}</em></span
            >
            <span v-if="hover" class="bo-hover" :style="{ left: x(hover) }" />
          </div>
        </div>
      </div>

      <footer class="bo-dock">
        <section class="bo-tray" aria-label="À placer">
          <h2>
            À placer <span><RollingText :text="String(waiting.length)" /></span>
          </h2>
          <TransitionGroup name="bo-tray" tag="ul">
            <li v-for="job in waiting" :key="job.id">
              <button
                type="button"
                :class="{ 'is-selected': job.id === selectedId }"
                @pointerdown="press($event, job)"
                @click="selectedId = job.id"
              >
                <Plate :value="job.plate" /><span
                  ><b>{{ job.car }}</b
                  >{{ short(job.service) }}</span
                ><em>{{ span(job.duration) }}</em>
              </button>
            </li>
          </TransitionGroup>
          <p v-if="!waiting.length">Tous les véhicules du jour ont un pont.</p>
        </section>

        <section v-if="selected" class="bo-inspect" :aria-label="`Fiche de la ${selected.car}`">
          <div class="bo-inspect__id">
            <Plate :value="selected.plate" size="lg" />
            <h2>{{ selected.car }}</h2>
            <p>{{ selected.year }}, {{ selected.km.toLocaleString("fr-FR") }} km</p>
            <p>{{ selected.customer }}<br />{{ selected.phone }}</p>
          </div>
          <div class="bo-inspect__work">
            <h3>
              {{ selected.service }}<b>{{ euros(selected.price) }}</b>
            </h3>
            <ul>
              <li v-for="line in selected.lines" :key="line.label">
                <span>{{ line.label }}</span><small>{{ line.detail }}</small>
              </li>
            </ul>
          </div>
          <ol class="ws-events">
            <li
              v-for="event in shop.history(selected)"
              :key="event.text"
              :class="{ 'is-alert': event.tone }"
            >
              <time>{{ event.time }}</time><span>{{ event.text }}</span>
            </li>
          </ol>
          <div class="bo-inspect__go">
            <span class="ws-state"
              ><StatusMark :status="selected.status" :progress="shop.progress(selected)" />{{
                statuses[selected.status]
              }}</span
            >
            <p v-if="selected.status === 'bloque'" class="is-alert">{{ selected.reason }}</p>
            <p v-else-if="selected.late || shop.pushed(selected)" class="is-late">
              {{ span(selected.late || shop.pushed(selected)) }} de retard, promis pour
              {{ hm(selected.promised) }}
            </p>
            <p v-else>
              {{
                selectedTech
                  ? `${selectedTech.bay}, promis pour ${hm(selected.promised)}`
                  : `Souhaité vers ${hm(selected.start)}`
              }}
            </p>
            <div>
              <Button
                v-if="slot"
                size="sm"
                :label="`Placer à ${hm(slot.start)}, ${slot.tech.bay.toLowerCase()}`"
                @click="shop.move(selected, slot.tech.id, slot.start)"
              />
              <Button
                v-else-if="selected.status === 'bloque'"
                size="sm"
                label="Appeler le client"
                :leading-icon="Phone"
                :href="`tel:${selected.phone.replace(/ /g, '')}`"
              />
              <Button
                v-if="step && selected.tech"
                :variant="selected.status === 'bloque' ? 'outlined' : 'primary'"
                size="sm"
                :label="step.label"
                @click="shop.advance(selected)"
              />
              <Button
                v-if="selected.status !== 'bloque'"
                size="sm"
                variant="outlined"
                label="Appeler"
                :leading-icon="Phone"
                :href="`tel:${selected.phone.replace(/ /g, '')}`"
              />
            </div>
          </div>
          <Button
            class="bo-inspect__close"
            label="Fermer la fiche"
            icon-only
            variant="ghost"
            size="sm"
            :leading-icon="Close"
            @click="selectedId = undefined"
          />
        </section>
        <section v-else class="bo-inspect is-empty">
          <p>Choisis un véhicule pour voir ses travaux, son client et l'étape suivante.</p>
        </section>
      </footer>
    </main>

    <div
      v-if="dragging"
      class="ws-ghost bo-job is-prevu"
      :style="{
        width: `${Math.min(dragging.w, 170)}px`,
        transform: `translate(${dragging.x}px, ${dragging.y}px)`,
      }"
    >
      <b>{{ dragging.job.car }}</b><span class="bo-job__line">{{ dragging.job.service }}</span>
    </div>
    <Toast :shop="shop" />
  </div>
</template>
