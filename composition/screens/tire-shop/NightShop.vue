<script setup lang="ts">
// Essai « Nuit » : la gomme en contre-jour, le texte toujours sur blanc.
import Button from "../../../components/button/Button.vue"
import EmptyState from "../../../components/empty-state/EmptyState.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import CartDrawer from "../tire-list/CartDrawer.vue"
import { euros, tires } from "../tire-list/data"
import PriceMode from "../tire-list/PriceMode.vue"
import SiteFooter from "../tire-list/SiteFooter.vue"
import SiteHeader from "../tire-list/SiteHeader.vue"
import "../tire-list/tire-list.css"
import "./shop.css"
import "./night.css"
import night from "./img/nuit.webp"
import wheel from "./img/roue.webp"
import { closeUp } from "./photos"
import { useTireList } from "./useTireList"

const Star = icon("star")
const {
  query,
  picked,
  sort,
  pack,
  fitted,
  cartOpen,
  list,
  cart,
  shown,
  results,
  goToList,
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
const views = [
  { label: "Tous", key: "" },
  { label: "4 saisons", key: "season:4 saisons" },
  { label: "Été", key: "season:Été" },
  { label: "Premier prix", key: "more:Premier prix" },
]
</script>

<template>
  <div class="shop next night">
    <SiteHeader
      v-model:query="query"
      :count="cart.count.value"
      :total="cart.total.value"
      @cart="cartOpen = true"
      @season="pickSeason"
      @search="goToList"
    />
    <main>
      <div class="night__hero">
        <div class="night__title">
          <nav class="crumbs" aria-label="Fil d'Ariane">
            <ol>
              <li><a href="#" @click.prevent>Accueil</a></li>
              <li><a href="#" @click.prevent>Pneus</a></li>
              <li aria-current="page">205/55 R16 91V</li>
            </ol>
          </nav>
          <h1>Tenez<br />la route.</h1>
          <p>{{ tires.length }} pneus 205/55 R16 91V pour votre Peugeot&nbsp;308.</p>
          <p class="yellow__car">
            <span class="plate"><span class="spoken">Immatriculation </span>AB-123-CD</span>
            <a href="#" @click.prevent>Changer de véhicule</a>
          </p>
        </div>
        <img :src="night" alt="" width="1240" height="800" />
      </div>

      <section ref="list" class="page-width night__list" aria-label="Résultats" tabindex="-1">
        <div class="night__bar">
          <div role="group" aria-label="Filtrer par saison">
            <button
              v-for="view in views"
              :key="view.key"
              type="button"
              :aria-pressed="view.key ? picked.includes(view.key) : !picked.length"
              @click="picked = view.key ? [view.key] : []"
            >
              {{ view.label }}
            </button>
          </div>
          <PriceMode v-model:pack="pack" v-model:fitted="fitted" />
        </div>
        <p class="spoken" role="status">{{ results }}</p>

        <TransitionGroup v-if="shown.length" tag="ul" name="grid" class="night__grid">
          <li v-for="tire in shown" :key="tire.id">
            <article class="ware ware--night">
              <div class="ware__photo">
                <img
                  :src="closeUp(tire.tread)"
                  :class="{ mirrored: tire.tread.endsWith('-b') }"
                  alt=""
                  width="900"
                  height="960"
                />
              </div>
              <div class="ware__name">
                <h3>
                  <a href="#" @click.prevent>{{ tire.brand }} {{ tire.model }}</a>
                </h3>
                <strong class="ware__price"><RollingText :text="euros(priceOf(tire))" /></strong>
              </div>
              <p class="ware__facts">
                {{ tire.season }}, <Star />{{ tire.rating.toLocaleString("fr-FR")
                }}<span class="spoken"> sur 5</span>
              </p>
              <Button
                size="sm"
                variant="outlined"
                label="Ajouter"
                :aria-label="`Ajouter ${tire.brand} ${tire.model} au panier`"
                @click="add(tire)"
              />
            </article>
          </li>
          <li v-if="shown.length === tires.length && pack !== '4'" key="four" class="night__four">
            <img :src="wheel" alt="" width="1200" height="1114" loading="lazy" />
            <h3>Les quatre, montés, dès {{ euros(four) }}.</h3>
            <p>Équilibrage et valves compris, dans votre centre.</p>
            <Button variant="outlined" label="Voir les prix pour 4 pneus" @click="showFour" />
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
