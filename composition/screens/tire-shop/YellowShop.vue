<script setup lang="ts">
// Essai « Jaune » : une seule couleur, un seul objet, puis des produits sans décor.
import { ref } from "vue"
import Button from "../../../components/button/Button.vue"
import Drawer from "../../../components/drawer/Drawer.vue"
import EmptyState from "../../../components/empty-state/EmptyState.vue"
import FilterSelect from "../../../components/filter-select/FilterSelect.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import CartDrawer from "../tire-list/CartDrawer.vue"
import { euros, sorts, tires } from "../tire-list/data"
import FilterPanel from "../tire-list/FilterPanel.vue"
import PriceMode from "../tire-list/PriceMode.vue"
import SiteFooter from "../tire-list/SiteFooter.vue"
import SiteHeader from "../tire-list/SiteHeader.vue"
import "../tire-list/tire-list.css"
import "./shop.css"
import "./yellow.css"
import wheel from "./img/roue.webp"
import Tread from "./Tread.vue"
import { whole } from "./photos"
import { useTireList } from "./useTireList"

const Filter = icon("navigation-filter")
const Sort = icon("arrow-up-down")
const Plus = icon("navigation-add-more")
const Star = icon("star")
const filtersOpen = ref(false)
const {
  query,
  picked,
  sort,
  pack,
  fitted,
  cartOpen,
  list,
  cart,
  counts,
  shown,
  results,
  goToList,
  toggle,
  clear,
  pickSeason,
  priceOf,
  add,
} = useTireList()
const four = Math.min(...tires.map((tire) => tire.price + tire.fitting)) * 4
const showFour = () => {
  pack.value = "4"
  fitted.value = true
  sort.value = "cheap"
  goToList()
}
</script>

<template>
  <div class="shop next yellow">
    <SiteHeader
      v-model:query="query"
      :count="cart.count.value"
      :total="cart.total.value"
      @cart="cartOpen = true"
      @season="pickSeason"
      @search="goToList"
    />
    <main>
      <div class="yellow__hero">
        <div class="page-width">
          <nav class="crumbs" aria-label="Fil d'Ariane">
            <ol>
              <li><a href="#" @click.prevent>Accueil</a></li>
              <li><a href="#" @click.prevent>Pneus</a></li>
              <li aria-current="page">205/55 R16 91V</li>
            </ol>
          </nav>
          <h1>Ça roule<br />dès 48,90&nbsp;€.</h1>
          <p>Des pneus 205/55 R16 91V, à la taille de votre Peugeot&nbsp;308.</p>
          <p class="yellow__car">
            <span class="plate"><span class="spoken">Immatriculation </span>AB-123-CD</span>
            <a href="#" @click.prevent>Changer de véhicule</a>
          </p>
          <img :src="wheel" alt="" width="1680" height="1560" />
        </div>
      </div>

      <section ref="list" class="page-width yellow__list" aria-label="Résultats" tabindex="-1">
        <div class="yellow__bar">
          <h2 role="status">{{ results }}</h2>
          <PriceMode v-model:pack="pack" v-model:fitted="fitted" />
          <Drawer v-model:open="filtersOpen" title="Filtrer" side="auto">
            <template #trigger>
              <Button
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
            label="Trier"
            :dismissible="false"
            :leading-icon="Sort"
            :items="sorts"
          />
        </div>

        <TransitionGroup v-if="shown.length" tag="ul" name="grid" class="yellow__grid">
          <li v-for="(tire, i) in shown" :key="tire.id">
            <article class="ware">
              <div class="ware__tile">
                <span v-if="tire.highlight && i % 3 === 0" class="ware__tag">{{
                  tire.highlight
                }}</span>
                <img
                  :src="whole(tire.tread)"
                  :class="{ mirrored: tire.tread.endsWith('-b') }"
                  alt=""
                  width="840"
                  height="840"
                />
                <Tread :name="tire.tread" />
                <Button
                  icon-only
                  variant="outlined"
                  size="md"
                  :label="`Ajouter ${tire.brand} ${tire.model} au panier`"
                  :leading-icon="Plus"
                  @click="add(tire)"
                />
              </div>
              <h3>
                <a href="#" @click.prevent>{{ tire.brand }} {{ tire.model }}</a>
              </h3>
              <p class="ware__facts">
                {{ tire.season }}<span aria-hidden="true"> · </span
                ><span class="ware__rating"
                  ><Star />{{ tire.rating.toLocaleString("fr-FR")
                  }}<span class="spoken"> sur 5</span></span
                >
              </p>
              <strong class="ware__price"><RollingText :text="euros(priceOf(tire))" /></strong>
            </article>
          </li>
          <li v-if="shown.length === tires.length && pack !== '4'" key="four" class="yellow__four">
            <h3>Les quatre, montés, dès {{ euros(four) }}.</h3>
            <p>Équilibrage et valves compris, dans votre centre.</p>
            <Button
              class="yellow__white"
              variant="secondary"
              label="Voir les prix pour 4 pneus"
              @click="showFour"
            />
            <img :src="whole('vee2')" alt="" width="840" height="840" loading="lazy" />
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
    </main>
    <SiteFooter />
    <CartDrawer v-model:open="cartOpen" :cart="cart" />
  </div>
</template>
