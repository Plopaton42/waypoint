<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import FilterSelect from "./FilterSelect.vue"

const props = defineProps<{ bound: Record<string, unknown> }>()
const requests = [
  { id: "BT-2041", vehicle: "Peugeot 208 · GH-482-KL", status: "en-attente" },
  { id: "BT-2038", vehicle: "Renault Clio · FT-119-ZA", status: "ok" },
  { id: "BT-2035", vehicle: "Citroën C3 · GA-630-MP", status: "ok" },
  { id: "BT-2031", vehicle: "Toyota Yaris · FX-905-RB", status: "refuse" },
  { id: "BT-2027", vehicle: "Dacia Sandero · GK-274-TD", status: "non-envoyee" },
]
const names: Record<string, string> = {
  "non-envoyee": "Demande non envoyée",
  "en-attente": "En attente d’accord",
  ok: "BT flotte OK",
  refuse: "BT flotte refusé",
}
const statuses = Object.entries(names).map(([value, label]) => ({
  value,
  label,
  count: requests.filter((request) => request.status === value).length,
}))
const centers = [
  { value: "englos", label: "Lille–Englos" },
  { value: "lomme", label: "Lomme" },
  { value: "seclin", label: "Seclin" },
]
const status = ref<string | string[] | undefined>(["ok"])
const center = ref<string | string[] | undefined>()
// Le premier filtre est celui du playground : en choix unique, sa valeur est une seule `value`.
const wanted = computed(() =>
  status.value === undefined ? [] : Array.isArray(status.value) ? status.value : [status.value],
)
const visible = computed(() =>
  requests.filter((request) => !wanted.value.length || wanted.value.includes(request.status)),
)
const shared = computed(() =>
  Object.fromEntries(
    Object.entries(props.bound).filter(
      ([key]) => !["modelValue", "onUpdate:modelValue", "open", "onUpdate:open"].includes(key),
    ),
  ),
)
</script>

<template>
  <MobileFrame
    active-tab="Activité"
    section="Flotte"
    title="Bons de travaux"
    subtitle="Suivez les demandes d’accord de vos clients flotte."
  >
    <template #content>
      <div class="filter-bar">
        <FilterSelect
          v-bind="shared"
          v-model="status"
          :label="(shared.label as string) ?? 'Statut'"
          :items="statuses"
        />
        <FilterSelect v-model="center" label="Centre" :items="centers" />
      </div>
      <div class="mobile-section-title">
        <strong>Demandes</strong><span>{{ visible.length }} sur {{ requests.length }}</span>
      </div>
      <div v-for="request in visible" :key="request.id" class="agenda-row">
        <span>{{ request.id }}</span>
        <div>
          <strong>{{ request.vehicle }}</strong><small>{{ names[request.status] }}</small>
        </div>
      </div>
      <p v-if="!visible.length" class="mobile-empty">Aucune demande pour ce filtre.</p>
    </template>
  </MobileFrame>
</template>
