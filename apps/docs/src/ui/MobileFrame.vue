<script setup lang="ts">
import { Activity, CalendarDays, House, UserRound } from "lucide-vue-next"
import { ref, watch } from "vue"
import AppBar from "../../../../components/app-bar/AppBar.vue"
import BottomNav from "../../../../components/bottom-nav/BottomNav.vue"
import PageHeader from "../../../../components/page-header/PageHeader.vue"

const tabs = [
  { value: "Accueil", label: "Accueil", icon: House },
  { value: "Agenda", label: "Agenda", icon: CalendarDays },
  { value: "Activité", label: "Activité", icon: Activity },
  { value: "Profil", label: "Profil", icon: UserRound },
]
// L'habillage d'un écran mobile, bâti sur les composants du design system : la barre d'application
// (AppBar), le titre de l'écran (PageHeader) et la navigation du bas (BottomNav). Les slots
// `appbar`, `header` et `nav` laissent une scène poser le sien ; `action` remplace l'avatar.
const props = withDefaults(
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
const tab = ref(props.activeTab)
watch(
  () => props.activeTab,
  (value) => (tab.value = value),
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
      <slot name="appbar">
        <AppBar :title="section" show-back>
          <template #actions>
            <slot name="action"
              ><span class="mobile-appbar__avatar" aria-hidden="true">CM</span></slot
            >
          </template>
        </AppBar>
      </slot>
      <slot name="header">
        <PageHeader :title="title" :subtitle="subtitle" :level="2" />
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
    <div class="mobile-nav">
      <slot name="nav">
        <BottomNav v-model="tab" :items="tabs" />
      </slot>
    </div>
    <span class="home-indicator" />
  </div>
</template>

<style>
/* En-tête plein blanc : titre + zone de navigation bord à bord, sans marge latérale. */
.mobile-context--solid .mobile-header {
  background: #fff;
}
.mobile-context--solid .mobile-navigator {
  padding: 0;
  background: #fff;
}
.mobile-context--solid .mobile-content {
  background: var(--canvas);
}
</style>
