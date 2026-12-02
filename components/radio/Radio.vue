<script setup lang="ts">
import { computed, useId } from "vue"

export interface RadioItem {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg"
    modelValue?: string
    disabled?: boolean
    invalid?: boolean
    labelPosition?: "start" | "end"
    contained?: boolean
    decorative?: boolean
    items?: RadioItem[]
    ariaLabel?: string
  }>(),
  {
    size: "md",
    modelValue: undefined,
    disabled: false,
    invalid: false,
    labelPosition: "end",
    contained: false,
    decorative: false,
    items: () => [],
    ariaLabel: "Choix",
  },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()

// Le groupe s'appuie sur des boutons radio natifs, liés par un même `name` : le navigateur donne
// l'arrêt de tabulation unique et les flèches. Le contrôle dessiné suit l'état du bouton natif.
const name = useId()

// En mode `decorative`, le composant ne rend que le dessin d'un bouton radio, sans rôle ni clavier,
// coché quand `modelValue` est renseigné : le parent porte la sémantique.
const classes = computed(() => [
  `rt-radio--${props.size}`,
  {
    "rt-radio--start": props.labelPosition === "start",
    "rt-radio--contained": props.contained,
    "rt-radio--invalid": props.invalid,
  },
])
</script>

<template>
  <span v-if="decorative" class="rt-radio rt-radio--decorative" :class="classes" aria-hidden="true">
    <span
      class="rt-radio__control"
      :data-state="modelValue ? 'checked' : 'unchecked'"
      :data-disabled="disabled ? '' : undefined"
    >
      <span v-if="modelValue" class="rt-radio__dot" />
    </span>
  </span>
  <div
    v-else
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
      <span class="rt-radio__text">
        <span class="rt-radio__label">{{ item.label }}</span>
        <span v-if="item.description" class="rt-radio__description">{{ item.description }}</span>
      </span>
    </label>
  </div>
</template>
