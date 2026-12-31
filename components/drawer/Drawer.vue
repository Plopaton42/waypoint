<script setup lang="ts">
import {
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHandle,
  DrawerOverlay,
  DrawerPortal,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from "reka-ui"
import {
  computed,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  useSlots,
  watch,
  type FunctionalComponent,
} from "vue"

// Largeur à partir de laquelle un tiroir `auto` quitte le bas de l'écran pour le bord droit.
const WIDE = 768

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    side?: "auto" | "bottom" | "right"
    open?: boolean
    showHandle?: boolean
    showBack?: boolean
    showClose?: boolean
    title: string
    description?: string
    backLabel?: string
    closeLabel?: string
  }>(),
  {
    side: "auto",
    open: undefined,
    showHandle: true,
    showBack: false,
    showClose: true,
    backLabel: "Retour",
    closeLabel: "Fermer",
  },
)
const emit = defineEmits<{ "update:open": [value: boolean]; back: [] }>()

const icon = (paths: string[]): FunctionalComponent => {
  const Icon: FunctionalComponent = (attrs) =>
    h(
      "svg",
      {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
        ...attrs,
      },
      paths.map((d) => h("path", { d })),
    )
  return Icon
}
const Cross = icon(["M18 6 6 18", "m6 6 12 12"])
const Back = icon(["m15 18-6-6 6-6"])

// Ouverture, pilotable par `v-model:open`.
const shown = ref(props.open ?? false)
watch(
  () => props.open,
  (value) => {
    if (value !== undefined) shown.value = value
  },
)
// Un tiroir déjà ouvert quand il arrive dans la page ne prend pas le focus : personne ne l'a demandé.
const quiet = ref(shown.value)
const setOpen = (value: boolean) => {
  quiet.value = false
  shown.value = value
  emit("update:open", value)
}

// Ouvert sans déclencheur (`v-model:open`), le tiroir rend le focus à l'élément qui l'avait au moment
// de l'ouverture : Reka ne connaît que son déclencheur. Ce suivi passe avant le rendu du tiroir.
const slots = useSlots()
const asker = shallowRef<HTMLElement>()
watch(shown, (value) => {
  if (!value || slots.trigger) return
  const active = document.activeElement
  asker.value = active instanceof HTMLElement && active !== document.body ? active : undefined
})

// Le tiroir occupe la fenêtre, ou la zone qu'un parent borne avec `data-rt-boundary` (un cadre
// d'aperçu, une colonne) : il s'y attache et s'y mesure. Dans la fenêtre, il est modal : le reste
// de la page est inerte. Dans une zone bornée, seul le voile de la zone se pose, et la page autour
// reste utilisable. La zone se cherche une fois le composant dans la page.
const anchor = ref<HTMLElement>()
const boundary = ref<HTMLElement>()
const ready = ref(false)
const wide = ref(true)
const measure = () => {
  wide.value = (boundary.value?.clientWidth ?? window.innerWidth) >= WIDE
}
onMounted(() => {
  boundary.value = anchor.value?.closest<HTMLElement>("[data-rt-boundary]") ?? undefined
  measure()
  ready.value = true
  window.addEventListener("resize", measure)
})
onBeforeUnmount(() => window.removeEventListener("resize", measure))
// Le glissement qui ferme le tiroir capture le pointeur dès l'appui, sauf sur un bouton, un lien ou
// un champ. Un élément cliquable qui n'est pas l'un d'eux (un choix de liste, un onglet, une ligne
// de menu) perdrait son clic : sur lui, l'appui ne lance pas de glissement.
const CLICKABLE =
  '[role="option"],[role="menuitem"],[role="menuitemradio"],[role="menuitemcheckbox"],[role="tab"],[role="checkbox"],[role="radio"],[role="switch"],[role="link"],[role="treeitem"],[tabindex]:not([tabindex="-1"])'
// Dans une zone bornée, le tiroir n'est pas modal : un clic ailleurs dans la page ne le ferme pas,
// seul le voile de la zone le fait.
const outside = (event: Event) => {
  const target = (event as CustomEvent<{ originalEvent: Event }>).detail?.originalEvent?.target
  if (boundary.value && !(target instanceof Node && boundary.value.contains(target)))
    event.preventDefault()
}
const guard = (event: PointerEvent) => {
  if ((event.target as HTMLElement | null)?.closest(CLICKABLE)) event.stopPropagation()
}

// `auto` : en bas sur un écran étroit, à droite sur un écran large.
const placed = computed(() =>
  props.side === "auto" ? (wide.value ? "right" : "bottom") : props.side,
)
</script>

<template>
  <span ref="anchor" hidden />
  <DrawerRoot
    v-if="ready"
    :open="shown"
    :modal="!boundary"
    :swipe-direction="placed === 'bottom' ? 'down' : 'right'"
    @update:open="setOpen"
  >
    <DrawerTrigger v-if="$slots.trigger" as-child><slot name="trigger" /></DrawerTrigger>
    <DrawerPortal :to="boundary">
      <DrawerOverlay v-if="!boundary" class="rt-drawer__overlay" />
      <div
        v-else-if="shown"
        class="rt-drawer__overlay rt-drawer__overlay--contained"
        data-state="open"
        aria-hidden="true"
        @click="setOpen(false)"
      />
      <DrawerContent
        class="rt-drawer"
        :initial-focus="quiet ? false : undefined"
        :final-focus="asker"
        @interact-outside="outside"
        :class="[`rt-drawer--${placed}`, { 'rt-drawer--contained': boundary }]"
        v-bind="{ ...(description ? {} : { 'aria-describedby': undefined }), ...$attrs }"
      >
        <DrawerHandle v-if="showHandle && placed === 'bottom'" class="rt-drawer__handle" />
        <header class="rt-drawer__header">
          <button
            v-if="showBack"
            type="button"
            class="rt-drawer__action"
            :aria-label="backLabel"
            @click="emit('back')"
          >
            <Back />
          </button>
          <div class="rt-drawer__heading">
            <DrawerTitle class="rt-drawer__title">{{ title }}</DrawerTitle>
            <DrawerDescription v-if="description" class="rt-drawer__description">{{
              description
            }}</DrawerDescription>
          </div>
          <DrawerClose v-if="showClose" class="rt-drawer__action" :aria-label="closeLabel">
            <Cross />
          </DrawerClose>
        </header>
        <div class="rt-drawer__body" @pointerdown="guard"><slot /></div>
        <footer v-if="$slots.footer" class="rt-drawer__footer"><slot name="footer" /></footer>
      </DrawerContent>
    </DrawerPortal>
  </DrawerRoot>
</template>
