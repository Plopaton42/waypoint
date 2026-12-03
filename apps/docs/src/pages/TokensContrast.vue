<script setup lang="ts">
// Proposition D : les contrastes. Pour chaque famille Semantic, tous les fonds croisés avec tous
// les textes, avec le ratio WCAG. On voit d'un coup d'œil les paires sûres et celles qui échouent.
import { computed, ref } from "vue"
import { contrast, rating } from "../data/color"
import { copy, paint, tokens, type Token } from "../data/token-graph"
import TokensLabNav from "../ui/TokensLabNav.vue"
import "./tokens-lab.css"

type Cell = { surface: Token; text: Token; ratio: number }
type Family = { id: string; surfaces: Token[]; texts: Token[]; cells: Cell[][]; fails: number }
const role = (token: Token) => token.id.split("/").at(-1) ?? ""
const groups = new Map<string, Token[]>()
for (const token of tokens)
  if (token.tier === "semantic" && token.kind === "color") {
    const key = token.id.split("/").slice(1, 3).join("/")
    groups.set(key, [...(groups.get(key) ?? []), token])
  }
// Une couleur à demi transparente n'a pas de contraste propre : elle dépend de ce qu'il y a dessous.
const opaque = (token: Token) => token.alpha === undefined || token.alpha > 0.98
const families: Family[] = [...groups.entries()]
  .map(([id, list]) => {
    const surfaces = list.filter((t) => role(t).startsWith("surface") && opaque(t))
    const texts = list.filter((t) => role(t).startsWith("on-surface") && opaque(t))
    const cells = surfaces.map((surface) =>
      texts.map((text) => ({ surface, text, ratio: contrast(surface.hex!, text.hex!) })),
    )
    return { id, surfaces, texts, cells, fails: cells.flat().filter((c) => c.ratio < 4.5).length }
  })
  .filter((family) => family.surfaces.length && family.texts.length)

const level = ref<"all" | "ok" | "ui" | "ko">("all")
const LEVELS = [
  { id: "all", label: "Toutes les paires" },
  { id: "ok", label: "Texte courant (4,5:1 et plus)" },
  { id: "ui", label: "Grand texte, icône (3:1 à 4,5:1)" },
  { id: "ko", label: "Échecs (moins de 3:1)" },
] as const
const kindOf = (ratio: number) => (ratio >= 4.5 ? "ok" : ratio >= 3 ? "ui" : "ko")
const all = families.flatMap((family) => family.cells.flat())
const totals = {
  ok: all.filter((c) => kindOf(c.ratio) === "ok").length,
  ui: all.filter((c) => kindOf(c.ratio) === "ui").length,
  ko: all.filter((c) => kindOf(c.ratio) === "ko").length,
}
const visible = computed(() =>
  families.filter(
    (family) =>
      level.value === "all" || family.cells.flat().some((c) => kindOf(c.ratio) === level.value),
  ),
)
const dim = (cell: Cell) => level.value !== "all" && kindOf(cell.ratio) !== level.value
const copied = ref("")
const copyPair = async (cell: Cell) => {
  const text = `background-color: var(${cell.surface.cssVar});\ncolor: var(${cell.text.cssVar});`
  if (await copy(text)) {
    copied.value = cell.surface.id + cell.text.id
    window.setTimeout(() => (copied.value = ""), 1400)
  }
}
</script>

<template>
  <main class="tl">
    <TokensLabNav current="tokens-contrast" />
    <header class="tl-head">
      <span class="tl-eyebrow">Proposition D</span>
      <h1 class="tl-title">Les paires qui passent</h1>
      <p>
        Chaque famille Semantic, ses fonds en lignes, ses textes en colonnes. Le chiffre est le
        ratio de contraste WCAG. Un clic sur une case copie la paire en CSS.
      </p>
    </header>

    <div class="tc-summary">
      <div class="tl-card tc-stat">
        <strong>{{ totals.ok }}</strong><span>paires lisibles en texte courant</span>
      </div>
      <div class="tl-card tc-stat tc-stat--ui">
        <strong>{{ totals.ui }}</strong><span>réservées au grand texte et aux icônes</span>
      </div>
      <div class="tl-card tc-stat tc-stat--ko">
        <strong>{{ totals.ko }}</strong><span>à ne pas associer</span>
      </div>
    </div>
    <div class="tl-chips tc-filters" role="group" aria-label="Niveau de contraste">
      <button
        v-for="item in LEVELS"
        :key="item.id"
        type="button"
        class="tl-chip"
        :aria-pressed="level === item.id"
        @click="level = item.id"
      >
        {{ item.label }}
      </button>
    </div>

    <div class="tc-grid">
      <section v-for="family in visible" :key="family.id" class="tl-card tc-family">
        <h2 class="tl-mono">{{ family.id }}</h2>
        <div class="tc-scroll">
          <table class="tc-table">
            <thead>
              <tr>
                <th scope="col"><span class="tc-corner">fond \ texte</span></th>
                <th v-for="text in family.texts" :key="text.id" scope="col" class="tl-mono">
                  <span class="tl-swatch tc-dot" :style="{ '--swatch': paint(text) }" />
                  {{ role(text) }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in family.cells" :key="family.surfaces[index]!.id">
                <th scope="row" class="tl-mono">
                  <span
                    class="tl-swatch tc-dot"
                    :style="{ '--swatch': paint(family.surfaces[index]!) }"
                  />
                  {{ role(family.surfaces[index]!) }}
                </th>
                <td v-for="cell in row" :key="cell.text.id">
                  <button
                    type="button"
                    class="tc-cell"
                    :class="{ 'is-dim': dim(cell) }"
                    :style="{ backgroundColor: cell.surface.hex, color: cell.text.hex }"
                    :aria-label="`${role(cell.text)} sur ${role(cell.surface)} : ${cell.ratio.toFixed(2)} pour 1, ${rating(cell.ratio)}. Copier la paire.`"
                    @click="copyPair(cell)"
                  >
                    <span class="tc-cell__sample">{{
                      copied === cell.surface.id + cell.text.id ? "Copié" : "Aa"
                    }}</span>
                    <span class="tc-cell__ratio">{{ cell.ratio.toFixed(1) }}</span>
                    <span class="tl-badge" :class="`tl-badge--${kindOf(cell.ratio)}`">{{
                      rating(cell.ratio)
                    }}</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </main>
</template>

<style>
.tc-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}
.tc-stat {
  display: grid;
  gap: 2px;
  padding: 16px 20px;
  border-left: 4px solid #008332;
}
.tc-stat--ui {
  border-left-color: #df7700;
}
.tc-stat--ko {
  border-left-color: #cc1818;
}
.tc-stat strong {
  font-size: 28px;
  font-weight: 700;
}
.tc-stat span {
  color: var(--ink-muted);
  font-size: 13px;
}
.tc-filters {
  margin-bottom: 20px;
}
.tc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(440px, 1fr));
  gap: 16px;
  align-items: start;
}
.tc-family {
  min-width: 0;
  padding: 20px;
}
.tc-family h2 {
  margin: 0 0 14px;
  font-size: 15px;
  font-weight: 600;
}
.tc-scroll {
  overflow-x: auto;
}
.tc-table {
  border-collapse: separate;
  border-spacing: 6px;
  font-size: 12px;
}
.tc-table th {
  padding: 4px 8px;
  color: var(--ink-muted);
  font-weight: 600;
  text-align: left;
  white-space: nowrap;
}
.tc-corner {
  font-weight: 400;
  font-size: 11px;
}
.tc-dot {
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-right: 6px;
  border-radius: 4px;
  vertical-align: -2px;
}
.tc-cell {
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  justify-content: space-between;
  gap: 2px 12px;
  width: 132px;
  padding: 10px 12px;
  border: 1px solid rgb(17 21 29 / 12%);
  border-radius: 10px;
  font: inherit;
  cursor: pointer;
  transition:
    transform 0.15s,
    opacity 0.15s;
}
.tc-cell:hover {
  transform: scale(1.04);
}
.tc-cell.is-dim {
  opacity: 0.18;
}
.tc-cell__sample {
  font-size: 18px;
  font-weight: 700;
}
.tc-cell__ratio {
  font-size: 13px;
  font-weight: 600;
  text-align: right;
}
.tc-cell .tl-badge {
  grid-column: span 2;
  justify-self: start;
}
@media (max-width: 800px) {
  .tc-summary {
    grid-template-columns: 1fr;
  }
}
</style>
