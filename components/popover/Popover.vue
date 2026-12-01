<script setup lang="ts">
import { inject } from "vue"
import { PopoverArrow, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from "reka-ui"

// Le positionnement se calcule en JavaScript : il lui faut des nombres, en pixels.
// POINTER reprend popover/[control]/(pointer)/size/md, GAP l'écart avec le déclencheur.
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
    ariaLabel?: string
  }>(),
  { side: "top", align: "center", open: undefined },
)
const emit = defineEmits<{ "update:open": [value: boolean] }>()
</script>

<template>
  <PopoverRoot :open="open" @update:open="emit('update:open', $event)">
    <PopoverTrigger as-child><slot /></PopoverTrigger>
    <PopoverPortal :disabled="inline">
      <PopoverContent
        class="rt-popover"
        :side="OPPOSITE[side]"
        :position-strategy="inline ? 'absolute' : 'fixed'"
        :avoid-collisions="!inline"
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
