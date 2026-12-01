<script setup lang="ts">
import { provide } from "vue"

// Hors du playground, une bulle (tooltip, popover) se rend sur place, sans portail : elle reste
// dans sa cellule de grille ou sa miniature.
provide("rt:overlay-inline", true)
</script>

<template><slot /></template>
