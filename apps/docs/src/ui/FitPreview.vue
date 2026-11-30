<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue"

// Réduit son contenu pour qu'il tienne toujours dans la largeur disponible.
const outer = ref<HTMLElement>()
const inner = ref<HTMLElement>()
const scale = ref(1)
let observer: ResizeObserver | undefined

const measure = () => {
  if (!outer.value || !inner.value) return
  const available = outer.value.clientWidth
  const needed = inner.value.scrollWidth
  scale.value = needed > available ? available / needed : 1
}
onMounted(async () => {
  await nextTick()
  measure()
  observer = new ResizeObserver(measure)
  if (outer.value) observer.observe(outer.value)
  if (inner.value) observer.observe(inner.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="outer" class="fit">
    <div ref="inner" class="fit__inner" :style="{ transform: `scale(${scale})` }"><slot /></div>
  </div>
</template>

<style>
.fit {
  display: flex;
  justify-content: center;
  width: 100%;
  min-width: 0;
  overflow: hidden;
}
.fit__inner {
  flex: none;
  width: max-content;
  transform-origin: center;
}
</style>
