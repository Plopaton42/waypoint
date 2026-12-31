<script setup lang="ts">
// La plaque : c'est elle qu'on cherche des yeux sur le parking, donc elle identifie le véhicule partout.
defineProps<{ value: string; size?: "sm" | "md" | "lg" }>()
</script>

<template>
  <span class="ws-plate" :class="`ws-plate--${size ?? 'sm'}`">
    <span class="ws-plate__band" aria-hidden="true" />{{ value }}
  </span>
</template>
