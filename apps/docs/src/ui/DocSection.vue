<script setup lang="ts">
// Section de documentation : même habillage que les sections « variantes » (kicker + titre), avec une phrase d’intro facultative.
defineProps<{ id: string; kicker: string; title: string; lead?: string }>()
</script>

<template>
  <section :id="id" class="variants doc-section">
    <div class="section-heading">
      <div>
        <span class="section-kicker">{{ kicker }}</span>
        <h2>{{ title }}</h2>
      </div>
    </div>
    <p v-if="lead" class="doc-lead">{{ lead }}</p>
    <div class="doc-body"><slot /></div>
  </section>
</template>

<style>
.doc-lead {
  max-width: 760px;
  margin: 0;
  padding: 18px 24px 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--ink-muted);
}
.doc-body {
  padding: 20px 24px 24px;
}
</style>
