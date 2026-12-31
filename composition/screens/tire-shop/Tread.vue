<script setup lang="ts">
// Un pneu vu de face, qui roule au survol : huit images d'un pas de sculpture, en boucle.
const { name } = defineProps<{ name: string }>()
const strips = import.meta.glob<string>("./img/face-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
})
const [pattern = "", mirrored] = name.split("-")
const strip = `url("${strips[`./img/face-${pattern}.webp`] ?? ""}")`
</script>

<template>
  <span
    class="tread"
    :class="{ 'tread--mirrored': mirrored }"
    :style="{ backgroundImage: strip }"
    aria-hidden="true"
  />
</template>

<style>
.tread {
  display: block;
  aspect-ratio: 285 / 630;
  background-size: 800% 100%;
}
.tread--mirrored {
  scale: -1 1;
}
@keyframes tread-roll {
  to {
    background-position-x: calc(800% / 7);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .tread--rolling,
  :is(a, button, article):hover .tread {
    animation: tread-roll 420ms steps(8) infinite;
  }
}
</style>
