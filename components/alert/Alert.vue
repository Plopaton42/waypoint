<script setup lang="ts">
// La zone d'annonce reste dans la page, vide ou pleine : c'est l'arrivée du contenu qui se lit.
import { computed, h, ref, watch, type Component, type FunctionalComponent } from "vue"

const props = withDefaults(
  defineProps<{
    intent?: "default" | "info" | "success" | "warning" | "danger"
    bordered?: boolean
    showClose?: boolean
    title?: string
    description?: string
    leadingIcon?: Component
    open?: boolean
    closeLabel?: string
  }>(),
  {
    intent: "default",
    bordered: true,
    showClose: false,
    open: undefined,
    closeLabel: "Fermer",
  },
)
const emit = defineEmits<{ "update:open": [value: boolean] }>()

const icon = (paths: string[]): FunctionalComponent => {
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
      paths.map((d) => h("path", { d, pathLength: 1 })),
    )
  return Icon
}
const CIRCLE = "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z"
const ICONS = {
  default: icon([CIRCLE, "M12 11.5v5", "M12 7.75v.01"]),
  info: icon([CIRCLE, "M12 11.5v5", "M12 7.75v.01"]),
  success: icon([CIRCLE, "m8 12.5 2.75 2.75L16 9.5"]),
  warning: icon(["M12 3.5 2.5 20h19L12 3.5Z", "M12 10v4.5", "M12 17.25v.01"]),
  danger: icon([CIRCLE, "M12 7.5v5", "M12 16.25v.01"]),
}
const Cross = icon(["M18 6 6 18", "m6 6 12 12"])
const symbol = computed(() => props.leadingIcon ?? ICONS[props.intent])

// Sans `v-model:open`, l'alerte gère sa fermeture seule.
const shown = ref(props.open ?? true)
watch(
  () => props.open,
  (value) => {
    if (value !== undefined) shown.value = value
  },
)
const close = () => {
  shown.value = false
  emit("update:open", false)
}
</script>

<template>
  <div class="rt-alert" :role="intent === 'danger' ? 'alert' : 'status'">
    <Transition name="rt-alert__motion">
      <div v-if="shown" class="rt-alert__reveal">
        <div class="rt-alert__clip">
          <div
            class="rt-alert__box"
            :class="[`rt-alert__box--${intent}`, { 'rt-alert__box--bordered': bordered }]"
          >
            <component :is="symbol" class="rt-alert__icon" aria-hidden="true" />
            <div class="rt-alert__content">
              <div class="rt-alert__text">
                <p v-if="title" class="rt-alert__title">{{ title }}</p>
                <p v-if="description" class="rt-alert__description">{{ description }}</p>
              </div>
              <div v-if="$slots.actions" class="rt-alert__actions"><slot name="actions" /></div>
            </div>
            <button
              v-if="showClose"
              type="button"
              class="rt-alert__close"
              :aria-label="closeLabel"
              @click="close"
            >
              <Cross />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
