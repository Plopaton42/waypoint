<script setup lang="ts">
import { Check, Minus, TriangleAlert, X } from "lucide-vue-next"
import { computed } from "vue"
import report from "virtual:status"
import DocSection from "../ui/DocSection.vue"
import DocTag from "../ui/DocTag.vue"
import LibraryHero from "../ui/LibraryHero.vue"

// Avancement des composants : chaque case vient de tools/report/status.mjs, calculé au build
// depuis les dossiers de components/. Rien n'est saisi ici.
type State = "ok" | "ko" | "warn" | "na"
const STATE: Record<State, { label: string; icon: typeof Check }> = {
  ok: { label: "Fait", icon: Check },
  ko: { label: "Manque", icon: X },
  warn: { label: "À vérifier", icon: TriangleAlert },
  na: { label: "Non mesuré", icon: Minus },
}

const components = report.components
const done = components.filter((c) => c.done).length
const stats = [
  { value: `${done}/${components.length}`, label: "composants terminés" },
  { value: String(report.criteria.length), label: "critères calculés" },
  { value: `${report.modes.found.length}/${report.modes.target}`, label: "modes de tokens" },
]
// Par critère : combien de composants le remplissent.
const totals = computed(() =>
  report.criteria.map((criterion) => {
    const states = components.map((c) => c.checks[criterion.id]?.state)
    return states.every((s) => s === "na")
      ? "–"
      : `${states.filter((s) => s === "ok").length}/${components.length}`
  }),
)
const gaps = computed(() =>
  components
    .filter((c) => !c.done)
    .map((c) => ({
      component: c,
      items: report.criteria
        .map((criterion) => ({ criterion, check: c.checks[criterion.id] }))
        // Les modes sont communs à tous et le statut est affiché à côté du nom : pas de doublon.
        .filter(({ criterion }) => criterion.id !== "modes" && criterion.id !== "status")
        .filter(({ check }) => check && (check.state === "ko" || check.state === "warn")),
    })),
)
const stateOf = (value: string | undefined) => STATE[(value ?? "na") as State]
</script>

<template>
  <main class="showcase">
    <LibraryHero
      active="progress"
      eyebrow="SUIVI"
      title="Avancement"
      lead="Chaque composant face à la définition de « terminé ». Les cases sont calculées depuis les fichiers du dossier de chaque composant à chaque publication de la vitrine : rien n’est déclaré à la main."
      :stats="stats"
    />

    <div class="pg">
      <DocSection
        id="matrice"
        kicker="TABLEAU DE BORD"
        title="Composants et critères"
        lead="Un composant est terminé quand toutes ses cases mesurées sont faites. Survolez une case pour son résumé ; le détail de ce qui manque suit le tableau."
      >
        <div class="pg-legend" aria-hidden="true">
          <span v-for="(meta, key) in STATE" :key="key" class="pg-legend__item">
            <span class="pg-cell" :class="`is-${key}`"><component :is="meta.icon" /></span>
            {{ meta.label }}
          </span>
        </div>
        <div class="pg-table">
          <table>
            <caption class="pg-sr">
              Avancement de chaque composant, critère par critère
            </caption>
            <thead>
              <tr>
                <th scope="col">Composant</th>
                <th v-for="criterion in report.criteria" :key="criterion.id" scope="col">
                  <span :title="criterion.description">{{ criterion.label }}</span>
                </th>
                <th scope="col">Terminé</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in components" :key="c.name">
                <th scope="row">
                  <a :href="`#/${c.name}`">{{ c.title }}</a>
                  <small>{{ c.category }}</small>
                </th>
                <td v-for="criterion in report.criteria" :key="criterion.id">
                  <span
                    class="pg-cell"
                    :class="`is-${c.checks[criterion.id]?.state ?? 'na'}`"
                    :title="c.checks[criterion.id]?.summary"
                  >
                    <component
                      :is="stateOf(c.checks[criterion.id]?.state).icon"
                      aria-hidden="true"
                    />
                    <span class="pg-sr"
                      >{{ stateOf(c.checks[criterion.id]?.state).label }} :
                      {{ c.checks[criterion.id]?.summary }}</span
                    >
                  </span>
                </td>
                <td>
                  <DocTag :tone="c.done ? 'green' : 'neutral'">{{
                    c.done ? "Terminé" : "En cours"
                  }}</DocTag>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Remplis</th>
                <td v-for="(total, i) in totals" :key="i">{{ total }}</td>
                <td>{{ done }}/{{ components.length }}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </DocSection>

      <DocSection
        id="manques"
        kicker="À FAIRE"
        title="Ce qui manque, composant par composant"
        lead="Les cases rouges et orange du tableau, avec leur détail. Les modes de tokens, communs à tous les composants, et le statut du contrat, affiché à côté du nom, ne sont pas répétés."
      >
        <div class="pg-gaps">
          <article v-for="gap in gaps" :key="gap.component.name" class="pg-gap">
            <header>
              <a :href="`#/${gap.component.name}`">{{ gap.component.title }}</a>
              <DocTag mono>{{ gap.component.status }}</DocTag>
            </header>
            <p v-if="!gap.items.length" class="pg-gap__empty">
              Il ne reste que le statut du contrat et les modes de tokens.
            </p>
            <ul v-else>
              <li v-for="item in gap.items" :key="item.criterion.id">
                <span class="pg-cell" :class="`is-${item.check?.state}`"
                  ><component :is="stateOf(item.check?.state).icon" aria-hidden="true"
                /></span>
                <div>
                  <strong>{{ item.criterion.label }}</strong>
                  <span>{{ item.check?.summary }}</span>
                  <ul v-if="item.check?.details.length" class="pg-gap__details">
                    <li v-for="detail in item.check?.details" :key="detail">{{ detail }}</li>
                  </ul>
                </div>
              </li>
            </ul>
          </article>
        </div>
      </DocSection>

      <DocSection
        id="definition"
        kicker="DÉFINITION"
        title="Ce que « terminé » veut dire"
        lead="Chaque critère est calculé par tools/report/status.mjs. Pour le relancer en local : pnpm report:status."
      >
        <dl class="pg-defs">
          <div v-for="criterion in report.criteria" :key="criterion.id">
            <dt>{{ criterion.label }}</dt>
            <dd>{{ criterion.description }}</dd>
          </div>
        </dl>
      </DocSection>
    </div>
  </main>
</template>

<style>
.pg {
  display: grid;
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px 64px;
}
.pg-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.pg-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 16px;
  font-size: 13px;
  color: var(--ink-muted);
}
.pg-legend__item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.pg-cell {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
}
.pg-cell svg {
  width: 14px;
  height: 14px;
  stroke-width: 2.5;
}
.pg-cell.is-ok {
  background: #e9f7ef;
  color: #17703d;
}
.pg-cell.is-ko {
  background: #fdecea;
  color: #b2392b;
}
.pg-cell.is-warn {
  background: #fff4e0;
  color: #9a5b00;
}
.pg-cell.is-na {
  background: #f2f4f9;
  color: #8a95a8;
}
.pg-table {
  overflow-x: auto;
}
.pg-table table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.pg-table thead th {
  padding: 6px 8px 10px;
  text-align: center;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8a95a8;
  white-space: nowrap;
}
.pg-table thead th:first-child {
  text-align: left;
  padding-left: 0;
}
.pg-table thead th span {
  cursor: help;
}
.pg-table tbody th,
.pg-table tfoot th {
  padding: 8px 12px 8px 0;
  text-align: left;
  font-weight: 500;
  white-space: nowrap;
}
.pg-table tbody th a {
  color: var(--ink);
  text-decoration: none;
}
.pg-table tbody th a:hover {
  color: var(--blue);
  text-decoration: underline;
}
.pg-table tbody th small {
  display: block;
  font-size: 11.5px;
  font-weight: 400;
  color: var(--ink-muted);
}
.pg-table td {
  padding: 8px;
  text-align: center;
}
.pg-table tbody tr {
  border-top: 1px solid #eef1f7;
}
.pg-table tfoot tr {
  border-top: 1px solid var(--line);
  color: var(--ink-muted);
  font-variant-numeric: tabular-nums;
}
.pg-gaps {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}
.pg-gap {
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
}
.pg-gap header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.pg-gap header a {
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
  text-decoration: none;
}
.pg-gap header a:hover {
  color: var(--blue);
  text-decoration: underline;
}
.pg-gap > ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pg-gap > ul > li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-size: 13px;
  line-height: 1.5;
}
.pg-gap > ul > li strong {
  margin-right: 6px;
  font-weight: 600;
  color: var(--ink);
}
.pg-gap > ul > li span {
  color: var(--ink-muted);
}
.pg-gap__details {
  margin: 4px 0 0;
  padding-left: 16px;
  font-size: 12px;
  color: var(--ink-muted);
  overflow-wrap: anywhere;
}
.pg-gap__empty {
  margin: 0;
  font-size: 13px;
  color: var(--ink-muted);
}
.pg-defs {
  display: grid;
  gap: 12px;
  margin: 0;
}
.pg-defs div {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 16px;
  font-size: 13.5px;
  line-height: 1.5;
}
.pg-defs dt {
  font-weight: 600;
  color: var(--ink);
}
.pg-defs dd {
  margin: 0;
  color: var(--ink-muted);
}
</style>
