<script setup lang="ts">
import { computed, onMounted, ref } from "vue"
import type { Contract } from "../registry"

// Comportement : un état à la fois sur le composant réel, puis trois volets qu'on parcourt au
// lieu d'un bloc de texte : clavier, accessibilité, mouvement. Tout vient du contrat.
const props = defineProps<{ contract: Contract; states: string[] }>()
const state = defineModel<string>("state", { default: "default" })

const STATE_TEXT: Record<string, [string, string]> = {
  default: ["Au repos", "L'état de départ, sans interaction."],
  hover: ["Survol", "Le pointeur est sur le composant : il signale qu'il réagit."],
  focus: ["Focus clavier", "Atteint avec Tab : l'anneau de focus le désigne sans ambiguïté."],
  active: ["Pression", "Pendant l'appui : le composant accuse réception du geste."],
  disabled: ["Indisponible", "Non interactif : il sort de l'ordre de tabulation."],
}
const tabs = computed(() => [
  { id: "keyboard", label: "Clavier", count: props.contract.a11y.keyboard.length },
  { id: "a11y", label: "Accessibilité", count: props.contract.a11y.rules.length },
  { id: "motion", label: "Mouvement", count: props.contract.motion?.length ?? 0 },
])
const tab = ref("keyboard")
onMounted(() => {
  if (!props.contract.a11y.keyboard.length) tab.value = "a11y"
})

// Une règle qui cite un critère WCAG l'affiche en étiquette.
const rules = computed(() =>
  props.contract.a11y.rules.map((rule) => {
    const match = rule.match(/\s*\(WCAG ([\d.]+)\)/)
    return { text: match ? rule.replace(match[0], "") : rule, wcag: match?.[1] }
  }),
)
const keys = (value: string) => value.split(/,\s*/)

// Mouvement : durée et courbe résolues depuis les tokens, avec une démonstration qu'on rejoue.
const resolved = ref<Record<string, string>>({})
onMounted(() => {
  const style = getComputedStyle(document.documentElement)
  for (const item of props.contract.motion ?? [])
    for (const token of [item.duration, item.easing])
      resolved.value[token] = style.getPropertyValue(token).trim()
})
const curve = (easing: string) => {
  const points = resolved.value[easing]?.match(/-?[\d.]+/g)?.map(Number)
  if (!points || points.length !== 4) return ""
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = points
  // Repère de 100 par 100, origine en bas à gauche, avec de la marge pour un rebond.
  const y = (value: number) => 80 - value * 60
  return `M 10 ${y(0)} C ${10 + x1 * 80} ${y(y1)}, ${10 + x2 * 80} ${y(y2)}, 90 ${y(1)}`
}
const played = ref<number | null>(null)
const play = (index: number) => {
  played.value = null
  requestAnimationFrame(() => requestAnimationFrame(() => (played.value = index)))
}
const short = (token: string) => token.replace("--rt-motion-", "")
</script>

<template>
  <div class="bhv">
    <div class="bhv__live">
      <div class="bhv__stage"><slot /></div>
      <div class="bhv__states" role="group" aria-label="État montré">
        <button
          v-for="name in states"
          :key="name"
          type="button"
          :class="{ 'is-selected': state === name }"
          @click="state = name"
        >
          {{ name }}
        </button>
      </div>
      <p class="bhv__state">
        <strong>{{ STATE_TEXT[state]?.[0] ?? state }}</strong>
        {{ STATE_TEXT[state]?.[1] }}
      </p>
      <p class="bhv__element">
        Élément rendu : <code>{{ contract.a11y.element }}</code>
        <template v-if="contract.a11y.role">
          · rôle <code>{{ contract.a11y.role }}</code></template
        >
      </p>
    </div>

    <div class="bhv__detail">
      <div class="bhv__tabs" role="tablist">
        <button
          v-for="item in tabs"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="tab === item.id"
          :class="{ 'is-selected': tab === item.id }"
          :disabled="!item.count"
          @click="tab = item.id"
        >
          {{ item.label }}<span>{{ item.count }}</span>
        </button>
      </div>

      <ul v-if="tab === 'keyboard'" class="bhv__keys">
        <li v-for="item in contract.a11y.keyboard" :key="item.keys">
          <span class="bhv__kbd"
            ><kbd v-for="key in keys(item.keys)" :key="key">{{ key }}</kbd></span
          >
          <span>{{ item.action }}</span>
        </li>
      </ul>

      <ul v-else-if="tab === 'a11y'" class="bhv__rules">
        <li v-for="rule in rules" :key="rule.text">
          <span class="bhv__check" aria-hidden="true">✓</span>
          <span>{{ rule.text }}</span>
          <a
            v-if="rule.wcag"
            class="bhv__wcag"
            :href="`https://www.w3.org/WAI/WCAG22/quickref/#:~:text=${rule.wcag}`"
            target="_blank"
            rel="noreferrer"
            >WCAG {{ rule.wcag }}</a
          >
        </li>
      </ul>

      <ul v-else class="bhv__motion">
        <li v-for="(item, index) in contract.motion ?? []" :key="item.trigger + item.property">
          <div class="bhv__motion-text">
            <strong>{{ item.trigger }}</strong>
            <span>{{ item.property }}</span>
            <div class="bhv__chips">
              <code :title="item.duration"
                >{{ short(item.duration) }} · {{ resolved[item.duration] }}</code
              >
              <code :title="item.easing">{{ short(item.easing) }}</code>
            </div>
          </div>
          <button
            type="button"
            class="bhv__play"
            :aria-label="`Rejouer : ${item.trigger}`"
            @click="play(index)"
          >
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path d="M 10 80 L 90 80 M 10 20 L 90 20" class="bhv__grid" />
              <path :d="curve(item.easing)" class="bhv__curve" />
            </svg>
            <span class="bhv__track">
              <i
                :class="{ 'is-played': played === index }"
                :style="{
                  transitionDuration: played === index ? resolved[item.duration] : '0s',
                  transitionTimingFunction: resolved[item.easing],
                }"
              />
            </span>
            <small>Rejouer</small>
          </button>
        </li>
        <li class="bhv__reduced">
          Toutes ces transitions sont coupées quand le système demande moins d’animations
          (<code>prefers-reduced-motion</code>).
        </li>
      </ul>
    </div>
  </div>
</template>

<style>
.bhv {
  display: grid;
  grid-template-columns: minmax(260px, 0.8fr) minmax(0, 1.2fr);
  gap: 28px;
  align-items: start;
}
.bhv__live {
  display: grid;
  gap: 12px;
}
.bhv__stage {
  display: grid;
  place-items: center;
  min-height: 180px;
  padding: 24px 16px;
  overflow: hidden;
  border-radius: 14px;
  background-color: #fafcff;
  background-image: radial-gradient(rgba(0, 68, 203, 0.1) 1px, transparent 1px);
  background-size: 14px 14px;
  box-shadow: inset 0 0 0 1px #eef1f7;
}
.bhv__states,
.bhv__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  padding: 3px;
  border-radius: 10px;
  background: #f1f4fb;
}
.bhv__states button,
.bhv__tabs button {
  flex: 1;
  padding: 6px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 13px;
  color: var(--ink-muted);
  white-space: nowrap;
}
.bhv__states button.is-selected,
.bhv__tabs button.is-selected {
  background: #fff;
  box-shadow: 0 1px 2px rgba(35, 55, 90, 0.12);
  color: var(--ink);
  font-weight: 500;
}
.bhv__tabs button:disabled {
  opacity: 0.45;
}
.bhv__tabs button span {
  margin-left: 6px;
  padding: 0 6px;
  border-radius: 99px;
  background: #e6ebf7;
  font-size: 11px;
}
.bhv__state {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--ink-muted);
}
.bhv__state strong {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}
.bhv__element {
  margin: 0;
  font-size: 12.5px;
  color: var(--ink-muted);
}
.bhv code {
  padding: 1px 6px;
  border-radius: 6px;
  background: #f1f4fb;
  font-size: 11.5px;
  color: var(--ink);
}
.bhv__detail {
  display: grid;
  gap: 14px;
  min-width: 0;
}
.bhv__keys,
.bhv__rules,
.bhv__motion {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.bhv__keys li {
  display: grid;
  grid-template-columns: minmax(150px, auto) minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  font-size: 13.5px;
}
.bhv__kbd {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.bhv kbd {
  padding: 2px 8px;
  border: 1px solid #cfd8ea;
  border-bottom-width: 2px;
  border-radius: 6px;
  background: #fff;
  font:
    500 12px/18px ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: var(--ink);
}
.bhv__rules li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 10px;
  align-items: start;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  font-size: 13.5px;
  line-height: 1.5;
}
.bhv__check {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  border-radius: 99px;
  background: #e3fde7;
  font-size: 11px;
  color: #008332;
}
.bhv__wcag {
  padding: 1px 8px;
  border-radius: 99px;
  background: #eff6ff;
  font-size: 11.5px;
  color: #0a4fc2;
  text-decoration: none;
  white-space: nowrap;
}
.bhv__wcag:hover {
  background: #dbe9ff;
}
.bhv__motion li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 168px;
  gap: 16px;
  align-items: center;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
}
.bhv__motion-text {
  display: grid;
  gap: 4px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--ink-muted);
}
.bhv__motion-text strong {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink);
}
.bhv__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}
.bhv__play {
  display: grid;
  gap: 6px;
  justify-items: stretch;
  padding: 8px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #fafcff;
}
.bhv__play:hover {
  border-color: #bcd3ff;
}
.bhv__play svg {
  width: 100%;
  height: 56px;
}
.bhv__grid {
  fill: none;
  stroke: #dfe6f3;
  stroke-width: 1;
  stroke-dasharray: 3 3;
}
.bhv__curve {
  fill: none;
  stroke: #0055ff;
  stroke-width: 2.5;
  stroke-linecap: round;
}
.bhv__track {
  position: relative;
  height: 10px;
  border-radius: 99px;
  background: #e6ebf7;
}
.bhv__track i {
  position: absolute;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 99px;
  background: #0055ff;
  transition-property: left;
}
.bhv__track i.is-played {
  left: calc(100% - 10px);
}
.bhv__play small {
  font-size: 11.5px;
  color: #0a4fc2;
}
.bhv__motion li.bhv__reduced {
  display: block;
  border-style: dashed;
  font-size: 12.5px;
  color: var(--ink-muted);
}
@media (max-width: 900px) {
  .bhv {
    grid-template-columns: 1fr;
  }
}
</style>
