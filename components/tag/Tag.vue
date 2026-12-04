<script setup lang="ts">
import type { Component } from "vue"

withDefaults(
  defineProps<{
    intent?: "default" | "info" | "success" | "warning" | "danger"
    variant?: "soft" | "outlined" | "solid" | "ghost"
    size?: "xs" | "sm" | "md"
    label: string
    leadingIcon?: Component
  }>(),
  { intent: "default", variant: "soft", size: "xs" },
)
</script>

<template>
  <span class="rt-tag" :class="[`rt-tag--${intent}`, `rt-tag--${variant}`, `rt-tag--${size}`]">
    <component :is="leadingIcon" v-if="leadingIcon" class="rt-tag__icon" aria-hidden="true" />
    {{ label }}
  </span>
</template>
