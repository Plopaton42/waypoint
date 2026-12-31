<script setup lang="ts">
// La plaque : la signature de la fiche. Dans une liste, l'immatriculation reste un simple texte.
defineProps<{ value: string }>()
</script>

<template>
  <span class="ws-plate ws-plate--lg"
    ><span class="ws-plate__band" aria-hidden="true" />{{ value }}</span
  >
</template>
