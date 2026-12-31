<script setup lang="ts">
import {
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldRoot,
} from "reka-ui"

withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg"
    modelValue?: number
    disabled?: boolean
    min?: number
    max?: number
    ariaLabel?: string
  }>(),
  { size: "md", modelValue: 1, disabled: false, min: 1, max: undefined, ariaLabel: "Quantité" },
)
defineEmits<{ "update:modelValue": [value: number] }>()
</script>

<template>
  <NumberFieldRoot
    :model-value="modelValue"
    class="rt-counter"
    :class="`rt-counter--${size}`"
    :disabled="disabled"
    :min="min"
    :max="max"
    locale="fr-FR"
    @update:model-value="$emit('update:modelValue', $event ?? min)"
  >
    <NumberFieldDecrement class="rt-counter__button" aria-label="Retirer un">
      <svg class="rt-counter__icon" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10" />
      </svg>
    </NumberFieldDecrement>
    <NumberFieldInput class="rt-counter__input" :aria-label="ariaLabel" />
    <NumberFieldIncrement class="rt-counter__button" aria-label="Ajouter un">
      <svg class="rt-counter__icon" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10M8 3v10" />
      </svg>
    </NumberFieldIncrement>
  </NumberFieldRoot>
</template>
