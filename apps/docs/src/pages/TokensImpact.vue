<script setup lang="ts">
// Proposition C : la carte d'impact. On choisit un token, la page dessine ce sur quoi il repose et
// tout ce qui en dépend, niveau par niveau, jusqu'aux composants touchés. Elle répond à la
// question « si je change cette valeur, qu'est-ce qui bouge ? ».
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"
import {
  byId,
  display,
  paint,
  TIER_LABEL,
  tokens,
  type Tier,
  type Token,
} from "../data/token-graph"
import TokensLabNav from "../ui/TokensLabNav.vue"
import "./tokens-lab.css"

const TIERS: Tier[] = ["primitive", "semantic", "component"]
const CAP = 16
const query = ref("")
const selectedId = ref("color/blue/700")
const selected = computed(() => byId.get(selectedId.value)!)
// Les tokens les plus structurants : ceux dont dépendent le plus d'autres tokens.
const ranking = [...tokens]
  .filter((token) => token.dependents.length > 0)
  .sort((a, b) => b.dependents.length - a.dependents.length)
  .slice(0, 12)
const results = computed(() => {
  const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return tokens
    .filter((token) =>
      words.every((word) => `${token.id} ${display(token)}`.toLowerCase().includes(word)),
    )
    .slice(0, 12)
})
// Le sous-graphe du token choisi : sa chaîne vers la valeur brute, lui, et ses dépendants.
const nodes = computed(() => {
  const ids = [...new Set([...selected.value.chain, ...selected.value.dependents])]
  return ids.map((id) => byId.get(id)!)
})
const columns = computed(() =>
  TIERS.map((tier) => {
    const all = nodes.value.filter((token) => token.tier === tier)
    // Les tokens les plus consommés d'abord : ce sont eux qui comptent dans l'impact.
    const sorted = [...all].sort(
      (a, b) =>
        Number(b.id === selectedId.value) - Number(a.id === selectedId.value) ||
        b.impact.length - a.impact.length,
    )
    return { tier, total: all.length, shown: sorted.slice(0, CAP) }
  }),
)
const visible = computed(
  () => new Set(columns.value.flatMap((column) => column.shown.map((t) => t.id))),
)
const hovered = ref("")
// Un nœud est « sur le chemin » du nœud survolé s'il est dans sa chaîne ou parmi ses dépendants.
const related = (token: Token) => {
  if (!hovered.value) return true
  const focus = byId.get(hovered.value)
  return (
    token.id === hovered.value ||
    Boolean(focus?.chain.includes(token.id)) ||
    Boolean(focus?.dependents.includes(token.id))
  )
}

// Les liens d'alias, tracés entre les nœuds affichés.
const board = ref<HTMLElement>()
const paths = ref<{ d: string; from: string; to: string }[]>([])
const draw = async () => {
  await nextTick()
  const root = board.value
  if (!root) return
  const box = root.getBoundingClientRect()
  const at = (id: string) => root.querySelector<HTMLElement>(`[data-node="${CSS.escape(id)}"]`)
  const next: { d: string; from: string; to: string }[] = []
  for (const id of visible.value) {
    const token = byId.get(id)
    // Le lien part vers le premier ancêtre affiché : un intermédiaire masqué ne coupe pas le trait.
    const target = token?.chain.slice(1).find((ancestor) => visible.value.has(ancestor))
    const [a, b] = [at(id), target ? at(target) : null]
    if (!a || !b || !target) continue
    const [ra, rb] = [a.getBoundingClientRect(), b.getBoundingClientRect()]
    const leftToRight = rb.left < ra.left
    const x1 = (leftToRight ? rb.right : rb.left) - box.left
    const x2 = (leftToRight ? ra.left : ra.right) - box.left
    const y1 = rb.top + rb.height / 2 - box.top
    const y2 = ra.top + ra.height / 2 - box.top
    const mid = (x1 + x2) / 2
    next.push({ d: `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`, from: target, to: id })
  }
  paths.value = next
}
watch([selectedId, columns], draw, { flush: "post" })
onMounted(() => {
  draw()
  window.addEventListener("resize", draw)
})
onBeforeUnmount(() => window.removeEventListener("resize", draw))
const lit = (path: { from: string; to: string }) => {
  if (!hovered.value) return true
  const a = byId.get(path.from)
  const b = byId.get(path.to)
  return Boolean(a && b && related(a) && related(b))
}
const choose = (id: string) => {
  selectedId.value = id
  query.value = ""
  hovered.value = ""
}
</script>

<template>
  <main class="tl">
    <TokensLabNav current="tokens-impact" />
    <header class="tl-head">
      <span class="tl-eyebrow">Proposition C</span>
      <h1 class="tl-title">Si je change ce token, qu'est-ce qui bouge ?</h1>
      <p>
        Choisissez un token : la carte montre ce sur quoi il repose et tout ce qui en dépend, des
        primitives jusqu'aux composants. Survolez un nœud pour suivre son chemin.
      </p>
    </header>

    <div class="ti-layout">
      <aside class="tl-card ti-side">
        <input
          v-model="query"
          class="ti-search"
          type="search"
          placeholder="Chercher un token…"
          aria-label="Chercher un token"
        />
        <template v-if="results.length">
          <h2>Résultats</h2>
          <button
            v-for="token in results"
            :key="token.id"
            type="button"
            class="ti-pick"
            @click="choose(token.id)"
          >
            <span
              v-if="token.kind === 'color'"
              class="tl-swatch ti-dot"
              :style="{ '--swatch': paint(token) }"
            />
            <span class="tl-mono">{{ token.id }}</span>
          </button>
        </template>
        <template v-else>
          <h2>Les plus structurants</h2>
          <button
            v-for="token in ranking"
            :key="token.id"
            type="button"
            class="ti-pick"
            :class="{ 'is-current': token.id === selectedId }"
            @click="choose(token.id)"
          >
            <span
              v-if="token.kind === 'color'"
              class="tl-swatch ti-dot"
              :style="{ '--swatch': paint(token) }"
            />
            <span class="tl-mono">{{ token.id }}</span>
            <small>{{ token.dependents.length }}</small>
            <i
              :style="{
                width: `${(token.dependents.length / ranking[0]!.dependents.length) * 100}%`,
              }"
            />
          </button>
        </template>
      </aside>

      <section class="ti-main">
        <div class="tl-card ti-verdict">
          <span
            v-if="selected.kind === 'color'"
            class="tl-swatch ti-verdict__swatch"
            :style="{ '--swatch': paint(selected) }"
          />
          <div>
            <p class="ti-verdict__name tl-mono">{{ selected.id }}</p>
            <p>
              Changer cette valeur ({{ display(selected) }}) touche
              <strong
                >{{ selected.dependents.length }} token{{
                  selected.dependents.length > 1 ? "s" : ""
                }}</strong
              >
              et
              <strong
                >{{ selected.impact.length }} composant{{
                  selected.impact.length > 1 ? "s" : ""
                }}</strong
              >.
            </p>
          </div>
        </div>

        <div ref="board" class="tl-card ti-board" @mouseleave="hovered = ''">
          <svg class="ti-links" aria-hidden="true">
            <path
              v-for="path in paths"
              :key="path.from + path.to"
              :d="path.d"
              :class="{ 'is-dim': !lit(path) }"
            />
          </svg>
          <div v-for="column in columns" :key="column.tier" class="ti-column">
            <h2>
              <span class="tl-tier" :class="`tl-tier--${column.tier}`">{{
                TIER_LABEL[column.tier]
              }}</span>
              <small>{{ column.total }}</small>
            </h2>
            <p v-if="!column.total" class="ti-none">Rien à ce niveau.</p>
            <button
              v-for="token in column.shown"
              :key="token.id"
              type="button"
              class="ti-node"
              :class="{ 'is-selected': token.id === selectedId, 'is-dim': !related(token) }"
              :data-node="token.id"
              @mouseenter="hovered = token.id"
              @focus="hovered = token.id"
              @blur="hovered = ''"
              @click="choose(token.id)"
            >
              <span
                v-if="token.kind === 'color'"
                class="tl-swatch ti-dot"
                :style="{ '--swatch': paint(token) }"
              />
              <span class="ti-node__name tl-mono">{{ token.id }}</span>
              <small v-if="token.usedBy.length">{{ token.usedBy.length }}</small>
            </button>
            <p v-if="column.total > column.shown.length" class="ti-none">
              et {{ column.total - column.shown.length }} autres
            </p>
          </div>
        </div>

        <div class="tl-card ti-components">
          <h2>Composants touchés</h2>
          <p v-if="!selected.impact.length" class="ti-none">
            Aucun composant ne consomme ce token, ni directement ni par un alias.
          </p>
          <div v-else class="tl-chips">
            <a v-for="name in selected.impact" :key="name" class="tl-chip" :href="`#/${name}`">{{
              name
            }}</a>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<style>
.ti-layout {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 16px;
  align-items: start;
}
.ti-side {
  position: sticky;
  top: 84px;
  display: grid;
  gap: 4px;
  padding: 16px;
}
.ti-side h2,
.ti-components h2 {
  margin: 10px 0 6px;
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.ti-search {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--canvas);
  color: var(--ink);
  font: inherit;
  font-size: 14px;
}
.ti-pick {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px 10px;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: 10px;
  background: none;
  color: var(--ink);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}
.ti-pick:hover {
  background: var(--blue-surface);
}
.ti-pick.is-current {
  border-color: var(--blue);
  background: var(--blue-soft);
}
.ti-pick .tl-mono {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ti-pick small {
  color: var(--ink-muted);
  font-weight: 700;
}
.ti-pick i {
  position: absolute;
  bottom: 3px;
  left: 10px;
  height: 3px;
  max-width: calc(100% - 20px);
  border-radius: 2px;
  background: var(--blue-bright);
  opacity: 0.45;
}
.ti-dot {
  width: 16px;
  height: 16px;
  border-radius: 5px;
}
.ti-main {
  display: grid;
  gap: 16px;
}
.ti-verdict {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  font-size: 15px;
}
.ti-verdict__swatch {
  width: 48px;
  height: 48px;
  border-radius: 12px;
}
.ti-verdict__name {
  margin-bottom: 4px;
  font-size: 13px;
  font-weight: 600;
}
.ti-board {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 56px;
  padding: 20px;
}
.ti-links {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.ti-links path {
  fill: none;
  stroke: var(--blue-border);
  stroke-width: 1.5;
  transition: opacity 0.15s;
}
.ti-links path.is-dim {
  opacity: 0.08;
}
.ti-column {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 6px;
  min-width: 0;
}
.ti-column h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 6px;
}
.ti-column h2 small {
  color: var(--ink-muted);
  font-size: 12px;
}
.ti-node {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
  transition:
    opacity 0.15s,
    border-color 0.15s,
    transform 0.15s;
}
.ti-node:hover {
  border-color: var(--blue);
  transform: translateX(2px);
}
.ti-node.is-selected {
  border-color: var(--blue);
  background: var(--blue-soft);
  box-shadow: 0 0 0 3px rgb(0 68 203 / 12%);
}
.ti-node.is-dim {
  opacity: 0.25;
}
.ti-node__name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ti-node small {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--canvas);
  color: var(--ink-muted);
  font-weight: 700;
}
.ti-none {
  color: var(--ink-muted);
  font-size: 12px;
}
.ti-components {
  padding: 16px 20px;
}
.ti-components h2 {
  margin-top: 0;
}
@media (max-width: 1000px) {
  .ti-layout {
    grid-template-columns: 1fr;
  }
  .ti-side {
    position: static;
  }
  .ti-board {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .ti-links {
    display: none;
  }
}
</style>
