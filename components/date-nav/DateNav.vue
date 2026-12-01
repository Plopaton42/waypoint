<script setup lang="ts">
import { computed } from "vue"
import Tag from "../tag/Tag.vue"

type Granularity = "day" | "month" | "year"

const props = withDefaults(
  defineProps<{
    variant?: "outlined" | "secondary" | "tertiary" | "ghost"
    bordered?: boolean
    active?: boolean
    granularity?: Granularity
    numeric?: boolean
    fill?: boolean
    modelValue: string
    end?: string
    badge?: string | number
    tag?: string
    min?: string
    max?: string
    locale?: string
    previousLabel?: string
    nextLabel?: string
  }>(),
  {
    variant: "outlined",
    bordered: false,
    active: false,
    granularity: "day",
    numeric: false,
    fill: false,
    locale: "fr-FR",
    previousLabel: "Période précédente",
    nextLabel: "Période suivante",
  },
)
const emit = defineEmits<{
  "update:modelValue": [value: string]
  "update:end": [value: string]
  open: []
}>()

// Les dates voyagent en ISO (AAAA-MM-JJ) et se calculent en UTC : aucun fuseau ne décale un jour.
const parse = (iso: string) => {
  const [year = 1970, month = 1, day = 1] = iso.split("-").map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}
const iso = (date: Date) => date.toISOString().slice(0, 10)
const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(props.locale, { ...options, timeZone: "UTC" }).format(date)
const capital = (text: string) => text.charAt(0).toLocaleUpperCase(props.locale) + text.slice(1)

// Le format d'une date selon la granularité ; `short` retire ce que la fin de période répète.
const text = (date: Date, short = false) => {
  if (props.granularity === "year") return format(date, { year: "numeric" })
  if (props.granularity === "month") {
    if (props.numeric) return format(date, { month: "2-digit", year: "numeric" })
    return capital(format(date, short ? { month: "long" } : { month: "long", year: "numeric" }))
  }
  if (props.numeric) return format(date, { day: "2-digit", month: "2-digit", year: "2-digit" })
  return format(
    date,
    short ? { day: "numeric", month: "long" } : { day: "numeric", month: "long", year: "numeric" },
  )
}
const label = computed(() => {
  const from = parse(props.modelValue)
  if (!props.end) return text(from)
  const to = parse(props.end)
  const sameYear = from.getUTCFullYear() === to.getUTCFullYear()
  return `${text(from, sameYear && !props.numeric)} - ${text(to)}`
})

// Un pas : l'unité de la granularité, ou la longueur de la période quand il y en a une.
const span = computed(() => {
  if (!props.end) return 1
  const from = parse(props.modelValue)
  const to = parse(props.end)
  const years = to.getUTCFullYear() - from.getUTCFullYear()
  if (props.granularity === "year") return years + 1
  if (props.granularity === "month") return years * 12 + to.getUTCMonth() - from.getUTCMonth() + 1
  return Math.round((to.getTime() - from.getTime()) / 86_400_000) + 1
})
const shift = (value: string, steps: number) => {
  const date = parse(value)
  if (props.granularity === "day") date.setUTCDate(date.getUTCDate() + steps)
  else {
    // Un 31 qui tombe sur un mois plus court se pose sur son dernier jour.
    const day = date.getUTCDate()
    date.setUTCDate(1)
    if (props.granularity === "month") date.setUTCMonth(date.getUTCMonth() + steps)
    else date.setUTCFullYear(date.getUTCFullYear() + steps)
    const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate()
    date.setUTCDate(Math.min(day, last))
  }
  return iso(date)
}
const target = (direction: -1 | 1) => ({
  start: shift(props.modelValue, direction * span.value),
  end: props.end ? shift(props.end, direction * span.value) : undefined,
})
// Les dates ISO se comparent comme du texte.
const canPrevious = computed(() => !props.min || target(-1).start >= props.min)
const canNext = computed(() => {
  const next = target(1)
  return !props.max || (next.end ?? next.start) <= props.max
})
const move = (direction: -1 | 1) => {
  const next = target(direction)
  emit("update:modelValue", next.start)
  if (next.end) emit("update:end", next.end)
}
</script>

<template>
  <div
    class="rt-date-nav"
    :class="[
      `rt-date-nav--${variant}`,
      {
        'rt-date-nav--bordered': bordered,
        'rt-date-nav--active': active,
        'rt-date-nav--fill': fill,
      },
    ]"
    role="group"
  >
    <button
      type="button"
      class="rt-date-nav__button"
      :disabled="!canPrevious"
      :aria-label="previousLabel"
      @click="move(-1)"
    >
      <svg
        class="rt-date-nav__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
    <component
      :is="active ? 'button' : 'div'"
      class="rt-date-nav__display"
      :class="{
        'rt-date-nav__display--badge': badge !== undefined && badge !== '',
        'rt-date-nav__display--tag': tag && (badge === undefined || badge === ''),
      }"
      :type="active ? 'button' : undefined"
      @click="active && emit('open')"
    >
      <span class="rt-date-nav__value" aria-live="polite">{{ label }}</span>
      <span v-if="badge !== undefined && badge !== ''" class="rt-date-nav__badge">{{ badge }}</span>
      <Tag
        v-else-if="tag"
        intent="info"
        :variant="active ? 'ghost' : 'soft'"
        size="sm"
        :label="tag"
      />
    </component>
    <button
      type="button"
      class="rt-date-nav__button"
      :disabled="!canNext"
      :aria-label="nextLabel"
      @click="move(1)"
    >
      <svg
        class="rt-date-nav__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  </div>
</template>
