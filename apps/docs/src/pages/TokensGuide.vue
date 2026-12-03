<script setup lang="ts">
// Proposition B : le guide de choix. On part du besoin (un fond, un texte, un espacement), on
// compose une carte avec les tokens Semantic, et la page dit si la paire est lisible et donne le
// CSS à copier.
import { computed, reactive, ref } from "vue"
import { contrast, rating } from "../data/color"
import { byId, copy, display, paint, tokens, type Token } from "../data/token-graph"
import TokensLabNav from "../ui/TokensLabNav.vue"
import "./tokens-lab.css"

type Slot = "surface" | "text" | "border" | "radius" | "padding" | "gap"
const NEEDS: { id: Slot; label: string; question: string; hint: string }[] = [
  {
    id: "surface",
    label: "Un fond",
    question: "Sur quoi pose-t-on le contenu ?",
    hint: "Les tokens `surface`.",
  },
  {
    id: "text",
    label: "Un texte, une icône",
    question: "Que lit-on dessus ?",
    hint: "Les tokens `on-surface`, toujours pris dans la même famille que le fond.",
  },
  {
    id: "border",
    label: "Une bordure",
    question: "Faut-il un contour ?",
    hint: "Les tokens `border`.",
  },
  {
    id: "radius",
    label: "Un arrondi",
    question: "Quel rayon ?",
    hint: "L'échelle `dimension/radius`.",
  },
  {
    id: "padding",
    label: "Un retrait",
    question: "Quel espace à l'intérieur ?",
    hint: "Les échelles `dimension/padding-x` et `padding-y`.",
  },
  {
    id: "gap",
    label: "Un écart",
    question: "Quel espace entre les éléments ?",
    hint: "L'échelle `dimension/gap`.",
  },
]
const semantic = tokens.filter((token) => token.tier === "semantic")
const role = (token: Token) => token.id.split("/").at(-1) ?? ""
const candidates: Record<Slot, Token[]> = {
  surface: semantic.filter((t) => t.kind === "color" && role(t).startsWith("surface")),
  text: semantic.filter((t) => t.kind === "color" && role(t).startsWith("on-surface")),
  border: semantic.filter((t) => t.kind === "color" && role(t).startsWith("border")),
  radius: semantic.filter((t) => t.id.startsWith("dimension/radius/") && t.kind === "dimension"),
  padding: semantic.filter((t) => t.id.startsWith("dimension/padding-x/") && Number(t.value) <= 48),
  gap: semantic.filter((t) => t.id.startsWith("dimension/gap/") && Number(t.value) <= 48),
}
// Les couleurs se rangent par intention : action, scène, retour d'information.
const FAMILIES: { id: string; label: string; hint: string }[] = [
  { id: "scene", label: "Scène", hint: "Le décor : pages, cartes, zones de contenu." },
  { id: "action", label: "Action", hint: "Ce qui se clique : boutons, liens, choix." },
  { id: "feedback", label: "Retour d'information", hint: "Un statut : succès, alerte, erreur." },
]
const need = ref<Slot>("surface")
const family = ref("scene")
const isColor = computed(() => ["surface", "text", "border"].includes(need.value))
const sortNumber = (a: Token, b: Token) => Number(a.value) - Number(b.value)
const list = computed(() =>
  isColor.value
    ? candidates[need.value].filter((token) => token.id.split("/")[1] === family.value)
    : [...candidates[need.value]].sort(sortNumber),
)
// Regroupe les couleurs par sous-famille (action/primary, scene/default…).
const groups = computed(() => {
  const map = new Map<string, Token[]>()
  for (const token of list.value) {
    const key = isColor.value ? token.id.split("/").slice(1, 3).join("/") : "échelle"
    map.set(key, [...(map.get(key) ?? []), token])
  }
  return [...map.entries()]
})
const pick = reactive<Record<Slot, string>>({
  surface: "color/scene/default/surface",
  text: "color/scene/default/on-surface",
  border: "color/scene/default/border-subtle",
  radius: "dimension/radius/16",
  padding: "dimension/padding-x/20",
  gap: "dimension/gap/8",
})
const chosen = (slot: Slot) => byId.get(pick[slot])
const ratio = computed(() => {
  const [bg, fg] = [chosen("surface")?.hex, chosen("text")?.hex]
  return bg && fg ? contrast(bg, fg) : 0
})
// Un fond et un texte pris dans deux familles différentes : le contraste n'est plus garanti.
const sameFamily = computed(
  () =>
    pick.surface.split("/").slice(0, 3).join("/") === pick.text.split("/").slice(0, 3).join("/"),
)
const css = computed(() =>
  [
    ".ma-carte {",
    `  background-color: var(${chosen("surface")?.cssVar});`,
    `  color: var(${chosen("text")?.cssVar});`,
    `  border: var(--rt-dimension-stroke-1) solid var(${chosen("border")?.cssVar});`,
    `  border-radius: var(${chosen("radius")?.cssVar});`,
    `  padding: var(${chosen("padding")?.cssVar});`,
    `  gap: var(${chosen("gap")?.cssVar});`,
    "}",
  ].join("\n"),
)
const copied = ref(false)
const copyCss = async () => {
  if (await copy(css.value)) {
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1400)
  }
}
const short = (token?: Token) => token?.id.split("/").slice(1).join("/") ?? ""
</script>

<template>
  <main class="tl">
    <TokensLabNav current="tokens-guide" />
    <header class="tl-head">
      <span class="tl-eyebrow">Proposition B</span>
      <h1 class="tl-title">Quel token pour quoi ?</h1>
      <p>
        Partez du besoin, pas du nom. Composez une carte pièce par pièce avec les tokens Semantic :
        la page vérifie le contraste au fur et à mesure et vous donne le CSS.
      </p>
    </header>

    <div class="tg-layout">
      <section class="tg-steps">
        <div class="tl-card tg-step">
          <h2><span class="tg-num">1</span>De quoi avez-vous besoin ?</h2>
          <div class="tg-needs">
            <button
              v-for="item in NEEDS"
              :key="item.id"
              type="button"
              class="tg-need"
              :aria-pressed="need === item.id"
              @click="need = item.id"
            >
              <strong>{{ item.label }}</strong>
              <span class="tl-mono">{{ short(chosen(item.id)) }}</span>
            </button>
          </div>
        </div>

        <div v-if="isColor" class="tl-card tg-step">
          <h2><span class="tg-num">2</span>Dans quelle intention ?</h2>
          <div class="tg-needs tg-needs--three">
            <button
              v-for="item in FAMILIES"
              :key="item.id"
              type="button"
              class="tg-need"
              :aria-pressed="family === item.id"
              @click="family = item.id"
            >
              <strong>{{ item.label }}</strong><span>{{ item.hint }}</span>
            </button>
          </div>
        </div>

        <div class="tl-card tg-step">
          <h2>
            <span class="tg-num">{{ isColor ? 3 : 2 }}</span>{{
              NEEDS.find((item) => item.id === need)?.question
            }}
          </h2>
          <p class="tg-hint">{{ NEEDS.find((item) => item.id === need)?.hint }}</p>
          <div v-for="[name, items] in groups" :key="name" class="tg-group">
            <h3 v-if="isColor" class="tl-mono">{{ name }}</h3>
            <div class="tg-options" :class="{ 'tg-options--dims': !isColor }">
              <button
                v-for="token in items"
                :key="token.id"
                type="button"
                class="tg-option"
                :aria-pressed="pick[need] === token.id"
                :title="token.id"
                @click="pick[need] = token.id"
              >
                <span v-if="isColor" class="tl-swatch" :style="{ '--swatch': paint(token) }" />
                <span v-else class="tg-dim" aria-hidden="true">
                  <i
                    :style="
                      need === 'radius'
                        ? { borderRadius: `${Math.min(Number(token.value), 14)}px 0 0 0` }
                        : { width: `${Math.max(2, Number(token.value))}px` }
                    "
                    :class="{ 'tg-dim__corner': need === 'radius' }"
                  />
                </span>
                <span class="tg-option__name tl-mono">{{
                  isColor ? token.id.split("/").at(-1) : token.id.split("/").at(-1)
                }}</span>
                <span class="tg-option__value">{{ display(token) }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <aside class="tg-result">
        <div class="tl-card tg-preview">
          <h2>Votre carte</h2>
          <div class="tg-stage">
            <div
              class="tg-demo"
              :style="{
                backgroundColor: paint(chosen('surface')!),
                color: paint(chosen('text')!),
                border: `1px solid ${paint(chosen('border')!)}`,
                borderRadius: `${chosen('radius')?.value}px`,
                padding: `${chosen('padding')?.value}px`,
                gap: `${chosen('gap')?.value}px`,
              }"
            >
              <strong>Vidange et filtres</strong>
              <span>Jeudi 10 décembre, 9 h 30</span>
              <span>Norauto Lille–Englos</span>
            </div>
          </div>
          <div class="tg-verdict">
            <span
              class="tl-badge"
              :class="ratio >= 4.5 ? 'tl-badge--ok' : ratio >= 3 ? 'tl-badge--ui' : 'tl-badge--ko'"
              >{{ rating(ratio) }}</span
            >
            <span>
              Contraste du texte sur le fond : <strong>{{ ratio.toFixed(2) }}:1</strong>.
              {{
                ratio >= 4.5
                  ? "Lisible pour un texte courant."
                  : ratio >= 3
                    ? "Suffisant pour un grand titre ou une icône, pas pour un texte courant."
                    : "Illisible : changez le fond ou le texte."
              }}
            </span>
          </div>
          <p v-if="!sameFamily" class="tg-warn">
            Le fond et le texte viennent de deux familles différentes. Dans une même famille, la
            paire <span class="tl-mono">surface</span> / <span class="tl-mono">on-surface</span> est
            pensée pour aller ensemble.
          </p>
        </div>

        <div class="tl-card tg-code">
          <div class="tg-code__head">
            <h2>Le CSS</h2>
            <button type="button" class="tl-copy" :class="{ 'is-done': copied }" @click="copyCss">
              {{ copied ? "Copié" : "Copier" }}
            </button>
          </div>
          <pre class="tl-mono">{{ css }}</pre>
        </div>
      </aside>
    </div>
  </main>
</template>

<style>
.tg-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 440px;
  gap: 16px;
  align-items: start;
}
.tg-steps {
  display: grid;
  gap: 16px;
}
.tg-step {
  padding: 20px;
}
.tg-step h2,
.tg-preview h2,
.tg-code h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  font-size: 16px;
  font-weight: 700;
}
.tg-num {
  display: grid;
  width: 26px;
  height: 26px;
  place-items: center;
  border-radius: 999px;
  background: var(--blue);
  color: #fff;
  font-size: 13px;
}
.tg-hint {
  margin: -6px 0 14px;
  color: var(--ink-muted);
  font-size: 13px;
}
.tg-needs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.tg-need {
  display: grid;
  gap: 4px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.15s,
    background-color 0.15s,
    transform 0.15s;
}
.tg-need:hover {
  border-color: var(--blue-border);
  transform: translateY(-1px);
}
.tg-need[aria-pressed="true"] {
  border-color: var(--blue);
  background: var(--blue-soft);
}
.tg-need strong {
  font-size: 14px;
}
.tg-need span {
  overflow: hidden;
  color: var(--ink-muted);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tg-needs--three .tg-need span {
  white-space: normal;
  font-size: 12px;
  line-height: 1.35;
}
.tg-group + .tg-group {
  margin-top: 16px;
}
.tg-group h3 {
  margin: 0 0 8px;
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 600;
}
.tg-options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 6px;
}
.tg-options--dims {
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
}
.tg-option {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  align-items: center;
  column-gap: 10px;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.tg-option .tl-swatch,
.tg-option .tg-dim {
  grid-row: span 2;
}
.tg-option:hover {
  border-color: var(--blue-border);
  background: var(--blue-surface);
}
.tg-option[aria-pressed="true"] {
  border-color: var(--blue);
  background: var(--blue-soft);
  box-shadow: inset 0 0 0 1px var(--blue);
}
.tg-option__name {
  overflow: hidden;
  font-size: 12px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tg-option__value {
  color: var(--ink-muted);
  font-size: 11px;
}
.tg-dim {
  display: flex;
  align-items: center;
  width: 28px;
  height: 28px;
  overflow: hidden;
}
.tg-dim i {
  display: block;
  height: 12px;
  border-radius: 3px;
  background: var(--blue);
}
.tg-dim i.tg-dim__corner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--blue);
  border-right: 0;
  border-bottom: 0;
  background: none;
}
.tg-result {
  position: sticky;
  top: 84px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  min-width: 0;
}
.tg-preview,
.tg-code {
  min-width: 0;
  padding: 20px;
}
.tg-stage {
  display: grid;
  min-height: 200px;
  place-items: center;
  padding: 24px;
  border-radius: 12px;
  background:
    radial-gradient(circle, #d9deea 1px, transparent 1px) 0 0 / 14px 14px,
    var(--canvas);
}
.tg-demo {
  display: flex;
  flex-direction: column;
  min-width: 240px;
  font-size: 14px;
  transition: all 0.3s cubic-bezier(0.34, 1.3, 0.64, 1);
}
.tg-demo strong {
  font-size: 16px;
}
.tg-verdict {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 14px;
  font-size: 13px;
  line-height: 1.45;
}
.tg-warn {
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: #fff0de;
  color: #6b3900;
  font-size: 12px;
  line-height: 1.45;
}
.tg-code__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.tg-code pre {
  margin: 0;
  padding: 14px;
  overflow: auto;
  border-radius: 10px;
  background: var(--canvas);
  color: var(--ink);
  font-size: 12px;
  line-height: 1.6;
}
@media (max-width: 1000px) {
  .tg-layout {
    grid-template-columns: 1fr;
  }
  .tg-result {
    position: static;
  }
  .tg-needs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
