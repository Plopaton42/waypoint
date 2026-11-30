<script setup lang="ts">
import { Check, X } from "lucide-vue-next"
import type { VNode } from "vue"

export interface DoDontCase {
  caption: string
  render: () => VNode | VNode[]
}
export interface DoDontPair {
  title: string
  do: DoDontCase
  dont: DoDontCase
}
defineProps<{ pairs: DoDontPair[] }>()
</script>

<template>
  <div class="dd">
    <article v-for="p in pairs" :key="p.title" class="dd__pair">
      <h3>{{ p.title }}</h3>
      <div class="dd__cols">
        <figure class="dd__case is-do">
          <div class="dd__demo"><component :is="p.do.render" /></div>
          <figcaption>
            <Check class="dd__icon" aria-label="À faire" /><span>{{ p.do.caption }}</span>
          </figcaption>
        </figure>
        <figure class="dd__case is-dont">
          <div class="dd__demo"><component :is="p.dont.render" /></div>
          <figcaption>
            <X class="dd__icon" aria-label="À éviter" /><span>{{ p.dont.caption }}</span>
          </figcaption>
        </figure>
      </div>
    </article>
  </div>
</template>

<style>
/* Liste légère : une ligne par règle, sans cadre ni liseré coloré ; l’état est porté par l’icône et la légende. */
.dd {
  display: grid;
}
.dd__pair {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 8px 28px;
  padding: 18px 0;
  border-top: 1px solid #eef1f7;
}
.dd__pair:first-child {
  border-top: 0;
  padding-top: 0;
}
.dd__pair h3 {
  margin: 4px 0 0;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.4;
}
.dd__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.dd__case {
  display: grid;
  gap: 8px;
  margin: 0;
}
.dd__demo {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 84px;
  padding: 14px;
  border-radius: 12px;
  background: #f7f9fe;
}
.dd__case figcaption {
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr);
  gap: 6px;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--ink-muted);
}
.dd__icon {
  width: 14px;
  height: 14px;
  margin-top: 2px;
  stroke-width: 2.6;
}
.is-do .dd__icon {
  color: #1f9d55;
}
.is-dont .dd__icon {
  color: #d4351c;
}
@media (max-width: 900px) {
  .dd__pair {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 600px) {
  .dd__cols {
    grid-template-columns: 1fr;
  }
}
</style>
