<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue"

// Réduit son contenu pour qu'il tienne toujours dans la largeur disponible, et dans `maxHeight`
// quand la hauteur est comptée (carte de l'index). Rien n'est rogné : un pointeur de bulle, posé
// hors de la boîte de son composant, reste visible.
const props = defineProps<{ maxHeight?: number }>()
const outer = ref<HTMLElement>()
const inner = ref<HTMLElement>()
const scale = ref(1)
// La mise à l'échelle ne change pas la place prise : la hauteur réduite est posée sur le cadre.
const height = ref<number>()
let observer: ResizeObserver | undefined

const measure = () => {
  if (!outer.value || !inner.value) return
  const available = outer.value.clientWidth
  const needed = inner.value.scrollWidth
  const byHeight = props.maxHeight ? props.maxHeight / (inner.value.offsetHeight || 1) : 1
  scale.value = Math.min(1, available / (needed || 1), byHeight)
  height.value = scale.value < 1 ? inner.value.offsetHeight * scale.value : undefined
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
  <div ref="outer" class="fit" :style="height ? { height: `${height}px` } : undefined">
    <div ref="inner" class="fit__inner" :style="{ transform: `scale(${scale})` }"><slot /></div>
  </div>
</template>

<style>
.fit {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  min-width: 0;
}
.fit__inner {
  flex: none;
  width: max-content;
  transform-origin: top center;
}
</style>
