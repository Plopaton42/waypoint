<script setup lang="ts">
// Un rond qui se remplit : l'avancement se lit sans lire le mot.
import { computed } from "vue"
import type { Status } from "./data"

const props = defineProps<{ status: Status; progress?: number }>()
const turn = 2 * Math.PI * 3
const arc = computed(() => (props.progress ?? 0) * turn)
</script>

<template>
  <svg class="ws-mark" :class="`ws-mark--${status}`" viewBox="0 0 16 16" aria-hidden="true">
    <template v-if="status === 'termine'">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path d="m5 8.2 2.1 2.1L11 6.2" stroke="#fff" stroke-width="1.6" fill="none" />
    </template>
    <template v-else-if="status === 'bloque'">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path d="M6.2 5.5v5M9.8 5.5v5" stroke="#fff" stroke-width="1.6" fill="none" />
    </template>
    <template v-else>
      <circle
        cx="8"
        cy="8"
        r="6.2"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        :stroke-dasharray="status === 'prevu' ? '2.2 1.7' : undefined"
      />
      <circle v-if="status === 'arrive'" cx="8" cy="8" r="2.4" fill="currentColor" />
      <circle
        v-if="status === 'en-cours'"
        cx="8"
        cy="8"
        r="3"
        fill="none"
        stroke="currentColor"
        stroke-width="4"
        transform="rotate(-90 8 8)"
        :stroke-dasharray="`${arc} ${turn}`"
      />
    </template>
  </svg>
</template>
