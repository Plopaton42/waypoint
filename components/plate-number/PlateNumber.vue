<script setup lang="ts">
withDefaults(defineProps<{ size?: "sm" | "md"; label: string; spokenLabel?: string }>(), {
  size: "sm",
  spokenLabel: "Immatriculation",
})
</script>

<template>
  <span class="rt-plate-number" :class="`rt-plate-number--${size}`">
    <span class="rt-plate-number__value"
      ><span class="rt-plate-number__spoken">{{ spokenLabel }}&nbsp;</span>{{ label }}</span
    >
  </span>
</template>
