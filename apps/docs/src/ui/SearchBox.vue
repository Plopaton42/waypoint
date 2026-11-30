<script setup lang="ts">
import { Search, CornerDownLeft } from "lucide-vue-next"
import { computed, onBeforeUnmount, onMounted, ref } from "vue"
import { catalog as components } from "../registry"

const query = defineModel<string>("query", { default: "" })
const emit = defineEmits<{ select: [id: string] }>()

const input = ref<HTMLInputElement>()
const open = ref(false)
const highlighted = ref(0)

const norm = (v: string) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
const results = computed(() => {
  const q = norm(query.value.trim())
  if (!q) return components
  return components
    .map((c) => {
      const label = norm(c.label)
      const score = label.startsWith(q)
        ? 0
        : label.includes(q)
          ? 1
          : [c.category, c.description, ...c.tags].some((t) => norm(t).includes(q))
            ? 2
            : 3
      return { c, score }
    })
    .filter((r) => r.score < 3)
    .sort((a, b) => a.score - b.score)
    .map((r) => r.c)
})

const choose = (id: string) => {
  open.value = false
  input.value?.blur()
  emit("select", id)
}
const onInput = () => {
  highlighted.value = 0
  open.value = true
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === "ArrowDown") {
    e.preventDefault()
    open.value = true
    highlighted.value = (highlighted.value + 1) % Math.max(results.value.length, 1)
  } else if (e.key === "ArrowUp") {
    e.preventDefault()
    highlighted.value =
      (highlighted.value - 1 + results.value.length) % Math.max(results.value.length, 1)
  } else if (e.key === "Enter") {
    const result = results.value[highlighted.value]
    if (result) choose(result.id)
  } else if (e.key === "Escape") {
    open.value = false
    input.value?.blur()
  }
}
const shortcut = (e: KeyboardEvent) => {
  const el = e.target as HTMLElement
  if (
    (e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) &&
    !/input|textarea/i.test(el.tagName)
  ) {
    e.preventDefault()
    input.value?.focus()
  }
}
onMounted(() => window.addEventListener("keydown", shortcut))
onBeforeUnmount(() => window.removeEventListener("keydown", shortcut))
</script>

<template>
  <div class="sb">
    <Search class="sb__icon" aria-hidden="true" />
    <input
      ref="input"
      v-model="query"
      class="sb__input"
      type="text"
      role="combobox"
      aria-label="Rechercher un composant"
      :aria-expanded="open"
      autocomplete="off"
      placeholder="Rechercher un composant…"
      @focus="open = true"
      @blur="open = false"
      @input="onInput"
      @keydown="onKey"
    />
    <kbd class="sb__kbd">/</kbd>
    <ul v-if="open" class="sb__list" role="listbox">
      <li
        v-for="(c, i) in results"
        :key="c.id"
        role="option"
        :aria-selected="i === highlighted"
        :class="{ 'is-highlighted': i === highlighted }"
        @mousedown.prevent="choose(c.id)"
        @mouseenter="highlighted = i"
      >
        <div class="sb__thumb"><component :is="c.icon" aria-hidden="true" /></div>
        <div class="sb__text">
          <strong>{{ c.label }}</strong><span>{{ c.description }}</span>
        </div>
        <span class="sb__badge">{{ c.category }}</span>
        <CornerDownLeft v-if="i === highlighted" class="sb__enter" aria-hidden="true" />
      </li>
      <li v-if="!results.length" class="sb__empty">Aucun composant pour « {{ query }} »</li>
    </ul>
  </div>
</template>

<style>
.sb {
  position: relative;
  width: 340px;
  max-width: 100%;
}
.sb__icon {
  position: absolute;
  top: 50%;
  left: 12px;
  width: 16px;
  height: 16px;
  color: var(--ink-muted);
  transform: translateY(-50%);
  pointer-events: none;
}
.sb__input {
  width: 100%;
  height: 40px;
  padding: 0 40px 0 36px;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: 0 1px 2px rgba(35, 55, 90, 0.05);
  font: inherit;
  font-size: 14px;
  color: var(--ink);
  outline: none;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
.sb__input:focus {
  border-color: var(--blue-bright);
  box-shadow: 0 0 0 4px rgba(0, 122, 252, 0.12);
}
.sb__kbd {
  position: absolute;
  top: 50%;
  right: 7px;
  display: grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  box-sizing: border-box;
  border: 1px solid var(--line);
  border-radius: calc(var(--radius-lg) - 7px);
  background: var(--canvas);
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  color: var(--ink-muted);
  transform: translateY(-50%);
  pointer-events: none;
}
.sb__input:focus ~ .sb__kbd {
  position: absolute;
  top: 50%;
  right: 7px;
  display: grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  box-sizing: border-box;
  border: 1px solid var(--line);
  border-radius: calc(var(--radius-lg) - 7px);
  background: var(--canvas);
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  color: var(--ink-muted);
  transform: translateY(-50%);
  pointer-events: none;
}
.sb__list {
  position: absolute;
  z-index: 40;
  top: calc(100% + 8px);
  right: 0;
  width: 440px;
  max-width: calc(100vw - 40px);
  max-height: 380px;
  margin: 0;
  padding: 6px;
  overflow-y: auto;
  list-style: none;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: 0 18px 50px rgba(35, 55, 90, 0.18);
}
.sb__list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.sb__list li.is-highlighted {
  background: var(--blue-soft);
}
.sb__thumb {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: var(--blue-surface);
  color: var(--blue);
}
.sb__thumb svg {
  width: 18px;
  height: 18px;
}
.sb__text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}
.sb__text strong {
  font-size: 14px;
}
.sb__text span {
  overflow: hidden;
  font-size: 12px;
  color: var(--ink-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sb__badge {
  padding: 2px 8px;
  border-radius: 99px;
  background: var(--canvas);
  font-size: 11px;
  color: var(--ink-muted);
}
.sb__enter {
  width: 14px;
  height: 14px;
  color: var(--blue);
}
.sb__list li.sb__empty {
  cursor: default;
  justify-content: center;
  padding: 18px;
  font-size: 13px;
  color: var(--ink-muted);
}
</style>
