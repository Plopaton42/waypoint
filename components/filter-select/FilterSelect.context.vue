<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import Tag from "../tag/Tag.vue"
import FilterSelect from "./FilterSelect.vue"

const props = defineProps<{ bound: Record<string, unknown> }>()
// Les cartes de bon de travaux ne sont pas un composant Roadtrip : c'est l'écran d'un atelier.
const requests = [
  {
    id: "BT 1124",
    urgent: true,
    center: "englos",
    keys: "01",
    slot: "10:00 – 12:00",
    vehicle: "Mercedes-Benz Classe A",
    plate: "AB-123-CD",
    customer: "Timothée CHAVET",
    status: "en-attente",
    work: "BT en cours",
  },
  {
    id: "BT 3213",
    center: "lomme",
    keys: "03",
    slot: "11:00 – 13:00",
    vehicle: "Peugeot 208 PureTech",
    plate: "CA-34E-EZ",
    customer: "Raphaël NADAL",
    status: "ok",
    work: "BT en pause",
  },
  {
    id: "BT 2038",
    urgent: true,
    center: "englos",
    keys: "02",
    slot: "14:00 – 15:30",
    vehicle: "Renault Clio",
    plate: "FT-119-ZA",
    customer: "Inès MOREAU",
    status: "ok",
    work: "BT en cours",
  },
  {
    id: "BT 2031",
    center: "seclin",
    keys: "01",
    slot: "15:30 – 17:00",
    vehicle: "Toyota Yaris",
    plate: "FX-905-RB",
    customer: "Hugo LEFEBVRE",
    status: "refuse",
    work: "BT en pause",
  },
  {
    id: "BT 2027",
    center: "lomme",
    keys: "01",
    slot: "16:00 – 18:00",
    vehicle: "Dacia Sandero",
    plate: "GK-274-TD",
    customer: "Camille DESCHAMPS",
    status: "non-envoyee",
    work: "BT en cours",
  },
]
const intents = {
  "non-envoyee": "default",
  "en-attente": "warning",
  ok: "success",
  refuse: "danger",
} as const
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
].map((item) => ({
  ...item,
  count: requests.filter((request) => request.center === item.value).length,
}))
const status = ref<string | string[] | boolean | undefined>(["ok"])
const center = ref<string | string[] | boolean | undefined>()
const urgent = ref(false)
// Le premier filtre est celui du playground : en choix unique, sa valeur est une seule `value`.
const wanted = computed(() =>
  status.value === undefined ? [] : Array.isArray(status.value) ? status.value : [status.value],
)
const visible = computed(() =>
  requests.filter(
    (request) =>
      (!wanted.value.length || wanted.value.includes(request.status)) &&
      (!center.value || request.center === center.value) &&
      (!urgent.value || request.urgent === true),
  ),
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
        <FilterSelect
          v-model="center"
          :size="shared.size as 'sm'"
          :disabled="shared.disabled as boolean"
          :dismissible="shared.dismissible as boolean"
          label="Centre"
          :items="centers"
        />
        <FilterSelect
          v-model="urgent"
          :size="shared.size as 'sm'"
          :disabled="shared.disabled as boolean"
          :dismissible="shared.dismissible as boolean"
          label="Urgent"
          :badge="requests.filter((request) => request.urgent).length"
          badge-intent="danger"
        />
      </div>
      <div class="mobile-section-title">
        <strong>Demandes</strong><span>{{ visible.length }} sur {{ requests.length }}</span>
      </div>
      <article v-for="request in visible" :key="request.id" class="bt-card">
        <header class="bt-card__head">
          <strong>{{ request.id }}</strong>
          <span class="bt-card__keys">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
              />
              <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
            </svg>
            {{ request.keys }}
          </span>
          <span class="bt-card__slot">{{ request.slot }}</span>
        </header>
        <div class="bt-card__body">
          <div class="bt-card__vehicle">
            <strong>{{ request.vehicle }}</strong><span>{{ request.plate }}</span>
          </div>
          <p class="bt-card__customer">{{ request.customer }}</p>
          <div class="bt-card__tags">
            <Tag
              size="sm"
              :intent="intents[request.status as keyof typeof intents]"
              :label="names[request.status] ?? ''"
            />
            <Tag size="sm" intent="info" :label="request.work" />
          </div>
        </div>
      </article>
      <p v-if="!visible.length" class="mobile-empty">Aucune demande pour ce filtre.</p>
    </template>
  </MobileFrame>
</template>
