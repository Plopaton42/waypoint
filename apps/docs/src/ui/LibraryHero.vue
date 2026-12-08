<script setup lang="ts">
import FigmaLink from "./FigmaLink.vue"

// En-tête commun aux rubriques du design system : bandeau + barre d’onglets collée sous la navbar.
defineProps<{
  active: "components" | "tokens" | "icons" | "progress"
  eyebrow: string
  title: string
  lead: string
  stats: { value: string; label: string }[]
}>()
const tabs = [
  { id: "components", label: "Composants", href: "#/", ready: true },
  { id: "tokens", label: "Tokens", href: "#/tokens", ready: true },
  { id: "icons", label: "Icônes", href: "#/icons", ready: true },
  { id: "progress", label: "Avancement", href: "#/progress", ready: true },
  { id: "assets", label: "Assets", ready: false },
] as { id: string; label: string; href?: string; ready: boolean }[]
</script>

<template>
  <header class="lib-hero">
    <div class="lib-hero__text">
      <span class="eyebrow">{{ eyebrow }}</span>
      <h1>{{ title }}</h1>
      <p>{{ lead }}</p>
    </div>
    <div class="lib-hero__stats">
      <FigmaLink />
      <dl>
        <div v-for="s in stats" :key="s.label">
          <dt>{{ s.value }}</dt>
          <dd>{{ s.label }}</dd>
        </div>
      </dl>
    </div>
  </header>

  <nav class="lib-tabs" aria-label="Rubriques du design system">
    <div class="lib-tabs__rail">
      <template v-for="t in tabs" :key="t.id">
        <a
          v-if="t.ready"
          :href="t.href"
          class="lib-tab"
          :class="{ 'is-current': active === t.id }"
          :aria-current="active === t.id ? 'page' : undefined"
          >{{ t.label }}</a
        >
        <span v-else class="lib-tab is-soon" aria-disabled="true"
          >{{ t.label }}<small>Bientôt</small></span
        >
      </template>
    </div>
  </nav>
</template>

<style>
/* Bandeau d’en-tête : même langage que les pages composants (bande blanche pleine largeur, barre d’onglets collée sous la navbar). */
.lib-hero {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin: -36px 0 0;
  padding: 56px 0 30px;
}
.lib-hero::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 50%;
  z-index: -1;
  width: 100vw;
  transform: translateX(-50%);
  background: #fff;
  background-image:
    radial-gradient(rgba(0, 68, 203, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, #fff 45%, #f3f7ff 100%);
  background-size:
    16px 16px,
    auto;
}
.lib-hero h1 {
  margin: 10px 0 0;
  font-size: 52px;
  line-height: 1.04;
  letter-spacing: -0.045em;
}
.lib-hero p {
  max-width: 560px;
  margin-top: 14px;
  font-size: 15.5px;
  line-height: 1.55;
  color: var(--ink-muted);
}
.lib-hero__stats {
  display: grid;
  justify-items: end;
  gap: 18px;
}
.lib-hero__stats dl {
  display: flex;
  gap: 28px;
  margin: 0;
}
.lib-hero__stats dl div {
  display: grid;
  gap: 2px;
  text-align: right;
}
.lib-hero__stats dt {
  font-size: 30px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
}
.lib-hero__stats dd {
  margin: 0;
  font-size: 12px;
  color: var(--ink-muted);
}
.lib-tabs {
  position: sticky;
  top: 60px;
  z-index: 20;
  margin: 0 0 28px;
}
.lib-tabs::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 50%;
  width: 100vw;
  transform: translateX(-50%);
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(14px) saturate(1.4);
  pointer-events: none;
}
.lib-tabs__rail {
  position: relative;
  display: flex;
  gap: 28px;
  overflow-x: auto;
  scrollbar-width: none;
}
.lib-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
  padding: 14px 0;
  border: 0;
  background: transparent;
  font-size: 13.5px;
  color: var(--ink-muted);
  text-decoration: none;
  transition: color 0.2s;
}
a.lib-tab:hover {
  color: var(--ink);
}
.lib-tab.is-current {
  color: var(--ink);
  font-weight: 500;
}
.lib-tab.is-current::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--blue-bright, #0055ff);
}
.lib-tab.is-soon {
  color: #aab3c5;
  cursor: not-allowed;
}
.lib-tab small {
  padding: 1px 7px;
  border-radius: 99px;
  background: #f2f4f9;
  font-size: 10.5px;
  letter-spacing: 0.02em;
  color: #98a2b6;
}
@media (max-width: 760px) {
  .lib-hero {
    flex-direction: column;
    align-items: flex-start;
    padding-top: 36px;
  }
  .lib-hero h1 {
    font-size: 38px;
  }
  .lib-hero__stats {
    justify-items: start;
  }
}
</style>
