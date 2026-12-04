<script setup lang="ts">
// Tracés du curseur : coche quand le switch est activé, croix sinon.
const CHECK = "M5 12.5l5 5L19 7"
const CLOSE = "M6 6l12 12M18 6L6 18"

const props = withDefaults(
  defineProps<{
    size?: "xxs" | "xs" | "sm"
    modelValue?: boolean
    disabled?: boolean
    labelPosition?: "start" | "end"
    boldLabel?: boolean
    fill?: boolean
    label: string
    showLabel?: boolean
    showIcon?: boolean
  }>(),
  {
    size: "sm",
    modelValue: false,
    disabled: false,
    labelPosition: "end",
    boldLabel: false,
    fill: false,
    showLabel: true,
    showIcon: true,
  },
)
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>()
const toggle = () => emit("update:modelValue", !props.modelValue)
</script>

<template>
  <label
    class="rt-switch"
    :class="[
      `rt-switch--${size}`,
      `rt-switch--${labelPosition}`,
      { 'rt-switch--bold': boldLabel, 'rt-switch--fill': fill, 'rt-switch--disabled': disabled },
    ]"
  >
    <button
      type="button"
      role="switch"
      class="rt-switch__control"
      :aria-checked="modelValue"
      :aria-label="showLabel ? undefined : label"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="rt-switch__knob">
        <svg
          v-if="showIcon"
          class="rt-switch__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path :d="modelValue ? CHECK : CLOSE" />
        </svg>
      </span>
    </button>
    <span v-if="showLabel" class="rt-switch__label">{{ label }}</span>
  </label>
</template>
