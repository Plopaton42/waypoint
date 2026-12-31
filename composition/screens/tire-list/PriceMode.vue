<script setup lang="ts">
// Prix pour un, deux ou quatre pneus, avec ou sans montage : tous les prix de la page suivent.
import Switch from "../../../components/switch/Switch.vue"
import TabBar from "../../../components/tab-bar/TabBar.vue"

const pack = defineModel<string>("pack", { required: true })
const fitted = defineModel<boolean>("fitted", { required: true })
</script>

<template>
  <div class="price-mode">
    <span id="pack-label">Prix pour</span>
    <TabBar
      v-model="pack"
      variant="secondary"
      aria-label="Prix pour"
      :items="[
        { value: '1', label: '1 pneu' },
        { value: '2', label: '2 pneus' },
        { value: '4', label: '4 pneus' },
      ]"
    />
    <Switch v-model="fitted" size="xs" label="Montage compris" />
  </div>
</template>
