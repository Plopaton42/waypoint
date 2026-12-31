<script setup lang="ts">
// La vue d'ensemble d'un centre, montée avec les composants du design system. Tout est à plat : les
// cartes blanches se détachent seules du fond `surface-inverse`, les chiffres portent le bleu dédié.
import { computed, nextTick, ref, watch } from "vue"
import Badge from "../../../components/badge/Badge.vue"
import Button from "../../../components/button/Button.vue"
import BottomNav from "../../../components/bottom-nav/BottomNav.vue"
import Card from "../../../components/card/Card.vue"
import DateNav from "../../../components/date-nav/DateNav.vue"
import FilterSelect from "../../../components/filter-select/FilterSelect.vue"
import PageHeader from "../../../components/page-header/PageHeader.vue"
import Popover from "../../../components/popover/Popover.vue"
import TabBar from "../../../components/tab-bar/TabBar.vue"
import Tag from "../../../components/tag/Tag.vue"
import TextField from "../../../components/text-field/TextField.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { booked, periods, revenue, thursdays, type Measure } from "./centre-data"
import { DAY, statuses, type Job, type Kind } from "./data"
import SideNav from "./SideNav.vue"
import Toast from "./Toast.vue"
import { euros, hm, model, nextStep, short, useWorkshop } from "./useWorkshop"
import "./common.css"
import "./centre.css"

const shop = useWorkshop()
const { techs, jobs, now, query } = shop

const Search = icon("search")
const Check = icon("check-wide")
const Plus = icon("navigation-add-more")
const tabbed = [
  { value: "centre", label: "Centre", icon: icon("navigation-dashboard") },
  { value: "planning", label: "Planning", icon: icon("calendar-week") },
  { value: "vehicules", label: "Véhicules", icon: icon("vehicule-car") },
  { value: "devis", label: "Devis", icon: icon("file-edit"), badge: 5 },
]
const kinds: { id: Kind; label: string }[] = [
  { id: "pneus", label: "Pneus" },
  { id: "mecanique", label: "Mécanique" },
  { id: "entretien", label: "Entretien" },
]
const tabs = [
  { value: "tout", label: "Tout l'atelier" },
  ...kinds.map((kind) => ({ value: kind.id, label: kind.label })),
]
const scope = ref("tout")
const inScope = (kind: Kind) => scope.value === "tout" || scope.value === kind
const mine = computed(() => jobs.filter((job) => inScope(job.kind)))
const isLate = (job: Job) =>
  job.status === "bloque" || (job.status === "en-cours" && !!job.late) || shop.pushed(job) > 0

const line = (values: number[]) => {
  const low = Math.min(...values)
  const range = Math.max(...values) - low || 1
  return values
    .map((v, i) => `${2 + (i * 72) / (values.length - 1)},${26 - ((v - low) / range) * 22}`)
    .join(" ")
}
/** La mesure du jour à la suite des huit derniers jeudis, et l'écart avec le dernier. */
const compare = (measure: Measure, value: number) => {
  const lists = kinds.filter((kind) => inScope(kind.id)).map((kind) => thursdays[kind.id][measure])
  const past = (lists[0] ?? []).map((_, i) => lists.reduce((sum, list) => sum + (list[i] ?? 0), 0))
  const last = past[past.length - 1] ?? value
  const gap = measure === "money" ? Math.round((value / last - 1) * 100) : value - last
  const text = gap === 0 ? "Stable" : `${gap > 0 ? "+" : "−"}${Math.abs(gap)}`
  return {
    points: line([...past, value]),
    move: gap && measure === "money" ? `${text} %` : text,
    way: Math.sign(gap),
  }
}
const figures = computed(() => {
  const count = (test: (job: Job) => boolean) => mine.value.filter(test).length
  const late = count(isLate)
  const worst = Math.max(0, ...mine.value.map((job) => (isLate(job) ? (job.late ?? 0) : 0)))
  const running = count((job) => job.status === "en-cours")
  const total = mine.value.length
  const money = mine.value.reduce((sum, job) => sum + (job.tech ? job.price : 0), 0)
  return [
    {
      label: "Véhicules attendus",
      value: `${total}`,
      note: `${count((job) => job.status === "termine")} déjà rendus`,
      warm: false,
      ...compare("total", total),
    },
    {
      label: "Sur les ponts",
      value: `${running}`,
      note: `${techs.length} postes ouverts`,
      warm: false,
      ...compare("running", running),
    },
    {
      label: "En retard",
      value: `${late}`,
      note: worst ? `${worst} min au plus` : "Aucun débordement",
      warm: true,
      ...compare("late", late),
    },
    {
      label: "Chiffre prévu",
      value: euros(money),
      note: "Sur la journée",
      warm: false,
      ...compare("money", money),
    },
  ]
})

// Le chiffre
const span = ref("an")
const spans = periods.map((p) => ({ value: p.id, label: p.label }))
const period = computed(() => periods.find((p) => p.id === span.value) ?? periods[0]!)
const picked = ref(period.value.peak)
watch(period, (next) => (picked.value = next.peak))
const bars = computed(() => {
  const list = (revenue[period.value.id] ?? []).map((bar) => {
    let total = 0
    let planned = 0
    for (const { id } of kinds)
      if (inScope(id)) {
        total += bar.values[id]
        planned += bar.values[id] * booked[id]
      }
    return { ...bar, total, planned }
  })
  // Une graduation ronde au-dessus du plus haut, quatre lignes.
  const high = Math.max(...list.map((bar) => bar.total))
  const pow = 10 ** Math.floor(Math.log10(high / 4))
  const step =
    [1, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10].map((n) => n * pow).find((n) => n * 4 >= high) ?? high
  return { list, step, top: step * 4 }
})
const thousands = (k: number) => euros(Math.round(k * 10) * 100)
const average = computed(() => {
  const full = bars.value.list.filter((bar) => !bar.partial)
  return thousands(full.reduce((sum, bar) => sum + bar.total, 0) / full.length)
})
const shown = computed(() => bars.value.list[picked.value])

// L'anneau : un trait fin par métier, bouts ronds, séparés par un vide.
const overKind = ref<Kind>()
const ring = computed(() => {
  const GAP = 5
  let from = 0
  return kinds.map((kind) => {
    const count = jobs.filter((job) => job.kind === kind.id).length
    const share = (count / jobs.length) * 100
    const part = {
      ...kind,
      count,
      dash: `${share - GAP} ${100 - share + GAP}`,
      offset: -(from + GAP / 2),
    }
    from += share
    return part
  })
})
const centre = computed(() => {
  const id = overKind.value ?? (scope.value === "tout" ? undefined : (scope.value as Kind))
  const part = ring.value.find((r) => r.id === id)
  return part ? { label: part.label, n: part.count } : { label: "Véhicules", n: jobs.length }
})

// La journée affichée. Hier est rendu, demain est prévu, aujourd'hui avance.
const TODAY = "2026-12-31"
const date = ref(TODAY)
const isToday = computed(() => date.value === TODAY)
let live: Pick<Job, "status" | "late" | "onSite">[] = []
watch(date, (next, before) => {
  if (before === TODAY) live = jobs.map(({ status, late, onSite }) => ({ status, late, onSite }))
  jobs.forEach((job, i) =>
    Object.assign(
      job,
      next === TODAY
        ? live[i]
        : { status: next < TODAY ? "termine" : "prevu", late: undefined, onSite: false },
    ),
  )
})

// La frise : toute la journée d'un coup, en pourcentage de la largeur.
const LENGTH = DAY.close - DAY.open
const hours = Array.from({ length: LENGTH / 60 }, (_, i) => DAY.open + i * 60)
const x = (t: number) => `${((t - DAY.open) / LENGTH) * 100}%`
const w = (d: number) => `${(d / LENGTH) * 100}%`
const rows = computed(() =>
  techs.map((tech) => {
    const list = shop.of(tech.id)
    // Une pause attend la fin du véhicule qui déborde dessus.
    const breaks = tech.breaks.map((pause) => {
      const over = list.find((job) => {
        const start = shop.startOf(job)
        return start < pause.start && start + job.duration + (job.late ?? 0) > pause.start
      })
      const start = over ? shop.startOf(over) + over.duration + (over.late ?? 0) : pause.start
      const after = list.find((job) => shop.startOf(job) > start)
      const end = Math.min(start + pause.duration, after ? shop.startOf(after) : DAY.close)
      return { ...pause, start, duration: end - start }
    })
    return { tech, list, breaks }
  }),
)
const pointed = ref<string>()
const point = async (job: Job) => {
  pointed.value = undefined
  await nextTick()
  pointed.value = job.id
}

/** Le détail ne s'écrit que s'il tient à côté du modèle : aucun mot coupé. */
const detail = (job: Job) => {
  if (job.status === "termine") return ""
  const more = job.status === "bloque" ? "devis à valider" : short(job.service)
  return (model(job.car).length + more.length) * 6.8 + 26 < (job.duration / 60) * 86 ? more : ""
}

// Les clients
const ready = (job: Job) =>
  Math.max(job.promised, job.tech ? shop.startOf(job) + job.duration + (job.late ?? 0) : 0)
const guests = computed(() =>
  jobs
    .filter(
      (job) => job.onSite && job.status !== "termine" && inScope(job.kind) && shop.matches(job),
    )
    .sort((a, b) => ready(a) - ready(b)),
)
const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
const put = (job: Job) => {
  const slot = shop.firstSlot(job)
  if (!slot) return shop.say("Aucun créneau assez long aujourd'hui", "error")
  if (shop.move(job, slot.tech.id, slot.start)) void point(job)
}
const opened = ref<string>()
const go = (job: Job) => {
  opened.value = undefined
  shop.advance(job)
}
const field = ref<InstanceType<typeof TextField>>()
const hotkey = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "k") {
    event.preventDefault()
    field.value?.focus()
  }
}
</script>

<template>
  <div class="ws ce" @keydown="hotkey">
    <SideNav class="ce-side" />
    <main class="ce-main">
      <header class="ce-head">
        <PageHeader title="Vue d'ensemble">
          <template #actions>
            <TextField
              ref="field"
              v-model="query"
              class="ce-search"
              size="md"
              type="search"
              placeholder="Plaque, client, véhicule"
              :leading-icon="Search"
              aria-label="Chercher un véhicule ou un client"
            />
            <Button
              size="lg"
              class="ce-new"
              aria-label="Nouveau rendez-vous"
              label="Nouveau rendez-vous"
              :leading-icon="Plus"
            />
          </template>
        </PageHeader>
        <div class="ce-sub">
          <TabBar v-model="scope" :items="tabs" aria-label="Métier affiché" />
          <DateNav v-model="date" variant="ghost" aria-label="Journée affichée" />
        </div>
      </header>

      <div class="ce-page">
        <section class="ce-figures" aria-label="Repères du jour">
          <Card v-for="f in figures" :key="f.label" size="md" bordered>
            <h2 class="ce-label">{{ f.label }}</h2>
            <div class="ce-figure">
              <strong class="ce-number"><RollingText :text="f.value" /></strong>
              <Tag
                :label="f.move"
                :intent="
                  f.move === 'Stable'
                    ? 'default'
                    : f.warm && f.move.startsWith('+')
                      ? 'warning'
                      : 'info'
                "
              />
              <svg viewBox="0 0 76 30" aria-hidden="true" :class="{ 'is-warm': f.warm }">
                <polyline :points="f.points" />
              </svg>
            </div>
            <p class="ce-note">{{ f.note }}</p>
          </Card>
        </section>

        <Card size="md" bordered class="ce-day" title="Les ponts">
          <template #actions>
            <ul class="ce-legend">
              <li><i class="is-run" />En cours</li>
              <li><i class="is-next" />Prévu</li>
              <li><i class="is-late" />En retard ou bloqué</li>
            </ul>
          </template>
          <div class="ce-board">
            <ul class="ce-techs">
              <li v-for="{ tech } in rows" :key="tech.id">
                <span class="ce-who">{{ tech.initials }}</span>
                <span
                  ><strong>{{ tech.first }}</strong
                  >{{ tech.bay }}</span
                >
              </li>
            </ul>
            <div class="ce-strip" tabindex="0" role="group" aria-label="Frise de la journée">
              <div class="ce-strip__in">
                <span v-for="h in hours" :key="h" class="ce-hour" :style="{ left: x(h) }"
                  ><b v-if="!isToday || Math.abs(h - now) > 44">{{ h / 60 }} h</b></span
                >
                <div v-for="{ tech, list, breaks } in rows" :key="tech.id" class="ce-row">
                  <span
                    v-for="b in breaks"
                    :key="b.start"
                    class="ce-break"
                    :style="{ left: x(b.start), width: w(b.duration) }"
                    >{{ b.duration > 60 ? "Formation" : b.label }}</span
                  >
                  <Popover
                    v-for="job in list"
                    :key="job.id"
                    :open="opened === job.id"
                    :aria-label="job.car"
                    side="top"
                    @update:open="opened = $event ? job.id : undefined"
                  >
                    <template #trigger>
                      <button
                        type="button"
                        class="ce-job"
                        :class="[
                          `is-${job.status}`,
                          {
                            'is-dim': !inScope(job.kind) || !shop.matches(job),
                            'is-pointed': pointed === job.id,
                          },
                        ]"
                        :title="`${job.car}, ${job.service}`"
                        :style="{
                          left: x(shop.startOf(job)),
                          width: w(job.duration + (job.late ?? 0)),
                          '--done': shop.progress(job),
                          '--late': (job.late ?? 0) / (job.duration + (job.late ?? 0)),
                        }"
                      >
                        <Check v-if="job.status === 'termine'" /><b>{{ model(job.car) }}</b
                        ><span v-if="detail(job)">{{ detail(job) }}</span>
                      </button>
                    </template>
                    <div class="ce-sheet">
                      <strong>{{ job.car }}</strong>
                      <Tag
                        :label="job.late ? `${job.late} min de retard` : statuses[job.status]"
                        :intent="
                          isLate(job) ? 'warning' : job.status === 'termine' ? 'success' : 'info'
                        "
                      />
                      <dl>
                        <div>
                          <dt>Travail</dt>
                          <dd>{{ job.service }}</dd>
                        </div>
                        <div>
                          <dt>Client</dt>
                          <dd>{{ job.customer }}</dd>
                        </div>
                        <div>
                          <dt>Plaque</dt>
                          <dd>{{ job.plate }}</dd>
                        </div>
                        <div>
                          <dt>Horaire</dt>
                          <dd>
                            {{ hm(shop.startOf(job)) }} à
                            {{ hm(shop.startOf(job) + job.duration + (job.late ?? 0)) }}
                          </dd>
                        </div>
                        <div>
                          <dt>Montant</dt>
                          <dd>{{ euros(job.price) }}</dd>
                        </div>
                      </dl>
                      <p v-if="job.reason && isToday">{{ job.reason }}</p>
                      <Button
                        v-if="isToday && nextStep[job.status]"
                        variant="secondary"
                        :label="nextStep[job.status]!.label"
                        @click="go(job)"
                      />
                    </div>
                  </Popover>
                </div>
                <div v-if="isToday" class="ce-now" :style="{ left: x(now) }">
                  <b>{{ hm(now) }}</b>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card size="md" bordered class="ce-money" title="Chiffre d'affaires">
          <template #actions>
            <ul class="ce-legend">
              <li><i class="is-hatch" />Sur rendez-vous</li>
              <li><i class="is-run" />Sans rendez-vous</li>
            </ul>
            <FilterSelect v-model="span" size="sm" label="Période" :items="spans" />
          </template>
          <div class="ce-sum">
            <strong class="ce-number"><RollingText :text="average" /></strong>
            <Tag :label="`+${period.growth} %`.replace('.', ',')" intent="info" />
            <span class="ce-note">par {{ period.unit }} en moyenne</span>
          </div>
          <div class="ce-plot">
            <div v-for="n in 4" :key="n" class="ce-rule" :style="{ bottom: `${n * 25}%` }">
              <span>{{ `${bars.step * n}`.replace(".", ",") }} k€</span>
            </div>
            <div class="ce-bars">
              <button
                v-for="(bar, i) in bars.list"
                :key="`${period.id}-${bar.label}`"
                type="button"
                class="ce-bar"
                :class="{ 'is-on': i === picked }"
                :aria-pressed="i === picked"
                :aria-label="`${bar.name}, ${thousands(bar.total)}`"
                :style="{ '--v': bar.total / bars.top, '--p': bar.planned / bar.total, '--i': i }"
                @click="picked = i"
                @pointerenter="picked = i"
                @focus="picked = i"
              >
                <span class="ce-bar__fill"><i /></span>
                <span class="ce-bar__label">{{ bar.label }}</span>
              </button>
              <div
                v-if="shown"
                class="ce-tip"
                aria-hidden="true"
                :style="{ '--n': bars.list.length, '--at': picked, '--v': shown.total / bars.top }"
              >
                <span>{{ shown.name }}</span>
                <strong><RollingText :text="thousands(shown.total)" /></strong>
              </div>
            </div>
          </div>
        </Card>

        <Card size="md" bordered class="ce-mix" title="Métiers">
          <div class="ce-ring">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle
                v-for="part in ring"
                :key="part.id"
                cx="60"
                cy="60"
                r="50"
                :pathLength="100"
                :stroke-dasharray="part.dash"
                :stroke-dashoffset="part.offset"
                :class="[`is-${part.id}`, { 'is-dim': !inScope(part.id) }]"
                @pointerenter="overKind = part.id"
                @pointerleave="overKind = undefined"
                @click="scope = scope === part.id ? 'tout' : part.id"
              />
            </svg>
            <div class="ce-ring__hub">
              <strong class="ce-number"><RollingText :text="`${centre.n}`" /></strong>
              <span class="ce-note">{{ centre.label }}</span>
            </div>
          </div>
          <ul class="ce-kinds">
            <li v-for="part in ring" :key="part.id">
              <i :class="`is-${part.id}`" />{{ part.label }}<b>{{ part.count }}</b>
            </li>
          </ul>
        </Card>

        <Card size="md" bordered class="ce-guests" title="Clients sur place">
          <template #actions><Badge :count="guests.length" intent="info" size="md" /></template>
          <TransitionGroup name="ce-guest" tag="ul">
            <li v-for="job in guests" :key="job.id">
              <button type="button" class="ce-guest" :disabled="!job.tech" @click="point(job)">
                <span class="ce-who">{{ initials(job.customer) }}</span>
                <span class="ce-guest__name"
                  ><strong>{{ job.customer }}</strong
                  >{{ model(job.car) }}</span
                >
                <Tag
                  v-if="job.tech"
                  :label="hm(ready(job))"
                  size="sm"
                  :intent="ready(job) > job.promised ? 'warning' : 'default'"
                  :title="ready(job) > job.promised ? 'Repoussé' : 'Prêt à'"
                />
              </button>
              <Button
                v-if="!job.tech"
                variant="secondary"
                size="sm"
                label="Placer"
                :aria-label="`Placer la ${job.car} de ${job.customer} au premier créneau`"
                @click="put(job)"
              />
            </li>
          </TransitionGroup>
          <p v-if="!guests.length" class="ce-note">Personne n'attend pour ce choix.</p>
        </Card>
      </div>
    </main>
    <BottomNav class="ce-bottom" model-value="centre" :items="tabbed" />
    <Toast :shop="shop" />
  </div>
</template>
