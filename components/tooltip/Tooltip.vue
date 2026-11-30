<script setup lang="ts">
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
  { side: "top", align: "center", open: undefined, disabled: false, delayDuration: 300 },
)
const emit = defineEmits<{ "update:open": [value: boolean] }>()
</script>

<template>
  <TooltipProvider :delay-duration="delayDuration" :disabled="disabled">
    <TooltipRoot :open="open" @update:open="emit('update:open', $event)">
      <TooltipTrigger as-child><slot /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          class="rt-tooltip"
          :side="side"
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
