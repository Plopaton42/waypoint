<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue"
import DateNav from "../date-nav/DateNav.vue"

type Granularity = "day" | "month" | "year"

const props = withDefaults(
  defineProps<{
    selection?: "single" | "range"
    granularity?: Granularity
    modelValue?: string
    end?: string
    today?: string
    min?: string
    max?: string
    locale?: string
  }>(),
  { selection: "single", granularity: "day", locale: "fr-FR" },
)
const emit = defineEmits<{
  "update:modelValue": [value: string]
  "update:end": [value: string | undefined]
}>()

// Les dates voyagent en ISO (AAAA-MM-JJ) et se calculent en UTC : aucun fuseau ne décale un jour.
const iso = (date: Date) => date.toISOString().slice(0, 10)
const at = (year: number, month = 0, day = 1) => iso(new Date(Date.UTC(year, month, day)))
const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(props.locale, { ...options, timeZone: "UTC" }).format(date)
const capital = (text: string) => text.charAt(0).toLocaleUpperCase(props.locale) + text.slice(1)
/** Ramène une date ISO au début de son unité : le jour, le 1er du mois ou le 1er janvier. */
const floor = (value: string, unit: Granularity) =>
  unit === "day"
    ? value
    : unit === "month"
      ? `${value.slice(0, 7)}-01`
      : `${value.slice(0, 4)}-01-01`
const DECADE = 12
const decadeOf = (year: number) => Math.floor(year / DECADE) * DECADE

const now = computed(() => props.today ?? iso(new Date()))
// Le panneau affiché : on choisit `granularity`, on remonte aux mois puis aux années par le titre.
const panel = ref<Granularity>(props.granularity)
watch(
  () => props.granularity,
  (next) => (panel.value = next),
)
// Le mois visible, par son premier jour. Il suit la valeur quand elle change de l'extérieur.
const cursor = ref(floor(props.modelValue ?? now.value, "month"))
watch(
  () => props.modelValue,
  (next) => next && (cursor.value = floor(next, "month")),
)
const year = computed(() => Number(cursor.value.slice(0, 4)))
const month = computed(() => Number(cursor.value.slice(5, 7)) - 1)
const decade = computed(() => decadeOf(year.value))

// Sélection, comparée à l'unité du panneau : les dates ISO se comparent comme du texte.
const disabled = (value: string, unit: Granularity) =>
  Boolean(
    (props.min && value < floor(props.min, unit)) || (props.max && value > floor(props.max, unit)),
  )
const stateOf = (value: string, unit: Granularity) => {
  const from = props.modelValue && floor(props.modelValue, unit)
  const to = props.selection === "range" && props.end ? floor(props.end, unit) : from
  if (!from || !to) return "default"
  if (value === from || value === to) return "selected"
  return value > from && value < to ? "in-range" : "default"
}

type Cell = {
  value: string
  label: string
  name: string
  state: string
  outside: boolean
  today: boolean
  disabled: boolean
}
const cell = (value: string, unit: Granularity, label: string, name: string, outside = false) => ({
  value,
  label,
  name,
  outside,
  state: stateOf(value, unit),
  today: value === floor(now.value, unit),
  disabled: disabled(value, unit),
})
const cells = computed<Cell[]>(() => {
  if (panel.value === "year")
    return Array.from({ length: DECADE }, (_, index) => {
      const value = at(decade.value + index)
      return cell(value, "year", value.slice(0, 4), value.slice(0, 4))
    })
  if (panel.value === "month")
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(Date.UTC(year.value, index, 1))
      return cell(
        iso(date),
        "month",
        capital(format(date, { month: "short" })),
        capital(format(date, { month: "long", year: "numeric" })),
      )
    })
  // Vue jour : semaines du lundi au dimanche, cinq lignes, six quand le mois les demande.
  const offset = (new Date(Date.UTC(year.value, month.value, 1)).getUTCDay() + 6) % 7
  const length = new Date(Date.UTC(year.value, month.value + 1, 0)).getUTCDate()
  return Array.from({ length: offset + length > 35 ? 42 : 35 }, (_, index) => {
    const date = new Date(Date.UTC(year.value, month.value, 1 - offset + index))
    return cell(
      iso(date),
      "day",
      String(date.getUTCDate()),
      format(date, { dateStyle: "full" }),
      date.getUTCMonth() !== month.value,
    )
  })
})
const weekdays = computed(() =>
  Array.from({ length: 7 }, (_, index) =>
    capital(format(new Date(Date.UTC(2024, 0, 1 + index)), { weekday: "short" }).slice(0, 2)),
  ),
)

const select = (target: Cell) => {
  if (target.disabled) return
  // Sur un panneau au-dessus de la granularité choisie, un clic descend d'un niveau.
  if (panel.value !== props.granularity) {
    cursor.value =
      panel.value === "year"
        ? at(Number(target.value.slice(0, 4)), month.value)
        : floor(target.value, "month")
    panel.value =
      panel.value === "year" && props.granularity === "day" ? "month" : props.granularity
    return
  }
  if (props.selection === "single") return emit("update:modelValue", target.value)
  // Période : le premier clic pose le début, le second la fin, dans l'ordre du calendrier.
  if (!props.modelValue || props.end) {
    emit("update:modelValue", target.value)
    emit("update:end", undefined)
  } else if (target.value < props.modelValue) {
    emit("update:end", props.modelValue)
    emit("update:modelValue", target.value)
  } else emit("update:end", target.value)
}

// L'en-tête est un date nav : il fait défiler les mois, les années, ou les périodes de douze ans.
const header = computed(() => {
  if (panel.value === "day")
    return {
      granularity: "month" as const,
      value: cursor.value,
      end: undefined,
      labels: ["Mois précédent", "Mois suivant"],
    }
  if (panel.value === "month")
    return {
      granularity: "year" as const,
      value: at(year.value),
      end: undefined,
      labels: ["Année précédente", "Année suivante"],
    }
  return {
    granularity: "year" as const,
    value: at(decade.value),
    end: at(decade.value + DECADE - 1),
    labels: ["Période précédente", "Période suivante"],
  }
})
const bound = (value: string | undefined, last = false) => {
  if (!value) return undefined
  const y = Number(value.slice(0, 4))
  if (panel.value === "day") return floor(value, "month")
  if (panel.value === "month") return at(y)
  return last ? at(decadeOf(y) + DECADE - 1) : at(decadeOf(y))
}
const scroll = (value: string) =>
  (cursor.value = at(
    Number(value.slice(0, 4)),
    panel.value === "day" ? Number(value.slice(5, 7)) - 1 : month.value,
  ))
const climb = () => (panel.value = panel.value === "day" ? "month" : "year")

// Clavier : une seule cellule dans l'ordre de tabulation, les flèches parcourent la grille.
const grid = ref<HTMLElement>()
const columns = computed(() => (panel.value === "day" ? 7 : 3))
const entry = computed(() => {
  const list = cells.value
  const pick = (test: (target: Cell) => boolean) => list.findIndex((c) => test(c) && !c.disabled)
  const selected = pick((c) => c.state === "selected" && !c.outside)
  if (selected >= 0) return selected
  const current = pick((c) => c.today && !c.outside)
  return current >= 0 ? current : pick((c) => !c.outside)
})
const onKeydown = async (event: KeyboardEvent, index: number) => {
  const move: Record<string, number> = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -columns.value,
    ArrowDown: columns.value,
  }
  const delta = move[event.key]
  if (!delta) return
  event.preventDefault()
  const next = index + delta
  if (next < 0 || next >= cells.value.length) return
  await nextTick()
  grid.value?.querySelectorAll<HTMLElement>("button")[next]?.focus()
}
</script>

<template>
  <div class="rt-calendar" :class="`rt-calendar--${panel}`">
    <DateNav
      variant="ghost"
      fill
      :active="panel !== 'year'"
      :calendar="false"
      :granularity="header.granularity"
      :model-value="header.value"
      :end="header.end"
      :min="bound(min)"
      :max="bound(max, true)"
      :locale="locale"
      :previous-label="header.labels[0]"
      :next-label="header.labels[1]"
      @update:model-value="scroll"
      @open="climb"
    />
    <div v-if="panel === 'day'" class="rt-calendar__weekdays" aria-hidden="true">
      <span v-for="day in weekdays" :key="day">{{ day }}</span>
    </div>
    <div ref="grid" class="rt-calendar__grid" role="group" aria-label="Calendrier">
      <button
        v-for="(target, index) in cells"
        :key="target.value"
        type="button"
        class="rt-calendar__cell"
        :class="{
          'rt-calendar__cell--selected': target.state === 'selected',
          'rt-calendar__cell--in-range': target.state === 'in-range',
          'rt-calendar__cell--outside': target.outside,
        }"
        :aria-label="target.name"
        :aria-pressed="target.state === 'selected'"
        :aria-current="target.today ? 'date' : undefined"
        :disabled="target.disabled"
        :tabindex="index === entry ? 0 : -1"
        @click="select(target)"
        @keydown="onKeydown($event, index)"
      >
        {{ target.label }}
        <span v-if="target.today" class="rt-calendar__today" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
