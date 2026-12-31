<script setup lang="ts">
import { ref } from "vue"
import { Button, Checkbox } from "@plopaton42/waypoint-vue"

const reminder = ref(true)
const confirmed = ref(false)
</script>

<template>
  <main class="page">
    <h1 class="title">Votre rendez-vous</h1>
    <Checkbox v-model="reminder" label="Me rappeler la veille" />
    <Button label="Confirmer" @click="confirmed = true" />
    <p v-if="confirmed" role="status">Rendez-vous confirmé.</p>
  </main>
</template>

<style scoped>
.page {
  display: grid;
  justify-items: start;
  gap: var(--rt-dimension-gap-16);
  padding: var(--rt-dimension-padding-y-24) var(--rt-dimension-padding-x-24);
  color: var(--rt-color-scene-default-on-surface);
  font: var(--rt-text-body-400-body-medium);
}

.title {
  margin: 0;
  font: var(--rt-text-fluid-heading-sm-700-heading-04);
}
</style>
