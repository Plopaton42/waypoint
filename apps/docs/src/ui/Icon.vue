<script setup lang="ts">
import { computed } from "vue"

export type IconSize = "sm" | "md" | "lg" | "xl" | "xxl"
const PX: Record<IconSize, number> = { sm: 16, md: 20, lg: 24, xl: 28, xxl: 32 }

// Icône custom Roadtrip (« Roadtrip - Icons »). Monochrome : elle prend la couleur du texte (currentColor).
// Chaque taille est un dessin optique distinct ; `name` est l’identifiant du catalogue (ex. « brake »).
// Sans `label`, l’icône est décorative (aria-hidden) ; avec `label`, elle devient une image nommée.
const props = withDefaults(defineProps<{ name: string; size?: IconSize; label?: string }>(), {
  size: "md",
})
const px = computed(() => PX[props.size])
const url = computed(() => `url(${import.meta.env.BASE_URL}icons/${props.name}-${props.size}.svg)`)
</script>

<template>
  <span
    class="rt-icon"
    :style="{ width: `${px}px`, height: `${px}px`, '--icon-url': url }"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : true"
  />
</template>

<style>
.rt-icon {
  display: inline-block;
  flex: none;
  background: currentColor;
  -webkit-mask: var(--icon-url) center / contain no-repeat;
  mask: var(--icon-url) center / contain no-repeat;
}
</style>
