<script setup lang="ts">
import { CheckboxIndicator, CheckboxRoot } from "reka-ui"
import { computed, h, useId, type FunctionalComponent } from "vue"

const props = withDefaults(
  defineProps<{
    variant?: "card" | "row" | "plain"
    size?: "sm" | "md" | "lg"
    modelValue?: boolean
    indeterminate?: boolean
    disabled?: boolean
    invalid?: boolean
    labelPosition?: "start" | "end"
    fill?: boolean
    required?: boolean
    label?: string
    description?: string
    count?: number
    errorMessage?: string
    ariaLabel?: string
  }>(),
  {
    variant: "card",
    size: "md",
    modelValue: false,
    indeterminate: false,
    disabled: false,
    invalid: false,
    labelPosition: "end",
    fill: false,
    required: false,
  },
)
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>()

const icon = (d: string): FunctionalComponent => {
  const Icon: FunctionalComponent = () =>
    h(
      "svg",
      {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
      },
      h("path", { d, pathLength: 1 }),
    )
  return Icon
}
const Check = icon("M20 6 9 17l-5-5")
const Dash = icon("M5 12h14")

const classes = computed(() => [
  `rt-checkbox--${props.variant}`,
  `rt-checkbox--${props.size}`,
  {
    "rt-checkbox--start": props.labelPosition === "start",
    "rt-checkbox--fill": props.fill,
    "rt-checkbox--invalid": props.invalid,
    "rt-checkbox--disabled": props.disabled,
  },
])
const id = useId()
// La description et le message ne sont rendus qu'avec un libellé : sans lui, rien à citer.
const described = computed(
  () =>
    [
      props.label && props.description ? `${id}-description` : "",
      props.label && props.invalid && props.errorMessage ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ") || undefined,
)
</script>

<template>
  <label class="rt-checkbox" :class="classes">
    <CheckboxRoot
      class="rt-checkbox__control"
      :model-value="indeterminate ? 'indeterminate' : modelValue"
      :disabled="disabled"
      :required="required"
      :aria-label="label ? undefined : ariaLabel"
      :aria-invalid="invalid || undefined"
      :aria-describedby="described"
      @update:model-value="emit('update:modelValue', $event === true)"
    >
      <CheckboxIndicator class="rt-checkbox__mark">
        <Dash v-if="indeterminate" /><Check v-else />
      </CheckboxIndicator>
    </CheckboxRoot>
    <span v-if="label" class="rt-checkbox__body">
      <span class="rt-checkbox__text">
        <span class="rt-checkbox__label">{{ label }}</span>
        <span v-if="description" :id="`${id}-description`" class="rt-checkbox__description">{{
          description
        }}</span>
        <span v-if="invalid && errorMessage" :id="`${id}-error`" class="rt-checkbox__error">{{
          errorMessage
        }}</span>
      </span>
      <span v-if="count !== undefined" class="rt-checkbox__count">{{ count }}</span>
    </span>
  </label>
</template>
