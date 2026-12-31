<script setup lang="ts">
// Une personne se reconnaît à sa teinte avant de se lire. Le nom est toujours écrit à côté.
import { techs } from "./data"
const props = defineProps<{ id: string }>()
const index = techs.findIndex((tech) => tech.id === props.id)
</script>

<template>
  <span class="ws-face" :data-hue="index" aria-hidden="true">{{ techs[index]?.initials }}</span>
</template>
