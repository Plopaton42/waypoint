<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"

// Navigation d’ancres : discrète dans le flux, elle se mue en barre pleine largeur au scroll (fondu, sans à-coup).
// Le saut vers une section est animé avec une courbe douce plutôt que le défilement natif.
const props = defineProps<{ items: { id: string; label: string }[] }>()
const current = ref(props.items[0]?.id ?? "")
const stuck = ref(false)
const sentinel = ref<HTMLElement>()
const rail = ref<HTMLElement>()
const bar = ref({ x: 0, w: 0 })
let spy: IntersectionObserver | undefined
let stick: IntersectionObserver | undefined
let travelling = false
let raf = 0

const place = async () => {
  await nextTick()
  const el = rail.value?.querySelector<HTMLElement>(".is-current")
  if (el) bar.value = { x: el.offsetLeft, w: el.offsetWidth }
}
onMounted(() => {
  spy = new IntersectionObserver(
    (entries) => {
      if (travelling) return
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) current.value = visible[0].target.id
    },
    { rootMargin: "-140px 0px -60% 0px" },
  )
  props.items.forEach((i) => {
    const el = document.getElementById(i.id)
    if (el) spy!.observe(el)
  })
  stick = new IntersectionObserver(
    ([e]) => {
      if (e) stuck.value = !e.isIntersecting && e.boundingClientRect.top < 0
    },
    { rootMargin: "-61px 0px 0px 0px" },
  )
  if (sentinel.value) stick.observe(sentinel.value)
  place()
  window.addEventListener("resize", place)
})
onBeforeUnmount(() => {
  spy?.disconnect()
  stick?.disconnect()
  cancelAnimationFrame(raf)
  window.removeEventListener("resize", place)
})
watch(current, place)

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const go = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  current.value = id
  const to = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 128)
  const from = window.scrollY
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const dist = Math.abs(to - from)
  const dur = reduce ? 0 : Math.min(1100, 450 + dist * 0.35)
  cancelAnimationFrame(raf)
  travelling = true
  const t0 = performance.now()
  const step = (now: number) => {
    const t = dur ? Math.min(1, (now - t0) / dur) : 1
    window.scrollTo(0, from + (to - from) * ease(t))
    if (t < 1) raf = requestAnimationFrame(step)
    else {
      travelling = false
      el.classList.remove("is-arrived")
      void el.offsetWidth
      el.classList.add("is-arrived")
    }
  }
  raf = requestAnimationFrame(step)
}
</script>

<template>
  <div ref="sentinel" class="docnav-sentinel" aria-hidden="true" />
  <nav class="docnav" :class="{ 'is-stuck': stuck }" aria-label="Sections de la documentation">
    <div ref="rail" class="docnav__rail">
      <button
        v-for="i in items"
        :key="i.id"
        type="button"
        :class="{ 'is-current': current === i.id }"
        @click="go(i.id)"
      >
        {{ i.label }}
      </button>
      <span
        class="docnav__bar"
        :style="{ width: `${bar.w}px`, transform: `translateX(${bar.x}px)` }"
      />
    </div>
  </nav>
</template>

<style>
.docnav-sentinel {
  height: 1px;
  margin-bottom: -1px;
  pointer-events: none;
}
.showcase .showcase-header--doc {
  position: relative;
  isolation: isolate;
  margin: -52px 0 0;
  padding: 44px 0 22px;
}
.showcase-header--doc::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 50%;
  width: 100vw;
  transform: translateX(-50%);
  background: #fff;
  z-index: -1;
}
.status--dev {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.status--dev i {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: #18a461;
  box-shadow: 0 0 0 3px rgba(24, 164, 97, 0.18);
}
@media (max-width: 560px) {
  .showcase .showcase-header--doc {
    margin-top: -28px;
    padding-top: 28px;
  }
}
.docnav {
  position: sticky;
  top: 60px;
  z-index: 20;
  margin: 0 0 28px;
}
.docnav::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 50%;
  width: 100vw;
  transform: translateX(-50%);
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(14px) saturate(1.4);
  box-shadow: 0 8px 24px -16px rgba(16, 32, 80, 0);
  transition: box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.docnav.is-stuck::before {
  box-shadow: 0 8px 24px -16px rgba(16, 32, 80, 0.3);
}
.docnav__rail {
  position: relative;
  display: flex;
  gap: 28px;
  overflow-x: auto;
  scrollbar-width: none;
}
.docnav__rail::-webkit-scrollbar {
  display: none;
}
.docnav button {
  flex: none;
  padding: 14px 0;
  border: 0;
  background: transparent;
  font-size: 13px;
  letter-spacing: 0.01em;
  color: var(--ink-muted);
  transition: color 0.25s;
}
.docnav button:hover {
  color: var(--ink);
}
.docnav button.is-current {
  color: var(--ink);
  font-weight: 500;
}
.docnav__bar {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--blue-bright, #0055ff);
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.doc-section {
  scroll-margin-top: 130px;
}
.doc-section.is-arrived,
.variants.is-arrived {
  animation: doc-arrive 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes doc-arrive {
  from {
    box-shadow: 0 0 0 4px rgba(0, 85, 255, 0.14);
  }
  to {
    box-shadow: 0 0 0 4px rgba(0, 85, 255, 0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .docnav__bar,
  .docnav::before {
    transition: none;
  }
}
</style>
