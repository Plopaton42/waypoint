<script setup lang="ts">
// En-tête du site : recherche, compte, véhicule, panier, puis les rayons et leur menu déroulé.
import { onBeforeUnmount, onMounted, ref } from "vue"
import Badge from "../../../components/badge/Badge.vue"
import Button from "../../../components/button/Button.vue"
import Drawer from "../../../components/drawer/Drawer.vue"
import TextField from "../../../components/text-field/TextField.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { euros, menu } from "./data"

defineProps<{ count: number; total: number }>()
defineEmits<{ cart: [] }>()
const query = ref("")
const opened = ref<string>()
const burger = ref(false)
const Search = icon("search")
const Pin = icon("location-pin-garage-norauto")
const User = icon("people")
const Cart = icon("shopping-cart")
const Menu = icon("navigation-menu")
const Down = icon("chevron-down")
const Right = icon("chevron-right")

const bar = ref<HTMLElement>()
const away = (event: Event) => {
  if (!bar.value?.contains(event.target as Node)) opened.value = undefined
}
onMounted(() => document.addEventListener("pointerdown", away))
onBeforeUnmount(() => document.removeEventListener("pointerdown", away))
const leave = (event: FocusEvent) => {
  if (event.relatedTarget && !bar.value?.contains(event.relatedTarget as Node))
    opened.value = undefined
}
</script>

<template>
  <header class="site-header">
    <div class="site-top">
      <ul class="page-width">
        <li>Livraison et retours gratuits</li>
        <li>Paiement au retrait</li>
        <li>Plus de 400 centres</li>
        <li><a href="#" @click.prevent>Besoin d'aide ?</a></li>
      </ul>
    </div>
    <div class="site-main page-width">
      <Drawer v-model:open="burger" title="Menu" side="auto">
        <template #trigger>
          <button type="button" class="site-tool site-burger" aria-label="Menu"><Menu /></button>
        </template>
        <ul class="site-burger__list">
          <li v-for="entry in menu" :key="entry.label">
            <a href="#" @click.prevent="burger = false">{{ entry.label }}<Right /></a>
          </li>
        </ul>
      </Drawer>
      <a href="#" class="site-logo" aria-label="Norauto, accueil" @click.prevent>norauto</a>
      <form class="site-search" role="search" @submit.prevent>
        <TextField
          v-model="query"
          type="search"
          size="md"
          aria-label="Rechercher"
          placeholder="Un pneu, une pièce, un service…"
          :leading-icon="Search"
        />
      </form>
      <nav class="site-tools" aria-label="Mon espace">
        <a href="#" class="site-tool site-tool--store" @click.prevent>
          <Pin /><span><strong>Norauto Lomme</strong><small>Ouvert jusqu'à 19&nbsp;h</small></span>
        </a>
        <a href="#" class="site-tool site-tool--account" @click.prevent>
          <User /><span><strong>Se connecter</strong></span>
        </a>
        <button type="button" class="site-tool site-tool--cart" @click="$emit('cart')">
          <span class="site-cart" :class="{ 'site-cart--full': count }">
            <Cart />
            <Badge
              v-if="count"
              :key="count"
              :count="count"
              intent="info"
              variant="solid"
              size="sm"
            />
          </span>
          <span>
            <strong>Panier</strong>
            <small v-if="count"><RollingText :text="euros(total)" /></small>
          </span>
        </button>
      </nav>
    </div>
    <nav
      ref="bar"
      class="site-nav"
      aria-label="Rayons"
      @keydown.esc="opened = undefined"
      @focusout="leave"
    >
      <ul class="page-width">
        <li v-for="entry in menu" :key="entry.label">
          <button
            type="button"
            :aria-expanded="opened === entry.label"
            :aria-current="entry.label === 'Pneus' ? 'true' : undefined"
            @click="opened = opened === entry.label ? undefined : entry.label"
          >
            {{ entry.label }}<Down />
          </button>
          <Transition name="site-mega">
            <div v-if="opened === entry.label" class="site-mega">
              <div class="page-width">
                <ul v-for="(column, i) in entry.columns" :key="i">
                  <li v-for="link in column" :key="link">
                    <a href="#" @click.prevent="opened = undefined">{{ link }}</a>
                  </li>
                </ul>
                <div v-if="entry.label === 'Pneus'" class="site-mega__push">
                  <strong>Montage dès 10,95&nbsp;€</strong>
                  <p>Sur les pneus premier prix, équilibrage et valve compris.</p>
                  <Button
                    size="sm"
                    variant="outlined"
                    label="Voir l'offre"
                    @click="opened = undefined"
                  />
                </div>
              </div>
            </div>
          </Transition>
        </li>
      </ul>
    </nav>
  </header>
</template>
