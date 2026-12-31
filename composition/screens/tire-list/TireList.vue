<script setup lang="ts">
// Liste de pneus d'un site marchand : on arrive avec sa dimension, on filtre, on compare, on ajoute.
import { computed, nextTick, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import Drawer from "../../../components/drawer/Drawer.vue"
import EmptyState from "../../../components/empty-state/EmptyState.vue"
import FilterSelect from "../../../components/filter-select/FilterSelect.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import CartDrawer from "./CartDrawer.vue"
import { euros, groups, sorts, tires, type Tire } from "./data"
import FilterPanel from "./FilterPanel.vue"
import PriceMode from "./PriceMode.vue"
import ProductCard from "./ProductCard.vue"
import SiteFooter from "./SiteFooter.vue"
import SiteHeader from "./SiteHeader.vue"
import snow from "./img/neige.webp"
import pile from "./img/pile.webp"
import { useCart } from "./useCart"
import VehicleCard from "./VehicleCard.vue"
import "./tire-list.css"
import "./looks.css"

const Filter = icon("navigation-filter")
const Sort = icon("arrow-up-down")
const Cross = icon("navigation-close")
const Mountain = icon("mountain-snow")

// Trois directions à comparer sur la même page : photo, bleu, lignes.
const { look = "photo" } = defineProps<{ look?: "photo" | "bleu" | "lignes" }>()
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
// Les raccourcis sous l'image : chacun pose un filtre et annonce son premier prix.
const quick = ["season:4 saisons", "season:Été", "more:Premier prix", "more:Reconditionné"].map(
  (key) => {
    const [id, label = ""] = key.split(":")
    const test = groups
      .find((group) => group.id === id)
      ?.options.find((option) => option.label === label)?.test
    return {
      key,
      label,
      from: Math.min(...tires.filter((tire) => test?.(tire)).map((tire) => tire.price)),
    }
  },
)
/** Le premier prix de la liste affichée, pour la quantité et le montage choisis. */
const offerAt = look === "bleu" ? 4 : look === "lignes" ? 3 : 6
const cheapest = computed(
  () =>
    Math.min(...shown.value.map((tire) => tire.price + (fitted.value ? tire.fitting : 0))) *
    Number(pack.value),
)
/** L'offre de la liste : quatre pneus montés, tous les prix de la page se recalculent. */
const four = Math.min(...tires.map((tire) => tire.price + tire.fitting)) * 4
const showFour = () => {
  pack.value = "4"
  fitted.value = true
  sort.value = "cheap"
  goToList()
}
/** L'offre s'intercale dans la liste complète, tant qu'on n'a ni filtré ni choisi quatre pneus. */
const rows = computed<(Tire | undefined)[]>(() =>
  shown.value.length < tires.length || pack.value === "4"
    ? shown.value
    : [...shown.value.slice(0, offerAt), undefined, ...shown.value.slice(offerAt)],
)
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
  <div class="shop" :data-look="look">
    <SiteHeader
      v-model:query="query"
      :count="cart.count.value"
      :total="cart.total.value"
      @cart="cartOpen = true"
      @season="pickSeason"
      @search="goToList"
    />
    <main>
      <div class="hero">
        <img
          v-if="look === 'photo'"
          class="hero__photo"
          :src="snow"
          alt=""
          width="2880"
          height="576"
        />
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
              <VehicleCard v-if="look !== 'lignes'" />
            </div>
          </div>
        </div>
      </div>
      <div class="page-width">
        <ul class="quick" aria-label="Choix rapides">
          <li v-for="item in quick" :key="item.key">
            <button
              type="button"
              :aria-pressed="picked.includes(item.key)"
              @click="toggle(item.key)"
            >
              <strong>{{ item.label }}</strong>
              <span>dès {{ euros(item.from) }}</span>
            </button>
          </li>
        </ul>
        <div class="shop-layout">
          <aside v-if="look === 'photo'" class="shop-side" aria-label="Filtres">
            <h2>Filtrer</h2>
            <FilterPanel :picked="picked" :counts="counts" @toggle="toggle" />
          </aside>
          <aside
            v-else-if="look === 'lignes'"
            class="shop-need"
            aria-label="Mon besoin et mes filtres"
          >
            <div class="shop-setup">
              <VehicleCard />
              <PriceMode v-model:pack="pack" v-model:fitted="fitted" />
              <p class="shop-setup__from">
                <span>À partir de</span>
                <strong><RollingText :text="euros(cheapest)" /></strong>
                <span
                  >{{ pack === "1" ? "le pneu" : `les ${pack} pneus`
                  }}{{ fitted ? ", montage compris" : "" }}</span
                >
              </p>
            </div>
            <FilterPanel
              class="shop-need__filters"
              :picked="picked"
              :counts="counts"
              @toggle="toggle"
            />
          </aside>

          <section ref="list" class="shop-list" aria-label="Résultats" tabindex="-1">
            <PriceMode v-if="look !== 'lignes'" v-model:pack="pack" v-model:fitted="fitted" />
            <div class="toolbar">
              <p class="toolbar__count" role="status">{{ results }}</p>
              <Drawer v-model:open="filtersOpen" title="Filtrer" side="auto">
                <template #trigger>
                  <Button
                    class="toolbar__filter"
                    size="sm"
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
              <li v-for="tire in rows" :key="tire?.id ?? 'offer'" :class="{ offer: !tire }">
                <ProductCard
                  v-if="tire"
                  :tire="tire"
                  :pack="Number(pack)"
                  :fitted="fitted"
                  :compact="look === 'bleu'"
                  @add="add"
                />
                <template v-else>
                  <img :src="pile" alt="" width="2100" height="600" loading="lazy" />
                  <h2>Les quatre, montés, dès {{ euros(four) }}</h2>
                  <p>Équilibrage et valves compris, dans votre centre.</p>
                  <Button label="Voir les prix pour 4 pneus" @click="showFour" />
                </template>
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
