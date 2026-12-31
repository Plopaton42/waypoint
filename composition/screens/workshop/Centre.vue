<script setup lang="ts">
// La vue d'ensemble d'un centre : quatre repères, le chiffre, les métiers, les ponts, les clients.
// Une couleur vive pour ce qui avance, une couleur chaude pour ce qui déborde, le reste s'efface.
import { computed, nextTick, onMounted, ref } from "vue"
import Badge from "../../../components/badge/Badge.vue"
import Button from "../../../components/button/Button.vue"
import Popover from "../../../components/popover/Popover.vue"
import TabBar from "../../../components/tab-bar/TabBar.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { booked, periods, revenue, thursdays, type Measure } from "./centre-data"
import { DAY, statuses, type Job, type Kind } from "./data"
import Toast from "./Toast.vue"
import { euros, hm, model, nextStep, short, useWorkshop } from "./useWorkshop"
import "./common.css"
import "./centre.css"

const shop = useWorkshop()
const { techs, jobs, now, query } = shop

const Garage = icon("garage")
const Search = icon("search")
const Plus = icon("navigation-add-more")
const Out = icon("log-out")
const Check = icon("check-wide")
const Pause = icon("wo-pause")
const nav = [
  { label: "Vue d'ensemble", icon: icon("navigation-dashboard"), current: true },
  { label: "Planning", icon: icon("calendar-week") },
  { label: "Véhicules", icon: icon("vehicule-car") },
  { label: "Devis", icon: icon("file-edit"), count: 5 },
  { label: "Pièces et pneus", icon: icon("package") },
  { label: "Clients", icon: icon("people-duo") },
  { label: "Équipe", icon: icon("people-group") },
]
const kinds: { id: Kind; label: string; icon: ReturnType<typeof icon> }[] = [
  { id: "pneus", label: "Pneus", icon: icon("wheel") },
  { id: "mecanique", label: "Mécanique", icon: icon("wrench") },
  { id: "entretien", label: "Entretien", icon: icon("battery") },
]
const kindOf = (id: Kind) => kinds.find((kind) => kind.id === id)
const tabs = [
  { value: "tout", label: "Tout l'atelier", icon: icon("garage") },
  ...kinds.map((kind) => ({ value: kind.id, label: kind.label, icon: kind.icon })),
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
      note: "D'ici ce soir",
      warm: false,
      ...compare("money", money),
    },
  ]
})

// Le chiffre
const period = ref(periods[0]!)
const picked = ref(period.value.peak)
const choose = (next: (typeof periods)[number]) => {
  period.value = next
  picked.value = next.peak
}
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

// L'anneau : des secteurs aux angles arrondis, séparés par un vide.
const overKind = ref<Kind>()
const ring = computed(() => {
  const OUT = 91
  const IN = 63
  const gap = 0.12
  let angle = -Math.PI / 2
  return kinds.map((kind) => {
    const count = jobs.filter((job) => job.kind === kind.id).length
    const sweep = (count / jobs.length) * Math.PI * 2
    const a = angle + gap
    const b = angle + sweep - gap
    angle += sweep
    // Le contour arrondi élargit la forme de 7 : l'écart angulaire se compense au rayon intérieur.
    const p = (r: number, t: number) =>
      `${(Math.cos(t) * r).toFixed(2)} ${(Math.sin(t) * r).toFixed(2)}`
    const big = b - a > Math.PI ? 1 : 0
    const inner = 0.05
    return {
      ...kind,
      count,
      path: `M${p(OUT, a)}A${OUT} ${OUT} 0 ${big} 1 ${p(OUT, b)}L${p(IN, b - inner)}A${IN} ${IN} 0 ${big} 0 ${p(IN, a + inner)}Z`,
    }
  })
})
const centre = computed(() => {
  const id = overKind.value ?? (scope.value === "tout" ? undefined : (scope.value as Kind))
  const part = ring.value.find((r) => r.id === id)
  return part ? { label: part.label, n: part.count } : { label: "Véhicules", n: jobs.length }
})

// La frise
const hours = Array.from({ length: (DAY.close - DAY.open) / 60 + 1 }, (_, i) => DAY.open + i * 60)
const x = (t: number) => `calc(${(t - DAY.open) / 60} * var(--hour))`
const w = (d: number) => `calc(${d / 60} * var(--hour))`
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
const strip = ref<HTMLElement>()
const slide = (t: number, behavior: "smooth" | "instant" = "smooth") => {
  const el = strip.value
  if (!el) return
  const hour = parseFloat(getComputedStyle(el).getPropertyValue("--hour"))
  el.scrollTo({ left: ((t - DAY.open) / 60) * hour - 14, behavior })
}
const half = ref<"matin" | "soir">("matin")
const onScroll = () => {
  const el = strip.value
  if (el) half.value = el.scrollLeft > (el.scrollWidth - el.clientWidth) / 2 ? "soir" : "matin"
}
onMounted(() => slide(DAY.open + 60, "instant"))
const pointed = ref<string>()
const point = async (job: Job) => {
  pointed.value = undefined
  await nextTick()
  pointed.value = job.id
  slide(shop.startOf(job) - 60)
}

/** Ce qui tient dans la pastille sans couper un mot : le modèle toujours, le reste s'il a la place. */
const fit = (job: Job) => {
  const HOUR = 128
  const LETTER = 7.6
  const name = model(job.car)
  const more = job.status === "bloque" ? "attend un accord" : short(job.service)
  const room = (job.duration / 60) * HOUR
  const text = room - 49
  return {
    name,
    disc: name.length * LETTER <= text,
    more: (name.length + 1 + more.length) * LETTER <= text ? more : "",
  }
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
const field = ref<HTMLInputElement>()
const hotkey = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "k") {
    event.preventDefault()
    field.value?.focus()
  }
}
</script>

<template>
  <div class="ws ce" @keydown="hotkey">
    <svg width="0" height="0" aria-hidden="true" class="ce-defs">
      <pattern
        id="ce-hatch"
        width="9"
        height="9"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect class="ce-hatch-bg" width="9" height="9" />
        <rect class="ce-hatch-line" width="2.5" height="9" />
      </pattern>
    </svg>

    <aside class="ce-side">
      <div class="ce-brand">
        <span class="ce-brand__mark"><Garage /></span>
        <span><strong>Norauto</strong><small>Villeneuve-d'Ascq</small></span>
      </div>
      <nav aria-label="Navigation principale">
        <a
          v-for="item in nav"
          :key="item.label"
          href="#/atelier/centre"
          :aria-current="item.current ? 'page' : undefined"
        >
          <component :is="item.icon" /><span>{{ item.label }}</span>
          <b v-if="item.count" :aria-label="`${item.count} en attente`">{{ item.count }}</b>
        </a>
      </nav>
      <div class="ce-me">
        <span class="ce-who" data-tone="1">MD</span>
        <span><strong>Mélanie Dupuis</strong><small>Cheffe de centre</small></span>
        <button type="button" aria-label="Se déconnecter"><Out /></button>
      </div>
    </aside>

    <main class="ce-main">
      <header class="ce-top">
        <h1>Vue d'ensemble</h1>
        <label class="ce-search">
          <Search /><span class="ws-sr">Chercher un véhicule ou un client</span>
          <input ref="field" v-model="query" type="search" placeholder="Plaque, client, véhicule" />
          <kbd>Ctrl K</kbd>
        </label>
        <Button size="lg" label="Nouveau rendez-vous" :leading-icon="Plus" />
        <TabBar
          v-model="scope"
          class="ce-tabs"
          variant="primary"
          show-icon
          :items="tabs"
          aria-label="Métier affiché"
        />
      </header>

      <section class="ce-figures" aria-label="Repères du jour">
        <article
          v-for="f in figures"
          :key="f.label"
          class="ce-card ce-figure"
          :class="{ 'is-warm': f.warm }"
        >
          <h2>{{ f.label }}</h2>
          <strong><RollingText :text="f.value" /></strong>
          <p>{{ f.note }}</p>
          <svg viewBox="0 0 76 30" aria-hidden="true"><polyline :points="f.points" /></svg>
          <span class="ce-move" title="Par rapport à jeudi dernier"
            >{{ f.move }}<i v-if="f.way" :class="{ 'is-down': f.way < 0 }"
          /></span>
        </article>
      </section>

      <section class="ce-card ce-money" aria-labelledby="ce-money">
        <header>
          <h2 id="ce-money">Chiffre d'affaires</h2>
          <div class="ce-chips" role="group" aria-label="Période">
            <button
              v-for="p in periods"
              :key="p.id"
              type="button"
              :aria-pressed="p.id === period.id"
              @click="choose(p)"
            >
              {{ p.label }}
            </button>
          </div>
        </header>
        <div class="ce-money__sum">
          <p>Moyenne par {{ period.unit }}</p>
          <ul class="ce-legend">
            <li><i class="is-hatch" />Sur rendez-vous</li>
            <li><i class="is-blue" />Sans rendez-vous</li>
          </ul>
          <strong><RollingText :text="average" /></strong>
          <span class="ce-move">+{{ `${period.growth}`.replace(".", ",") }} %<i /></span>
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
      </section>

      <section class="ce-card ce-mix" aria-labelledby="ce-mix">
        <header><h2 id="ce-mix">Métiers du jour</h2></header>
        <div class="ce-ring">
          <svg viewBox="-100 -100 200 200" aria-hidden="true">
            <path
              v-for="part in ring"
              :key="part.id"
              :d="part.path"
              :class="[`is-${part.id}`, { 'is-dim': !inScope(part.id) }]"
              @pointerenter="overKind = part.id"
              @pointerleave="overKind = undefined"
              @click="scope = scope === part.id ? 'tout' : part.id"
            />
          </svg>
          <div class="ce-ring__hub">
            <span>{{ centre.label }}</span><strong><RollingText :text="`${centre.n}`" /></strong>
          </div>
        </div>
        <ul class="ce-legend">
          <li v-for="part in ring" :key="part.id">
            <i :class="`is-${part.id}`" /><b>{{ part.count }}</b> {{ part.label }}
          </li>
        </ul>
      </section>

      <section class="ce-card ce-day" aria-labelledby="ce-day">
        <header>
          <h2 id="ce-day">Les ponts aujourd'hui</h2>
          <div class="ce-chips" role="group" aria-label="Moment de la journée">
            <button type="button" :aria-pressed="half === 'matin'" @click="slide(DAY.open + 60)">
              Matin
            </button>
            <button type="button" :aria-pressed="half === 'soir'" @click="slide(DAY.close)">
              Après-midi
            </button>
          </div>
        </header>
        <div class="ce-day__body">
          <ul class="ce-techs">
            <li v-for="({ tech }, i) in rows" :key="tech.id">
              <span class="ce-who" :data-tone="i % 3">{{ tech.initials }}</span>
              <span
                ><strong>{{ tech.first }}</strong
                ><small>{{ tech.bay }}</small></span
              >
            </li>
          </ul>
          <div
            ref="strip"
            class="ce-strip"
            tabindex="0"
            aria-label="Frise de la journée"
            @scroll.passive="onScroll"
          >
            <div class="ce-strip__in">
              <span v-for="h in hours" :key="h" class="ce-hour" :style="{ left: x(h) }"
                ><b v-if="Math.abs(h - now) > 24">{{ h / 60 }} h</b></span
              >
              <div class="ce-now" :style="{ left: x(now) }">
                <b>{{ hm(now) }}</b>
              </div>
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
                      :title="`${job.car}, ${job.service}`"
                      :class="[
                        `is-${job.status}`,
                        {
                          'is-dim': !inScope(job.kind) || !shop.matches(job),
                          'is-pointed': pointed === job.id,
                          'is-over': job.late && job.status === 'en-cours',
                        },
                      ]"
                      :style="{
                        left: x(shop.startOf(job)),
                        width: w(job.duration + (job.late ?? 0)),
                        '--done': shop.progress(job),
                        '--late': (job.late ?? 0) / (job.duration + (job.late ?? 0)),
                      }"
                    >
                      <span v-if="fit(job).disc" class="ce-job__disc" :class="`is-${job.kind}`">
                        <Check v-if="job.status === 'termine'" />
                        <Pause v-else-if="job.status === 'bloque'" />
                        <component :is="kindOf(job.kind)?.icon" v-else />
                      </span>
                      <span class="ce-job__text"
                        ><b>{{ fit(job).name }}</b
                        ><span v-if="fit(job).more">{{ fit(job).more }}</span></span
                      >
                    </button>
                  </template>
                  <div class="ce-sheet">
                    <strong>{{ job.car }}</strong>
                    <p>{{ job.service }}, {{ euros(job.price) }}</p>
                    <dl>
                      <div>
                        <dt>Client</dt>
                        <dd>{{ job.customer }}</dd>
                      </div>
                      <div>
                        <dt>Plaque</dt>
                        <dd>{{ job.plate }}</dd>
                      </div>
                      <div>
                        <dt>{{ statuses[job.status] }}</dt>
                        <dd>
                          {{ hm(shop.startOf(job)) }} à
                          {{ hm(shop.startOf(job) + job.duration + (job.late ?? 0)) }}
                        </dd>
                      </div>
                    </dl>
                    <p v-if="job.reason" class="ce-sheet__why">{{ job.reason }}</p>
                    <Button
                      v-if="nextStep[job.status]"
                      variant="secondary"
                      :label="nextStep[job.status]!.label"
                      @click="go(job)"
                    />
                  </div>
                </Popover>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="ce-card ce-guests" aria-labelledby="ce-guests">
        <header>
          <h2 id="ce-guests">Clients sur place</h2>
          <Badge :count="guests.length" intent="info" size="lg" />
        </header>
        <TransitionGroup name="ce-guest" tag="ul">
          <li v-for="(job, i) in guests" :key="job.id">
            <button type="button" class="ce-guest" :disabled="!job.tech" @click="point(job)">
              <span class="ce-who" :data-tone="i % 3">{{ initials(job.customer) }}</span>
              <span class="ce-guest__name"
                ><strong>{{ job.customer }}</strong
                ><small>{{ job.car }}</small></span
              >
              <span
                v-if="job.tech"
                class="ce-guest__time"
                :class="{ 'is-warm': ready(job) > job.promised }"
              >
                <small>{{ ready(job) > job.promised ? "Repoussé à" : "Prêt à" }}</small>
                <strong>{{ hm(ready(job)) }}</strong>
              </span>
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
        <p v-if="!guests.length" class="ce-none">Personne n'attend pour ce choix.</p>
      </section>
    </main>
    <Toast :shop="shop" />
  </div>
</template>
