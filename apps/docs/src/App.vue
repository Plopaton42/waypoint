<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next"
import {
  computed,
  defineAsyncComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  type Component,
} from "vue"
import ComponentPage from "./ComponentPage.vue"
import Site from "../../../composition/site/Site.vue"
import IndexPage from "./IndexPage.vue"
import IconsPage from "./pages/IconsPage.vue"
import TokensPage from "./pages/TokensPage.vue"
import { entries } from "./registry"
import logo from "./ui/logo.svg"
import SearchBox from "./ui/SearchBox.vue"

const route = ref(window.location.hash.replace(/^#\//, ""))
const query = ref("")
const sync = () => {
  route.value = window.location.hash.replace(/^#\//, "")
  window.scrollTo(0, 0)
}
onMounted(() => window.addEventListener("hashchange", sync))
onBeforeUnmount(() => window.removeEventListener("hashchange", sync))
const current = computed(() => entries.find((entry) => entry.contract.name === route.value))
// Chargé à part : ses styles ne doivent pas atteindre le site.
const YellowShop = defineAsyncComponent(
  () => import("../../../composition/screens/tire-shop/YellowShop.vue"),
)
const shops: Record<string, Component> = {
  "pneus/jaune": YellowShop,
}
const shop = computed(() => (/^boutique(\/|$)/.test(route.value) ? Site : shops[route.value]))
const go = (id: string) => {
  query.value = ""
  window.location.hash = `#/${id}`
}
</script>

<template>
  <!-- #/boutique : le site en six pages. #/pneus/jaune : l'essai précédent. -->
  <component :is="shop" v-if="shop" />
  <div v-else class="dev-shell">
    <header class="dev-header">
      <div class="dev-header__inner">
        <a href="#/" class="dev-brand" aria-label="Roadtrip, bibliothèque de composants">
          <span class="dev-logo"><img :src="logo" alt="" /></span>
        </a>
        <a
          href="#/"
          class="dev-header__crumb dev-header__crumb--brand"
          :aria-current="current ? undefined : 'page'"
        >
          Roadtrip Librairies
        </a>
        <template v-if="current || route === 'tokens' || route === 'icons'">
          <ChevronRight class="dev-header__sep" aria-hidden="true" />
          <span class="dev-header__crumb is-current" aria-current="page">
            {{ current ? current.contract.title : route === "icons" ? "Icônes" : "Tokens" }}
          </span>
        </template>
        <SearchBox v-model:query="query" class="dev-header__search" @select="go" />
      </div>
    </header>
    <ComponentPage v-if="current" :key="current.contract.name" :entry="current" />
    <TokensPage v-else-if="route === 'tokens'" />
    <IconsPage v-else-if="route === 'icons'" />
    <IndexPage v-else :query="query" />
  </div>
</template>
