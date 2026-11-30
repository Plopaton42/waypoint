<script setup lang="ts">
import { computed, type Component } from "vue"

const props = withDefaults(
  defineProps<{
    intent?: "default" | "destructive" | "alternative"
    variant?: "primary" | "secondary" | "tertiary" | "outlined" | "ghost" | "inverted"
    size?: "sm" | "md" | "lg" | "xl" | "xxl"
    disabled?: boolean
    label: string
    leadingIcon?: Component
    trailingIcon?: Component
    type?: "button" | "submit" | "reset"
    href?: string
    ariaLabel?: string
  }>(),
  { intent: "default", variant: "primary", size: "md", disabled: false, type: "button" },
)

// Un lien désactivé n'existe pas en HTML : on rend alors un bouton natif désactivé.
const isLink = computed(() => Boolean(props.href) && !props.disabled)
</script>

<template>
  <component
    :is="isLink ? 'a' : 'button'"
    class="rt-button"
    :class="[`rt-button--${intent}`, `rt-button--${variant}`, `rt-button--${size}`]"
    :href="isLink ? href : undefined"
    :type="isLink ? undefined : type"
    :disabled="isLink ? undefined : disabled"
    :aria-label="ariaLabel"
  >
    <component :is="leadingIcon" v-if="leadingIcon" class="rt-button__icon" aria-hidden="true" />
    <span class="rt-button__label">{{ label }}</span>
    <component :is="trailingIcon" v-if="trailingIcon" class="rt-button__icon" aria-hidden="true" />
  </component>
</template>
