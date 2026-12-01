<script setup lang="ts">
import { inject } from "vue"
import {
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "reka-ui"

// Le positionnement se calcule en JavaScript : il lui faut des nombres, en pixels.
// POINTER reprend la taille du pointeur dans le CSS (--_pointer), GAP l'écart avec le déclencheur.
const POINTER = 8
const GAP = 4
// `side` nomme le côté de la bulle qui porte le pointeur, comme dans Figma : la bulle s'ouvre
// donc du côté opposé du déclencheur.
const OPPOSITE = { top: "bottom", right: "left", bottom: "top", left: "right" } as const

defineOptions({ inheritAttrs: false })
// La vitrine rend la bulle sur place, sans portail, pour la montrer dans une grille ou une miniature.
const inline = inject<boolean>("rt:overlay-inline", false)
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
  <TooltipProvider :delay-duration="delayDuration" :disabled="disabled">
    <TooltipRoot :open="open" @update:open="emit('update:open', $event)">
      <TooltipTrigger as-child><slot /></TooltipTrigger>
      <TooltipPortal :disabled="inline">
        <TooltipContent
          class="rt-tooltip"
          :side="OPPOSITE[side]"
          :position-strategy="inline ? 'absolute' : 'fixed'"
          :avoid-collisions="!inline"
          :align="align"
          :side-offset="POINTER + GAP"
          :arrow-padding="POINTER"
          v-bind="$attrs"
        >
          <slot name="content">{{ label }}</slot>
          <TooltipArrow as-child :width="POINTER * 2" :height="POINTER">
            <span class="rt-tooltip__pointer" />
          </TooltipArrow>
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
