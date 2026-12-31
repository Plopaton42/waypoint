<script setup lang="ts">
withDefaults(defineProps<{ size?: "sm" | "md"; label: string }>(), { size: "sm" })
</script>

<template>
  <span class="rt-plate-number" :class="`rt-plate-number--${size}`">
    <span class="rt-plate-number__value"
      ><span class="rt-plate-number__spoken">Immatriculation </span>{{ label }}</span
    >
  </span>
</template>
