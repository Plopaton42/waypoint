<script setup lang="ts">
import { computed, ref } from "vue"
import Button from "../../components/button/Button.vue"
import EmptyState from "../../components/empty-state/EmptyState.vue"
import FilterSelect from "../../components/filter-select/FilterSelect.vue"
import PlateNumber from "../../components/plate-number/PlateNumber.vue"
import Switch from "../../components/switch/Switch.vue"
import TabBar from "../../components/tab-bar/TabBar.vue"
import { icon } from "../icons"
import Tread from "../screens/tire-shop/Tread.vue"
import Banner from "./Banner.vue"
import Grid from "./Grid.vue"
import { boxOf } from "./photos"
import { products, shelves, type Kind } from "./products"
import { query } from "./search"
import { useNarrow } from "./useNarrow"

const narrow = useNarrow()
const props = defineProps<{ kind: Kind; params: URLSearchParams }>()
const Sort = icon("arrow-up-down")
const shelf = computed(() => shelves[props.kind])
const all = computed(() => products.filter((product) => product.kind === props.kind))
const picked = ref<Record<string, string[]>>(
  props.params.has("saison") ? { season: [props.params.get("saison") ?? ""] } : {},
)
const quantity = ref(props.params.get("quantite") ?? "1")
const fitted = ref(props.params.has("quantite"))
const sort = ref("popular")
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
const found = computed(() =>
  all.value.filter((product) =>
    plain(query.value)
      .split(/\s+/)
      .every((word) =>
        plain(`${product.brand} ${product.title} ${product.description}`).includes(word),
      ),
  ),
)
/** « Ou » dans un filtre, « et » entre les filtres. */
const passes = (traits: Record<string, string>, ignore?: string) =>
  shelf.value.filters.every(({ id }) => {
    const wanted = picked.value[id] ?? []
    return id === ignore || !wanted.length || wanted.includes(traits[id] ?? "")
  })
const options = (id: string) =>
  [...new Set(all.value.map((product) => product.traits[id] ?? ""))].sort().map((value) => ({
    value,
    label: value,
    count: found.value.filter(
      (product) => product.traits[id] === value && passes(product.traits, id),
    ).length,
  }))
const shown = computed(() => {
  const kept = found.value.filter((product) => passes(product.traits))
  if (sort.value === "cheap") return [...kept].sort((a, b) => a.price - b.price)
  if (sort.value === "rated") return [...kept].sort((a, b) => b.rating - a.rating)
  return kept
})
const clear = () => {
  picked.value = {}
  query.value = ""
}
const results = computed(() => {
  const { length } = shown.value
  return `${length} ${shelf.value.unit}${length > 1 ? "s" : ""}`
})
const strip = ["vee", "asym", "block", "sport", "vee2", "rib"]
</script>

<template>
  <Banner :title="shelf.title">
    <PlateNumber label="AB-123-CD" />
    <span role="status">{{ results }}<span class="wide"> pour votre 308</span></span>
    <template #art>
      <template v-if="kind === 'pneus'">
        <Tread v-for="shape in strip" :key="shape" :name="shape" />
      </template>
      <img v-else class="banner__box" :src="boxOf('clair', 'sport')" alt="" />
    </template>
  </Banner>

  <div class="tools">
    <div class="tools__filters">
      <FilterSelect
        v-for="filter in shelf.filters"
        :key="filter.id"
        multiple
        :model-value="picked[filter.id] ?? []"
        :label="filter.label"
        :items="options(filter.id)"
        @update:model-value="
          picked = { ...picked, [filter.id]: ([] as string[]).concat(($event ?? []) as string[]) }
        "
      />
      <FilterSelect
        v-model="sort"
        label="Trier"
        :dismissible="false"
        :leading-icon="Sort"
        :items="[
          { value: 'popular', label: 'Popularité' },
          { value: 'cheap', label: 'Prix croissant' },
          { value: 'rated', label: 'Mieux notés' },
        ]"
      />
    </div>
    <div class="tools__price">
      <Switch
        v-model="fitted"
        size="xs"
        :label="kind === 'pneus' ? (narrow ? 'Montage' : 'Montage compris') : 'Pose comprise'"
      />
      <TabBar
        v-if="shelf.quantities.length"
        v-model="quantity"
        variant="secondary"
        aria-label="Prix pour"
        :items="
          shelf.quantities.map((n) => ({
            value: String(n),
            label: narrow && n < 4 ? `${n}` : `${n} ${shelf.unit}${n > 1 ? 's' : ''}`,
          }))
        "
      />
    </div>
  </div>

  <section aria-label="Résultats">
    <Grid
      v-if="shown.length"
      :items="shown"
      :quantity="Number(quantity)"
      :fitted="fitted"
      :level="2"
    />
    <EmptyState
      v-else
      title="Rien avec ces filtres"
      description="Retirez un filtre pour élargir la recherche."
    >
      <template #actions><Button label="Tout effacer" @click="clear" /></template>
    </EmptyState>
  </section>
</template>
