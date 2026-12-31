<script setup lang="ts">
// Le même atelier en trois écrans : #/atelier/file (une liste), #/atelier/pilotage (un pont par ligne),
// #/atelier/activite (le tableau de bord), #/atelier/centre (la vue d'ensemble du centre),
// #/atelier/planning (la semaine), #/atelier/vehicule/<numéro> (la fiche d'un véhicule).
import { computed, defineAsyncComponent } from "vue"

const props = defineProps<{ view?: string }>()
const Queue = defineAsyncComponent(() => import("./Queue.vue"))
const views: Record<string, ReturnType<typeof defineAsyncComponent>> = {
  pilotage: defineAsyncComponent(() => import("./Board.vue")),
  activite: defineAsyncComponent(() => import("./Activity.vue")),
  centre: defineAsyncComponent(() => import("./Centre.vue")),
  planning: defineAsyncComponent(() => import("./Planning.vue")),
  vehicule: defineAsyncComponent(() => import("./Vehicle.vue")),
  file: Queue,
}
const view = computed(() => views[props.view ?? ""] ?? Queue)
</script>

<template>
  <component :is="view" />
</template>
