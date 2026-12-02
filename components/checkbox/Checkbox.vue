<script setup lang="ts">
import { CheckboxIndicator, CheckboxRoot } from "reka-ui"
import { computed, h, useId, type FunctionalComponent } from "vue"

const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg"
    modelValue?: boolean
    indeterminate?: boolean
    disabled?: boolean
    invalid?: boolean
    labelPosition?: "start" | "end"
    contained?: boolean
    decorative?: boolean
    required?: boolean
    label?: string
    description?: string
    errorMessage?: string
    ariaLabel?: string
  }>(),
  {
    size: "md",
    modelValue: false,
    indeterminate: false,
    disabled: false,
    invalid: false,
    labelPosition: "end",
    contained: false,
    decorative: false,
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
      h("path", { d }),
    )
  return Icon
}
const Check = icon("M20 6 9 17l-5-5")
const Dash = icon("M5 12h14")

// En mode `decorative`, le composant ne rend que le dessin de la case, sans rôle ni clavier : le
// parent porte la sémantique. Trois états : coché, non coché, et « en partie » quand la case résume des choix mêlés.
const state = computed(() =>
  props.indeterminate ? "indeterminate" : props.modelValue ? "checked" : "unchecked",
)
const classes = computed(() => [
  `rt-checkbox--${props.size}`,
  {
    "rt-checkbox--start": props.labelPosition === "start",
    "rt-checkbox--contained": props.contained,
    "rt-checkbox--invalid": props.invalid,
    "rt-checkbox--disabled": props.disabled,
  },
])
const id = useId()
const described = computed(
  () =>
    [
      props.description ? `${id}-description` : "",
      props.invalid && props.errorMessage ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ") || undefined,
)
</script>

<template>
  <span
    v-if="decorative"
    class="rt-checkbox rt-checkbox--decorative"
    :class="classes"
    aria-hidden="true"
  >
    <span
      class="rt-checkbox__control"
      :data-state="state"
      :data-disabled="disabled ? '' : undefined"
    >
      <span v-if="state !== 'unchecked'" class="rt-checkbox__mark">
        <Dash v-if="indeterminate" /><Check v-else />
      </span>
    </span>
  </span>
  <label v-else class="rt-checkbox" :class="classes">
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
    <span v-if="label" class="rt-checkbox__text">
      <span class="rt-checkbox__label">{{ label }}</span>
      <span v-if="description" :id="`${id}-description`" class="rt-checkbox__description">{{
        description
      }}</span>
      <span v-if="invalid && errorMessage" :id="`${id}-error`" class="rt-checkbox__error">{{
        errorMessage
      }}</span>
    </span>
  </label>
</template>
