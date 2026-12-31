<script setup lang="ts">
// Le planning de la semaine : une personne par ligne, un jour par colonne. Choisir une demande montre
// dans chaque case le premier créneau qui convient ; un clic la pose.
import { computed, ref, watch } from "vue"
import Badge from "../../../components/badge/Badge.vue"
import BottomNav from "../../../components/bottom-nav/BottomNav.vue"
import Button from "../../../components/button/Button.vue"
import Card from "../../../components/card/Card.vue"
import DateNav from "../../../components/date-nav/DateNav.vue"
import PageHeader from "../../../components/page-header/PageHeader.vue"
import Popover from "../../../components/popover/Popover.vue"
import TabBar from "../../../components/tab-bar/TabBar.vue"
import Tag from "../../../components/tag/Tag.vue"
import TextField from "../../../components/text-field/TextField.vue"
import { icon } from "../../icons"
import { DAY, type Kind, type Tech } from "./data"
import { bottom, go, tabs } from "./nav"
import {
  TODAY,
  capacity,
  daysOf,
  merge,
  mondayOf,
  shift,
  shifts,
  skills,
  slot,
  visitsOf,
  wishes,
  type Day,
  type Visit,
  type Wish,
} from "./planning-data"
import SideNav from "./SideNav.vue"
import Toast from "./Toast.vue"
import { hm, model, short, span, useWorkshop } from "./useWorkshop"
import "./common.css"
import "./centre.css"
import "./planning.css"

const shop = useWorkshop()
const { techs, query } = shop
const Search = icon("search")
const Plus = icon("navigation-add-more")

const scope = ref("tout")
const inScope = (kind: Kind) => scope.value === "tout" || scope.value === kind

const monday = ref(mondayOf(TODAY))
const saturday = computed(() => shift(monday.value, 5))
const days = computed(() => daysOf(monday.value))
/** La période a une semaine de pas : on se recale sur le lundi le plus proche dans le sens demandé. */
const travel = (date: string) => {
  const target = mondayOf(date)
  monday.value =
    target === monday.value && date !== monday.value
      ? shift(monday.value, date > monday.value ? 7 : -7)
      : target
}

// Le carnet garde ce qui a été posé, même en changeant de semaine.
const book = ref<Record<string, Visit[]>>({})
const key = (tech: Tech, day: Day) => `${day.date}/${tech.id}`
watch(
  days,
  (list) => {
    for (const day of list)
      for (const tech of techs) book.value[key(tech, day)] ??= visitsOf(tech, day.date)
  },
  { immediate: true },
)
const visits = (tech: Tech, day: Day) => book.value[key(tech, day)] ?? []
const busy = (tech: Tech, day: Day) => visits(tech, day).reduce((sum, v) => sum + v.duration, 0)
const left = (tech: Tech, day: Day) => Math.max(0, capacity(tech, day.date) - busy(tech, day))
const load = (day: Day) => {
  const total = techs.reduce((sum, tech) => sum + capacity(tech, day.date), 0)
  return Math.round((techs.reduce((sum, tech) => sum + busy(tech, day), 0) / total) * 100)
}
/** Un métier ou une recherche fait ressortir ses travaux sur les plages occupées. */
const narrowed = computed(() => scope.value !== "tout" || !!query.value.trim())
const plain = (text: string) => text.toLowerCase().replace(/[\s-]/g, "")
const found = (visit: Visit) =>
  inScope(visit.kind) &&
  plain(`${visit.car} ${visit.customer} ${visit.service}`).includes(plain(query.value))

const place = (t: number) => `${((t - DAY.open) / (DAY.close - DAY.open)) * 100}%`
const wide = (d: number) => `${(d / (DAY.close - DAY.open)) * 100}%`

// Les demandes à placer
const asks = ref<Wish[]>(wishes.map((wish) => ({ ...wish })))
const chosen = ref<Wish>()
const choose = (wish: Wish) => {
  chosen.value = chosen.value?.id === wish.id ? undefined : wish
  opened.value = undefined
  if (chosen.value) monday.value = mondayOf(wish.asked)
}
const offer = (tech: Tech, day: Day) => {
  const wish = chosen.value
  if (!wish || day.closed || day.date < wish.asked || !skills[tech.id]?.includes(wish.kind))
    return undefined
  return slot(tech, day.date, visits(tech, day), wish.duration, day.date === TODAY ? DAY.now : 0)
}
/** La case où la demande passe le plus tôt. */
const soonest = computed(() => {
  let best: { key: string; at: string } | undefined
  for (const day of days.value)
    for (const tech of techs) {
      const start = offer(tech, day)
      if (start === undefined) continue
      const at = `${day.date} ${String(start).padStart(4, "0")}`
      if (!best || at < best.at) best = { key: key(tech, day), at }
    }
  return best?.key
})
const fresh = ref<string>()
const settle = (tech: Tech, day: Day, start: number) => {
  const wish = chosen.value
  if (!wish) return
  const list = visits(tech, day)
  const order = asks.value.indexOf(wish)
  book.value[key(tech, day)] = [...list, { ...wish, start }].sort((a, b) => a.start - b.start)
  asks.value = asks.value.filter((other) => other !== wish)
  chosen.value = undefined
  fresh.value = wish.id
  shop.say(`${wish.car} : ${tech.first}, ${day.name} à ${hm(start)}`, "ok", () => {
    book.value[key(tech, day)] = list
    asks.value.splice(order, 0, wish)
  })
}
const opened = ref<string>()
/** Une case ouvre sa journée ; pendant un placement, elle reçoit la demande. */
const pick = (tech: Tech, day: Day, open: boolean) => {
  const start = offer(tech, day)
  if (start !== undefined) settle(tech, day, start)
  else opened.value = open ? key(tech, day) : undefined
}
const count = (tech: Tech, day: Day) => visits(tech, day).filter(found).length
const describe = (tech: Tech, day: Day) => {
  const start = offer(tech, day)
  return start !== undefined
    ? `Placer ${chosen.value?.customer} avec ${tech.first}, ${day.name} à ${hm(start)}`
    : `${tech.first}, ${day.name} : ${count(tech, day)} véhicules, ${span(left(tech, day))} libres`
}
</script>

<template>
  <div class="ws ce pl" @keydown.esc="chosen = undefined">
    <SideNav class="ce-side" current="planning" />
    <main class="ce-main">
      <header class="ce-head">
        <PageHeader title="Planning">
          <template #actions>
            <TextField
              v-model="query"
              class="ce-search"
              size="md"
              type="search"
              placeholder="Client, véhicule, travail"
              :leading-icon="Search"
              aria-label="Chercher dans la semaine"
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
          <DateNav
            :model-value="monday"
            :end="saturday"
            variant="ghost"
            :calendar="false"
            aria-label="Semaine affichée"
            previous-label="Semaine précédente"
            next-label="Semaine suivante"
            @update:model-value="travel"
          />
        </div>
      </header>

      <div class="pl-page">
        <Card v-if="asks.length" size="md" bordered class="pl-asks" title="À placer">
          <template #actions>
            <span class="ce-note" role="status">{{
              chosen
                ? `Choisir une case pour la ${model(chosen.car)}`
                : "Choisir une demande pour voir où elle passe"
            }}</span>
            <Badge :count="asks.length" intent="info" size="md" />
          </template>
          <TransitionGroup name="ce-guest" tag="ul">
            <li v-for="wish in asks" :key="wish.id">
              <button
                type="button"
                class="pl-ask"
                :aria-pressed="chosen?.id === wish.id"
                @click="choose(wish)"
              >
                <strong>{{ wish.customer }}</strong>
                <Tag
                  :label="wish.note"
                  size="sm"
                  :intent="wish.note === 'Sur place' ? 'info' : 'default'"
                />
                <span
                  >{{ model(wish.car) }}, {{ short(wish.service).toLowerCase() }},
                  {{ span(wish.duration) }}</span
                >
              </button>
            </li>
          </TransitionGroup>
        </Card>

        <Card size="md" bordered class="pl-week">
          <table>
            <thead>
              <tr>
                <th scope="col"><span class="ws-sr">Équipe</span></th>
                <th
                  v-for="day in days"
                  :key="day.date"
                  scope="col"
                  :class="{
                    'is-today': day.date === TODAY,
                    'is-closed': day.closed,
                    'is-past': day.past,
                  }"
                >
                  <span class="pl-day"
                    ><b>{{ day.name }}</b> <span>{{ day.number }}</span></span
                  >
                  <span v-if="!day.closed" class="pl-load"
                    ><i :style="{ '--v': load(day) / 100 }" />{{ load(day) }} %</span
                  >
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(tech, row) in techs" :key="tech.id">
                <th scope="row">
                  <span class="pl-tech">
                    <span class="ce-who">{{ tech.initials }}</span>
                    <span
                      ><strong>{{ tech.first }}</strong
                      >{{ tech.skill }}</span
                    >
                  </span>
                </th>
                <template v-for="day in days" :key="day.date">
                  <td v-if="day.closed && row === 0" :rowspan="techs.length" class="pl-closed">
                    <span><b>Fermé</b>{{ day.closed }}</span>
                  </td>
                  <td v-else-if="!day.closed" :class="{ 'is-today': day.date === TODAY }">
                    <Popover
                      :open="opened === key(tech, day)"
                      :aria-label="`${tech.first}, ${day.name}`"
                      side="bottom"
                      @update:open="pick(tech, day, $event)"
                    >
                      <template #trigger>
                        <button
                          type="button"
                          class="pl-cell"
                          :class="{
                            'is-past': day.past,
                            'is-narrowed': narrowed,
                            'is-off': chosen && offer(tech, day) === undefined,
                            'is-offer': offer(tech, day) !== undefined,
                          }"
                          :disabled="!!chosen && offer(tech, day) === undefined"
                          :aria-label="describe(tech, day)"
                        >
                          <span class="pl-strip">
                            <i
                              v-for="s in shifts(tech, day.date)"
                              :key="`s${s.start}`"
                              class="is-open"
                              :style="{ left: place(s.start), width: wide(s.duration) }"
                            />
                            <i
                              v-for="s in merge(visits(tech, day))"
                              :key="`b${s.start}`"
                              class="is-busy"
                              :style="{ left: place(s.start), width: wide(s.duration) }"
                            />
                            <template v-for="visit in visits(tech, day)" :key="visit.id">
                              <i
                                v-if="visit.id === fresh || (narrowed && found(visit))"
                                class="is-found"
                                :style="{ left: place(visit.start), width: wide(visit.duration) }"
                              />
                            </template>
                            <i
                              v-if="chosen && offer(tech, day) !== undefined"
                              class="is-new"
                              :style="{
                                left: place(offer(tech, day)!),
                                width: wide(chosen.duration),
                              }"
                            />
                          </span>
                          <span v-if="offer(tech, day) !== undefined" class="pl-sum">
                            <b>{{ hm(offer(tech, day)!) }}</b>
                            <span v-if="soonest === key(tech, day)">Le plus tôt</span>
                          </span>
                          <span v-else class="pl-sum">
                            <span>{{ count(tech, day) }} véh.</span>
                            <b v-if="!day.past && left(tech, day) >= 30"
                              >{{ span(left(tech, day)) }}<em> libre</em></b
                            >
                            <span v-else-if="!day.past">Complet</span>
                          </span>
                        </button>
                      </template>
                      <div class="ce-sheet pl-sheet">
                        <strong>{{ tech.first }}, {{ day.name }} {{ day.number }}</strong>
                        <ul>
                          <li v-for="visit in visits(tech, day)" :key="visit.id">
                            <time>{{ hm(visit.start) }}</time>
                            <span
                              ><b>{{ visit.car }}</b
                              >{{ visit.service }}</span
                            >
                            <span>{{ span(visit.duration) }}</span>
                          </li>
                        </ul>
                      </div>
                    </Popover>
                  </td>
                </template>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </main>
    <BottomNav class="ce-bottom" model-value="planning" :items="bottom" @update:model-value="go" />
    <Toast :shop="shop" />
  </div>
</template>
