<script setup lang="ts">
import { PopoverArrow, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from "reka-ui"

// Le positionnement se calcule en JavaScript : il lui faut des nombres, en pixels.
// POINTER reprend popover/[control]/(pointer)/size/md, GAP l'écart avec le déclencheur.
const POINTER = 8
const GAP = 4

defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<{
    side?: "top" | "right" | "bottom" | "left"
    align?: "start" | "center" | "end"
    open?: boolean
    ariaLabel?: string
  }>(),
  { side: "bottom", align: "center", open: undefined },
)
const emit = defineEmits<{ "update:open": [value: boolean] }>()
</script>

<template>
  <PopoverRoot :open="open" @update:open="emit('update:open', $event)">
    <PopoverTrigger as-child><slot /></PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        class="rt-popover"
        :side="side"
        :align="align"
        :side-offset="POINTER + GAP"
        :arrow-padding="POINTER"
        :aria-label="ariaLabel"
        v-bind="$attrs"
      >
        <slot name="content" />
        <PopoverArrow as-child :width="POINTER * 2" :height="POINTER">
          <span class="rt-popover__pointer" />
        </PopoverArrow>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
