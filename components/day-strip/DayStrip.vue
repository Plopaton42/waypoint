<script setup lang="ts">
import { TabsList, TabsRoot, TabsTrigger } from "reka-ui"
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"

export type DayStripItem = { date: string; badge?: string | number; disabled?: boolean }
type Unit = "day" | "month" | "year"

const props = withDefaults(
  defineProps<{
    modelValue?: string
    format?: "day/month/year" | "day/month" | "month/year" | "year"
    numeric?: boolean
    fill?: boolean
    showDayName?: boolean
    showSublabel?: boolean
    showBadge?: boolean
    start: string
    count?: number
    today?: string
    items?: DayStripItem[]
    locale?: string
    ariaLabel?: string
  }>(),
  {
    format: "day/month/year",
    numeric: false,
    fill: false,
    showDayName: true,
    showSublabel: true,
    showBadge: false,
    count: 5,
    locale: "fr-FR",
  },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()

// Les dates voyagent en ISO (AAAA-MM-JJ) et se calculent en UTC : aucun fuseau ne décale un jour.
const parse = (iso: string) => {
  const [year = 1970, month = 1, day = 1] = iso.split("-").map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}
const iso = (date: Date) => date.toISOString().slice(0, 10)
const part = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(props.locale, { ...options, timeZone: "UTC" }).format(date)
const capital = (text: string) => text.charAt(0).toLocaleUpperCase(props.locale) + text.slice(1)

// Le format décide du pas entre deux dates, et des parties que chacune montre.
const unit = computed<Unit>(() =>
  props.format === "year" ? "year" : props.format === "month/year" ? "month" : "day",
)
/** Ramène une date au début de sa période : le 1er du mois, ou le 1er janvier. */
const floor = (date: Date) =>
  new Date(
    Date.UTC(
      date.getUTCFullYear(),
      unit.value === "year" ? 0 : date.getUTCMonth(),
      unit.value === "day" ? date.getUTCDate() : 1,
    ),
  )
const step = (date: Date, steps: number) => {
  const next = new Date(date)
  if (unit.value === "day") next.setUTCDate(next.getUTCDate() + steps)
  else if (unit.value === "month") next.setUTCMonth(next.getUTCMonth() + steps)
  else next.setUTCFullYear(next.getUTCFullYear() + steps)
  return next
}
/** Nombre de pas entre deux débuts de période. */
const distance = (from: Date, to: Date) => {
  const years = to.getUTCFullYear() - from.getUTCFullYear()
  if (unit.value === "year") return years
  if (unit.value === "month") return years * 12 + to.getUTCMonth() - from.getUTCMonth()
  return Math.round((to.getTime() - from.getTime()) / 86_400_000)
}
const now = computed(() => floor(props.today ? parse(props.today) : new Date()))
const relative = computed(() => new Intl.RelativeTimeFormat(props.locale, { numeric: "auto" }))
const key = (value: string) => iso(floor(parse(value)))

const days = computed(() => {
  const first = floor(parse(props.start))
  const details = new Map((props.items ?? []).map((item) => [key(item.date), item]))
  const showDay = unit.value === "day"
  const showYear = props.format !== "day/month"
  return Array.from({ length: props.count }, (_, index) => {
    const date = step(first, index)
    const value = iso(date)
    const parts = props.numeric
      ? [
          showDay && part(date, { day: "2-digit" }),
          unit.value !== "year" && part(date, { month: "2-digit" }),
          showYear && part(date, { year: "numeric" }),
        ]
      : [
          showDay && props.showDayName && capital(part(date, { weekday: "long" })),
          showDay && part(date, { day: "numeric" }),
          unit.value !== "year" && capital(part(date, { month: "long" })),
          showYear && part(date, { year: "numeric" }),
        ]
    return {
      value,
      parts: parts.filter((text): text is string => Boolean(text)),
      sublabel: capital(relative.value.format(distance(now.value, date), unit.value)),
      badge: details.get(value)?.badge,
      disabled: details.get(value)?.disabled,
    }
  })
})
const selected = computed(() => (props.modelValue ? key(props.modelValue) : undefined))

// Un indicateur unique glisse vers la date active, qui revient au centre quand la bande défile.
const list = ref<{ $el: HTMLElement }>()
const indicator = ref({ left: 0, width: 0, ready: false })
const measure = () => {
  const box = list.value?.$el
  const active = box?.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
  if (!box || !active) {
    indicator.value = { ...indicator.value, width: 0 }
    return
  }
  indicator.value = { left: active.offsetLeft, width: active.offsetWidth, ready: true }
  if (box.scrollWidth > box.clientWidth && typeof box.scrollTo === "function")
    box.scrollTo({
      left: active.offsetLeft - (box.clientWidth - active.offsetWidth) / 2,
      // Pas de défilement animé pour qui demande moins de mouvement.
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
}
let observer: ResizeObserver | undefined
onMounted(async () => {
  await nextTick()
  measure()
  if (typeof ResizeObserver === "undefined" || !list.value) return
  observer = new ResizeObserver(measure)
  observer.observe(list.value.$el)
})
onBeforeUnmount(() => observer?.disconnect())
watch(
  () => [selected.value, days.value, props.showSublabel, props.showBadge, props.fill],
  async () => {
    await nextTick()
    measure()
  },
  { deep: true },
)
</script>

<template>
  <TabsRoot
    as-child
    :model-value="selected"
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <TabsList
      ref="list"
      class="rt-day-strip"
      :class="{
        'rt-day-strip--numeric': numeric,
        'rt-day-strip--fill': fill,
        'rt-day-strip--ready': indicator.ready,
      }"
      :aria-label="ariaLabel"
    >
      <span
        class="rt-day-strip__indicator"
        aria-hidden="true"
        :style="{ width: `${indicator.width}px`, transform: `translateX(${indicator.left}px)` }"
      />
      <TabsTrigger
        v-for="day in days"
        :key="day.value"
        class="rt-day-strip__item"
        :value="day.value"
        :disabled="day.disabled"
      >
        <span class="rt-day-strip__text">
          <span v-if="showSublabel" class="rt-day-strip__sublabel">{{ day.sublabel }}</span>
          <!-- L'espace entre deux parties est du texte : il se lit, la mise en page ne le montre pas. -->
          <span class="rt-day-strip__date">
            <template v-for="(text, index) in day.parts" :key="index">
              <span v-if="numeric && index > 0" aria-hidden="true">/</span>
              <span>{{ text }}</span>{{ numeric || index === day.parts.length - 1 ? "" : " " }}
            </template>
          </span>
        </span>
        <span v-if="showBadge && day.badge !== undefined" class="rt-day-strip__badge">{{
          day.badge
        }}</span>
      </TabsTrigger>
    </TabsList>
  </TabsRoot>
</template>
