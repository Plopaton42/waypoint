<script setup lang="ts">
import type { Workshop } from "./useWorkshop"
defineProps<{ shop: Workshop }>()
</script>

<template>
  <div class="ws-toast-zone" role="status" aria-live="polite">
    <Transition name="ws-toast">
      <div v-if="shop.toast.value" class="ws-toast" :class="`ws-toast--${shop.toast.value.tone}`">
        <span>{{ shop.toast.value.text }}</span>
        <button v-if="shop.toast.value.undo" type="button" @click="shop.undo()">Annuler</button>
      </div>
    </Transition>
  </div>
</template>
