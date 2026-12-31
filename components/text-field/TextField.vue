<script setup lang="ts">
import { computed, h, ref, useId, watch, type Component, type FunctionalComponent } from "vue"

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    size?: "md" | "lg"
    modelValue?: string
    disabled?: boolean
    readonly?: boolean
    invalid?: boolean
    required?: boolean
    label?: string
    description?: string
    errorMessage?: string
    placeholder?: string
    leadingIcon?: Component
    suffix?: string
    type?: "text" | "email" | "tel" | "password" | "search" | "url"
    ariaLabel?: string
    revealLabel?: string
  }>(),
  {
    size: "lg",
    disabled: false,
    readonly: false,
    invalid: false,
    required: false,
    modelValue: "",
    type: "text",
    revealLabel: "Afficher le mot de passe",
  },
)
const emit = defineEmits<{ "update:modelValue": [value: string] }>()

const EYE = "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"
const Eye: FunctionalComponent = () =>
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
    [
      h("path", { d: EYE }),
      h("circle", { cx: 12, cy: 12, r: 2.75 }),
      h("path", { d: "M4 4l16 16", pathLength: 1, class: "rt-text-field__slash" }),
    ],
  )

const id = useId()
const input = ref<HTMLInputElement>()
const revealed = ref(false)
const failing = computed(() => Boolean(props.invalid && props.errorMessage))
const described = computed(
  () =>
    [
      props.description ? `${id}-description` : "",
      props.suffix ? `${id}-suffix` : "",
      failing.value ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ") || undefined,
)
// Sans `v-model`, le champ garde sa valeur : un nouveau rendu ne l'efface pas.
const value = ref(props.modelValue)
watch(
  () => props.modelValue,
  (next) => (value.value = next),
)
const write = (event: Event) => {
  value.value = (event.target as HTMLInputElement).value
  emit("update:modelValue", value.value)
}
// Un appui sur l'icône ou l'unité vise le champ.
const aim = (event: MouseEvent) => {
  if (!(event.target as HTMLElement).closest("input, button")) {
    event.preventDefault()
    input.value?.focus()
  }
}
defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <div
    class="rt-text-field"
    :class="[
      `rt-text-field--${size}`,
      {
        'rt-text-field--invalid': invalid,
        'rt-text-field--disabled': disabled,
        'rt-text-field--readonly': readonly,
      },
    ]"
  >
    <label v-if="label" class="rt-text-field__label" :for="id">{{ label }}</label>
    <p v-if="description" :id="`${id}-description`" class="rt-text-field__description">
      {{ description }}
    </p>
    <div class="rt-text-field__control" @mousedown="aim">
      <component
        :is="leadingIcon"
        v-if="leadingIcon"
        class="rt-text-field__icon"
        aria-hidden="true"
      />
      <input
        v-bind="$attrs"
        :id="id"
        ref="input"
        class="rt-text-field__input"
        :type="type === 'password' && revealed ? 'text' : type"
        :value="value"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-label="label ? undefined : ariaLabel"
        :aria-invalid="invalid || undefined"
        :aria-describedby="described"
        @input="write"
      />
      <span v-if="suffix" :id="`${id}-suffix`" class="rt-text-field__suffix">{{ suffix }}</span>
      <button
        v-if="type === 'password'"
        type="button"
        class="rt-text-field__reveal"
        :class="{ 'rt-text-field__reveal--on': revealed }"
        :aria-label="revealLabel"
        :aria-pressed="revealed"
        :disabled="disabled"
        @click="revealed = !revealed"
      >
        <Eye />
      </button>
    </div>
    <!-- Présente dès le départ, vide : le message d'erreur s'annonce quand il arrive. -->
    <div class="rt-text-field__live" aria-live="polite">
      <Transition name="rt-text-field__motion">
        <div v-if="failing" class="rt-text-field__reveal-error">
          <p :id="`${id}-error`" class="rt-text-field__error">
            <span class="rt-text-field__error-text">{{ errorMessage }}</span>
          </p>
        </div>
      </Transition>
    </div>
  </div>
</template>
