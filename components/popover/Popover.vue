<script setup lang="ts">
import { PopoverArrow, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from "reka-ui"

// Le positionnement d'une bulle ancrée se calcule en JavaScript : il lui faut des nombres, en
// pixels. POINTER reprend popover/[control]/(pointer)/size/md, GAP l'écart avec le déclencheur.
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
    ariaLabel?: string
  }>(),
  { side: "top", align: "center", open: undefined },
)
const emit = defineEmits<{ "update:open": [value: boolean] }>()
</script>

<template>
  <PopoverRoot v-if="$slots.trigger" :open="open" @update:open="emit('update:open', $event)">
    <PopoverTrigger as-child><slot name="trigger" /></PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        class="rt-popover"
        :side="OPPOSITE[side]"
        :align="align"
        :side-offset="POINTER + GAP"
        :arrow-padding="POINTER * 2"
        :aria-label="ariaLabel"
        v-bind="$attrs"
      >
        <div class="rt-popover__content"><slot /></div>
        <PopoverArrow as-child :width="POINTER * 2" :height="POINTER">
          <span class="rt-popover__pointer" />
        </PopoverArrow>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
  <div
    v-else
    class="rt-popover"
    :class="[`rt-popover--${side}`, `rt-popover--${align}`]"
    :role="ariaLabel ? 'group' : undefined"
    :aria-label="ariaLabel"
    v-bind="$attrs"
  >
    <div class="rt-popover__content"><slot /></div>
    <span class="rt-popover__tip" aria-hidden="true" />
  </div>
</template>
