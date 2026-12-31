<script setup lang="ts">
// Un site marchand en six pages, bâti avec les composants Waypoint. Il n'est pas livré : il sert à
// juger la direction visuelle dans son ensemble.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue"
import Badge from "../../components/badge/Badge.vue"
import Button from "../../components/button/Button.vue"
import Drawer from "../../components/drawer/Drawer.vue"
import EmptyState from "../../components/empty-state/EmptyState.vue"
import Price from "../../components/price/Price.vue"
import TextField from "../../components/text-field/TextField.vue"
import { icon } from "../icons"
import BookingPage from "./BookingPage.vue"
import CartPage from "./CartPage.vue"
import HomePage from "./HomePage.vue"
import ListPage from "./ListPage.vue"
import { find } from "./products"
import ProductPage from "./ProductPage.vue"
import { query } from "./search"
import Shot from "./Shot.vue"
import "./site.css"
import { added, count, total } from "./store"

const read = () => window.location.hash.replace(/^#\/boutique\/?/, "")
const route = ref(read())
const main = ref<HTMLElement>()
const sync = async () => {
  if (!window.location.hash.startsWith("#/boutique")) return
  route.value = read()
  added.value = undefined
  burger.value = false
  await nextTick()
  window.scrollTo(0, 0)
  main.value?.focus({ preventScroll: true })
}
onMounted(() => window.addEventListener("hashchange", sync))
onBeforeUnmount(() => window.removeEventListener("hashchange", sync))
const path = computed(() => route.value.split("?")[0] ?? "")
const params = computed(() => new URLSearchParams(route.value.split("?")[1]))
const product = computed(() => find(path.value.replace("produit/", "")))

const burger = ref(false)
const Menu = icon("navigation-menu")
const Search = icon("search")
const Cart = icon("shopping-cart")
const Calendar = icon("calendar-day")
const links = [
  { label: "Pneus", href: "#/boutique/pneus" },
  { label: "4 saisons", href: "#/boutique/pneus?saison=4 saisons" },
  { label: "Été", href: "#/boutique/pneus?saison=Été" },
  { label: "Coffres de toit", href: "#/boutique/coffres" },
  { label: "Rendez-vous atelier", href: "#/boutique/rendez-vous" },
]
const current = (href: string) =>
  decodeURI(href).replace("#/boutique/", "") === decodeURI(route.value)
const search = () => {
  if (path.value !== "pneus" && path.value !== "coffres") window.location.hash = "#/boutique/pneus"
}
const trust = [
  { icon: icon("shipping-checked"), text: "Livraison gratuite en centre" },
  { icon: icon("payment-card"), text: "Paiement au retrait" },
  { icon: icon("wrench"), text: "Montage par nos équipes" },
  { icon: icon("location-pin"), text: "Plus de 400 centres" },
]
</script>

<template>
  <div class="site">
    <header class="top">
      <div class="top__bar">
        <Button
          class="top__menu"
          variant="secondary"
          icon-only
          label="Menu"
          :leading-icon="Menu"
          @click="burger = true"
        />
        <a href="#/boutique" class="top__logo" aria-label="Norauto, accueil">norauto</a>
        <form class="top__search" role="search" @submit.prevent="search">
          <TextField
            v-model="query"
            type="search"
            size="md"
            aria-label="Rechercher"
            placeholder="Un pneu, un coffre…"
            :leading-icon="Search"
          />
        </form>
        <Button
          class="top__booking"
          variant="secondary"
          label="Rendez-vous"
          :leading-icon="Calendar"
          href="#/boutique/rendez-vous"
        />
        <span class="top__cart">
          <Button
            variant="secondary"
            icon-only
            :label="`Panier, ${count} articles`"
            :leading-icon="Cart"
            href="#/boutique/panier"
          />
          <Badge
            v-if="count"
            :key="count"
            :count="count"
            intent="warning"
            variant="solid"
            size="sm"
          />
        </span>
      </div>
      <nav class="top__nav" aria-label="Rayons">
        <ul>
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" :aria-current="current(link.href) ? 'page' : undefined">{{
              link.label
            }}</a>
          </li>
        </ul>
      </nav>
    </header>

    <main ref="main" :key="route" class="page" tabindex="-1">
      <HomePage v-if="!path" />
      <ListPage v-else-if="path === 'pneus' || path === 'coffres'" :kind="path" :params="params" />
      <CartPage v-else-if="path === 'panier'" />
      <BookingPage v-else-if="path === 'rendez-vous'" />
      <ProductPage v-else-if="product" :product="product" />
      <EmptyState
        v-else
        title="Cette page n'existe pas"
        description="Le lien est peut-être ancien."
      >
        <template #actions><Button label="Retour à l'accueil" href="#/boutique" /></template>
      </EmptyState>
    </main>

    <footer class="bottom">
      <ul>
        <li v-for="item in trust" :key="item.text"><component :is="item.icon" />{{ item.text }}</li>
      </ul>
      <p class="muted">
        Démonstration du design system Roadtrip. Rien ne se vend ici ; les coffres de toit sont des
        exemples.
      </p>
    </footer>

    <Drawer v-model:open="burger" title="Rayons" side="auto">
      <ul class="menu">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href">{{ link.label }}</a>
        </li>
      </ul>
    </Drawer>
    <Drawer
      :open="!!added"
      title="C'est dans le panier"
      side="auto"
      @update:open="added = undefined"
    >
      <div v-if="added" class="added">
        <Shot :product="added" class="shot--lit" />
        <h3>{{ added.brand }} {{ added.title }}</h3>
        <p class="muted">{{ added.description }}</p>
        <Price size="lg" :amount="total" :label="`pour ${count} articles`" />
      </div>
      <template #footer>
        <div class="added__actions">
          <Button size="lg" label="Voir le panier" href="#/boutique/panier" />
          <Button size="lg" variant="secondary" label="Continuer" @click="added = undefined" />
        </div>
      </template>
    </Drawer>
  </div>
</template>
