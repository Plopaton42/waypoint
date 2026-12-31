<script setup lang="ts">
// Essai A, l'agenda : une colonne par technicien, l'heure descend. La couleur dit le métier,
// le remplissage dit l'avancement.
import { computed, nextTick, onMounted, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import Calendar from "../../../components/calendar/Calendar.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { DAY, kinds, statuses, type Job, type Kind } from "./data"
import JobRecord from "./JobRecord.vue"
import Plate from "./Plate.vue"
import StatusMark from "./StatusMark.vue"
import Toast from "./Toast.vue"
import { useDrag } from "./useDrag"
import { carName, endOf, hm, short, span, useWorkshop } from "./useWorkshop"
import "./common.css"
import "./agenda.css"

const shop = useWorkshop()
const { techs, selected, selectedId, query, now, stats, waiting } = shop
const scale = 1.6 // pixels par minute
const hours = Array.from({ length: (DAY.close - DAY.open) / 60 }, (_, i) => DAY.open + i * 60)
const top = (minutes: number) => `${(minutes - DAY.open) * scale}px`
const tall = (minutes: number) => `${minutes * scale}px`

const nav = [
  { label: "Planning", icon: icon("calendar-week"), current: true },
  { label: "Véhicules", icon: icon("vehicule-car"), count: 14 },
  { label: "Devis", icon: icon("file-edit"), count: 5 },
  { label: "Pièces et pneus", icon: icon("package") },
  { label: "Clients", icon: icon("people") },
  { label: "Activité", icon: icon("navigation-dashboard") },
]
const Search = icon("search")
const Chevron = icon("list-chevrons-up-down")
const Left = icon("chevron-left")
const Right = icon("chevron-right")
const Plus = icon("navigation-add-more")
const Garage = icon("garage")
const Grip = icon("grip-vertical")
const Close = icon("navigation-close")

const month = ref(DAY.date)
// Sur un écran étroit, les véhicules à placer s'ouvrent par-dessus la grille.
const tray = ref(false)
const shown = ref<Record<Kind, boolean>>({ pneus: true, mecanique: true, entretien: true })
const mobileTech = ref(techs[0]?.id ?? "")
const visible = (job: Job) => shown.value[job.kind] && shop.matches(job)

const grid = ref<HTMLElement>()
const scroller = ref<HTMLElement>()
const { dragging, press } = useDrag({
  spot: (x, y, job, grab) => {
    const col = document
      .elementsFromPoint(x, y)
      .map((el) => el.closest<HTMLElement>("[data-tech]"))
      .find(Boolean)
    const box = grid.value?.getBoundingClientRect()
    if (!col?.dataset.tech || !box) return undefined
    const raw = DAY.open + (y - Math.min(grab.y, 30) - box.top) / scale
    return { tech: col.dataset.tech, start: Math.round(raw / 15) * 15 }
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
  const step = { ArrowUp: -15, ArrowDown: 15 }[event.key]
  const side = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
  if (!step && !side) return
  event.preventDefault()
  const index = techs.findIndex((t) => t.id === job.tech)
  const tech = techs[index + (side ?? 0)]
  if (tech) shop.move(job, tech.id, job.start + (step ?? 0))
}
onMounted(async () => {
  await nextTick()
  if (scroller.value) scroller.value.scrollTop = Math.max(0, (now.value - DAY.open) * scale - 230)
})
const field = ref<HTMLInputElement>()
const hotkey = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "k") {
    event.preventDefault()
    field.value?.focus()
  }
  if (event.key === "Escape") {
    selectedId.value = undefined
    tray.value = false
  }
}
</script>

<template>
  <div class="ws ag" @keydown="hotkey">
    <aside class="ag-side">
      <button class="ag-site" type="button">
        <span class="ag-site__mark"><Garage /></span>
        <span><b>Norauto</b><small>Villeneuve-d'Ascq</small></span>
        <Chevron class="ag-site__chevron" />
      </button>
      <label class="ag-search">
        <Search /><span class="ws-sr">Chercher un véhicule ou un client</span>
        <input ref="field" v-model="query" type="search" placeholder="Plaque, client…" />
        <kbd v-if="!query">Ctrl K</kbd>
      </label>
      <nav aria-label="Navigation principale">
        <a
          v-for="item in nav"
          :key="item.label"
          href="#/atelier/agenda"
          :aria-current="item.current ? 'page' : undefined"
        >
          <component :is="item.icon" />{{ item.label
          }}<span v-if="item.count">{{ item.count }}</span>
        </a>
      </nav>
      <div class="ag-month">
        <Calendar v-model="month" :today="DAY.date" />
      </div>
      <fieldset class="ag-kinds">
        <legend>Métiers</legend>
        <label v-for="(label, kind) in kinds" :key="kind" :class="`is-${kind}`">
          <input v-model="shown[kind]" type="checkbox" /><span aria-hidden="true" />{{ label }}
        </label>
      </fieldset>
      <button class="ag-me" type="button">
        <span class="ag-face">MD</span>Mélanie Dupuis<small>Cheffe d'atelier</small>
      </button>
    </aside>

    <main class="ag-main">
      <header class="ag-head">
        <div>
          <h1>Jeudi 14 <span>janvier</span></h1>
          <p class="ag-sum">
            <span
              ><b><RollingText :text="String(stats.done)" /></b> terminés sur
              <RollingText :text="String(stats.total)"
            /></span>
            <span v-if="stats.late" class="is-late"
              ><b><RollingText :text="String(stats.late)" /></b> en retard</span
            >
            <span
              ><b>{{ span(stats.free) }}</b> encore libres</span
            >
          </p>
        </div>
        <div class="ag-tools">
          <div class="ag-step">
            <button type="button" aria-label="Jour précédent"><Left /></button>
            <button type="button">Aujourd'hui</button>
            <button type="button" aria-label="Jour suivant"><Right /></button>
          </div>
          <Button
            class="ag-tray"
            variant="outlined"
            size="sm"
            :label="`À placer ${waiting.length}`"
            @click="((selectedId = undefined), (tray = !tray))"
          />
          <Button
            label="Rendez-vous"
            size="sm"
            :leading-icon="Plus"
            @click="shop.say('La prise de rendez-vous ne fait pas partie de cet essai')"
          />
        </div>
      </header>

      <div class="ag-people">
        <span class="ag-people__gap" />
        <button
          v-for="tech in techs"
          :key="tech.id"
          type="button"
          class="ag-person"
          :class="{ 'is-shown': tech.id === mobileTech }"
          @click="mobileTech = tech.id"
        >
          <span class="ag-face">{{ tech.initials }}</span>
          <span class="ag-person__name"
            ><b>{{ tech.first }}</b
            ><small
              :title="`${span(shop.load(tech.id).booked)} prises sur ${span(shop.load(tech.id).capacity)}`"
              >{{ tech.bay.replace("Zone rapide", "Rapide") }},
              {{ Math.round(shop.load(tech.id).ratio * 100) }} %</small
            ></span
          >
        </button>
      </div>

      <div ref="scroller" class="ag-scroll">
        <div ref="grid" class="ag-grid" :style="{ height: tall(DAY.close - DAY.open) }">
          <div class="ag-hours" aria-hidden="true">
            <span v-for="hour in hours" :key="hour" :style="{ top: top(hour) }"
              >{{ hour / 60 }} h</span
            >
          </div>
          <div class="ag-now" :style="{ top: top(now) }">
            <span>{{ hm(now) }}</span>
          </div>
          <section
            v-for="tech in techs"
            :key="tech.id"
            class="ag-col"
            :class="{ 'is-shown': tech.id === mobileTech }"
            :data-tech="tech.id"
            :aria-label="`${tech.name}, ${tech.bay}`"
          >
            <div
              v-if="tech.from > DAY.open"
              class="ag-off"
              :style="{ top: 0, height: tall(tech.from - DAY.open) }"
            />
            <div
              v-if="tech.to < DAY.close"
              class="ag-off"
              :style="{ top: top(tech.to), height: tall(DAY.close - tech.to) }"
            />
            <div
              v-for="pause in tech.breaks"
              :key="pause.start"
              class="ag-off is-pause"
              :style="{ top: top(pause.start), height: tall(pause.duration) }"
            >
              <span>{{ pause.label }}</span>
            </div>
            <button
              v-for="job in shop.of(tech.id)"
              :key="job.id"
              type="button"
              class="ag-job"
              :class="[
                `is-${job.kind}`,
                `is-${job.status}`,
                {
                  'is-selected': job.id === selectedId,
                  'is-dim': !visible(job),
                  'is-held': dragging?.job.id === job.id,
                  'is-short': job.duration <= 30,
                  'is-long': job.duration >= 75,
                },
              ]"
              :style="{ top: top(shop.startOf(job)), height: tall(job.duration + (job.late ?? 0)) }"
              :aria-label="`${hm(job.start)}, ${job.car}, ${job.plate}, ${job.service}, ${statuses[job.status]}`"
              @pointerdown="press($event, job)"
              @click="selectedId = job.id"
              @keydown="nudge($event, job)"
            >
              <span class="ag-job__title">
                <StatusMark
                  v-if="job.status === 'termine' || job.status === 'bloque'"
                  :status="job.status"
                />
                <b>{{ carName(job.car) }}</b>
              </span>
              <span class="ag-job__line">{{
                job.duration >= 75 ? job.service : short(job.service)
              }}</span>
              <span
                v-if="job.duration >= 75"
                class="ag-job__time"
                :class="{ 'is-late': job.late || shop.pushed(job) }"
                >{{ hm(shop.startOf(job)) }} à {{ hm(endOf(job) + shop.pushed(job)) }}</span
              >
              <span class="ag-job__foot"
                ><Plate :value="job.plate" /><em
                  v-if="job.duration < 75 && (job.late || shop.pushed(job))"
                  >+{{ job.late || shop.pushed(job) }} min</em
                ></span
              >
              <span
                v-if="job.status === 'en-cours'"
                class="ag-job__bar"
                :style="{ height: `${shop.progress(job) * 100}%` }"
              />
            </button>
            <div
              v-if="dragging?.spot?.tech === tech.id"
              class="ws-target ag-target"
              :class="{ 'is-refused': refused }"
              :style="{ top: top(dragging.spot.start), height: tall(dragging.job.duration) }"
            >
              {{ refused ?? hm(dragging.spot.start) }}
            </div>
          </section>
        </div>
      </div>
    </main>

    <aside class="ag-panel" :class="{ 'is-open': selected || tray }" aria-label="Détail">
      <Transition name="ag-swap" mode="out-in">
        <JobRecord
          v-if="selected"
          :key="selected.id"
          :shop="shop"
          :job="selected"
          @close="selectedId = undefined"
        />
        <div v-else class="ag-queue">
          <Button
            class="ag-queue__close"
            label="Fermer"
            icon-only
            variant="ghost"
            size="sm"
            :leading-icon="Close"
            @click="tray = false"
          />
          <h2>À placer <RollingText :text="String(waiting.length)" /></h2>
          <p>Glisse un véhicule dans la colonne d'un technicien.</p>
          <TransitionGroup name="ag-card" tag="ul">
            <li v-for="job in waiting" :key="job.id">
              <button
                type="button"
                class="ag-card"
                :class="`is-${job.kind}`"
                @pointerdown="press($event, job)"
                @click="selectedId = job.id"
              >
                <i aria-hidden="true" /><Grip class="ag-card__grip" />
                <b>{{ job.car }}</b>
                <span>{{ job.service }}, {{ span(job.duration) }}</span>
                <span class="ag-card__foot"
                  ><Plate :value="job.plate" /><span v-if="job.onSite">Client sur place</span
                  ><span v-else>Vers {{ hm(job.start) }}</span></span
                >
              </button>
            </li>
          </TransitionGroup>
          <p v-if="!waiting.length" class="ag-queue__done">
            Tous les véhicules du jour ont un technicien.
          </p>
        </div>
      </Transition>
    </aside>

    <div
      v-if="dragging"
      class="ws-ghost ag-job"
      :class="[`is-${dragging.job.kind}`, 'is-prevu']"
      :style="{
        width: `${Math.min(dragging.w, 190)}px`,
        height: '72px',
        transform: `translate(${dragging.x}px, ${dragging.y}px)`,
      }"
    >
      <span class="ag-job__title"
        ><b>{{ dragging.job.car }}</b></span
      >
      <span class="ag-job__line">{{ dragging.job.service }}</span>
    </div>
    <Toast :shop="shop" />
  </div>
</template>
