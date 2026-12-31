<script setup lang="ts">
import {
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldRoot,
} from "reka-ui"

const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg"
    modelValue?: number
    disabled?: boolean
    min?: number
    max?: number
    ariaLabel?: string
    decrementLabel?: string
    incrementLabel?: string
    locale?: string
  }>(),
  {
    size: "md",
    modelValue: 1,
    disabled: false,
    min: 1,
    max: undefined,
    ariaLabel: "Quantité",
    decrementLabel: "Retirer un",
    incrementLabel: "Ajouter un",
    locale: "fr-FR",
  },
)
const emit = defineEmits<{ "update:modelValue": [value: number] }>()

// Reka n'écoute que le pointeur. Une aide technique qui active le bouton n'envoie qu'un clic :
// il compte seulement quand aucun appui ne l'a précédé.
let pressed = false
function press() {
  pressed = true
}
function step(delta: number) {
  if (!pressed) {
    const next = Math.min(Math.max(props.modelValue + delta, props.min), props.max ?? Infinity)
    if (next !== props.modelValue) emit("update:modelValue", next)
  }
  pressed = false
}
</script>

<template>
  <NumberFieldRoot
    :model-value="modelValue"
    class="rt-counter"
    :class="`rt-counter--${size}`"
    :disabled="disabled"
    :min="min"
    :max="max"
    :locale="locale"
    @update:model-value="emit('update:modelValue', $event ?? min)"
  >
    <NumberFieldDecrement
      class="rt-counter__button"
      :aria-label="decrementLabel"
      @pointerdown="press"
      @click="step(-1)"
    >
      <svg class="rt-counter__icon" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10" />
      </svg>
    </NumberFieldDecrement>
    <!-- Reka annonce « Number field » en anglais : le rôle spinbutton suffit. -->
    <NumberFieldInput
      class="rt-counter__input"
      :aria-label="ariaLabel"
      :aria-roledescription="undefined"
    />
    <NumberFieldIncrement
      class="rt-counter__button"
      :aria-label="incrementLabel"
      @pointerdown="press"
      @click="step(1)"
    >
      <svg class="rt-counter__icon" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10M8 3v10" />
      </svg>
    </NumberFieldIncrement>
  </NumberFieldRoot>
</template>
