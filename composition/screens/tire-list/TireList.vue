<script setup lang="ts">
// Liste de pneus d'un site marchand : on arrive avec sa dimension, on filtre, on compare, on ajoute.
import { computed, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import Checkbox from "../../../components/checkbox/Checkbox.vue"
import Drawer from "../../../components/drawer/Drawer.vue"
import EmptyState from "../../../components/empty-state/EmptyState.vue"
import FilterSelect from "../../../components/filter-select/FilterSelect.vue"
import Switch from "../../../components/switch/Switch.vue"
import TabBar from "../../../components/tab-bar/TabBar.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { euros, groups, services, sorts, tires, type Tire } from "./data"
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
const Plus = icon("navigation-add-more")
const Less = icon("navigation-add-less")
const Mountain = icon("mountain-snow")

const picked = ref<string[]>([])
const sort = ref("popular")
const pack = ref("1")
const fitted = ref(false)
const filtersOpen = ref(false)
const cartOpen = ref(false)
const cart = useCart()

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
        tires.filter((tire) => option.test(tire) && passes(tire, picked.value, group.id)).length,
      ]),
    ),
  ),
)
const shown = computed(() => {
  const list = tires.filter((tire) => passes(tire, picked.value))
  if (sort.value === "cheap") return [...list].sort((a, b) => a.price - b.price)
  if (sort.value === "rated") return [...list].sort((a, b) => b.rating - a.rating)
  return list
})
const toggle = (key: string) => {
  picked.value = picked.value.includes(key)
    ? picked.value.filter((item) => item !== key)
    : [...picked.value, key]
}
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
  <div class="shop">
    <SiteHeader :count="cart.count.value" :total="cart.total.value" @cart="cartOpen = true" />
    <main class="page-width">
      <nav class="crumbs" aria-label="Fil d'Ariane">
        <ol>
          <li v-for="step in ['Accueil', 'Pneus', 'Pneus voiture']" :key="step">
            <a href="#" @click.prevent>{{ step }}</a>
          </li>
          <li aria-current="page">205/55 R16 91V</li>
        </ol>
      </nav>
      <div class="shop-head">
        <div>
          <h1>Pneus 205/55 R16 91V</h1>
          <p>Livrés ou montés dans votre centre, à partir de 48,90&nbsp;€.</p>
        </div>
        <section class="vehicle" aria-label="Mon véhicule">
          <Car />
          <p><strong>Peugeot 308</strong><span>Dimension compatible, avant et arrière</span></p>
          <Button variant="ghost" size="sm" label="Modifier" />
        </section>
      </div>

      <div class="shop-layout">
        <aside class="shop-side" aria-label="Filtres">
          <h2>Filtrer</h2>
          <FilterPanel :picked="picked" :counts="counts" @toggle="toggle" />
        </aside>

        <section class="shop-list" aria-label="Résultats">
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

          <ul v-if="picked.length" class="chips" aria-label="Filtres actifs">
            <li v-for="key in picked" :key="key">
              <button
                type="button"
                :aria-label="`Retirer ${key.split(':')[1]}`"
                @click="toggle(key)"
              >
                {{ key.split(":")[1] }}<Cross />
              </button>
            </li>
            <li><Button variant="ghost" size="sm" label="Tout effacer" @click="picked = []" /></li>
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
            <template #actions><Button label="Tout effacer" @click="picked = []" /></template>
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
            variant="outlined"
            label="Voir les pneus 4 saisons"
            @click="picked = ['season:4 saisons']"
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
    </main>
    <SiteFooter />

    <Drawer v-model:open="cartOpen" title="Mon panier" side="auto">
      <ul v-if="cart.detail.value.length" class="cart">
        <li v-for="line in cart.detail.value" :key="line.tire.id">
          <img :src="line.tire.photo" alt="" width="405" height="560" />
          <div class="cart__name">
            <strong>{{ line.tire.brand }} {{ line.tire.model }}</strong>
            <span>205/55 R16 91V, {{ line.tire.season.toLowerCase() }}</span>
          </div>
          <div class="cart__quantity" role="group" :aria-label="`Quantité, ${line.tire.model}`">
            <Button
              icon-only
              variant="tertiary"
              size="sm"
              label="Un pneu de moins"
              :leading-icon="Less"
              @click="cart.setQuantity(line.tire.id, line.quantity - 1)"
            />
            <RollingText :text="String(line.quantity)" />
            <Button
              icon-only
              variant="tertiary"
              size="sm"
              label="Un pneu de plus"
              :leading-icon="Plus"
              @click="cart.setQuantity(line.tire.id, line.quantity + 1)"
            />
          </div>
          <strong class="cart__price"
            ><RollingText :text="euros(line.tire.price * line.quantity)"
          /></strong>
          <Checkbox
            class="cart__fitting"
            variant="card"
            size="sm"
            fill
            :model-value="line.fitted"
            label="Montage à Norauto Lomme"
            :description="`${euros(line.tire.fitting)} par pneu, équilibrage et valve compris`"
            @update:model-value="cart.setFitted(line.tire.id, $event)"
          />
        </li>
      </ul>
      <EmptyState
        v-else
        size="md"
        title="Votre panier est vide"
        description="Ajoutez un pneu pour voir le prix monté."
      />
      <section v-if="cart.detail.value.length" class="services">
        <h3>À faire en même temps</h3>
        <ul>
          <li v-for="service in services" :key="service.id">
            <Checkbox
              variant="card"
              size="sm"
              fill
              :model-value="cart.services.value.includes(service.id)"
              :label="`${service.label}, ${euros(service.price)}`"
              :description="service.hint"
              @update:model-value="cart.toggleService(service.id)"
            />
          </li>
        </ul>
      </section>
      <template v-if="cart.detail.value.length" #footer>
        <div class="cart__total">
          <span>Total</span><strong><RollingText :text="euros(cart.total.value)" /></strong>
        </div>
        <Button size="xl" label="Choisir mon créneau" />
      </template>
    </Drawer>
  </div>
</template>
