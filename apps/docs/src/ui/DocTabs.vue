<script setup lang="ts">
// Petits onglets de documentation (soulignés, discrets).
defineProps<{ items: { id: string; label: string }[] }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="dtabs" role="tablist">
    <button
      v-for="i in items"
      :key="i.id"
      type="button"
      role="tab"
      :aria-selected="model === i.id"
      :class="{ 'is-current': model === i.id }"
      @click="model = i.id"
    >
      {{ i.label }}
    </button>
  </div>
</template>

<style>
.dtabs {
  display: flex;
  gap: 20px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--line);
}
.dtabs button {
  margin-bottom: -1px;
  padding: 8px 0;
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  font-size: 13px;
  color: var(--ink-muted);
}
.dtabs button:hover {
  color: var(--ink);
}
.dtabs button.is-current {
  border-bottom-color: var(--blue);
  color: var(--ink);
  font-weight: 600;
}
</style>
