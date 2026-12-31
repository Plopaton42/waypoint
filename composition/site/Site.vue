<script setup lang="ts">
// Un site marchand en six pages, bâti avec les composants Waypoint. Il n'est pas livré : il sert à
// juger la direction visuelle dans son ensemble.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue"
import Badge from "../../components/badge/Badge.vue"
import Button from "../../components/button/Button.vue"
import Checkbox from "../../components/checkbox/Checkbox.vue"
import Drawer from "../../components/drawer/Drawer.vue"
import EmptyState from "../../components/empty-state/EmptyState.vue"
import Price from "../../components/price/Price.vue"
import TextField from "../../components/text-field/TextField.vue"
import { icon } from "../icons"
import BookingPage from "./BookingPage.vue"
import CartPage from "./CartPage.vue"
import HomePage from "./HomePage.vue"
import logo from "./img/norauto.webp"
import Lineup from "./Lineup.vue"
import ListPage from "./ListPage.vue"
import { euros, find } from "./products"
import ProductPage from "./ProductPage.vue"
import { query, shelfFor } from "./search"
import "./site.css"
import { added, cart, change, count, MAX, total } from "./store"

const read = () => window.location.hash.replace(/^#\/boutique\/?/, "")
const route = ref(read())
const main = ref<HTMLElement>()
/** L'onglet porte le nom de la page (WCAG 2.4.2). */
const initial = document.title
const name = () => {
  const title = path.value && main.value?.querySelector("h1")?.textContent?.trim()
  document.title = `${title || "Accueil"} · Démonstration Roadtrip`
}
let searching = false
const sync = async () => {
  if (!window.location.hash.startsWith("#/boutique")) return
  // Une recherche ne suit pas dans un autre rayon, sauf si c'est elle qui y mène.
  const before = path.value
  route.value = read()
  const shelfChanged = before !== path.value && ["pneus", "coffres"].includes(path.value)
  if (shelfChanged && !searching && !before.startsWith("produit/")) query.value = ""
  searching = false
  added.value = undefined
  burger.value = false
  await nextTick()
  window.scrollTo(0, 0)
  name()
  main.value?.focus({ preventScroll: true })
}
onMounted(() => {
  name()
  window.addEventListener("hashchange", sync)
})
onBeforeUnmount(() => {
  document.title = initial
  window.removeEventListener("hashchange", sync)
})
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
  { label: "Entretien", href: "#/boutique/entretien" },
  { label: "Freinage", href: "#/boutique/freinage" },
  { label: "Batteries", href: "#/boutique/batteries" },
  { label: "Coffres de toit", href: "#/boutique/coffres" },
]
const current = (href: string) => href.replace("#/boutique/", "") === path.value
const line = computed(() => cart.value.find((item) => item.product.id === added.value?.id))
const shelf = computed(() => links.find((link) => current(link.href))?.label)
const search = () => {
  const shelf = shelfFor(path.value)
  if (shelf === path.value) return
  searching = true
  window.location.hash = `#/boutique/${shelf}`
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
        <a href="#/boutique" class="top__logo"
          ><img :src="logo" alt="Norauto, accueil" width="360" height="100"
        /></a>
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
        :level="1"
        v-else
        :title="shelf ? `Le rayon ${shelf} reste à remplir` : `Cette page n'existe pas`"
        description="La démonstration s'arrête aux pneus et aux coffres de toit."
      >
        <template #actions><Button label="Voir les pneus" href="#/boutique/pneus" /></template>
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
          <a :href="link.href" @click="burger = false">{{ link.label }}</a>
        </li>
      </ul>
    </Drawer>
    <Drawer
      :open="!!added"
      title="C'est dans le panier"
      side="auto"
      @update:open="added = undefined"
    >
      <div v-if="line" class="added">
        <Lineup :product="line.product" :quantity="line.quantity" />
        <div class="added__line">
          <div>
            <h3>{{ line.product.brand }} {{ line.product.title }}</h3>
            <p class="muted">
              {{ line.quantity }} × {{ euros(line.product.price)
              }}<template v-if="line.quantity === MAX">, le maximum par commande</template>
            </p>
          </div>
          <Price :amount="line.quantity * line.product.price" />
        </div>
        <Checkbox
          variant="card"
          size="md"
          fill
          :model-value="line.fitted"
          :label="line.product.kind === 'pneus' ? 'Ajouter le montage' : 'Ajouter la pose'"
          :description="`${euros(line.product.fitting)} pièce, à Norauto Lomme`"
          @update:model-value="change(line.product.id, { fitted: $event })"
        />
        <p v-if="line.fitted" class="added__line">
          {{ line.product.kind === "pneus" ? "Montage" : "Pose" }}, {{ line.quantity }} ×
          {{ euros(line.product.fitting) }}
          <Price :amount="line.quantity * line.product.fitting" />
        </p>
      </div>
      <template #footer>
        <div class="added__actions">
          <p class="added__total">Total du panier, {{ count }} articles<Price :amount="total" /></p>
          <Button
            size="lg"
            label="Voir le panier"
            href="#/boutique/panier"
            @click="added = undefined"
          />
          <Button size="lg" variant="secondary" label="Continuer" @click="added = undefined" />
        </div>
      </template>
    </Drawer>
  </div>
</template>
