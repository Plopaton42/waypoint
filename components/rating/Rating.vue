<script setup lang="ts">
import { computed } from "vue"

const props = withDefaults(
  defineProps<{ size?: "sm" | "md"; value: number; count?: number; ariaLabel?: string }>(),
  { size: "sm" },
)
const star = "M12 1.8l3.1 6.4 7 1-5 4.9 1.2 7L12 17.8l-6.3 3.3 1.2-7-5-4.9 7-1z"
const text = computed(() => props.value.toLocaleString("fr-FR", { maximumFractionDigits: 1 }))
const reviews = computed(() => props.count?.toLocaleString("fr-FR"))
const spoken = computed(
  () =>
    props.ariaLabel ??
    `Note : ${text.value} sur 5${reviews.value === undefined ? "" : `, ${reviews.value} avis`}`,
)
const fill = computed(() => `${Math.min(Math.max(props.value, 0), 5) * 20}%`)
</script>

<template>
  <span class="rt-rating" :class="`rt-rating--${size}`" role="img" :aria-label="spoken">
    <span class="rt-rating__stars" aria-hidden="true">
      <svg v-for="n in 5" :key="n" class="rt-rating__star" viewBox="0 0 24 24">
        <path :d="star" />
      </svg>
      <span class="rt-rating__fill" :style="{ '--_fill': fill }">
        <svg v-for="n in 5" :key="n" class="rt-rating__star" viewBox="0 0 24 24">
          <path :d="star" />
        </svg>
      </span>
    </span>
    <span class="rt-rating__value" aria-hidden="true">{{ text }}</span>
    <span v-if="reviews !== undefined" class="rt-rating__count" aria-hidden="true"
      >{{ reviews }} avis</span
    >
  </span>
</template>
