<script setup lang="ts">
import { PopoverAnchor, PopoverContent, PopoverPortal, PopoverRoot } from "reka-ui"
import { computed, h, ref, watch, type FunctionalComponent } from "vue"
import Calendar from "../calendar/Calendar.vue"
import Button from "../button/Button.vue"
import Tag from "../tag/Tag.vue"

type Granularity = "day" | "month" | "year"

// Les deux chevrons des flèches, dessinés pour prendre la taille et le trait du bouton.
const chevron =
  (path: string): FunctionalComponent =>
  (attrs) =>
    h(
      "svg",
      {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        ...attrs,
      },
      [h("path", { d: path })],
    )
const Previous = chevron("m15 18-6-6 6-6")
const Next = chevron("m9 18 6-6-6-6")

const props = withDefaults(
  defineProps<{
    variant?: "outlined" | "secondary" | "tertiary" | "ghost"
    bordered?: boolean
    active?: boolean
    granularity?: Granularity
    numeric?: boolean
    editable?: boolean
    fill?: boolean
    modelValue: string
    end?: string
    badge?: string | number
    tag?: string
    calendar?: boolean
    min?: string
    max?: string
    locale?: string
    previousLabel?: string
    nextLabel?: string
    ariaLabel?: string
  }>(),
  {
    variant: "outlined",
    bordered: false,
    active: false,
    granularity: "day",
    numeric: false,
    editable: false,
    fill: false,
    calendar: true,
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

// Saisie au clavier : en chiffres, sur un jour seul, la date devient un champ. L'ordre des
// parties (jour, mois, année) et leur séparateur viennent de la langue.
const typed = computed(
  () => props.editable && props.numeric && props.granularity === "day" && props.end === undefined,
)
const pattern = computed(() => {
  const parts = new Intl.DateTimeFormat(props.locale, {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    timeZone: "UTC",
  }).formatToParts(parse("2026-08-13"))
  return {
    order: parts.filter((part) => part.type !== "literal").map((part) => part.type),
    separator: parts.find((part) => part.type === "literal")?.value ?? "/",
  }
})
const HINT: Record<string, string> = { day: "jj", month: "mm", year: "aa" }
const hint = computed(() =>
  pattern.value.order.map((type) => HINT[type]).join(pattern.value.separator),
)
const typing = ref(label.value)
watch(label, (next) => (typing.value = next))
const mask = (event: Event) => {
  const field = event.target as HTMLInputElement
  const digits = field.value.replace(/\D/g, "").slice(0, 6)
  typing.value = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 6)]
    .filter(Boolean)
    .join(pattern.value.separator)
  field.value = typing.value
}
/** La date tapée, si elle est complète, existe au calendrier et tient dans les bornes. */
const entered = () => {
  const digits = typing.value.replace(/\D/g, "")
  if (digits.length !== 6) return undefined
  const read = Object.fromEntries(
    pattern.value.order.map((type, index) => [
      type,
      Number(digits.slice(index * 2, index * 2 + 2)),
    ]),
  )
  const date = new Date(Date.UTC(2000 + (read.year ?? 0), (read.month ?? 1) - 1, read.day ?? 1))
  if (date.getUTCMonth() !== (read.month ?? 1) - 1 || date.getUTCDate() !== read.day)
    return undefined
  const value = iso(date)
  return (props.min && value < props.min) || (props.max && value > props.max) ? undefined : value
}
const commit = () => {
  const value = entered()
  if (value && value !== props.modelValue) emit("update:modelValue", value)
  else typing.value = label.value
}
const onField = (event: KeyboardEvent) => {
  if (event.key === "Enter") {
    commit()
    picking.value = false
  } else if (event.key === "Escape") {
    typing.value = label.value
    picking.value = false
  } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    // Les flèches haut et bas avancent ou reculent d'un jour, dans les bornes.
    event.preventDefault()
    const direction = event.key === "ArrowUp" ? 1 : -1
    if (direction > 0 ? canNext.value : canPrevious.value) move(direction)
  }
}

// Le calendrier intégré : la date active l'ouvre. Une période se compose dans un brouillon,
// et n'est rendue qu'une fois ses deux bornes choisies.
const picking = ref(false)
const root = ref<HTMLElement>()
const displayEl = () => root.value?.querySelector<HTMLElement>(".rt-date-nav__display")
const press = () => {
  emit("open")
  if (props.calendar) picking.value = !picking.value
}
/** Un clic sur la date elle-même ne compte pas comme un clic à côté du calendrier. */
const keep = (event: Event) => {
  const target = (event as CustomEvent<{ originalEvent: Event }>).detail?.originalEvent?.target
  if (target instanceof Node && displayEl()?.contains(target)) event.preventDefault()
}
const back = (event: Event) => {
  event.preventDefault()
  const el = displayEl()
  ;(el?.querySelector("input") ?? el)?.focus()
}
const draft = ref<{ start?: string; end?: string }>({})
watch(picking, (open) => {
  if (open) draft.value = { start: props.modelValue, end: props.end }
})
const pickStart = (value: string) => {
  if (props.end === undefined) {
    emit("update:modelValue", value)
    picking.value = false
  } else draft.value = { ...draft.value, start: value }
}
const pickEnd = (value: string | undefined) => {
  draft.value = { ...draft.value, end: value }
  if (!value || !draft.value.start) return
  emit("update:modelValue", draft.value.start)
  emit("update:end", value)
  picking.value = false
}
</script>

<template>
  <div
    ref="root"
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
    :aria-label="ariaLabel"
  >
    <Button
      class="rt-date-nav__button"
      :variant="variant"
      size="sm"
      icon-only
      :leading-icon="Previous"
      :disabled="!canPrevious"
      :label="previousLabel"
      @click="move(-1)"
    />
    <PopoverRoot v-model:open="picking">
      <!-- La zone de date est l'ancre du calendrier : un champ, un bouton ou un simple texte. -->
      <PopoverAnchor
        :as="!typed && active ? 'button' : 'div'"
        class="rt-date-nav__display"
        :class="{
          'rt-date-nav__display--editable': typed,
          'rt-date-nav__display--badge': badge !== undefined && badge !== '',
          'rt-date-nav__display--tag': tag && (badge === undefined || badge === ''),
        }"
        :type="!typed && active ? 'button' : undefined"
        :aria-haspopup="!typed && active && calendar ? 'dialog' : undefined"
        :aria-expanded="!typed && active && calendar ? picking : undefined"
        @click="!typed && active && press()"
      >
        <input
          v-if="typed"
          class="rt-date-nav__value rt-date-nav__input"
          type="text"
          inputmode="numeric"
          autocomplete="off"
          :placeholder="hint"
          :aria-label="`Date (${hint})`"
          :value="typing"
          @input="mask"
          @focus="active && calendar && (picking = true)"
          @click="active && calendar && (picking = true)"
          @blur="commit"
          @keydown="onField"
        />
        <span v-else class="rt-date-nav__value" aria-live="polite">{{ label }}</span>
        <span v-if="badge !== undefined && badge !== ''" class="rt-date-nav__badge">{{
          badge
        }}</span>
        <Tag
          v-else-if="tag"
          intent="info"
          :variant="active ? 'ghost' : 'soft'"
          size="sm"
          :label="tag"
        />
      </PopoverAnchor>
      <PopoverPortal v-if="active && calendar">
        <PopoverContent
          class="rt-date-nav__calendar"
          :side-offset="8"
          aria-label="Choisir une date"
          @open-auto-focus="typed && $event.preventDefault()"
          @close-auto-focus="back"
          @interact-outside="keep"
        >
          <Calendar
            size="sm"
            :selection="end === undefined ? 'single' : 'range'"
            :granularity="granularity"
            :model-value="draft.start"
            :end="draft.end"
            :min="min"
            :max="max"
            :locale="locale"
            @update:model-value="pickStart"
            @update:end="pickEnd"
          />
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>
    <Button
      class="rt-date-nav__button"
      :variant="variant"
      size="sm"
      icon-only
      :leading-icon="Next"
      :disabled="!canNext"
      :label="nextLabel"
      @click="move(1)"
    />
  </div>
</template>
