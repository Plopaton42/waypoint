<script setup lang="ts">
// Trois essais du même écran, chacun à son adresse : #/atelier/agenda, #/atelier/pilotage, #/atelier/file.
import { computed, defineAsyncComponent } from "vue"

const props = defineProps<{ view?: string }>()
const views: Record<string, ReturnType<typeof defineAsyncComponent>> = {
  agenda: defineAsyncComponent(() => import("./Agenda.vue")),
  pilotage: defineAsyncComponent(() => import("./Board.vue")),
  file: defineAsyncComponent(() => import("./Queue.vue")),
}
const view = computed(() => views[props.view ?? ""] ?? views.agenda)
</script>

<template>
  <component :is="view" />
</template>
