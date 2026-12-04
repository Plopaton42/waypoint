<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import {
  Activity,
  Bell,
  CalendarDays,
  CalendarPlus,
  Car,
  ChevronRight,
  CircleDot,
  FileText,
  Gauge,
  House,
  MapPin,
  ShieldCheck,
  UserRound,
  Wrench,
} from "../../apps/docs/src/ui/scene-icons"
import { computed, ref } from "vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import PageHeader from "../page-header/PageHeader.vue"
import Button from "../button/Button.vue"
import DayStrip from "../day-strip/DayStrip.vue"
import Switch from "../switch/Switch.vue"
import TabBar from "../tab-bar/TabBar.vue"
import Tag from "../tag/Tag.vue"
import BottomNav from "./BottomNav.vue"

defineProps<{ bound: Record<string, unknown> }>()

// La barre change vraiment d'écran : chaque destination a sa page, bâtie avec les composants du
// design system.
const screens = [
  {
    value: "accueil",
    label: "Accueil",
    icon: House,
    title: "Bonjour, Camille",
    subtitle: "Votre Peugeot 208 est à jour.",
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
    subtitle: "Factures, devis et entretiens.",
  },
  {
    value: "profil",
    label: "Profil",
    icon: UserRound,
    title: "Votre profil",
    subtitle: "Vos véhicules et vos préférences.",
  },
]
const current = ref("agenda")
const screen = computed(() => screens.find((item) => item.value === current.value) ?? screens[0]!)

// Accueil
const shortcuts = [
  { label: "Rendez-vous", icon: CalendarPlus },
  { label: "Devis", icon: FileText },
  { label: "Pneus", icon: CircleDot },
]

// Agenda
type Visit = { time: string; title: string; place: string; status: "confirmed" | "pending" }
const visits: Record<string, Visit[]> = {
  "2026-12-07": [
    {
      time: "09:30",
      title: "Révision constructeur",
      place: "Norauto Lille-Englos",
      status: "confirmed",
    },
  ],
  "2026-12-08": [],
  "2026-12-09": [
    { time: "14:00", title: "Montage de 4 pneus", place: "Norauto Lomme", status: "confirmed" },
    { time: "16:30", title: "Géométrie", place: "Norauto Lomme", status: "pending" },
  ],
  "2026-12-10": [],
  "2026-12-11": [],
}
const days = Object.entries(visits).map(([date, list]) => ({ date, badge: list.length }))
const day = ref("2026-12-09")
const dayVisits = computed(() => visits[day.value] ?? [])

// Activité
const kinds = [
  { value: "factures", label: "Factures", badge: 1 },
  { value: "devis", label: "Devis" },
  { value: "entretiens", label: "Entretiens" },
]
const kind = ref("factures")
type Line = {
  title: string
  meta: string
  amount?: string
  tag: string
  intent: "success" | "warning" | "info" | "default"
}
const lines: Record<string, Line[]> = {
  factures: [
    {
      title: "Montage de 4 pneus",
      meta: "2 déc. 2026",
      amount: "412,00 €",
      tag: "À régler",
      intent: "warning",
    },
    {
      title: "Vidange et filtres",
      meta: "14 oct. 2026",
      amount: "89,90 €",
      tag: "Payée",
      intent: "success",
    },
    {
      title: "Plaquettes avant",
      meta: "3 juin 2026",
      amount: "129,00 €",
      tag: "Payée",
      intent: "success",
    },
  ],
  devis: [
    {
      title: "Distribution",
      meta: "Valable jusqu'au 20 déc.",
      amount: "640,00 €",
      tag: "En attente",
      intent: "info",
    },
    {
      title: "Climatisation",
      meta: "Expiré le 1er nov.",
      amount: "79,00 €",
      tag: "Expiré",
      intent: "default",
    },
  ],
  entretiens: [
    {
      title: "Révision constructeur",
      meta: "48 200 km · 14 oct. 2026",
      tag: "Fait",
      intent: "success",
    },
    {
      title: "Contrôle technique",
      meta: "À passer avant mars 2027",
      tag: "À prévoir",
      intent: "warning",
    },
  ],
}

// Profil
const sms = ref(true)
const offers = ref(false)
</script>

<template>
  <MobileFrame
    :solid-header="current === 'agenda' || current === 'activite'"
    :title="screen.title"
    :subtitle="screen.subtitle"
  >
    <!-- Une destination de la barre est une racine : pas de barre d'application, la BottomNav dit
         déjà où l'on est. Le titre de l'écran porte l'action secondaire. -->
    <template #appbar><span hidden /></template>
    <template #header>
      <PageHeader :title="screen.title" :subtitle="screen.subtitle" :level="2">
        <template #actions>
          <Button variant="ghost" icon-only :leading-icon="Bell" label="Notifications" />
        </template>
      </PageHeader>
    </template>

    <template v-if="current === 'agenda' || current === 'activite'" #default>
      <DayStrip
        v-if="current === 'agenda'"
        v-model="day"
        fill
        show-badge
        :show-sublabel="false"
        format="day/month"
        numeric
        start="2026-12-07"
        today="2026-12-07"
        :items="days"
        aria-label="Jour"
      />
      <TabBar v-else v-model="kind" fill show-badge :items="kinds" aria-label="Type de document" />
    </template>

    <template #content>
      <Transition name="app-page" mode="out-in">
        <!-- Accueil : le prochain rendez-vous, le véhicule, les raccourcis. -->
        <div v-if="current === 'accueil'" key="accueil" class="app-page">
          <section class="app-card">
            <div class="app-card__top">
              <span class="rt-text-overline-overline app-muted">Prochain rendez-vous</span>
              <Tag intent="success" label="Confirmé" />
            </div>
            <div class="app-row">
              <span class="app-date" aria-hidden="true">
                <strong class="rt-text-body-700-body-large">9</strong>
                <span class="rt-text-caption-500-caption-medium">déc.</span>
              </span>
              <div class="app-row__text">
                <strong class="rt-text-body-700-body-medium">Montage de 4 pneus</strong>
                <span class="rt-text-body-400-body-small app-muted"
                  >Mercredi 9 décembre, 14:00</span
                >
                <span class="rt-text-caption-400-caption-medium app-meta app-muted">
                  <MapPin aria-hidden="true" />Norauto Lomme
                </span>
              </div>
            </div>
            <div class="app-actions">
              <Button variant="outlined" size="sm" label="Déplacer" />
              <Button size="sm" label="Voir le détail" :trailing-icon="ChevronRight" />
            </div>
          </section>
          <section class="app-card">
            <div class="app-row">
              <span class="app-icon"><Car aria-hidden="true" /></span>
              <div class="app-row__text">
                <strong class="rt-text-body-700-body-small">Peugeot 208</strong>
                <span class="rt-text-caption-400-caption-medium app-muted">AB-123-CD</span>
              </div>
              <Tag intent="info" variant="outlined" label="À jour" />
            </div>
            <dl class="app-stats">
              <div>
                <dt class="rt-text-caption-400-caption-medium app-muted">
                  <Gauge aria-hidden="true" />Kilométrage
                </dt>
                <dd class="rt-text-body-700-body-small">48 200 km</dd>
              </div>
              <div>
                <dt class="rt-text-caption-400-caption-medium app-muted">
                  <ShieldCheck aria-hidden="true" />Contrôle technique
                </dt>
                <dd class="rt-text-body-700-body-small">Mars 2027</dd>
              </div>
            </dl>
          </section>
          <div class="app-shortcuts">
            <button v-for="item in shortcuts" :key="item.label" type="button" class="app-shortcut">
              <span class="app-icon"><component :is="item.icon" aria-hidden="true" /></span>
              <span class="rt-text-caption-500-caption-medium">{{ item.label }}</span>
            </button>
          </div>
        </div>

        <!-- Agenda : les rendez-vous du jour choisi dans la bande des jours. -->
        <div v-else-if="current === 'agenda'" :key="`agenda-${day}`" class="app-page">
          <div class="app-section">
            <strong class="rt-text-body-700-body-small">Ce jour-là</strong>
            <span class="rt-text-caption-400-caption-medium app-muted">
              {{ dayVisits.length }} rendez-vous
            </span>
          </div>
          <article v-for="visit in dayVisits" :key="visit.time" class="app-card app-card--row">
            <span class="rt-text-body-700-body-small app-time">{{ visit.time }}</span>
            <div class="app-row__text">
              <strong class="rt-text-body-700-body-small">{{ visit.title }}</strong>
              <span class="rt-text-caption-400-caption-medium app-muted">{{ visit.place }}</span>
            </div>
            <Tag
              :intent="visit.status === 'confirmed' ? 'success' : 'warning'"
              :label="visit.status === 'confirmed' ? 'Confirmé' : 'En attente'"
            />
          </article>
          <div v-if="dayVisits.length === 0" class="app-empty">
            <span class="app-icon"><Wrench aria-hidden="true" /></span>
            <strong class="rt-text-body-700-body-small">Rien de prévu ce jour-là</strong>
            <span class="rt-text-caption-400-caption-medium app-muted">
              Un créneau se réserve en deux minutes.
            </span>
            <Button variant="outlined" size="sm" label="Prendre rendez-vous" />
          </div>
        </div>

        <!-- Activité : factures, devis et entretiens, par onglet. -->
        <div v-else-if="current === 'activite'" :key="`activite-${kind}`" class="app-page">
          <article v-for="line in lines[kind]" :key="line.title" class="app-card app-card--row">
            <div class="app-row__text">
              <strong class="rt-text-body-700-body-small">{{ line.title }}</strong>
              <span class="rt-text-caption-400-caption-medium app-muted">{{ line.meta }}</span>
            </div>
            <div class="app-amount">
              <strong v-if="line.amount" class="rt-text-body-700-body-small">{{
                line.amount
              }}</strong>
              <Tag :intent="line.intent" :label="line.tag" />
            </div>
          </article>
        </div>

        <!-- Profil : l'identité, les véhicules, les préférences. -->
        <div v-else key="profil" class="app-page">
          <section class="app-card app-card--row">
            <span class="app-avatar rt-text-body-700-body-small" aria-hidden="true">CM</span>
            <div class="app-row__text">
              <strong class="rt-text-body-700-body-small">Camille Martin</strong>
              <span class="rt-text-caption-400-caption-medium app-muted">
                camille.martin@exemple.fr
              </span>
            </div>
            <Button variant="ghost" size="sm" label="Modifier" />
          </section>
          <section class="app-card">
            <strong class="rt-text-body-700-body-small">Préférences</strong>
            <Switch v-model="sms" fill label-position="start" label="Rappels par SMS" />
            <Switch v-model="offers" fill label-position="start" label="Offres par e-mail" />
          </section>
          <section class="app-card app-card--row">
            <span class="app-icon"><Car aria-hidden="true" /></span>
            <div class="app-row__text">
              <strong class="rt-text-body-700-body-small">Peugeot 208</strong>
              <span class="rt-text-caption-400-caption-medium app-muted">
                AB-123-CD · véhicule principal
              </span>
            </div>
            <ChevronRight class="app-chevron" aria-hidden="true" />
          </section>
        </div>
      </Transition>
    </template>

    <template #nav>
      <BottomNav v-bind="bound" v-model="current" :items="screens" />
    </template>
  </MobileFrame>
</template>
