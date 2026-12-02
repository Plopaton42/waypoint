<script setup lang="ts">
import { Activity, CalendarDays, ChevronLeft, House, UserRound } from "lucide-vue-next"

const tabs = [
  { label: "Accueil", icon: House },
  { label: "Agenda", icon: CalendarDays },
  { label: "Activité", icon: Activity },
  { label: "Profil", icon: UserRound },
]
// L'en-tête d'un écran : une barre d'application (retour, nom de la rubrique, action) puis le
// titre de l'écran. Le slot `action` remplace l'avatar par l'action propre à l'écran.
withDefaults(
  defineProps<{
    activeTab?: string
    solidHeader?: boolean
    section?: string
    title?: string
    subtitle?: string
  }>(),
  {
    activeTab: "Agenda",
    solidHeader: false,
    section: "Mon espace",
    title: "Bonjour, Camille",
    subtitle: "Voici votre programme de la journée.",
  },
)
</script>

<template>
  <div class="mobile-context" :class="{ 'mobile-context--solid': solidHeader }" data-rt-boundary>
    <div class="mobile-status">
      <span class="mobile-time">9:41</span>
      <span class="dynamic-island" />
      <div class="mobile-indicators">
        <span class="cellular"><i /><i /><i /><i /></span>
        <span class="wifi" />
        <span class="battery"><i /></span>
      </div>
    </div>
    <div class="mobile-header">
      <div class="mobile-appbar">
        <span class="mobile-appbar__back" aria-hidden="true"><ChevronLeft /></span>
        <span class="mobile-appbar__section">{{ section }}</span>
        <span class="mobile-appbar__action">
          <slot name="action"
            ><span class="mobile-appbar__avatar" aria-hidden="true">CM</span></slot
          >
        </span>
      </div>
      <div class="mobile-title">
        <strong>{{ title }}</strong>
        <p v-if="subtitle">{{ subtitle }}</p>
      </div>
    </div>
    <div v-if="$slots.default" class="mobile-navigator"><slot /></div>
    <div class="mobile-content">
      <slot name="content">
        <div class="mobile-section-title">
          <strong>Votre agenda</strong><span>3 événements</span>
        </div>
        <div
          v-for="[time, title] in [
            ['09:30', 'Point équipe produit'],
            ['11:00', 'Revue des maquettes'],
            ['14:30', 'Atelier planification'],
          ]"
          :key="time"
          class="agenda-row"
        >
          <span>{{ time }}</span>
          <div>
            <strong>{{ title }}</strong><small>Paris · 45 min</small>
          </div>
        </div>
      </slot>
    </div>
    <nav class="mobile-tabbar">
      <button
        v-for="tab in tabs"
        :key="tab.label"
        type="button"
        :class="{ 'is-active': tab.label === activeTab }"
        :aria-current="tab.label === activeTab ? 'page' : undefined"
      >
        <component :is="tab.icon" aria-hidden="true" />
        <small>{{ tab.label }}</small>
      </button>
    </nav>
    <span class="home-indicator" />
  </div>
</template>

<style>
/* En-tête plein blanc : titre + zone de navigation bord à bord, sans marge latérale. */
.mobile-context--solid .mobile-header {
  background: #fff;
  padding-bottom: 14px;
}
.mobile-context--solid .mobile-navigator {
  padding: 0;
  background: #fff;
}
.mobile-context--solid .mobile-content {
  background: var(--canvas);
}
</style>
