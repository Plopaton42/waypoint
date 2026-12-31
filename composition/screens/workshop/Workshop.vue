<script setup lang="ts">
// Le même atelier, vu de deux façons : #/atelier/pilotage (un pont par ligne) et #/atelier/file (une liste).
import { computed, defineAsyncComponent } from "vue"

const props = defineProps<{ view?: string }>()
const Queue = defineAsyncComponent(() => import("./Queue.vue"))
const views: Record<string, ReturnType<typeof defineAsyncComponent>> = {
  pilotage: defineAsyncComponent(() => import("./Board.vue")),
  file: Queue,
}
const view = computed(() => views[props.view ?? ""] ?? Queue)
</script>

<template>
  <component :is="view" />
</template>
