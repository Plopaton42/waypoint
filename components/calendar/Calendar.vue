<script setup lang="ts">
import { parseDate, type DateValue } from "@internationalized/date"
import {
  CalendarCell,
  CalendarCellTrigger,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHead,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarRoot,
  RangeCalendarCell,
  RangeCalendarCellTrigger,
  RangeCalendarGrid,
  RangeCalendarGridBody,
  RangeCalendarGridHead,
  RangeCalendarGridRow,
  RangeCalendarHeadCell,
  RangeCalendarRoot,
} from "reka-ui"
import { computed, nextTick, ref, watch, type Component } from "vue"
import DateNav from "../date-nav/DateNav.vue"

type Granularity = "day" | "month" | "year"

const props = withDefaults(
  defineProps<{
    size?: "sm" | "md"
    selection?: "single" | "range"
    granularity?: Granularity
    modelValue?: string
    end?: string
    today?: string
    min?: string
    max?: string
    locale?: string
    ariaLabel?: string
  }>(),
  { size: "md", selection: "single", granularity: "day", locale: "fr-FR", ariaLabel: "Calendrier" },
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
  return []
})

// La vue jour s'appuie sur Reka UI : grille, clavier (flèches, Début, Fin, Page préc. et suiv.),
// focus et annonce des dates. Une date seule et une période ont chacune leur jeu de primitives.
const Day = computed((): Record<string, Component> =>
  props.selection === "range"
    ? {
        Root: RangeCalendarRoot,
        Grid: RangeCalendarGrid,
        Head: RangeCalendarGridHead,
        Body: RangeCalendarGridBody,
        Row: RangeCalendarGridRow,
        HeadCell: RangeCalendarHeadCell,
        Cell: RangeCalendarCell,
        Trigger: RangeCalendarCellTrigger,
      }
    : {
        Root: CalendarRoot,
        Grid: CalendarGrid,
        Head: CalendarGridHead,
        Body: CalendarGridBody,
        Row: CalendarGridRow,
        HeadCell: CalendarHeadCell,
        Cell: CalendarCell,
        Trigger: CalendarCellTrigger,
      },
)
const date = (value?: string) => (value ? parseDate(value) : undefined)
const dayValue = computed(() =>
  props.selection === "range"
    ? { start: date(props.modelValue), end: date(props.end) }
    : date(props.modelValue),
)
const weekday = (label: string) => capital(label.slice(0, 2))
const placed = (value?: DateValue) => value && (cursor.value = floor(value.toString(), "month"))

// Une date seule sort telle quelle. Une période sort en deux temps : son début au premier clic,
// puis ses deux bornes, remises dans l'ordre, au second.
const acting = ref(false)
let complete = false
const act = () => {
  acting.value = true
  complete = false
  window.setTimeout(() => (acting.value = false))
}
const onDay = (value: unknown) => {
  if (props.selection === "single") {
    if (value) emit("update:modelValue", String(value))
    return
  }
  const range = value as { start?: DateValue; end?: DateValue } | undefined
  if (!range?.start || !range.end) return
  complete = true
  emit("update:modelValue", range.start.toString())
  emit("update:end", range.end.toString())
}
const onStart = (value?: DateValue) => {
  if (!value || !acting.value) return
  // Le début et la période complète arrivent dans le même tour : on laisse passer la période.
  window.setTimeout(() => {
    if (complete) return
    emit("update:modelValue", value.toString())
    emit("update:end", undefined)
  })
}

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
  // Période de mois ou d'années : le premier clic pose le début, le second la fin, dans l'ordre.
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

// Panneaux des mois et des années : une seule cellule dans l'ordre de tabulation, les flèches
// parcourent les autres. La vue jour, elle, laisse ce travail à Reka UI.
const grid = ref<HTMLElement>()
const columns = 3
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
    ArrowUp: -columns,
    ArrowDown: columns,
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
  <div class="rt-calendar" :class="[`rt-calendar--${size}`, `rt-calendar--${panel}`]">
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
    <component
      :is="Day.Root"
      v-if="panel === 'day'"
      v-slot="{ grid: months, weekDays }"
      class="rt-calendar__days"
      :model-value="dayValue"
      :placeholder="date(cursor)"
      :min-value="date(min)"
      :max-value="date(max)"
      :locale="locale"
      :week-starts-on="1"
      weekday-format="short"
      prevent-deselect
      :calendar-label="ariaLabel"
      @click.capture="act"
      @keydown.capture="act"
      @update:model-value="onDay"
      @update:start-value="onStart"
      @update:placeholder="placed"
    >
      <component
        :is="Day.Grid"
        v-for="shown in months"
        :key="shown.value.toString()"
        class="rt-calendar__table"
      >
        <component :is="Day.Head">
          <component :is="Day.Row">
            <component
              :is="Day.HeadCell"
              v-for="day in weekDays"
              :key="day"
              class="rt-calendar__weekday"
            >
              {{ weekday(day) }}
            </component>
          </component>
        </component>
        <component :is="Day.Body">
          <component :is="Day.Row" v-for="(week, index) in shown.rows" :key="index">
            <component :is="Day.Cell" v-for="day in week" :key="day.toString()" :date="day">
              <component
                :is="Day.Trigger"
                class="rt-calendar__cell"
                :class="{
                  'rt-calendar__cell--selected': stateOf(day.toString(), 'day') === 'selected',
                  'rt-calendar__cell--in-range': stateOf(day.toString(), 'day') === 'in-range',
                  'rt-calendar__cell--outside': day.month !== shown.value.month,
                }"
                :day="day"
                :month="shown.value"
                :aria-pressed="stateOf(day.toString(), 'day') === 'selected'"
                :aria-current="day.toString() === now ? 'date' : undefined"
              >
                {{ day.day }}
                <span v-if="day.toString() === now" class="rt-calendar__today" aria-hidden="true" />
              </component>
            </component>
          </component>
        </component>
      </component>
    </component>
    <div v-else ref="grid" class="rt-calendar__grid" role="group" :aria-label="ariaLabel">
      <button
        v-for="(target, index) in cells"
        :key="target.value"
        type="button"
        class="rt-calendar__cell"
        :class="{
          'rt-calendar__cell--selected': target.state === 'selected',
          'rt-calendar__cell--in-range': target.state === 'in-range',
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
