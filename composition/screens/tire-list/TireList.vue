<script setup lang="ts">
// Liste de pneus d'un site marchand : on arrive avec sa dimension, on filtre, on compare, on ajoute.
import { computed, nextTick, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import Drawer from "../../../components/drawer/Drawer.vue"
import EmptyState from "../../../components/empty-state/EmptyState.vue"
import Popover from "../../../components/popover/Popover.vue"
import FilterSelect from "../../../components/filter-select/FilterSelect.vue"
import Switch from "../../../components/switch/Switch.vue"
import TabBar from "../../../components/tab-bar/TabBar.vue"
import { icon } from "../../icons"
import CartDrawer from "./CartDrawer.vue"
import { euros, groups, sorts, tires, type Tire } from "./data"
import FilterPanel from "./FilterPanel.vue"
import ProductCard from "./ProductCard.vue"
import SiteFooter from "./SiteFooter.vue"
import SiteHeader from "./SiteHeader.vue"
import { useCart } from "./useCart"
import "./tire-list.css"

const Car = icon("vehicule-car-ok")
const Filter = icon("navigation-filter")
const Sort = icon("arrow-up-down")
const Cross = icon("navigation-close")
const Mountain = icon("mountain-snow")

defineProps<{ header?: "plein" }>()
const picked = ref<string[]>([])
const sort = ref("popular")
const pack = ref("1")
const fitted = ref(false)
const filtersOpen = ref(false)
const cartOpen = ref(false)
const cart = useCart()
const query = ref("")
const list = ref<HTMLElement>()
const chips = ref<HTMLElement>()

// La recherche porte sur la marque, le modèle et la saison, sans accents ni casse.
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
const found = computed(() =>
  tires.filter((tire) =>
    plain(query.value)
      .split(/\s+/)
      .every((word) => plain(`${tire.brand} ${tire.model} ${tire.season}`).includes(word)),
  ),
)
const goToList = async () => {
  await nextTick()
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  list.value?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" })
  list.value?.focus({ preventScroll: true })
}
/** Un lien du menu qui mène à cette page y pose son filtre. */
const pickSeason = (season?: string) => {
  query.value = ""
  picked.value = season ? [`season:${season}`] : []
  goToList()
}
const clear = () => {
  picked.value = []
  query.value = ""
  goToList()
}
/** Retirer une puce garde le focus dans la rangée, ou le rend à la liste. */
const removeChip = async (key: string) => {
  const index = picked.value.indexOf(key)
  toggle(key)
  await nextTick()
  const left = chips.value?.querySelectorAll<HTMLElement>("li > button")
  ;(left?.[Math.min(index, left.length - 1)] ?? list.value)?.focus({ preventScroll: true })
}

// Un produit reste s'il répond à chaque groupe : « ou » dans un groupe, « et » entre les groupes.
const passes = (tire: Tire, keys: string[], ignore?: string) =>
  groups.every((group) => {
    const wanted = group.options.filter((option) => keys.includes(`${group.id}:${option.label}`))
    return group.id === ignore || !wanted.length || wanted.some((option) => option.test(tire))
  })
const counts = computed(() =>
  Object.fromEntries(
    groups.flatMap((group) =>
      group.options.map((option) => [
        `${group.id}:${option.label}`,
        found.value.filter((tire) => option.test(tire) && passes(tire, picked.value, group.id))
          .length,
      ]),
    ),
  ),
)
const shown = computed(() => {
  const list = found.value.filter((tire) => passes(tire, picked.value))
  if (sort.value === "cheap") return [...list].sort((a, b) => a.price - b.price)
  if (sort.value === "dear") return [...list].sort((a, b) => b.price - a.price)
  if (sort.value === "rated") return [...list].sort((a, b) => b.rating - a.rating)
  return list
})
const toggle = (key: string) => {
  picked.value = picked.value.includes(key)
    ? picked.value.filter((item) => item !== key)
    : [...picked.value, key]
}
const print = computed(() =>
  picked.value.includes("season:Été") && !picked.value.includes("season:4 saisons")
    ? "asym"
    : "vee",
)
const tiles = [
  { key: "season:4 saisons", label: "4 saisons", tone: "blue", photo: 1 },
  { key: "season:Été", label: "Été", tone: "sun", photo: 5 },
  { key: "more:Premier prix", label: "Premier prix", tone: "yellow", photo: 3 },
  { key: "more:Reconditionné", label: "Reconditionné", tone: "green", photo: 9 },
].map((tile) => {
  const [group, label] = tile.key.split(":")
  const test = groups
    .find((item) => item.id === group)
    ?.options.find((option) => option.label === label)?.test
  return {
    ...tile,
    photo: tires[tile.photo]?.photo ?? "",
    from: Math.min(...tires.filter((tire) => test?.(tire)).map((tire) => tire.price)),
  }
})
const results = computed(() => `${shown.value.length} pneu${shown.value.length > 1 ? "s" : ""}`)
const add = (tire: Tire) => {
  cart.add(tire, Number(pack.value), fitted.value)
  cartOpen.value = true
}
const size = [
  { value: "205", label: "Largeur", text: "205 mm, d'un flanc à l'autre" },
  { value: "55", label: "Hauteur du flanc", text: "55 % de la largeur" },
  { value: "R16", label: "Jante", text: "16 pouces de diamètre" },
  { value: "91", label: "Charge", text: "615 kg par pneu" },
  { value: "V", label: "Vitesse", text: "240 km/h au maximum" },
]
</script>

<template>
  <div class="shop" :data-header="header">
    <SiteHeader
      v-model:query="query"
      :count="cart.count.value"
      :total="cart.total.value"
      @cart="cartOpen = true"
      @season="pickSeason"
      @search="goToList"
    />
    <main>
      <div class="hero" :data-print="print">
        <!-- L'empreinte du pneu : quatre saisons par défaut, été quand on choisit l'été. -->
        <span :key="print" class="hero__print" aria-hidden="true" />
        <div class="page-width">
          <nav class="crumbs" aria-label="Fil d'Ariane">
            <ol>
              <li v-for="step in ['Accueil', 'Pneus', 'Pneus voiture']" :key="step">
                <a href="#" @click.prevent>{{ step }}</a>
              </li>
              <li aria-current="page">205/55 R16 91V</li>
            </ol>
          </nav>
          <div class="hero__row">
            <div class="hero__title">
              <h1>Pneus 205/55 R16 91V</h1>
              <p>Livrés ou montés dans votre centre, à partir de 48,90&nbsp;€.</p>
              <section class="vehicle" aria-label="Mon véhicule">
                <Car />
                <p><strong>Peugeot 308</strong><span>Compatible, avant et arrière</span></p>
                <Popover align="end" aria-label="Mon véhicule">
                  <template #trigger><Button variant="ghost" size="sm" label="Détails" /></template>
                  <dl class="vehicle__detail">
                    <div>
                      <dt>Immatriculation</dt>
                      <dd>AB-123-CD</dd>
                    </div>
                    <div>
                      <dt>Avant</dt>
                      <dd>205/55 R16 91V</dd>
                    </div>
                    <div>
                      <dt>Arrière</dt>
                      <dd>205/55 R16 91V</dd>
                    </div>
                    <div>
                      <dt>Pression conseillée</dt>
                      <dd>Sur l'étiquette de la portière</dd>
                    </div>
                  </dl>
                </Popover>
              </section>
            </div>
            <ul class="picks" aria-label="Choix rapides">
              <li v-for="tile in tiles" :key="tile.key">
                <button
                  type="button"
                  :data-tone="tile.tone"
                  :aria-pressed="picked.includes(tile.key)"
                  @click="toggle(tile.key)"
                >
                  <strong>{{ tile.label }}</strong>
                  <span>dès {{ euros(tile.from) }}</span>
                  <img :src="tile.photo" alt="" width="405" height="560" />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="page-width">
        <div class="shop-layout">
          <aside class="shop-side" aria-label="Filtres">
            <h2>Filtrer</h2>
            <FilterPanel :picked="picked" :counts="counts" @toggle="toggle" />
          </aside>

          <section ref="list" class="shop-list" aria-label="Résultats" tabindex="-1">
            <div class="price-mode">
              <span id="pack-label">Prix pour</span>
              <TabBar
                v-model="pack"
                variant="secondary"
                aria-label="Prix pour"
                :items="[
                  { value: '1', label: '1 pneu' },
                  { value: '2', label: '2 pneus' },
                  { value: '4', label: '4 pneus' },
                ]"
              />
              <Switch v-model="fitted" size="xs" label="Montage compris" />
            </div>
            <div class="toolbar">
              <p class="toolbar__count" role="status">{{ results }}</p>
              <Drawer v-model:open="filtersOpen" title="Filtrer" side="auto">
                <template #trigger>
                  <Button
                    class="toolbar__filter"
                    variant="outlined"
                    :label="picked.length ? `Filtrer (${picked.length})` : 'Filtrer'"
                    :leading-icon="Filter"
                  />
                </template>
                <FilterPanel :picked="picked" :counts="counts" @toggle="toggle" />
                <template #footer>
                  <Button size="lg" :label="`Voir ${results}`" @click="filtersOpen = false" />
                </template>
              </Drawer>
              <FilterSelect
                v-model="sort"
                class="toolbar__sort"
                label="Trier"
                :dismissible="false"
                :leading-icon="Sort"
                :items="sorts"
              />
            </div>

            <ul v-if="picked.length || query" ref="chips" class="chips" aria-label="Filtres actifs">
              <li v-if="query">
                <button
                  type="button"
                  :aria-label="`Retirer la recherche ${query}`"
                  @click="query = ''"
                >
                  « {{ query }} »<Cross />
                </button>
              </li>
              <li v-for="key in picked" :key="key">
                <button
                  type="button"
                  :aria-label="`Retirer ${key.split(':')[1]}`"
                  @click="removeChip(key)"
                >
                  {{ key.split(":")[1] }}<Cross />
                </button>
              </li>
              <li><Button variant="ghost" size="sm" label="Tout effacer" @click="clear" /></li>
            </ul>

            <TransitionGroup v-if="shown.length" tag="ul" name="grid" class="grid">
              <li v-for="tire in shown" :key="tire.id">
                <ProductCard :tire="tire" :pack="Number(pack)" :fitted="fitted" @add="add" />
              </li>
            </TransitionGroup>
            <EmptyState
              v-else
              title="Aucun pneu avec ces filtres"
              description="Retirez un filtre pour élargir la recherche."
            >
              <template #actions><Button label="Tout effacer" @click="clear" /></template>
            </EmptyState>
          </section>
        </div>

        <section class="advice">
          <div class="advice__law">
            <Mountain />
            <h2>Vous passez par la montagne cet hiver ?</h2>
            <p>
              Du 1er novembre au 31 mars, des pneus hiver ou 4&nbsp;saisons, ou des chaînes dans le
              coffre, sont obligatoires dans les communes signalées.
            </p>
            <Button
              variant="secondary"
              label="Voir les pneus 4 saisons"
              @click="pickSeason('4 saisons')"
            />
          </div>
          <div class="advice__size">
            <h2>Que veut dire 205/55 R16 91V ?</h2>
            <dl>
              <div v-for="part in size" :key="part.value">
                <dt>
                  <b>{{ part.value }}</b>{{ part.label }}
                </dt>
                <dd>{{ part.text }}</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </main>
    <SiteFooter />

    <CartDrawer v-model:open="cartOpen" :cart="cart" />
  </div>
</template>
