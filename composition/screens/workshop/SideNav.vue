<script setup lang="ts">
// La sidebar du fichier Figma `Roadtrip - Components` (page sidebar, nœud 18106:11912), relevée au
// pixel : logo, catégories, compte en bas, bouton pour la replier. À sortir en composant du design
// system une fois l'écran validé.
import { ref, type Component } from "vue"
import Badge from "../../../components/badge/Badge.vue"
import { icon } from "../../icons"
import { fileOf } from "./nav"
import "./sidenav.css"

withDefaults(defineProps<{ current?: "centre" | "planning" | "vehicule" }>(), { current: "centre" })
const hrefOf = (page: string) => (page === "vehicule" ? fileOf() : `#/atelier/${page}`)
const collapsed = ref(false)
const Chevron = icon("chevron-left")
const Help = icon("alert-question")
const Out = icon("log-out")
const groups: {
  label: string
  items: { label: string; icon: Component; page?: string; count?: number }[]
}[] = [
  {
    label: "Atelier",
    items: [
      { label: "Vue d'ensemble", icon: icon("navigation-dashboard"), page: "centre" },
      { label: "Planning", icon: icon("calendar-week"), page: "planning" },
      { label: "Véhicules", icon: icon("vehicule-car"), page: "vehicule" },
      { label: "Devis", icon: icon("file-edit"), count: 5 },
    ],
  },
  {
    label: "Centre",
    items: [
      { label: "Pièces et pneus", icon: icon("package") },
      { label: "Clients", icon: icon("people-duo") },
      { label: "Équipe", icon: icon("people-group") },
    ],
  },
]
</script>

<template>
  <aside class="sn" :class="{ 'sn--collapsed': collapsed }">
    <div class="sn__head">
      <svg viewBox="0 0 32 32" class="sn__logo" aria-hidden="true">
        <path d="M4 13 16 5l12 8v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
        <path class="sn__logo-cut" d="M12 28v-9a4 4 0 0 1 8 0v9Z" />
      </svg>
      <span class="sn__name">Villeneuve-d'Ascq</span>
      <button
        type="button"
        class="sn__toggle"
        :aria-expanded="!collapsed"
        :aria-label="collapsed ? 'Déplier le menu' : 'Replier le menu'"
        @click="collapsed = !collapsed"
      >
        <Chevron />
      </button>
    </div>
    <nav class="sn__nav" aria-label="Navigation principale">
      <div v-for="group in groups" :key="group.label" class="sn__group">
        <p class="sn__category">{{ group.label }}</p>
        <a
          v-for="item in group.items"
          :key="item.label"
          :href="hrefOf(item.page ?? current)"
          class="sn__item"
          :aria-current="item.page === current ? 'page' : undefined"
          :title="collapsed ? item.label : undefined"
        >
          <component :is="item.icon" /><span>{{ item.label }}</span>
          <Badge v-if="item.count" :count="item.count" intent="info" />
        </a>
      </div>
    </nav>
    <div class="sn__foot">
      <div class="sn__me">
        <span class="ce-who">MD</span>
        <span class="sn__who"><strong>Mélanie Dupuis</strong>Cheffe de centre</span>
      </div>
      <a :href="hrefOf(current)" class="sn__item"><Help /><span>Aide et support</span></a>
      <button type="button" class="sn__item sn__item--out"><Out /><span>Déconnexion</span></button>
    </div>
  </aside>
</template>
