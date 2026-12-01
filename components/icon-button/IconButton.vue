<script setup lang="ts">
import type { Component } from "vue"
import Button from "../button/Button.vue"

// Un Button sans libellé : mêmes variantes, mêmes états, même relief. Seul le retrait change,
// pour que le bouton reste carré autour de son icône.
withDefaults(
  defineProps<{
    intent?: "default" | "destructive" | "alternative"
    variant?: "primary" | "secondary" | "tertiary" | "outlined" | "ghost" | "inverted"
    size?: "sm" | "md" | "lg" | "xl" | "xxl"
    disabled?: boolean
    icon: Component
    type?: "button" | "submit" | "reset"
    href?: string
    ariaLabel: string
  }>(),
  { intent: "default", variant: "primary", size: "md", disabled: false, type: "button" },
)
</script>

<template>
  <Button
    class="rt-icon-button"
    :class="`rt-icon-button--${size}`"
    :intent="intent"
    :variant="variant"
    :size="size"
    :disabled="disabled"
    label=""
    :leading-icon="icon"
    :type="type"
    :href="href"
    :aria-label="ariaLabel"
  />
</template>
