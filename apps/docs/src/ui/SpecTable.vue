<script setup lang="ts">
import DocTag from "./DocTag.vue"

// Tableau de spécifications compact. Une cellule peut être : un texte, une liste (→ pastilles), une couleur (#hex → pastille de couleur),
// ou un objet { tag, tone } pour une pastille colorée.
type Cell =
  | string
  | string[]
  | { tag: string; tone?: "neutral" | "blue" | "violet" | "green" | "amber"; swatch?: string }
defineProps<{ columns: string[]; rows: Cell[][] }>()
const isColor = (v: unknown): v is string => typeof v === "string" && /^#[0-9a-f]{3,8}$/i.test(v)
</script>

<template>
  <div class="spec">
    <table>
      <thead>
        <tr>
          <th v-for="c in columns" :key="c">{{ c }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rows" :key="i">
          <td v-for="(cell, j) in r" :key="j">
            <DocTag v-if="j === 0 && typeof cell === 'string'" mono tone="blue">{{ cell }}</DocTag>
            <template v-else-if="Array.isArray(cell)"
              ><DocTag v-for="t in cell" :key="t" mono>{{ t }}</DocTag></template
            >
            <span v-else-if="typeof cell === 'object'" class="spec__token"
              ><i v-if="cell.swatch" :style="{ background: cell.swatch }" /><DocTag
                :tone="cell.tone"
                mono
                >{{ cell.tag }}</DocTag
              ></span
            >
            <span v-else-if="isColor(cell)" class="spec__color"
              ><i :style="{ background: cell }" />{{ cell }}</span
            >
            <span v-else class="spec__text">{{ cell }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.spec {
  overflow-x: auto;
}
.spec table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.spec th {
  padding: 6px 12px 8px 0;
  text-align: left;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8a95a8;
  white-space: nowrap;
}
.spec td {
  padding: 9px 12px 9px 0;
  border-top: 1px solid #eef1f7;
  vertical-align: top;
}
.spec td .dtag + .dtag {
  margin: 0 0 0 4px;
}
.spec__token {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.spec__token i {
  flex: none;
  width: 14px;
  height: 14px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 5px;
}
.spec__text {
  color: var(--ink-muted);
  line-height: 1.5;
}
.spec__color {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  color: var(--ink);
  white-space: nowrap;
}
.spec__color i {
  width: 14px;
  height: 14px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 5px;
}
</style>
