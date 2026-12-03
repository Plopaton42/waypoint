<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import { Activity, CalendarDays, House, UserRound } from "../../apps/docs/src/ui/scene-icons"
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import BottomNav from "./BottomNav.vue"

defineProps<{ bound: Record<string, unknown> }>()
const screens = [
  {
    value: "accueil",
    label: "Accueil",
    icon: House,
    title: "Bonjour, Camille",
    subtitle: "Voici votre programme de la journée.",
  },
  {
    value: "agenda",
    label: "Agenda",
    icon: CalendarDays,
    badge: 3,
    title: "Votre agenda",
    subtitle: "Trois rendez-vous cette semaine.",
  },
  {
    value: "activite",
    label: "Activité",
    icon: Activity,
    title: "Votre activité",
    subtitle: "Entretiens, factures et devis.",
  },
  {
    value: "profil",
    label: "Profil",
    icon: UserRound,
    title: "Votre profil",
    subtitle: "Vos véhicules et vos coordonnées.",
  },
]
// La barre change vraiment d'écran : la barre du haut et le titre suivent la destination.
const current = ref("agenda")
const screen = computed(() => screens.find((item) => item.value === current.value) ?? screens[0]!)
</script>

<template>
  <MobileFrame :section="screen.label" :title="screen.title" :subtitle="screen.subtitle">
    <template #nav>
      <BottomNav v-bind="bound" v-model="current" :items="screens" />
    </template>
  </MobileFrame>
</template>
