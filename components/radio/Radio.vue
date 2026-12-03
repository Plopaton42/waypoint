<script setup lang="ts">
import { computed, useId } from "vue"

export interface RadioItem {
  value: string
  label: string
  description?: string
  count?: number
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    variant?: "card" | "row" | "plain"
    size?: "sm" | "md" | "lg"
    modelValue?: string
    disabled?: boolean
    invalid?: boolean
    labelPosition?: "start" | "end"
    fill?: boolean
    items?: RadioItem[]
    ariaLabel?: string
  }>(),
  {
    variant: "card",
    size: "md",
    modelValue: undefined,
    disabled: false,
    invalid: false,
    labelPosition: "end",
    fill: false,
    items: () => [],
    ariaLabel: "Choix",
  },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()

// Le groupe s'appuie sur des boutons radio natifs, liés par un même `name` : le navigateur donne
// l'arrêt de tabulation unique et les flèches. Le contrôle dessiné suit l'état du bouton natif.
const name = useId()

const classes = computed(() => [
  `rt-radio--${props.variant}`,
  `rt-radio--${props.size}`,
  {
    "rt-radio--start": props.labelPosition === "start",
    "rt-radio--fill": props.fill,
    "rt-radio--invalid": props.invalid,
  },
])
</script>

<template>
  <div
    class="rt-radio"
    :class="classes"
    role="radiogroup"
    :aria-label="ariaLabel"
    :aria-invalid="invalid || undefined"
  >
    <label
      v-for="item in items"
      :key="item.value"
      class="rt-radio__item"
      :class="{ 'rt-radio--disabled': disabled || item.disabled }"
    >
      <span class="rt-radio__box">
        <input
          class="rt-radio__input"
          type="radio"
          :name="name"
          :checked="modelValue === item.value"
          :disabled="disabled || item.disabled"
          @change="emit('update:modelValue', item.value)"
        />
        <span
          class="rt-radio__control"
          :data-state="modelValue === item.value ? 'checked' : 'unchecked'"
          :data-disabled="disabled || item.disabled ? '' : undefined"
        >
          <span v-if="modelValue === item.value" class="rt-radio__dot" />
        </span>
      </span>
      <span class="rt-radio__body">
        <span class="rt-radio__text">
          <span class="rt-radio__label">{{ item.label }}</span>
          <span v-if="item.description" class="rt-radio__description">{{ item.description }}</span>
        </span>
        <span v-if="item.count !== undefined" class="rt-radio__count">{{ item.count }}</span>
      </span>
    </label>
  </div>
</template>
