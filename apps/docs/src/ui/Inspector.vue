<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"

// Inspecteur : le composant réel, agrandi, qu'on survole partie par partie. Pour chaque partie,
// il lit ce que le navigateur a calculé (taille, padding, gap, rayon, couleurs, texte) et retrouve
// dans le CSS du composant le token qui pilote chaque valeur. Rien n'est déclaré à la main :
// les parties sont les éléments qui portent une classe `.rt-<nom>`.
const props = defineProps<{ name: string; title: string; states: string[] }>()
const state = defineModel<string>("state", { default: "default" })

type Part = { el: HTMLElement; id: string; label: string; depth: number }
type Box = { x: number; y: number; w: number; h: number }
type Row = { label: string; value: string; tokens: string[]; swatch?: string; flag?: boolean }
type Group = { title: string; rows: Row[] }

const stage = ref<HTMLElement>()
const live = ref<HTMLElement>()
const parts = ref<Part[]>([])
const boxes = ref(new Map<string, Box>())
const scale = ref(1)
const hovered = ref<string | null>(null)
const pinned = ref<string | null>(null)
const copied = ref("")
const activeId = computed(() => hovered.value ?? pinned.value ?? parts.value[0]?.id ?? null)
const active = computed(() => parts.value.find((part) => part.id === activeId.value))
const activeBox = computed(() => (activeId.value ? boxes.value.get(activeId.value) : undefined))

// --- Parties : chaque élément du composant qui porte une de ses classes -----------------------
const prefix = computed(() => `rt-${props.name}`)
const ownClass = (el: Element) =>
  [...el.classList].find((name) => name === prefix.value || name.startsWith(`${prefix.value}__`))
const collect = () => {
  const root = live.value
  if (!root) return
  const found: Part[] = []
  const walk = (el: Element, depth: number) => {
    const name = ownClass(el)
    let next = depth
    if (name && el instanceof HTMLElement && el.getClientRects().length) {
      const same = found.filter((part) => part.label === name).length
      found.push({ el, id: `${name}#${same}`, label: name, depth })
      next = depth + 1
    } else if (name && el instanceof SVGElement && el.getClientRects().length) {
      const same = found.filter((part) => part.label === name).length
      found.push({ el: el as unknown as HTMLElement, id: `${name}#${same}`, label: name, depth })
    }
    for (const child of el.children) walk(child, next)
  }
  walk(root, 0)
  // Rien n'a bougé : on garde la liste. Un rendu réécrit l'attribut `value` d'un champ, ce qui
  // relancerait la mesure sans fin.
  const known = parts.value
  const same =
    found.length === known.length &&
    found.every((part, i) => part.el === known[i]?.el && part.id === known[i]?.id)
  if (!same) parts.value = found
}
let previous = 0
const measure = async () => {
  await nextTick()
  collect()
  const root = stage.value
  const content = live.value?.firstElementChild as HTMLElement | null
  if (!root || !content) return
  // Le composant est agrandi pour occuper la scène sans la dépasser.
  const natural = { w: content.offsetWidth || 1, h: content.offsetHeight || 1 }
  const room = { w: root.clientWidth - 96, h: root.clientHeight - 150 }
  // Un texte qui passe à la ligne selon l'échelle fait osciller la mesure entre deux valeurs : on
  // s'arrête dès que l'échelle revient sur celle d'avant, ou ne bouge presque plus.
  const wanted = Math.max(0.6, Math.min(3, room.w / natural.w, room.h / natural.h))
  if (Math.abs(wanted - scale.value) >= 0.02 && Math.abs(wanted - previous) >= 0.02) {
    previous = scale.value
    scale.value = wanted
  }
  await nextTick()
  const origin = root.getBoundingClientRect()
  const next = new Map<string, Box>()
  for (const part of parts.value) {
    const rect = part.el.getBoundingClientRect()
    next.set(part.id, {
      x: rect.left - origin.left,
      y: rect.top - origin.top,
      w: rect.width,
      h: rect.height,
    })
  }
  const same =
    next.size === boxes.value.size &&
    [...next].every(([id, box]) => {
      const old = boxes.value.get(id)
      return old && old.x === box.x && old.y === box.y && old.w === box.w && old.h === box.h
    })
  if (!same) boxes.value = next
}

// --- Tokens : la règle du CSS du composant qui pose la valeur, variables privées déroulées ----
const styleRules = () => {
  const out: CSSStyleRule[] = []
  const visit = (list: CSSRuleList) => {
    for (const rule of list) {
      if (rule instanceof CSSStyleRule) {
        if (rule.selectorText.includes(`.${prefix.value}`)) out.push(rule)
      } else if (rule instanceof CSSMediaRule) {
        if (!rule.conditionText.includes("prefers-reduced-motion")) visit(rule.cssRules)
      } else if ("cssRules" in rule) visit((rule as CSSGroupingRule).cssRules)
    }
  }
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules)
    } catch {
      // Feuille d'une autre origine : elle ne contient pas le composant.
    }
  }
  return out
}
let rules: CSSStyleRule[] = []
const matches = (el: Element, selector: string) => {
  try {
    return el.matches(selector)
  } catch {
    return false
  }
}
/** Dernière déclaration de `property` qui s'applique à `el`, parmi les règles du composant. */
const declared = (el: Element, property: string) => {
  let value = ""
  for (const rule of rules)
    if (matches(el, rule.selectorText)) value = rule.style.getPropertyValue(property) || value
  return value.trim()
}
/** Tokens `--rt-*` derrière une valeur : les variables privées `--_x` sont déroulées. */
const tokensOf = (el: Element, value: string, depth = 0): string[] => {
  if (depth > 6) return []
  const found: string[] = []
  for (const [, name] of value.matchAll(/var\((--[\w-]+)/g)) {
    if (!name) continue
    if (name.startsWith("--rt-")) found.push(name)
    else {
      // Une variable privée est définie sur l'élément ou sur un de ses parents.
      for (
        let node: Element | null = el;
        node && live.value?.contains(node);
        node = node.parentElement
      ) {
        const definition = declared(node, name)
        if (definition) {
          found.push(...tokensOf(node, definition, depth + 1))
          break
        }
      }
    }
  }
  return [...new Set(found)]
}
const tokensFor = (el: Element, properties: string[]) => {
  for (const property of properties) {
    const value = declared(el, property)
    if (value) return tokensOf(el, value)
  }
  return []
}

// --- Lecture d'une partie ---------------------------------------------------------------------
const px = (value: string) => Math.round(parseFloat(value) * 100) / 100
const hex = (color: string) => {
  const match = color.match(/rgba?\(([^)]+)\)/)
  if (!match?.[1]) return color
  const [r = "0", g = "0", b = "0", a = "1"] = match[1].split(/[,/ ]+/).filter(Boolean)
  if (Number(a) === 0) return "transparent"
  const code = [r, g, b].map((part) => Math.round(Number(part)).toString(16).padStart(2, "0"))
  const alpha = Number(a) < 1 ? ` · ${Math.round(Number(a) * 100)} %` : ""
  return `#${code.join("").toUpperCase()}${alpha}`
}
const sides = (top: string, right: string, bottom: string, left: string) => {
  const [t, r, b, l] = [px(top), px(right), px(bottom), px(left)]
  if (t === r && r === b && b === l) return `${t} px`
  if (t === b && r === l) return `${t} / ${r} px`
  return `${t} / ${r} / ${b} / ${l} px`
}
const groups = computed<Group[]>(() => {
  const part = active.value
  // `boxes` et `state` changent quand le composant change : la lecture se refait.
  void boxes.value
  void state.value
  if (!part) return []
  const el = part.el
  const cs = getComputedStyle(el)
  const k = scale.value
  const rect = el.getBoundingClientRect()
  const hasText = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim())
  const layout: Row[] = [
    {
      label: "Taille",
      value: `${px(String(rect.width / k))} × ${px(String(rect.height / k))} px`,
      tokens: tokensFor(el, ["width", "height", "min-height", "min-width", "max-width"]),
    },
  ]
  const padding = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft]
  if (padding.some((value) => px(value) > 0))
    layout.push({
      label: "Padding",
      flag: true,
      value: sides(...(padding as [string, string, string, string])),
      tokens: tokensFor(el, [
        "padding",
        "padding-top",
        "padding-left",
        "padding-block",
        "padding-inline",
      ]),
    })
  if (/flex|grid/.test(cs.display) && el.children.length > 1 && px(cs.columnGap || "0") > 0)
    layout.push({
      label: "Gap",
      flag: true,
      value: `${px(cs.columnGap)} px`,
      tokens: tokensFor(el, ["gap"]),
    })

  const shape: Row[] = []
  if (px(cs.borderTopLeftRadius) > 0)
    shape.push({
      label: "Rayon",
      flag: true,
      value: px(cs.borderTopLeftRadius) >= 999 ? "pilule" : `${px(cs.borderTopLeftRadius)} px`,
      tokens: tokensFor(el, ["border-radius"]),
    })
  if (px(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none")
    shape.push({
      label: "Contour",
      flag: true,
      value: `${px(cs.borderTopWidth)} px · ${hex(cs.borderTopColor)}`,
      tokens: [
        ...new Set([
          ...tokensFor(el, ["border", "border-width"]),
          ...tokensFor(el, ["border-color"]),
        ]),
      ],
      swatch: cs.borderTopColor,
    })
  if (cs.boxShadow !== "none")
    shape.push({
      label: "Ombre",
      value: `${cs.boxShadow.split(/,(?![^(]*\))/).length} calque(s)`,
      tokens: tokensFor(el, ["box-shadow"]),
    })

  const colors: Row[] = []
  if (hex(cs.backgroundColor) !== "transparent")
    colors.push({
      label: "Fond",
      flag: true,
      value: hex(cs.backgroundColor),
      tokens: tokensFor(el, ["background-color", "background"]),
      swatch: cs.backgroundColor,
    })
  const colored = hasText || el instanceof SVGElement || declared(el, "color")
  if (colored)
    colors.push({
      label: "Couleur",
      flag: true,
      value: hex(cs.color),
      tokens: tokensFor(el, ["color"]),
      swatch: cs.color,
    })

  const text: Row[] = hasText
    ? [
        {
          label: "Corps",
          flag: true,
          value: `${px(cs.fontSize)} / ${px(cs.lineHeight)} px`,
          tokens: [
            ...new Set([...tokensFor(el, ["font-size"]), ...tokensFor(el, ["line-height"])]),
          ],
        },
        { label: "Graisse", value: cs.fontWeight, tokens: tokensFor(el, ["font-weight"]) },
      ]
    : []

  const motion: Row[] = []
  const transition = declared(el, "transition")
  if (transition)
    motion.push({
      label: "Transition",
      value: cs.transitionProperty,
      tokens: tokensOf(el, transition),
    })
  return [
    { title: "Mise en page", rows: layout },
    { title: "Forme", rows: shape },
    { title: "Couleurs", rows: colors },
    { title: "Texte", rows: text },
    { title: "Mouvement", rows: motion },
  ].filter((group) => group.rows.length)
})

// --- Repères dessinés sur la partie active : padding et espaces entre enfants -----------------
const padding = computed(() => {
  const part = active.value
  const box = activeBox.value
  if (!part || !box) return null
  const cs = getComputedStyle(part.el)
  const k = scale.value
  const values = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(
    (value) => px(value) * k,
  )
  return values.some((value) => value > 0) ? values : null
})
const gaps = computed(() => {
  const part = active.value
  const origin = stage.value?.getBoundingClientRect()
  void boxes.value
  if (!part || !origin) return []
  const cs = getComputedStyle(part.el)
  if (!/flex/.test(cs.display)) return []
  const column = cs.flexDirection.startsWith("column")
  const kids = [...part.el.children]
    .map((child) => child.getBoundingClientRect())
    .filter((rect) => rect.width && rect.height)
    .sort((a, b) => (column ? a.top - b.top : a.left - b.left))
  const out: (Box & { size: number })[] = []
  for (let index = 0; index < kids.length - 1; index++) {
    const a = kids[index]!
    const b = kids[index + 1]!
    const size = column ? b.top - a.bottom : b.left - a.right
    if (size < 1) continue
    out.push(
      column
        ? {
            x: a.left - origin.left,
            y: a.bottom - origin.top,
            w: Math.max(a.width, b.width),
            h: size,
            size,
          }
        : {
            x: a.right - origin.left,
            y: Math.min(a.top, b.top) - origin.top,
            w: size,
            h: Math.max(a.height, b.height),
            size,
          },
    )
  }
  return out
})

// --- Survol : la partie la plus petite sous le pointeur ---------------------------------------
const pick = (event: PointerEvent) => {
  const origin = stage.value?.getBoundingClientRect()
  if (!origin) return
  const x = event.clientX - origin.left
  const y = event.clientY - origin.top
  let best: { id: string; area: number } | null = null
  for (const [id, box] of boxes.value) {
    if (x < box.x || y < box.y || x > box.x + box.w || y > box.y + box.h) continue
    const area = box.w * box.h
    if (!best || area < best.area) best = { id, area }
  }
  hovered.value = best?.id ?? null
}
const pin = () => (pinned.value = hovered.value === pinned.value ? null : hovered.value)
const copy = async (token: string) => {
  await navigator.clipboard.writeText(`var(${token})`)
  copied.value = token
  window.setTimeout(() => (copied.value = ""), 1400)
}
const rect = (box: Box) => ({
  left: `${box.x}px`,
  top: `${box.y}px`,
  width: `${box.w}px`,
  height: `${box.h}px`,
})
const short = (label: string) =>
  label === prefix.value ? props.title : label.replace(`${prefix.value}__`, "")
const size = (box: Box) =>
  `${Math.round((box.w / scale.value) * 10) / 10} × ${Math.round((box.h / scale.value) * 10) / 10}`

let resizeObserver: ResizeObserver | undefined
let mutationObserver: MutationObserver | undefined
onMounted(() => {
  rules = styleRules()
  measure()
  resizeObserver = new ResizeObserver(measure)
  mutationObserver = new MutationObserver(measure)
  if (stage.value) resizeObserver.observe(stage.value)
  if (live.value)
    mutationObserver.observe(live.value, { subtree: true, childList: true, attributes: true })
})
onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
})
watch(state, measure)
</script>

<template>
  <div class="insp">
    <div class="insp__main">
      <div class="insp__bar">
        <span class="insp__hint">
          {{
            pinned
              ? "Partie épinglée : cliquez de nouveau pour libérer"
              : "Survolez une partie, cliquez pour l’épingler"
          }}
        </span>
        <div v-if="states.length > 1" class="insp__states" role="group" aria-label="État inspecté">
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
      </div>
      <div
        ref="stage"
        class="insp__stage"
        @pointermove="pick"
        @pointerleave="hovered = null"
        @click="pin"
      >
        <div ref="live" class="insp__live" :style="{ transform: `scale(${scale})` }"><slot /></div>
        <template v-if="activeBox && active">
          <template v-if="padding">
            <span
              class="insp__pad"
              :style="{
                ...rect(activeBox),
                borderWidth: padding.map((value) => `${value}px`).join(' '),
              }"
            />
          </template>
          <span v-for="(gap, index) in gaps" :key="index" class="insp__gap" :style="rect(gap)">
            <i v-if="gap.w > 14 && gap.h > 10">{{ Math.round((gap.size / scale) * 10) / 10 }}</i>
          </span>
          <span
            class="insp__outline"
            :class="{ 'is-pinned': pinned === activeId }"
            :style="rect(activeBox)"
          />
          <span
            class="insp__tag"
            :style="{ left: `${activeBox.x}px`, top: `${activeBox.y - 22}px` }"
          >
            {{ short(active.label) }}
          </span>
          <span
            class="insp__dim"
            :style="{
              left: `${activeBox.x + activeBox.w / 2}px`,
              top: `${activeBox.y + activeBox.h + 6}px`,
            }"
          >
            {{ size(activeBox) }}
          </span>
        </template>
      </div>
      <ul class="insp__parts" aria-label="Parties du composant">
        <li v-for="part in parts" :key="part.id" :style="{ paddingLeft: `${part.depth * 14}px` }">
          <button
            type="button"
            :class="{ 'is-active': part.id === activeId, 'is-pinned': part.id === pinned }"
            @mouseenter="hovered = part.id"
            @mouseleave="hovered = null"
            @focus="hovered = part.id"
            @blur="hovered = null"
            @click="pinned = pinned === part.id ? null : part.id"
          >
            <code>.{{ part.label }}</code>
            <span v-if="boxes.get(part.id)">{{ size(boxes.get(part.id)!) }}</span>
          </button>
        </li>
      </ul>
    </div>

    <aside class="insp__panel" aria-live="polite">
      <template v-if="active">
        <header class="insp__head">
          <strong>{{ short(active.label) }}</strong>
          <code>.{{ active.label }}</code>
          <span>&lt;{{ active.el.tagName.toLowerCase() }}&gt;</span>
        </header>
        <section v-for="group in groups" :key="group.title" class="insp__group">
          <h4>{{ group.title }}</h4>
          <dl>
            <div v-for="row in group.rows" :key="row.label">
              <dt>{{ row.label }}</dt>
              <dd>
                <span class="insp__value">
                  <i v-if="row.swatch" class="insp__swatch" :style="{ background: row.swatch }" />
                  {{ row.value }}
                </span>
                <button
                  v-for="token in row.tokens"
                  :key="token"
                  type="button"
                  class="insp__token"
                  :title="`Copier var(${token})`"
                  @click="copy(token)"
                >
                  {{ copied === token ? "Copié" : token }}
                </button>
                <span v-if="row.flag && !row.tokens.length" class="insp__none">sans token</span>
              </dd>
            </div>
          </dl>
        </section>
      </template>
    </aside>
  </div>
</template>

<style>
.insp {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(300px, 1fr);
  gap: 24px;
  align-items: start;
}
.insp__main {
  display: grid;
  gap: 12px;
  min-width: 0;
}
.insp__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.insp__hint {
  font-size: 12.5px;
  color: var(--ink-muted);
}
.insp__states {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 10px;
  background: #f1f4fb;
}
.insp__states button {
  padding: 4px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 12.5px;
  color: var(--ink-muted);
}
.insp__states button.is-selected {
  background: #fff;
  box-shadow: 0 1px 2px rgba(35, 55, 90, 0.12);
  color: var(--ink);
  font-weight: 500;
}
.insp__stage {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 380px;
  overflow: hidden;
  border-radius: 14px;
  background-color: #fafcff;
  background-image: radial-gradient(rgba(0, 68, 203, 0.1) 1px, transparent 1px);
  background-size: 14px 14px;
  box-shadow: inset 0 0 0 1px #eef1f7;
  cursor: crosshair;
}
.insp__live {
  display: grid;
  place-items: center;
  pointer-events: none;
}
.insp__outline {
  position: absolute;
  z-index: 3;
  box-sizing: border-box;
  border: 1.5px solid #7b3fe4;
  background: rgba(123, 63, 228, 0.06);
  pointer-events: none;
}
.insp__outline.is-pinned {
  border-style: dashed;
}
.insp__pad {
  position: absolute;
  z-index: 2;
  box-sizing: border-box;
  border-style: solid;
  border-color: rgba(255, 155, 0, 0.3);
  pointer-events: none;
}
.insp__gap {
  position: absolute;
  z-index: 2;
  display: grid;
  place-items: center;
  background: rgba(23, 160, 90, 0.26);
  pointer-events: none;
}
.insp__gap i {
  font:
    600 9px/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  font-style: normal;
  color: #0e6b3b;
}
.insp__tag,
.insp__dim {
  position: absolute;
  z-index: 4;
  padding: 0 6px;
  border-radius: 4px;
  font:
    600 10px/16px ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  white-space: nowrap;
  pointer-events: none;
}
.insp__tag {
  background: #f1e9ff;
  color: #5a22c2;
}
.insp__dim {
  transform: translateX(-50%);
  background: #fff;
  box-shadow: inset 0 0 0 1px #d9c8fb;
  color: #5a22c2;
}
.insp__parts {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.insp__parts button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 6px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  text-align: left;
}
.insp__parts button:hover,
.insp__parts button.is-active {
  background: #f6f1ff;
}
.insp__parts button.is-pinned {
  box-shadow: inset 0 0 0 1px #d9c8fb;
}
.insp__parts code {
  font-size: 12px;
  color: #5a22c2;
}
.insp__parts span {
  font:
    11px/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: var(--ink-muted);
}
.insp__panel {
  position: sticky;
  top: 120px;
  display: grid;
  gap: 16px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
}
.insp__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.insp__head strong {
  font-size: 15px;
  font-weight: 600;
}
.insp__head code {
  font-size: 12px;
  color: #5a22c2;
}
.insp__head span {
  font:
    11px/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: var(--ink-muted);
}
.insp__group h4 {
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-muted);
}
.insp__group dl {
  display: grid;
  gap: 8px;
  margin: 0;
}
.insp__group dl > div {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
}
.insp__group dt {
  padding-top: 2px;
  font-size: 12.5px;
  color: var(--ink-muted);
}
.insp__group dd {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  margin: 0;
}
.insp__value {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font:
    500 12.5px/20px ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: var(--ink);
}
.insp__swatch {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  box-shadow: inset 0 0 0 1px rgba(20, 30, 60, 0.18);
}
.insp__token {
  max-width: 100%;
  padding: 1px 7px;
  overflow: hidden;
  border: 0;
  border-radius: 6px;
  background: #f1e9ff;
  font:
    11px/18px ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: #5a22c2;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.insp__token:hover {
  background: #e4d5ff;
}
.insp__none {
  font-size: 11px;
  color: #a06007;
}
@media (max-width: 1000px) {
  .insp {
    grid-template-columns: 1fr;
  }
  .insp__panel {
    position: static;
  }
}
</style>
