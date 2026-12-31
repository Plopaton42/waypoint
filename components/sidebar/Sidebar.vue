<script setup lang="ts">
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from "reka-ui"
import { computed, onBeforeUnmount, onMounted, ref, useId, watch, type Component } from "vue"
import Tooltip from "../tooltip/Tooltip.vue"

export type SidebarItem = {
  value: string
  label: string
  icon?: Component
  href?: string
  category?: string
  disabled?: boolean
  children?: SidebarItem[]
}
export type SidebarFooterItem = {
  value: string
  label: string
  description?: string
  icon?: Component
  picture?: string
  href?: string
  destructive?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue?: string
    collapsed?: boolean
    collapsible?: boolean
    showCategories?: boolean
    title?: string
    items: SidebarItem[]
    footerItems?: SidebarFooterItem[]
    ariaLabel?: string
    collapseLabel?: string
    expandLabel?: string
  }>(),
  {
    collapsed: false,
    collapsible: true,
    showCategories: false,
    footerItems: () => [],
    ariaLabel: "Navigation principale",
    collapseLabel: "Replier le menu",
    expandLabel: "Déplier le menu",
  },
)
const emit = defineEmits<{
  "update:modelValue": [value: string]
  "update:collapsed": [value: boolean]
  select: [value: string]
}>()
const id = useId()

// La barre se replie seule quand la page ne pilote pas `collapsed`.
const folded = ref(props.collapsed)
watch(
  () => props.collapsed,
  (value) => (folded.value = value),
)
const root = ref<HTMLElement>()
watch(folded, () => {
  hint.value = undefined
  // Une sous-page qui disparaît rend le focus à sa section.
  const panel = root.value?.ownerDocument.activeElement?.closest(".rt-sidebar__panel")
  if (folded.value && panel && root.value?.contains(panel))
    (panel.previousElementSibling as HTMLElement | null)?.focus()
})

// La bulle montrée, barre repliée : une seule à la fois. Reka UI la ferme au défilement ; quand
// c'est le focus qui a fait défiler la barre jusqu'à l'icône, elle reste.
const SETTLE = 300
const hint = ref<string>()
let focusedAt = 0
let scrolling = false
const show = (value: string, open: boolean) => {
  if (open) hint.value = value
  else if (hint.value === value && !scrolling) hint.value = undefined
}
const onFocus = () => (focusedAt = Date.now())
// Posé avant l'écouteur de la bulle, celui-ci passe le premier.
const onScroll = () => {
  if (!folded.value || Date.now() - focusedAt > SETTLE) return
  // Un défilement adouci dure plus que SETTLE : chaque pas prolonge l'attente.
  focusedAt = Date.now()
  scrolling = true
  requestAnimationFrame(() => (scrolling = false))
}
onMounted(() => window.addEventListener("scroll", onScroll, { capture: true, passive: true }))
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll, { capture: true }))
const bubble = (value: string) => ({
  side: "left" as const,
  disabled: !folded.value,
  open: folded.value && hint.value === value,
  "onUpdate:open": (open: boolean) => show(value, open),
})
const fold = (value: boolean) => {
  folded.value = value
  emit("update:collapsed", value)
}

// Un groupe par catégorie, dans l'ordre d'apparition ; sans catégories, une seule liste.
const groups = computed(() => {
  if (!props.showCategories) return [{ title: "", items: props.items }]
  const byTitle = new Map<string, SidebarItem[]>()
  for (const item of props.items) {
    const title = item.category ?? ""
    byTitle.set(title, [...(byTitle.get(title) ?? []), item])
  }
  return [...byTitle].map(([title, items]) => ({ title, items }))
})

// Sections ouvertes. Celle qui contient la page active s'ouvre d'elle-même.
const open = ref<string[]>([])
const holdsActive = (item: SidebarItem) =>
  Boolean(item.children?.some((child) => child.value === props.modelValue))
watch(
  () => props.modelValue,
  () => {
    const section = props.items.find(holdsActive)
    if (section && !open.value.includes(section.value)) open.value = [...open.value, section.value]
  },
  { immediate: true },
)
const isOpen = (item: SidebarItem) => !folded.value && open.value.includes(item.value)
// Repliée, la barre n'a pas la place des sous-pages : ouvrir une section la déplie.
const toggle = (item: SidebarItem) => {
  const next = !isOpen(item)
  open.value = open.value.filter((value) => value !== item.value)
  if (next) open.value = [...open.value, item.value]
  if (folded.value) fold(false)
}

// Une entrée est un lien quand elle a une adresse, un bouton sinon.
const isLink = (item: SidebarItem | SidebarFooterItem) =>
  Boolean(item.href) && !("disabled" in item && item.disabled)
const control = (item: SidebarItem | SidebarFooterItem) => ({
  ...(isLink(item) ? { href: item.href } : { type: "button" as const }),
  ...("disabled" in item && item.disabled ? { disabled: true } : {}),
  ...(item.value === props.modelValue ? { "aria-current": "page" as const } : {}),
})
</script>

<template>
  <nav
    ref="root"
    class="rt-sidebar"
    :class="{ 'rt-sidebar--collapsed': folded }"
    :aria-label="ariaLabel"
  >
    <div class="rt-sidebar__header">
      <span v-if="$slots.logo" class="rt-sidebar__logo"><slot name="logo" /></span>
      <span v-if="title" class="rt-sidebar__title">{{ title }}</span>
      <button
        v-if="collapsible"
        type="button"
        class="rt-sidebar__toggle"
        :aria-label="folded ? expandLabel : collapseLabel"
        @click="fold(!folded)"
      >
        <svg
          class="rt-sidebar__toggle-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
    </div>

    <div class="rt-sidebar__body">
      <div class="rt-sidebar__content">
        <div v-if="$slots.search && !folded" class="rt-sidebar__search"><slot name="search" /></div>
        <div v-for="(group, index) in groups" :key="group.title" class="rt-sidebar__group">
          <p v-if="group.title" :id="`${id}-${index}`" class="rt-sidebar__category">
            {{ group.title }}
          </p>
          <!-- role="list" : Safari retire la sémantique d'une liste sans puces. -->
          <ul
            class="rt-sidebar__list"
            role="list"
            :aria-labelledby="group.title ? `${id}-${index}` : undefined"
          >
            <template v-for="item in group.items" :key="item.value">
              <CollapsibleRoot
                v-if="item.children?.length"
                as="li"
                :open="isOpen(item)"
                :disabled="item.disabled"
                @update:open="toggle(item)"
              >
                <Tooltip :label="item.label" v-bind="bubble(item.value)">
                  <template #trigger>
                    <CollapsibleTrigger
                      class="rt-sidebar__item"
                      @focus="onFocus"
                      :class="{ 'rt-sidebar__item--active': holdsActive(item) }"
                    >
                      <component
                        :is="item.icon"
                        v-if="item.icon"
                        class="rt-sidebar__icon"
                        aria-hidden="true"
                      />
                      <span class="rt-sidebar__label">{{ item.label }}</span>
                      <svg
                        class="rt-sidebar__chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </CollapsibleTrigger>
                  </template>
                </Tooltip>
                <!-- Les sous-pages restent montées, inertes quand la section est fermée. Leur hauteur
                 s'anime sur un élément à part : Reka UI coupe les transitions du sien pour le
                 mesurer. -->
                <CollapsibleContent
                  force-mount
                  class="rt-sidebar__panel"
                  :inert="!isOpen(item) || undefined"
                >
                  <div
                    class="rt-sidebar__reveal"
                    :class="{ 'rt-sidebar__reveal--open': isOpen(item) }"
                  >
                    <ul class="rt-sidebar__options" role="list" :aria-label="item.label">
                      <li v-for="child in item.children" :key="child.value">
                        <component
                          :is="isLink(child) ? 'a' : 'button'"
                          class="rt-sidebar__option"
                          :class="{ 'rt-sidebar__option--active': child.value === modelValue }"
                          v-bind="control(child)"
                          @click="emit('update:modelValue', child.value)"
                          ><span class="rt-sidebar__option-label">{{
                            child.label
                          }}</span></component
                        >
                      </li>
                    </ul>
                  </div>
                </CollapsibleContent>
              </CollapsibleRoot>
              <li v-else>
                <Tooltip :label="item.label" v-bind="bubble(item.value)">
                  <template #trigger>
                    <component
                      :is="isLink(item) ? 'a' : 'button'"
                      class="rt-sidebar__item"
                      @focus="onFocus"
                      :class="{ 'rt-sidebar__item--active': item.value === modelValue }"
                      v-bind="control(item)"
                      @click="emit('update:modelValue', item.value)"
                    >
                      <component
                        :is="item.icon"
                        v-if="item.icon"
                        class="rt-sidebar__icon"
                        aria-hidden="true"
                      />
                      <span class="rt-sidebar__label">{{ item.label }}</span>
                    </component>
                  </template>
                </Tooltip>
              </li>
            </template>
          </ul>
        </div>
      </div>

      <div v-if="$slots.footer || footerItems.length" class="rt-sidebar__footer">
        <slot name="footer" :collapsed="folded">
          <Tooltip
            v-for="item in footerItems"
            :key="item.value"
            :label="item.description ? `${item.label}, ${item.description}` : item.label"
            v-bind="bubble(item.value)"
          >
            <template #trigger>
              <component
                :is="isLink(item) ? 'a' : 'button'"
                class="rt-sidebar__item"
                @focus="onFocus"
                :class="{
                  'rt-sidebar__item--active': item.value === modelValue,
                  'rt-sidebar__item--destructive': item.destructive,
                  'rt-sidebar__item--profile': item.description,
                }"
                v-bind="control(item)"
                @click="emit('select', item.value)"
              >
                <img v-if="item.picture" class="rt-sidebar__picture" :src="item.picture" alt="" />
                <component
                  :is="item.icon"
                  v-else-if="item.icon"
                  class="rt-sidebar__icon"
                  aria-hidden="true"
                />
                <span class="rt-sidebar__label"
                  >{{ item.label
                  }}<span v-if="item.description" class="rt-sidebar__description">{{
                    item.description
                  }}</span></span
                >
              </component>
            </template>
          </Tooltip>
        </slot>
      </div>
    </div>
  </nav>
</template>
