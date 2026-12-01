<script setup lang="ts">
import {
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "reka-ui"

// Le positionnement d'une bulle ancrée se calcule en JavaScript : il lui faut des nombres, en
// pixels. POINTER reprend la taille du pointeur dans le CSS (--_pointer), GAP l'écart avec le
// déclencheur.
const POINTER = 8
const GAP = 4
// `side` nomme le côté de la bulle qui porte le pointeur, comme dans Figma : une bulle ancrée
// s'ouvre donc du côté opposé de son déclencheur.
const OPPOSITE = { top: "bottom", right: "left", bottom: "top", left: "right" } as const

// Deux rendus : avec un slot `trigger`, la bulle s'ancre à lui (Reka UI) ; sans lui, elle est
// rendue seule, comme le composant Figma, et se place à la main.
defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<{
    side?: "top" | "right" | "bottom" | "left"
    align?: "start" | "center" | "end"
    open?: boolean
    disabled?: boolean
    label: string
    delayDuration?: number
  }>(),
  { side: "bottom", align: "center", open: undefined, disabled: false, delayDuration: 300 },
)
const emit = defineEmits<{ "update:open": [value: boolean] }>()
</script>

<template>
  <TooltipProvider v-if="$slots.trigger" :delay-duration="delayDuration" :disabled="disabled">
    <TooltipRoot :open="open" @update:open="emit('update:open', $event)">
      <TooltipTrigger as-child><slot name="trigger" /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          class="rt-tooltip"
          :side="OPPOSITE[side]"
          :align="align"
          :side-offset="POINTER + GAP"
          :arrow-padding="POINTER"
          v-bind="$attrs"
        >
          <slot>{{ label }}</slot>
          <TooltipArrow as-child :width="POINTER * 2" :height="POINTER">
            <span class="rt-tooltip__pointer" />
          </TooltipArrow>
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
  <div
    v-else
    class="rt-tooltip"
    :class="[`rt-tooltip--${side}`, `rt-tooltip--${align}`]"
    role="tooltip"
    v-bind="$attrs"
  >
    <slot>{{ label }}</slot>
    <span class="rt-tooltip__tip" aria-hidden="true" />
  </div>
</template>
