<script setup lang="ts">
import { computed } from "vue"

const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg" | "xl"
    amount: number
    previousAmount?: number
    label?: string
    previousLabel?: string
    locale?: string
  }>(),
  { size: "md", previousLabel: "Ancien prix :", locale: "fr-FR" },
)
const euros = (value: number) =>
  value.toLocaleString(props.locale, { style: "currency", currency: "EUR" })
const text = computed(() => euros(props.amount))
const lowered = computed(
  () => props.previousAmount !== undefined && props.previousAmount > props.amount,
)
const drop = computed(() => Math.round((1 - props.amount / (props.previousAmount ?? 1)) * 100))
// La clé part de la droite : quand un prix gagne un chiffre, les autres gardent leur colonne.
const cells = computed(() =>
  [...text.value].map((char, index, all) => ({
    key: all.length - index,
    char,
    digit: /\d/.test(char) ? Number(char) : undefined,
  })),
)
</script>

<template>
  <span class="rt-price" :class="`rt-price--${size}`">
    <span v-if="lowered && previousAmount !== undefined" class="rt-price__previous">
      <span class="rt-price__spoken">{{ previousLabel }}&nbsp;</span>
      <s class="rt-price__old">{{ euros(previousAmount) }}</s>
      <span class="rt-price__drop">-{{ drop }} %</span>
    </span>
    <span class="rt-price__amount">
      <span class="rt-price__spoken">{{ text }}</span>
      <template v-for="cell in cells" :key="cell.key">
        <span v-if="cell.digit !== undefined" class="rt-price__digit" aria-hidden="true">
          <span class="rt-price__width">{{ cell.digit }}</span>
          <span class="rt-price__column" :style="{ '--_digit': cell.digit }">
            <span v-for="n in 10" :key="n">{{ n - 1 }}</span>
          </span>
        </span>
        <span v-else aria-hidden="true">{{ cell.char }}</span>
      </template>
    </span>
    <span v-if="label" class="rt-price__label">{{ label }}</span>
  </span>
</template>
