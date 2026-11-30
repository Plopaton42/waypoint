<script setup lang="ts">
import { computed } from "vue"

export type StateIconState = "success" | "warning" | "danger" | "info" | "unknown"
export type StateIconSize = "xxl" | "xl" | "lg" | "md" | "sm"

// State icon Roadtrip : une même forme colorée par état, un fond teinté optionnel (`bg`) et une pastille d’état dans le coin.
// La géométrie ne dépend que de la taille : activer le fond ou changer d’état ne déplace ni ne redimensionne rien.
// Sans `label`, l’icône est décorative ; avec `label`, elle est annoncée.
const props = withDefaults(
  defineProps<{ state?: StateIconState; size?: StateIconSize; bg?: boolean; label?: string }>(),
  { state: "success", size: "xxl", bg: true },
)

// Géométrie par taille (px) : boîte, forme, rayon, glyphe de la pastille, liseré de la pastille, décalage de la pastille.
const GEO: Record<
  StateIconSize,
  { box: number; shape: number; r: number; glyph: number; ring: number; offset: number }
> = {
  xxl: { box: 32, shape: 28, r: 6, glyph: 10, ring: 1.5, offset: 1 },
  xl: { box: 28, shape: 24, r: 6, glyph: 8, ring: 1.25, offset: 1 },
  lg: { box: 24, shape: 20, r: 5, glyph: 6, ring: 1, offset: 1 },
  md: { box: 20, shape: 16, r: 4, glyph: 4, ring: 0.75, offset: 1 },
  sm: { box: 16, shape: 16, r: 3, glyph: 4, ring: 0.75, offset: 0 },
}
// Couleur de la forme et de la pastille, teinte du fond et du glyphe, glyphe associé à l’état.
const STATES: Record<StateIconState, { color: string; tint: string; glyph: string }> = {
  success: { color: "#428544", tint: "#ECF3EC", glyph: "check" },
  info: { color: "#0052A3", tint: "#EFF6FF", glyph: "search" },
  warning: { color: "#EA9D13", tint: "#FFFAEC", glyph: "exclamation" },
  danger: { color: "#B2392B", tint: "#F7EBEA", glyph: "close" },
  unknown: { color: "#51586C", tint: "#F2F2F6", glyph: "question" },
}
const g = computed(() => GEO[props.size])
const s = computed(() => STATES[props.state])
const pill = computed(() => g.value.glyph + 2 + g.value.ring * 2)
const style = computed(() => ({
  "--box": `${g.value.box}px`,
  "--shape": `url(${import.meta.env.BASE_URL}state-icons/shape-${props.size}.svg)`,
  "--shape-px": `${g.value.shape}px`,
  "--r": `${g.value.r}px`,
  "--color": s.value.color,
  "--tint": s.value.tint,
  "--ring": props.bg ? s.value.tint : "#fff",
  "--glyph": `url(${import.meta.env.BASE_URL}state-icons/glyph-${s.value.glyph}-${g.value.glyph}.svg)`,
  "--glyph-px": `${g.value.glyph}px`,
  "--pill": `${pill.value}px`,
  "--ring-w": `${g.value.ring}px`,
  "--off": `${g.value.offset}px`,
}))
</script>

<template>
  <span
    class="sti"
    :class="{ 'has-bg': bg }"
    :style="style"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : true"
  >
    <span class="sti__shape" />
    <span class="sti__sub"><span class="sti__glyph" /></span>
  </span>
</template>

<style>
.sti {
  position: relative;
  display: inline-block;
  flex: none;
  width: var(--box);
  height: var(--box);
  border-radius: var(--r);
}
.sti.has-bg {
  background: var(--tint);
}
.sti__shape {
  position: absolute;
  inset: 0;
  margin: auto;
  width: var(--shape-px);
  height: var(--shape-px);
  background: var(--color);
  -webkit-mask: var(--shape) center / 100% 100% no-repeat;
  mask: var(--shape) center / 100% 100% no-repeat;
}
.sti__sub {
  position: absolute;
  right: var(--off);
  bottom: var(--off);
  display: grid;
  place-items: center;
  box-sizing: content-box;
  width: var(--glyph-px);
  height: var(--glyph-px);
  padding: 1px;
  border: var(--ring-w) solid var(--ring);
  border-radius: 99px;
  background: var(--color);
}
.sti__glyph {
  width: var(--glyph-px);
  height: var(--glyph-px);
  background: var(--tint);
  -webkit-mask: var(--glyph) center / 100% 100% no-repeat;
  mask: var(--glyph) center / 100% 100% no-repeat;
}
</style>
