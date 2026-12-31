<script setup lang="ts">
import { ChevronDown } from "lucide-vue-next"
import { computed, ref } from "vue"
import report from "virtual:status"
import { demoOf, demoProps } from "../demo"
import { catalog } from "../registry"
import FitPreview from "../ui/FitPreview.vue"
import LibraryHero from "../ui/LibraryHero.vue"

// Où en est chaque composant, calculé au build par tools/report/status.mjs. Un composant est rangé
// une seule fois, selon sa prochaine étape : la page dit quoi faire, le détail s'ouvre au clic.
type Component = (typeof report.components)[number]

/** Ce qui manque, dit en une ligne sur la vignette. */
const TODO: Record<string, string> = {
  contract: "Contrat à corriger",
  code: "Code à corriger",
  tests: "Test clavier à ajouter",
  doc: "Doc à compléter",
  contrast: "Contraste à vérifier",
  figma: "À créer dans Figma",
  merged: "Branche Figma à fusionner",
  status: "À passer en « stable »",
}
const GROUPS = [
  {
    id: "fix",
    title: "À corriger",
    lead: "Un point précis manque. Un agent peut le faire.",
  },
  {
    id: "merge",
    title: "En attente de validation",
    lead: "Tout est vert côté code. Il reste à relire la branche Figma et à la fusionner.",
  },
  {
    id: "done",
    title: "Terminés",
    lead: "Code, tests, doc et Figma disent la même chose.",
  },
] as const

// Les modes de tokens (marques, sombre, contraste) concernent tout le système, pas un composant.
const missing = (component: Component) =>
  report.criteria
    .filter(({ id }) => id !== "modes")
    .flatMap((criterion) => {
      const check = component.checks[criterion.id]
      return check && (check.state === "ko" || check.state === "warn") ? [{ criterion, check }] : []
    })
const LAST = ["merged", "status"]
const tiles = report.components.map((component) => {
  const gaps = missing(component)
  const urgent = gaps.filter(({ criterion }) => !LAST.includes(criterion.id))
  const item = catalog.find((entry) => entry.id === component.name)
  return {
    component,
    gaps,
    group: urgent.length ? "fix" : gaps.length ? "merge" : "done",
    notes: urgent.map(({ criterion }) => TODO[criterion.id] ?? criterion.label),
    preview: item && {
      is: demoOf(item.entry, item.entry.docs.thumbnail?.slots),
      props: demoProps(item.entry, item.entry.docs.thumbnail?.props),
      width: item.entry.docs.thumbnail?.width,
    },
  }
})
const groups = GROUPS.map((group) => ({
  ...group,
  tiles: tiles.filter((tile) => tile.group === group.id),
}))
const total = tiles.length
const count = (id: string) => tiles.filter((tile) => tile.group === id).length

const opened = ref<string>()
const current = computed(() => tiles.find((tile) => tile.component.name === opened.value))
const reach = (id: string) =>
  document.getElementById(`pg-${id}`)?.scrollIntoView({ block: "start" })
const toggle = (name: string) => (opened.value = opened.value === name ? undefined : name)
</script>

<template>
  <main class="showcase">
    <LibraryHero
      active="progress"
      eyebrow="SUIVI"
      title="Avancement"
      lead="Où en est chaque composant, et ce qu’il lui faut pour être terminé."
      :stats="[
        { value: String(total), label: 'composants construits' },
        { value: String(count('done')), label: count('done') > 1 ? 'terminés' : 'terminé' },
      ]"
    />

    <div class="pg">
      <div class="pg-bar">
        <button
          v-for="group in groups"
          :key="group.id"
          type="button"
          class="pg-bar__part"
          :class="`is-${group.id}`"
          :style="{ flexGrow: Math.max(group.tiles.length, 2.4) }"
          :disabled="!group.tiles.length"
          @click="reach(group.id)"
        >
          <strong>{{ group.tiles.length }}</strong>
          <span>{{ group.title }}</span>
        </button>
      </div>

      <section
        v-for="group in groups.filter((g) => g.tiles.length)"
        :id="`pg-${group.id}`"
        :key="group.id"
        class="pg-group"
        :aria-labelledby="`pg-${group.id}-title`"
      >
        <h2 :id="`pg-${group.id}-title`">{{ group.title }}</h2>
        <p>{{ group.lead }}</p>
        <div class="pg-tiles">
          <button
            v-for="tile in group.tiles"
            :key="tile.component.name"
            type="button"
            class="pg-tile"
            :aria-expanded="opened === tile.component.name"
            @click="toggle(tile.component.name)"
          >
            <span class="pg-tile__preview" aria-hidden="true" inert>
              <FitPreview v-if="tile.preview" :max-height="64">
                <div
                  class="demo-inline"
                  :style="tile.preview.width ? { width: `${tile.preview.width}px` } : undefined"
                >
                  <component :is="tile.preview.is" v-bind="tile.preview.props" />
                </div>
              </FitPreview>
            </span>
            <span class="pg-tile__text">
              <strong>{{ tile.component.title }}</strong>
              <span v-for="note in tile.notes" :key="note">{{ note }}</span>
            </span>
          </button>
          <div v-if="current && current.group === group.id" class="pg-detail" role="status">
            <header>
              <h3>{{ current.component.title }}</h3>
              <a :href="`#/${current.component.name}`">Voir la page du composant</a>
            </header>
            <ul>
              <li v-for="{ criterion, check } in current.gaps" :key="criterion.id">
                <strong>{{ TODO[criterion.id] ?? criterion.label }}</strong>
                <span v-for="detail in check.details" :key="detail">{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <details class="pg-more">
        <summary>
          Comment c’est calculé
          <ChevronDown aria-hidden="true" />
        </summary>
        <p>
          Rien n’est saisi à la main : chaque point est relu dans les fichiers du composant à chaque
          publication. Pour le tableau complet : <code>pnpm report:status</code>.
        </p>
        <dl>
          <div v-for="criterion in report.criteria" :key="criterion.id">
            <dt>{{ criterion.label }}</dt>
            <dd>{{ criterion.description }}</dd>
          </div>
        </dl>
        <p>
          Modes de tokens importés : {{ report.modes.found.length }} sur {{ report.modes.target }}.
          Ils concernent tout le système et ne comptent pas dans l’état d’un composant.
        </p>
      </details>
    </div>
  </main>
</template>

<style>
.pg {
  display: grid;
  gap: 48px;
  padding: 32px 0 80px;
}
.pg-bar {
  display: flex;
  gap: 6px;
}
.pg-bar__part {
  display: grid;
  flex-basis: 0;
  align-content: space-between;
  min-width: 0;
  height: 132px;
  padding: 16px 20px;
  border-radius: var(--radius-lg);
  border: 0;
  color: var(--ink);
  font: inherit;
  text-align: left;
}
.pg-bar__part:enabled {
  cursor: pointer;
}
.pg-bar__part strong {
  font-size: 48px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}
.pg-bar__part span {
  font-size: 15px;
  font-weight: 500;
}
.pg-bar__part.is-fix {
  background: #ffe3b8;
}
.pg-bar__part.is-merge {
  background: #cfe0ff;
}
.pg-bar__part.is-done {
  background: #c9f0d8;
}
.pg-group {
  scroll-margin-top: 140px;
}
.pg-group h2 {
  margin: 0;
  font-size: 24px;
  letter-spacing: -0.02em;
}
.pg-group > p {
  margin: 4px 0 20px;
  font-size: 15px;
  color: var(--ink-muted);
}
.pg-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(208px, 1fr));
  gap: 12px;
}
.pg-tile {
  display: grid;
  grid-template-rows: 112px 1fr;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.pg-tile:hover,
.pg-tile[aria-expanded="true"] {
  border-color: var(--blue);
}
.pg-bar__part:focus-visible,
.pg-tile:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}
.pg-tile__preview {
  display: grid;
  place-items: center;
  min-width: 0;
  padding: 0 16px;
  overflow: hidden;
  background: var(--canvas);
}
.pg-tile__text {
  display: grid;
  align-content: start;
  gap: 2px;
  padding: 12px 16px 14px;
}
.pg-tile__text strong {
  font-size: 15px;
  font-weight: 600;
}
.pg-tile__text span {
  font-size: 14px;
  color: var(--ink-muted);
}
.pg-detail {
  grid-column: 1 / -1;
  padding: 20px 24px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: inset 0 0 0 1px var(--blue);
}
.pg-detail header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.pg-detail h3 {
  margin: 0;
  font-size: 18px;
}
.pg-detail a {
  font-size: 14px;
  color: var(--blue);
}
.pg-detail ul {
  display: grid;
  gap: 12px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}
.pg-detail li {
  display: grid;
  gap: 2px;
  font-size: 14px;
  overflow-wrap: anywhere;
}
.pg-detail li strong {
  font-weight: 600;
}
.pg-detail li span {
  color: var(--ink-muted);
}
.pg-more {
  padding-top: 20px;
  border-top: 1px solid var(--line);
  font-size: 14px;
  color: var(--ink-muted);
}
.pg-more summary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink);
  font-weight: 500;
  cursor: pointer;
}
.pg-more summary svg {
  width: 16px;
  transition: rotate 150ms;
}
.pg-more[open] summary svg {
  rotate: 180deg;
}
.pg-more dl {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px 32px;
}
.pg-more dt {
  color: var(--ink);
  font-weight: 600;
}
.pg-more dd {
  margin: 0;
}
@media (width <= 640px) {
  .pg-bar {
    flex-direction: column;
  }
  .pg-bar__part {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: flex-start;
    gap: 12px;
    height: auto;
    padding: 12px 16px;
  }
  .pg-bar__part strong {
    min-width: 40px;
    font-size: 28px;
  }
  .pg-tiles {
    grid-template-columns: 1fr 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pg-more summary svg {
    transition: none;
  }
}
</style>
