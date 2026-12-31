<script setup lang="ts">
// Scène « En contexte » de la vitrine : le composant dans un écran réaliste, avec les props du
// playground. Ce fichier ne fait pas partie du composant livré.
import Button from "../button/Button.vue"
import MobileFrame from "../../apps/docs/src/ui/MobileFrame.vue"
import EmptyState from "./EmptyState.vue"

defineProps<{ bound: Record<string, unknown> }>()
</script>

<template>
  <MobileFrame section="Agenda" title="Jeudi 31 décembre" subtitle="Norauto Lomme">
    <template #content>
      <EmptyState v-bind="bound" :title="String(bound.title ?? '')">
        <!-- La journée telle qu'elle sera : des créneaux libres, et celui de demain qui arrive. -->
        <template #media>
          <svg class="empty-day" viewBox="0 0 240 96" fill="none" aria-hidden="true">
            <g v-for="(hour, i) in ['9&nbsp;h', '10&nbsp;h', '11&nbsp;h']" :key="hour">
              <text x="0" :y="19 + i * 36">{{ hour }}</text>
              <path :d="`M44 ${14 + i * 36}H240`" />
            </g>
            <rect x="52" y="55" width="180" height="26" rx="8" pathLength="24" />
            <path class="empty-day__plus" d="M142 62v12M136 68h12" />
          </svg>
        </template>
        <template #actions>
          <Button label="Ajouter un rendez-vous" />
          <Button variant="ghost" label="Voir demain" />
        </template>
      </EmptyState>
    </template>
  </MobileFrame>
</template>

<style>
.empty-day {
  width: 100%;
  max-width: 240px;
  overflow: visible;
  stroke: var(--rt-color-scene-default-border);
  stroke-linecap: round;
}
.empty-day text {
  fill: var(--rt-color-scene-default-on-surface);
  font-size: 14px;
  stroke: none;
}
.empty-day rect {
  fill: var(--rt-color-scene-default-surface);
  stroke: var(--rt-color-action-primary-surface);
  stroke-width: 2;
  stroke-dasharray: 0.5 0.5;
}
.empty-day .empty-day__plus {
  stroke: var(--rt-color-action-primary-surface);
  stroke-width: 2.5;
}
</style>
