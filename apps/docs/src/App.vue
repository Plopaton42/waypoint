<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue"
import ComponentPage from "./ComponentPage.vue"
import { entries, STATUS_LABEL } from "./registry"

const hash = ref(window.location.hash)
const onHash = () => (hash.value = window.location.hash)
onMounted(() => window.addEventListener("hashchange", onHash))
onUnmounted(() => window.removeEventListener("hashchange", onHash))

const current = computed(() => {
  const name = hash.value.match(/^#\/c\/([\w-]+)/)?.[1]
  return entries.find((entry) => entry.contract.name === name)
})
</script>

<template>
  <div class="docs">
    <aside class="docs-nav">
      <a class="docs-brand" href="#/">Roadtrip</a>
      <p class="docs-nav-title">Composants</p>
      <a
        v-for="entry in entries"
        :key="entry.contract.name"
        class="docs-nav-link"
        :class="{ 'is-current': entry === current }"
        :href="`#/c/${entry.contract.name}`"
      >
        {{ entry.contract.title }}
      </a>
    </aside>
    <main class="docs-main">
      <ComponentPage v-if="current" :key="current.contract.name" :entry="current" />
      <template v-else>
        <h1>Roadtrip</h1>
        <p class="docs-lead">
          Design system Norauto et Auto5. Chaque page est générée depuis le contrat du composant.
        </p>
        <div class="docs-cards">
          <a
            v-for="entry in entries"
            :key="entry.contract.name"
            class="docs-card"
            :href="`#/c/${entry.contract.name}`"
          >
            <strong>{{ entry.contract.title }}</strong>
            <span>{{ entry.contract.summary }}</span>
            <em class="docs-badge" :data-status="entry.contract.status">
              {{ STATUS_LABEL[entry.contract.status] }}
            </em>
          </a>
        </div>
      </template>
    </main>
  </div>
</template>
