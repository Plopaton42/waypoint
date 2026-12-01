<script setup lang="ts">
import { Activity, CalendarDays, House, UserRound } from "lucide-vue-next"

const tabs = [
  { label: "Accueil", icon: House },
  { label: "Agenda", icon: CalendarDays },
  { label: "Activité", icon: Activity },
  { label: "Profil", icon: UserRound },
]
withDefaults(defineProps<{ activeTab?: string; solidHeader?: boolean }>(), {
  activeTab: "Agenda",
  solidHeader: false,
})
</script>

<template>
  <div class="mobile-context" :class="{ 'mobile-context--solid': solidHeader }">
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
      <slot name="header">
        <span class="mobile-overline">MON ESPACE</span>
        <strong>Bonjour, Camille</strong>
        <p>Voici votre programme de la journée.</p>
      </slot>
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
