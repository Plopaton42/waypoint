<script setup lang="ts">
// Proposition A : l'explorateur. Tous les tokens dans une seule liste, que l'on cherche et filtre,
// et un panneau qui dit tout d'un token : sa chaîne d'alias, qui s'en sert, ce qu'il entraîne.
import { computed, ref, watch } from "vue"
import { onColors } from "../data/color"
import {
  byId,
  components,
  copy,
  display,
  paint,
  TIER_LABEL,
  tokens,
  type Kind,
  type Tier,
  type Token,
} from "../data/token-graph"
import TokensLabNav from "../ui/TokensLabNav.vue"
import "./tokens-lab.css"

const query = ref("")
const tier = ref<Tier | "all">("all")
const kind = ref<Kind | "all">("all")
const component = ref("")
const onlyUnused = ref(false)
const tiers: (Tier | "all")[] = ["all", "primitive", "semantic", "component"]
const kinds: { id: Kind | "all"; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "color", label: "Couleurs" },
  { id: "dimension", label: "Dimensions" },
]
const countOf = (id: Tier | "all") =>
  id === "all" ? tokens.length : tokens.filter((token) => token.tier === id).length

// La recherche accepte un nom, une variable CSS ou une valeur (#0044cb, 12).
const found = computed(() => {
  const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return tokens.filter((token) => {
    if (tier.value !== "all" && token.tier !== tier.value) return false
    if (kind.value !== "all" && token.kind !== kind.value) return false
    if (component.value && !token.impact.includes(component.value)) return false
    if (onlyUnused.value && token.impact.length > 0) return false
    const hay = `${token.id} ${token.cssVar} ${display(token)}`.toLowerCase()
    return words.every((word) => hay.includes(word))
  })
})
const LIMIT = 250
const shown = computed(() => found.value.slice(0, LIMIT))
const selectedId = ref(tokens.find((token) => token.id === "color/action/primary/surface")?.id)
const selected = computed<Token | undefined>(() => byId.get(selectedId.value ?? ""))
watch(found, (list) => {
  if (!list.some((token) => token.id === selectedId.value)) selectedId.value = list[0]?.id
})
// Flèches haut et bas : on parcourt la liste sans quitter le champ de recherche.
const move = (step: number) => {
  const index = shown.value.findIndex((token) => token.id === selectedId.value)
  const next = shown.value[Math.min(shown.value.length - 1, Math.max(0, index + step))]
  if (!next) return
  selectedId.value = next.id
  document.getElementById(`tl-row-${next.id}`)?.scrollIntoView({ block: "nearest" })
}
const chain = computed(() => (selected.value?.chain ?? []).map((id) => byId.get(id)!))
const dependents = computed(() =>
  (selected.value?.dependents ?? []).map((id) => byId.get(id)!).slice(0, 40),
)
const contrast = computed(() => (selected.value?.hex ? onColors(selected.value.hex) : undefined))
const copied = ref("")
const copyText = async (text: string) => {
  if (await copy(text)) {
    copied.value = text
    window.setTimeout(() => (copied.value = ""), 1400)
  }
}
</script>

<template>
  <main class="tl">
    <TokensLabNav current="tokens-explorer" />
    <header class="tl-head">
      <span class="tl-eyebrow">Proposition A</span>
      <h1 class="tl-title">L'explorateur de tokens</h1>
      <p>
        Les {{ tokens.length }} tokens du design system dans une seule liste. Cherchez par nom, par
        variable CSS ou par valeur, puis ouvrez un token pour voir d'où il vient, qui s'en sert et
        ce qu'il entraîne.
      </p>
    </header>

    <div class="tx-tools tl-card">
      <input
        v-model="query"
        class="tx-search"
        type="search"
        placeholder="Chercher : surface, radius, #0044cb, --rt-button…"
        aria-label="Chercher un token"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
      />
      <div class="tl-chips" role="group" aria-label="Niveau">
        <button
          v-for="id in tiers"
          :key="id"
          type="button"
          class="tl-chip"
          :aria-pressed="tier === id"
          @click="tier = id"
        >
          {{ id === "all" ? "Tous les niveaux" : TIER_LABEL[id] }}<small>{{ countOf(id) }}</small>
        </button>
      </div>
      <div class="tl-chips" role="group" aria-label="Nature">
        <button
          v-for="item in kinds"
          :key="item.id"
          type="button"
          class="tl-chip"
          :aria-pressed="kind === item.id"
          @click="kind = item.id"
        >
          {{ item.label }}
        </button>
        <select v-model="component" class="tx-select" aria-label="Composant concerné">
          <option value="">Tous les composants</option>
          <option v-for="name in components" :key="name" :value="name">{{ name }}</option>
        </select>
        <button
          type="button"
          class="tl-chip"
          :aria-pressed="onlyUnused"
          @click="onlyUnused = !onlyUnused"
        >
          Sans usage
        </button>
      </div>
    </div>

    <div class="tx-layout">
      <section class="tl-card tx-list" aria-label="Tokens trouvés">
        <p class="tx-count" aria-live="polite">
          {{ found.length }} token{{ found.length > 1 ? "s" : "" }}
          <span v-if="found.length > LIMIT">, les {{ LIMIT }} premiers affichés</span>
        </p>
        <p v-if="!found.length" class="tl-empty">Aucun token ne correspond à cette recherche.</p>
        <button
          v-for="token in shown"
          :id="`tl-row-${token.id}`"
          :key="token.id"
          type="button"
          class="tx-row"
          :class="{ 'is-selected': token.id === selectedId }"
          :aria-current="token.id === selectedId ? 'true' : undefined"
          @click="selectedId = token.id"
        >
          <span
            v-if="token.kind === 'color'"
            class="tl-swatch"
            :style="{ '--swatch': paint(token) }"
          />
          <span v-else class="tx-dim" aria-hidden="true">
            <i :style="{ width: `${Math.min(28, Math.max(2, Number(token.value) || 2))}px` }" />
          </span>
          <span class="tx-row__name tl-mono">{{ token.id }}</span>
          <span class="tx-row__value tl-mono">{{ display(token) }}</span>
          <span class="tl-tier" :class="`tl-tier--${token.tier}`">{{
            TIER_LABEL[token.tier]
          }}</span>
        </button>
      </section>

      <aside v-if="selected" class="tl-card tx-panel" aria-label="Détail du token">
        <div class="tx-hero" :style="{ '--swatch': paint(selected) }">
          <span v-if="selected.kind === 'color'" class="tl-swatch tx-hero__swatch" />
          <span v-else class="tx-hero__value tl-mono">{{ display(selected) }}</span>
        </div>
        <span class="tl-tier" :class="`tl-tier--${selected.tier}`">{{
          TIER_LABEL[selected.tier]
        }}</span>
        <h2 class="tx-panel__name tl-mono">{{ selected.id }}</h2>
        <p class="tx-panel__value tl-mono">{{ display(selected) }}</p>
        <div class="tx-copies">
          <button
            type="button"
            class="tl-copy tl-mono"
            :class="{ 'is-done': copied === `var(${selected.cssVar})` }"
            @click="copyText(`var(${selected.cssVar})`)"
          >
            {{ copied === `var(${selected.cssVar})` ? "Copié" : `var(${selected.cssVar})` }}
          </button>
          <button
            type="button"
            class="tl-copy"
            :class="{ 'is-done': copied === selected.id }"
            @click="copyText(selected.id)"
          >
            {{ copied === selected.id ? "Copié" : "Copier le nom Figma" }}
          </button>
        </div>

        <h3>D'où il vient</h3>
        <ol class="tx-chain">
          <li v-for="(step, index) in chain" :key="step.id">
            <button type="button" class="tx-chain__step" @click="selectedId = step.id">
              <span class="tl-tier" :class="`tl-tier--${step.tier}`">{{
                TIER_LABEL[step.tier]
              }}</span>
              <span class="tl-mono">{{ step.id }}</span>
            </button>
            <span v-if="index < chain.length - 1" class="tx-chain__arrow" aria-hidden="true"
              >↓</span
            >
          </li>
          <li class="tx-chain__raw tl-mono">{{ display(selected) }}</li>
        </ol>

        <template v-if="contrast">
          <h3>Contraste</h3>
          <div class="tx-contrast">
            <span
              v-for="(on, key) in contrast"
              :key="key"
              class="tx-contrast__cell"
              :style="{ background: selected.hex, color: key === 'white' ? '#fff' : '#000' }"
            >
              Aa {{ on.ratio.toFixed(2) }}
              <span
                class="tl-badge"
                :class="
                  on.ratio >= 4.5 ? 'tl-badge--ok' : on.ratio >= 3 ? 'tl-badge--ui' : 'tl-badge--ko'
                "
                >{{ on.rating }}</span
              >
            </span>
          </div>
        </template>

        <h3>Qui s'en sert</h3>
        <p v-if="!selected.impact.length" class="tx-muted">
          Aucun composant ne consomme ce token, ni directement ni par un alias.
        </p>
        <div v-else class="tl-chips">
          <a
            v-for="name in selected.impact"
            :key="name"
            class="tl-chip"
            :href="`#/${name}`"
            :title="selected.usedBy.includes(name) ? 'Cité dans le CSS' : 'Par un alias'"
            >{{ name }}<small v-if="selected.usedBy.includes(name)">direct</small></a
          >
        </div>

        <h3>Ce qu'il entraîne</h3>
        <p v-if="!selected.dependents.length" class="tx-muted">Aucun token ne pointe vers lui.</p>
        <template v-else>
          <p class="tx-muted">
            {{ selected.dependents.length }} token{{ selected.dependents.length > 1 ? "s" : "" }}
            changent avec lui.
          </p>
          <ul class="tx-deps">
            <li v-for="token in dependents" :key="token.id">
              <button type="button" class="tx-chain__step" @click="selectedId = token.id">
                <span class="tl-tier" :class="`tl-tier--${token.tier}`">{{
                  TIER_LABEL[token.tier]
                }}</span>
                <span class="tl-mono">{{ token.id }}</span>
              </button>
            </li>
          </ul>
        </template>
      </aside>
    </div>
  </main>
</template>

<style>
.tx-tools {
  display: grid;
  gap: 12px;
  margin-bottom: 16px;
  padding: 16px;
}
.tx-search {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--canvas);
  color: var(--ink);
  font: inherit;
  font-size: 15px;
}
.tx-select {
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 13px;
}
.tx-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  gap: 16px;
  align-items: start;
}
.tx-list {
  overflow: hidden;
}
.tx-count {
  padding: 12px 16px;
  border-bottom: 1px solid var(--line);
  color: var(--ink-muted);
  font-size: 12px;
}
.tx-row {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 8px 16px;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: none;
  color: var(--ink);
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}
.tx-row:hover {
  background: var(--blue-surface);
}
.tx-row.is-selected {
  background: var(--blue-soft);
  box-shadow: inset 3px 0 0 var(--blue);
}
.tx-row__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tx-row__value {
  color: var(--ink-muted);
  font-size: 12px;
}
.tx-dim {
  display: flex;
  align-items: center;
  width: 28px;
  height: 28px;
}
.tx-dim i {
  display: block;
  height: 10px;
  border-radius: 3px;
  background: var(--blue);
}
.tx-panel {
  position: sticky;
  top: 84px;
  display: grid;
  gap: 10px;
  max-height: calc(100vh - 110px);
  overflow: auto;
  padding: 20px;
}
.tx-panel > .tl-tier {
  justify-self: start;
}
.tx-panel h3 {
  margin: 14px 0 0;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-muted);
}
.tx-hero {
  display: grid;
  height: 120px;
  place-items: center;
  border-radius: 12px;
  background: var(--canvas);
}
.tx-hero__swatch {
  width: 100%;
  height: 100%;
  border-radius: 12px;
}
.tx-hero__value {
  font-size: 40px;
  font-weight: 700;
  color: var(--blue);
}
.tx-panel__name {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.tx-panel__value {
  color: var(--ink-muted);
  font-size: 13px;
}
.tx-copies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tx-chain,
.tx-deps {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tx-chain li {
  display: grid;
  gap: 4px;
}
.tx-chain__step {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
  overflow-wrap: anywhere;
}
.tx-chain__step:hover {
  border-color: var(--blue-border);
  background: var(--blue-surface);
}
.tx-chain__arrow {
  padding-left: 14px;
  color: var(--ink-muted);
}
.tx-chain__raw {
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--canvas);
  font-size: 12px;
}
.tx-contrast {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.tx-contrast__cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border: 1px solid rgb(17 21 29 / 10%);
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
}
.tx-muted {
  color: var(--ink-muted);
  font-size: 13px;
}
@media (max-width: 1000px) {
  .tx-layout {
    grid-template-columns: 1fr;
  }
  .tx-panel {
    position: static;
    max-height: none;
  }
}
</style>
