<script setup lang="ts">
import { computed } from "vue"

const props = withDefaults(
  defineProps<{
    intent?: "default" | "info" | "success" | "warning" | "danger" | "special"
    variant?: "soft" | "solid" | "inverted"
    size?: "sm" | "md" | "lg" | "xl"
    count: number
    max?: number
    ariaLabel?: string
  }>(),
  { intent: "default", variant: "soft", size: "md", max: 99 },
)

// Au-delà du plafond, le nombre exact n'aide plus : « 99+ ».
const text = computed(() => (props.count > props.max ? `${props.max}+` : String(props.count)))
</script>

<template>
  <span
    class="rt-badge"
    :class="[`rt-badge--${intent}`, `rt-badge--${variant}`, `rt-badge--${size}`]"
    :role="ariaLabel ? 'img' : undefined"
    :aria-label="ariaLabel"
    >{{ text }}</span
  >
</template>
