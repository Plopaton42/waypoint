<script setup lang="ts">
import { Check, X } from "lucide-vue-next"
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue"
import Button from "../../../../components/button/Button.vue"
import DocSection from "../ui/DocSection.vue"
import DocTabs from "../ui/DocTabs.vue"
import DocTag from "../ui/DocTag.vue"
import TokenDetail from "../ui/TokenDetail.vue"
import LibraryHero from "../ui/LibraryHero.vue"
import TokensLabNav from "../ui/TokensLabNav.vue"
import "./tokens-lab.css"
import { readable, swatch } from "../data/color"
import { smoothScrollTo } from "../ui/scroll"
import {
  anatomySegments,
  bodyStyles,
  bodyWeights,
  buttonRadii,
  buttonTokens,
  docTemplates,
  elevations,
  focusRings,
  namingRules,
  radii,
  scales,
  semanticGroups,
  technicalNotes,
  textFamilies,
  stats,
  counts,
} from "../data/tokens"

type Picked = { name: string; hex: string; alias?: string; alpha?: number; role?: string }
const toc = [
  { id: "architecture", label: "Architecture" },
  { id: "primitives", label: "Primitives" },
  { id: "semantic", label: "Semantic" },
  { id: "components", label: "Components" },
  { id: "typo", label: "Typographie" },
  { id: "effets", label: "Effets" },
  { id: "nommage", label: "Nommage" },
  { id: "doc", label: "Documentation" },
  { id: "notes", label: "Notes techniques" },
]
// Sommaire : section active suivie au scroll, repère qui glisse et progression de lecture.
const current = ref(toc[0]?.id ?? "")
const progress = ref(0)
const tocEl = ref<HTMLElement>()
const mark = ref({ y: 0, h: 0 })
const place = async () => {
  await nextTick()
  const el = tocEl.value?.querySelector<HTMLElement>(".is-current")
  if (el) mark.value = { y: el.offsetTop, h: el.offsetHeight }
}
let spy: IntersectionObserver | undefined
let travelling = false
const onScroll = () => {
  const body = document.querySelector<HTMLElement>(".tk__body")
  if (!body) return
  const r = body.getBoundingClientRect()
  progress.value = Math.min(
    1,
    Math.max(0, (140 - r.top) / Math.max(1, r.height - (window.innerHeight - 140))),
  )
}
onMounted(() => {
  spy = new IntersectionObserver(
    (entries) => {
      if (travelling) return
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) {
        current.value = visible[0].target.id
        place()
      }
    },
    { rootMargin: "-140px 0px -55% 0px" },
  )
  toc.forEach((t) => {
    const el = document.getElementById(t.id)
    if (el) spy!.observe(el)
  })
  window.addEventListener("scroll", onScroll, { passive: true })
  place()
  onScroll()
})
onBeforeUnmount(() => {
  spy?.disconnect()
  window.removeEventListener("scroll", onScroll)
})
const go = async (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  current.value = id
  place()
  travelling = true
  await smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - 128)
  travelling = false
  el.classList.remove("is-arrived")
  void el.offsetWidth
  el.classList.add("is-arrived")
}

// Notes techniques : une seule ouverte à la fois.
const openNote = ref<string | null>(null)

const primitive = ref<Picked | undefined>({ name: "color/blue/700", hex: "#0055FF" })
const pickScale = (hue: string, step: string, hex: string) =>
  (primitive.value = { name: `color/${hue}/${step}`, hex })

const group = ref("action")
const groups = [
  ...semanticGroups.map((g) => ({ id: g.id, label: g.label })),
  { id: "dimension", label: "Dimensions" },
]
const semantic = ref<Picked | undefined>(semanticGroups[0]?.families[0]?.tokens[0])
const shown = computed(() => semanticGroups.find((g) => g.id === group.value)?.families ?? [])
const tokenCount = computed(() =>
  semanticGroups.reduce((n, g) => n + g.families.reduce((m, f) => m + f.tokens.length, 0), 0),
)

const weightTab = ref("400")
</script>

<template>
  <main class="showcase">
    <div class="tl-bar"><TokensLabNav current="tokens" /></div>
    <LibraryHero
      active="tokens"
      eyebrow="DESIGN TOKENS"
      title="Tokens"
      lead="Le système de tokens de Roadtrip : trois couches en cascade, des couleurs aux dimensions, de la typographie aux effets."
      :stats="stats"
    />

    <div class="tk">
      <aside ref="tocEl" class="tk__toc" aria-label="Sommaire">
        <span class="tk__rail" aria-hidden="true"
          ><i :style="{ height: `${progress * 100}%` }"
        /></span>
        <span
          class="tk__mark"
          aria-hidden="true"
          :style="{ transform: `translateY(${mark.y}px)`, height: `${mark.h}px` }"
        />
        <button
          v-for="t in toc"
          :key="t.id"
          type="button"
          :class="{ 'is-current': current === t.id }"
          :aria-current="current === t.id ? 'location' : undefined"
          @click="go(t.id)"
        >
          {{ t.label }}
        </button>
      </aside>

      <div class="tk__body">
        <DocSection
          id="architecture"
          kicker="ARCHITECTURE"
          title="Trois couches de tokens"
          lead="Trois collections Figma en cascade : Primitive, Semantic, Component. Chaque couche référence la précédente pour garantir la cohérence multi-marque."
        >
          <div class="tk-flow">
            <article class="tk-stage">
              <header>
                <span>1</span><strong>Primitives</strong><em>{{ counts.primitives }} variables</em>
              </header>
              <div class="tk-stage__demo">
                <div class="tk-chips">
                  <i style="background: #0055ff" /><i style="background: #0c1b35" /><i
                    style="background: #f8f9fd"
                  />
                </div>
                <code>blue/700 = #0055FF</code>
              </div>
              <p>
                Valeurs brutes, sans signification. Jamais de mode multiple, jamais utilisées
                directement par un composant.
              </p>
            </article>
            <div class="tk-flow__link" aria-hidden="true"><span>alias</span><i /></div>
            <article class="tk-stage">
              <header>
                <span>2</span><strong>Semantic</strong
                ><em>{{ counts.semantic }} variables · mode norauto</em>
              </header>
              <div class="tk-stage__demo">
                <div class="tk-pill"><i style="background: #0055ff" />action/primary</div>
                <code>→ blue/700</code>
              </div>
              <p>
                L’intention nommée. C’est ici que le mode multi-marque vivra, sans toucher aux
                composants.
              </p>
            </article>
            <div class="tk-flow__link" aria-hidden="true"><span>alias</span><i /></div>
            <article class="tk-stage">
              <header>
                <span>3</span><strong>Components</strong><em>un fichier par composant</em>
              </header>
              <div class="tk-stage__demo">
                <Button size="sm" label="Valider" />
                <code>button/primary/surface</code>
              </div>
              <p>
                La propriété précise d’un composant. Hérite toujours du Semantic et n’a jamais son
                propre mode.
              </p>
            </article>
          </div>
          <p class="tk-rule">
            <b>La règle qui compte.</b> Une couleur porteuse de sens (action principale, danger,
            marque) passe toujours par un token Semantic, jamais directement sur une primitive.
            C’est ce qui permettra de changer de marque sans toucher un seul composant.
          </p>
        </DocSection>

        <DocSection
          id="primitives"
          kicker="PRIMITIVES"
          title="Valeurs brutes"
          lead="Échelles de couleur et pool de dimensions. Jamais consommées directement dans un composant : on passe par un token Semantic."
        >
          <div class="tk-scales">
            <div v-for="s in scales" :key="s.id" class="tk-scale">
              <div class="tk-scale__head">
                <strong>{{ s.name }}</strong><span>{{ s.note }}</span>
              </div>
              <div class="tk-scale__row">
                <button
                  v-for="[step, hex] in s.steps"
                  :key="step"
                  type="button"
                  :class="{ 'is-selected': primitive?.name === `color/${s.id}/${step}` }"
                  :aria-label="`color/${s.id}/${step} ${hex}`"
                  @click="pickScale(s.id, step, hex)"
                >
                  <i :style="{ background: hex, color: readable(hex) }"
                    ><Check v-if="primitive?.name === `color/${s.id}/${step}`"
                  /></i>
                  <small>{{ step }}</small>
                </button>
              </div>
            </div>
          </div>
          <TokenDetail :token="primitive" />
          <div class="tk-pool">
            <div class="tk-pool__head">
              <strong>Pool de dimensions</strong
              ><span
                >dimension/16 est le nombre 16, sans unité ni sens d’usage. Il est réutilisé tel
                quel pour le spacing, les rayons, les tailles d’icône, les traits et l’opacité ; le
                build ajoute l’unité.</span
              >
            </div>
            <div class="tk-pool__chips">
              <DocTag v-for="r in radii" :key="r" mono>{{ r }}</DocTag><DocTag>…</DocTag>
            </div>
          </div>
        </DocSection>

        <DocSection
          id="semantic"
          kicker="SEMANTIC"
          title="Les tokens porteurs de sens"
          lead="Familles d’action, de scène et de feedback, puis dimensions génériques. C’est ici que vivra le mode multi-marque."
        >
          <div class="tk-sem">
            <DocTabs v-model="group" :items="groups" />
            <template v-if="group !== 'dimension'">
              <section v-for="f in shown" :key="f.id" class="tk-fam">
                <header>
                  <code>{{ f.title }}</code>
                  <p>{{ f.usage }}</p>
                </header>
                <ul>
                  <li v-for="t in f.tokens" :key="t.name">
                    <button
                      type="button"
                      :class="{ 'is-selected': semantic?.name === t.name }"
                      @click="semantic = t"
                    >
                      <i class="tk-fam__sw" :style="{ background: swatch(t.hex, t.alpha) }" />
                      <span class="tk-fam__name"
                        ><code>{{ t.name.replace("color/", "") }}</code
                        ><small>{{ t.role }}</small></span
                      >
                      <span class="tk-fam__alias"
                        ><DocTag v-if="t.alias" mono tone="violet">{{
                          t.alias.replace("color/", "")
                        }}</DocTag
                        ><DocTag v-else>valeur directe</DocTag></span
                      >
                      <DocTag mono>{{ t.hex }}</DocTag>
                    </button>
                  </li>
                </ul>
              </section>
              <TokenDetail :token="semantic" />
              <p class="tk-note">
                Extrait de {{ tokenCount }} tokens de couleur. Le détail sous la liste donne le
                contraste sur blanc et sur noir. Les tokens « valeur directe » n’ont pas d’alias
                vers une primitive.
              </p>
            </template>
            <template v-else>
              <section class="tk-fam">
                <header>
                  <code>dimension/radius/*</code>
                  <p>
                    Échelle de rayons : le nom est la valeur en pixels. Chaque token pointe vers la
                    primitive <code>dimension/N</code> du pool.
                  </p>
                </header>
                <div class="tk-radii">
                  <div v-for="r in radii" :key="r">
                    <i :style="{ borderRadius: `${Math.min(r, 32)}px` }" /><code>{{ r }}</code>
                  </div>
                </div>
              </section>
              <p class="tk-note">
                Les autres groupes Semantic existent pour <code>padding-x</code>,
                <code>padding-y</code>, <code>gap</code>, <code>icon-size</code>,
                <code>stroke</code> et <code>opacity</code> (stockée de 0 à 100).
              </p>
            </template>
          </div>
        </DocSection>

        <DocSection
          id="components"
          kicker="COMPONENTS"
          title="Les tokens d’un composant"
          lead="Chaque propriété d’un composant a son token, qui hérite toujours du Semantic. Exemple avec Button."
        >
          <div class="tk-comp">
            <div class="tk-comp__demo">
              <Button size="lg" label="Valider" />
              <div class="tk-comp__chain">
                <div><code>button/primary/surface</code><span>Composant</span></div>
                <div><code>color/action/primary/surface</code><span>Intention</span></div>
                <div><code>color/blue/700</code><span>Valeur · #0055FF</span></div>
              </div>
            </div>
            <div class="tk-comp__tables">
              <section class="tk-fam">
                <header>
                  <code>button/primary/*</code>
                  <p>Couleurs : un token par propriété et par état, jamais calculé.</p>
                </header>
                <ul>
                  <li v-for="t in buttonTokens" :key="t.name">
                    <div class="tk-fam__row">
                      <i class="tk-fam__sw" :style="{ background: swatch(t.hex, t.alpha) }" />
                      <span class="tk-fam__name"
                        ><code>{{ t.name }}</code
                        ><small>{{ t.role }}</small></span
                      >
                      <DocTag mono tone="violet">{{ t.alias.replace("color/", "") }}</DocTag>
                    </div>
                  </li>
                </ul>
              </section>
              <section class="tk-fam">
                <header>
                  <code>button/[control]/radius/*</code>
                  <p>Dimensions : indexées par taille de contrôle.</p>
                </header>
                <ul>
                  <li v-for="r in buttonRadii" :key="r.size">
                    <div class="tk-fam__row">
                      <i
                        class="tk-fam__sw tk-fam__sw--radius"
                        :style="{ borderRadius: `${r.value / 2}px` }"
                      />
                      <span class="tk-fam__name"
                        ><code>button/[control]/radius/{{ r.size }}</code
                        ><small>Taille {{ r.size }}</small></span
                      >
                      <DocTag mono>{{ r.value }} px</DocTag>
                    </div>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </DocSection>

        <DocSection
          id="typo"
          kicker="TYPOGRAPHIE"
          title="Échelle typographique"
          lead="Les styles de texte forment un modèle séparé : une échelle brute de tailles, réexposée en tokens Semantic, puis déclinée en styles de texte Figma nommés par usage."
        >
          <div class="tk-type">
            <div>
              <DocTabs
                v-model="weightTab"
                :items="bodyWeights.map((w) => ({ id: w.id, label: `${w.label} · ${w.id}` }))"
              />
              <ul class="tk-type__specs">
                <li v-for="b in bodyStyles" :key="b.token">
                  <p
                    :style="{
                      fontSize: `${b.size}px`,
                      fontWeight: bodyWeights.find((w) => w.id === weightTab)?.weight,
                    }"
                  >
                    Partir sans se perdre en route
                  </p>
                  <span
                    ><code>body/{{ weightTab }}/{{ b.token }}</code
                    ><small>{{ b.size }} px · {{ b.use }}</small></span
                  >
                </li>
              </ul>
            </div>
            <ul class="tk-type__fams">
              <li v-for="f in textFamilies" :key="f.name">
                <strong>{{ f.name }}</strong><span>{{ f.text }}</span>
              </li>
            </ul>
          </div>
          <p class="tk-note">
            Styles fixes : <code>{catégorie}/{variante}/{taille}</code>. Styles fluides :
            <code>fluid-{catégorie}/{breakpoint}/{variante}/{taille}</code>. Pour les styles
            fluides, 1000 est le Regular et 700 le Bold (axe optique de DM Sans). La couleur d’un
            texte reste une variable liée au calque, jamais embarquée dans le style.
          </p>
        </DocSection>

        <DocSection
          id="effets"
          kicker="EFFETS"
          title="Focus et élévations"
          lead="Les effets sont des styles Figma, pas des variables : ils regroupent plusieurs ombres et ne s’aliasent pas."
        >
          <div class="tk-fx">
            <div class="tk-fx__group">
              <strong>Anneaux de focus</strong>
              <ul>
                <li v-for="f in focusRings" :key="f.name">
                  <i :style="{ boxShadow: `0 0 0 ${f.gap}px #fff, 0 0 0 ${f.ring}px #9FBFFF` }" />
                  <span
                    ><code>{{ f.name }}</code
                    ><small>{{ f.use }} · anneau {{ f.ring }} px, écart {{ f.gap }} px</small></span
                  >
                </li>
              </ul>
            </div>
            <div class="tk-fx__group">
              <strong>Élévations</strong>
              <ul>
                <li v-for="e in elevations" :key="e.name">
                  <i :style="{ boxShadow: e.shadow }" />
                  <span
                    ><code>{{ e.name }}</code
                    ><small>{{ e.dp }} dp · {{ e.use }}</small></span
                  >
                </li>
              </ul>
            </div>
          </div>
          <p class="tk-note">
            Les ombres d’élévation sont rendues ici de façon indicative ; les valeurs exactes sont
            celles des styles Figma.
          </p>
        </DocSection>

        <DocSection
          id="nommage"
          kicker="NOMMAGE"
          title="Règles de nommage"
          lead="Une convention unique, du token primitif au token de composant."
        >
          <div class="tk-anat">
            <span class="tk-anat__label">Anatomie d’un token de dimension</span>
            <div>
              <template v-for="(a, i) in anatomySegments" :key="i"
                ><i v-if="i">/</i
                ><span
                  ><code>{{ a.seg }}</code
                  ><small>{{ a.label }}</small></span
                ></template
              >
            </div>
            <p>
              <code>[control]</code> marque le segment indexé par taille (xxl à sm), par opposition
              à <code>button/primary/surface</code> qui est un rôle de couleur sans axe de taille.
              Un composant n’a qu’un préfixe : les sous-éléments deviennent des segments
              (<code>navbar/item/hover/surface</code>).
            </p>
          </div>
          <ul class="tk-rules">
            <li v-for="r in namingRules" :key="r.title">
              <div>
                <strong>{{ r.title }}</strong>
                <p>{{ r.text }}</p>
              </div>
              <span class="is-bad"
                ><X aria-label="À éviter" /><code>{{ r.bad }}</code></span
              >
              <span class="is-good"
                ><Check aria-label="À faire" /><code>{{ r.good }}</code></span
              >
            </li>
          </ul>
        </DocSection>

        <DocSection
          id="doc"
          kicker="DOCUMENTATION"
          title="Convention de description"
          lead="Chaque variable est décrite en anglais selon un gabarit fixe : toujours la valeur résolue, l’usage et, pour une couleur, l’accessibilité."
        >
          <ul class="tk-tpl">
            <li v-for="d in docTemplates" :key="d.level">
              <DocTag tone="blue">{{ d.level }}</DocTag><code>{{ d.text }}</code>
            </li>
          </ul>
        </DocSection>

        <DocSection id="notes" kicker="NOTES TECHNIQUES" title="À savoir côté code">
          <div class="tk-notes">
            <details
              v-for="n in technicalNotes"
              :key="n.title"
              class="tk-detail"
              :open="openNote === n.title"
              @toggle="
                openNote = ($event.target as HTMLDetailsElement).open
                  ? n.title
                  : openNote === n.title
                    ? null
                    : openNote
              "
            >
              <summary>{{ n.title }}</summary>
              <p class="tk-note">{{ n.text }}</p>
            </details>
          </div>
        </DocSection>
      </div>
    </div>
  </main>
</template>

<style>
.tk {
  display: grid;
  grid-template-columns: 192px minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}
.tk__toc {
  position: sticky;
  top: 132px;
  display: grid;
  gap: 2px;
  padding: 10px 10px 10px 26px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 8px 24px -18px rgba(16, 32, 80, 0.3);
}
.tk__rail {
  position: absolute;
  left: 13px;
  top: 14px;
  bottom: 14px;
  width: 2px;
  border-radius: 2px;
  background: #e4e8f5;
  overflow: hidden;
}
.tk__rail i {
  display: block;
  width: 100%;
  border-radius: 2px;
  background: #bcd3ff;
  transition: height 0.12s linear;
}
.tk__mark {
  position: absolute;
  left: 12px;
  top: 0;
  width: 4px;
  border-radius: 4px;
  background: var(--blue-bright, #0055ff);
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    height 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.tk__toc button {
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  text-align: left;
  font-size: 13px;
  color: var(--ink-muted);
  transition:
    background-color 0.2s,
    color 0.2s;
}
.tk__toc button:hover {
  background: #f8fafe;
  color: var(--ink);
}
.tk__toc button.is-current {
  background: #eff6ff;
  color: #0a2a7a;
  font-weight: 500;
  box-shadow: inset 0 0 0 1px #dbe8ff;
}
.tk__body {
  display: grid;
  gap: 20px;
  min-width: 0;
}
.tk .doc-body {
  display: grid;
  gap: 20px;
}
.tk code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
}
.tk-note {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--ink-muted);
}

.tk-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1fr) 44px minmax(0, 1fr);
  align-items: stretch;
}
.tk-stage {
  display: grid;
  grid-template-rows: 44px 112px auto;
  gap: 14px;
  padding: 18px;
  border: 1px solid #e4e8f5;
  border-radius: 16px;
  background: #fff;
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s,
    border-color 0.25s;
}
.tk-stage:hover {
  transform: translateY(-3px);
  border-color: #bcd3ff;
  box-shadow: 0 14px 30px -18px rgba(0, 68, 203, 0.4);
}
.tk-stage header {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 2px 10px;
}
.tk-stage header span {
  grid-row: span 2;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 99px;
  background: #eff6ff;
  font-size: 12px;
  font-weight: 600;
  color: #0a4fc2;
}
.tk-stage header strong {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.tk-stage header em {
  font-size: 12px;
  font-style: normal;
  color: var(--ink-muted);
}
.tk-stage__demo {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 10px;
  border-radius: 12px;
  background-color: #f7f9fe;
  background-image: radial-gradient(rgba(0, 68, 203, 0.1) 1px, transparent 1px);
  background-size: 14px 14px;
}
.tk-stage__demo code {
  color: #4c586d;
}
.tk-stage p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--ink-muted);
}
.tk-chips {
  display: flex;
  gap: 6px;
}
.tk-chips i {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  box-shadow: inset 0 0 0 1px rgba(12, 27, 53, 0.14);
}
.tk-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 7px;
  border-radius: 99px;
  background: #fff;
  box-shadow: 0 0 0 1px #e4e8f5;
  font:
    500 12px/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
}
.tk-pill i {
  width: 18px;
  height: 18px;
  border-radius: 99px;
}
.tk-flow__link {
  position: relative;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 4px;
}
.tk-flow__link span {
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8796a9;
}
.tk-flow__link i {
  position: relative;
  width: 100%;
  height: 2px;
  background: repeating-linear-gradient(90deg, #bcd3ff 0 5px, transparent 5px 9px);
  background-size: 18px 2px;
  animation: tk-dash 1.2s linear infinite;
}
.tk-flow__link i::after {
  content: "";
  position: absolute;
  left: -1px;
  top: -3px;
  width: 7px;
  height: 7px;
  border-left: 2px solid #5b8def;
  border-bottom: 2px solid #5b8def;
  transform: rotate(45deg);
}
@keyframes tk-dash {
  to {
    background-position: -18px 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tk-flow__link i {
    animation: none;
  }
}
.tk-rule {
  margin: 0;
  padding-left: 14px;
  border-left: 2px solid #bcd3ff;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ink-muted);
}
.tk-rule b {
  font-weight: 600;
  color: var(--ink);
}

.tk-scales {
  display: grid;
  gap: 16px;
}
.tk-scale {
  display: grid;
  gap: 8px;
}
.tk-scale__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
}
.tk-scale__head strong {
  font-size: 13px;
  font-weight: 600;
}
.tk-scale__head span {
  font-size: 12px;
  color: var(--ink-muted);
}
.tk-scale__row {
  display: flex;
  gap: 4px;
}
.tk-scale__row button {
  display: grid;
  flex: 1 1 0;
  gap: 5px;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: center;
}
.tk-scale__row i {
  display: grid;
  place-items: center;
  height: 44px;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgba(12, 27, 53, 0.1);
  transition:
    transform 0.15s,
    box-shadow 0.15s;
}
.tk-scale__row i svg {
  width: 16px;
  height: 16px;
}
.tk-scale__row button:hover i {
  transform: translateY(-2px);
}
.tk-scale__row button.is-selected i {
  box-shadow:
    inset 0 0 0 1px rgba(12, 27, 53, 0.1),
    0 0 0 2px #fff,
    0 0 0 4px #9747ff;
}
.tk-scale__row small {
  font-size: 10.5px;
  color: var(--ink-muted);
}
.tk-pool {
  display: grid;
  gap: 10px;
}
.tk-pool__head {
  display: grid;
  gap: 4px;
}
.tk-pool__head strong {
  font-size: 13px;
  font-weight: 600;
}
.tk-pool__head span {
  max-width: 720px;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--ink-muted);
}
.tk-pool__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.tk-sem {
  display: grid;
  gap: 16px;
}
.tk-sem .dtabs {
  margin-bottom: 0;
}
.tk-fam {
  display: grid;
  gap: 8px;
}
.tk-fam header {
  display: grid;
  gap: 2px;
}
.tk-fam header code {
  font-weight: 600;
  color: #6b2fd0;
}
.tk-fam header p {
  margin: 0;
  max-width: 720px;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-muted);
}
.tk-fam ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.tk-fam li {
  border-top: 1px solid #eef1f7;
}
.tk-fam li button {
  display: grid;
  grid-template-columns: 28px minmax(0, 1.5fr) minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  text-align: left;
  transition: background-color 0.15s;
}
.tk-fam li button:hover {
  background: #f8fafe;
}
.tk-fam li button.is-selected {
  background: #f6f1ff;
}
.tk-fam__sw {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgba(12, 27, 53, 0.12);
}
.tk-fam__alias {
  justify-self: start;
}
.tk-fam__name {
  display: grid;
  gap: 1px;
  min-width: 0;
}
.tk-fam__name code {
  overflow: hidden;
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tk-fam__name small {
  font-size: 11.5px;
  color: var(--ink-muted);
}
.tk-radii {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 14px;
  padding-top: 6px;
}
.tk-radii div {
  display: grid;
  justify-items: center;
  gap: 6px;
}
.tk-radii i {
  width: 52px;
  height: 52px;
  border: 2px solid #0055ff;
  background: #eff6ff;
}
.tk-radii code {
  color: var(--ink-muted);
}

.tk-comp {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: 28px;
  align-items: start;
}
.tk-comp__tables {
  display: grid;
  gap: 18px;
}
.tk-fam__row {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
}
.tk-fam__sw--radius {
  border: 2px solid #0055ff;
  background: #eff6ff;
  box-shadow: none;
}
.tk-comp__demo {
  display: grid;
  gap: 16px;
  justify-items: start;
  padding: 20px;
  border-radius: 12px;
  background-color: #f7f9fe;
  background-image: radial-gradient(rgba(0, 68, 203, 0.1) 1px, transparent 1px);
  background-size: 14px 14px;
}
.tk-comp__chain {
  display: grid;
  gap: 6px;
  width: 100%;
}
.tk-comp__chain div {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 10px;
  padding: 7px 10px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 0 0 1px #e4e8f5;
}
.tk-comp__chain span {
  font-size: 11.5px;
  color: var(--ink-muted);
}

.tk-type {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}
.tk-type .dtabs {
  margin-bottom: 4px;
}
.tk-type__specs,
.tk-type__fams {
  margin: 0;
  padding: 0;
  list-style: none;
}
.tk-type__specs li {
  display: grid;
  gap: 6px;
  padding: 14px 0;
  border-top: 1px solid #eef1f7;
}
.tk-type__specs li:first-child {
  border-top: 0;
}
.tk-type__specs p {
  margin: 0;
  font-family: "DM Sans", sans-serif;
  line-height: 1.3;
  letter-spacing: 0;
  transition: font-weight 0.2s;
}
.tk-type__specs span {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
}
.tk-type__specs small {
  font-size: 12px;
  color: var(--ink-muted);
}
.tk-type__fams li {
  display: grid;
  gap: 2px;
  padding: 10px 0;
  border-top: 1px solid #eef1f7;
}
.tk-type__fams li:first-child {
  border-top: 0;
  padding-top: 0;
}
.tk-type__fams strong {
  font-size: 13px;
  font-weight: 600;
}
.tk-type__fams span {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-muted);
}

.tk-fx {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}
.tk-fx__group {
  display: grid;
  gap: 4px;
  align-content: start;
}
.tk-fx__group > strong {
  font-size: 13px;
  font-weight: 600;
}
.tk-fx ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.tk-fx li {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 14px 6px;
  border-top: 1px solid #eef1f7;
}
.tk-fx li i {
  flex: none;
  width: 44px;
  height: 32px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 0 0 1px #e4e8f5;
}
.tk-fx li span {
  display: grid;
  gap: 2px;
}
.tk-fx small {
  font-size: 12px;
  color: var(--ink-muted);
}

.tk-anat {
  display: grid;
  gap: 10px;
  padding: 16px;
  border: 1px solid #eef1f7;
  border-radius: 12px;
  background: #fbfcff;
}
.tk-anat__label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-muted);
}
.tk-anat > div {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 6px;
}
.tk-anat > div i {
  padding-top: 4px;
  font-style: normal;
  color: #aab3c5;
}
.tk-anat > div span {
  display: grid;
  justify-items: center;
  gap: 4px;
}
.tk-anat > div code {
  padding: 3px 8px;
  border-radius: 6px;
  background: #f3ecff;
  color: #6b2fd0;
  font-size: 13px;
}
.tk-anat small {
  font-size: 11px;
  color: var(--ink-muted);
}
.tk-anat p {
  margin: 0;
  max-width: 760px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--ink-muted);
}
.tk-rules {
  margin: 0;
  padding: 0;
  list-style: none;
}
.tk-rules li {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 12px 0;
  border-top: 1px solid #eef1f7;
}
.tk-rules li:first-child {
  border-top: 0;
  padding-top: 0;
}
.tk-rules strong {
  font-size: 13px;
  font-weight: 600;
}
.tk-rules p {
  margin: 2px 0 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-muted);
}
.tk-rules li > span {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.tk-rules li > span svg {
  flex: none;
  width: 15px;
  height: 15px;
}
.tk-rules li > span code {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tk-rules .is-bad svg {
  color: #cc1818;
}
.tk-rules .is-good svg {
  color: #17703d;
}

.tk-tpl {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tk-tpl li {
  display: grid;
  gap: 6px;
  justify-items: start;
}
.tk-tpl code {
  display: block;
  padding: 12px 14px;
  border-radius: 10px;
  background: #f8f9fd;
  font-size: 12px;
  line-height: 1.6;
  color: #304976;
}
.tk-notes {
  display: grid;
  gap: 6px;
}
.tk-notes__p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ink-muted);
}

@media (max-width: 960px) {
  .tk-fam li button {
    grid-template-columns: 28px minmax(0, 1fr) auto;
  }
  .tk {
    grid-template-columns: 1fr;
  }
  .tk__toc {
    position: static;
    display: flex;
    flex-wrap: wrap;
  }
  .tk-comp,
  .tk-type,
  .tk-fx {
    grid-template-columns: 1fr;
  }
  .tk-flow {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .tk-flow__link {
    height: 30px;
  }
  .tk-flow__link i {
    display: none;
  }
  .tk-rules li {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .tk-fam li button {
    grid-template-columns: 28px minmax(0, 1fr) auto;
  }
  .tk-fam__alias {
    display: none;
  }
}
.tk-detail {
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}
.tk-detail + .tk-detail {
  margin-top: 8px;
}
.tk-detail summary {
  padding: 12px 16px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}
.tk-detail .tk-note {
  margin: 0;
  padding: 0 16px 14px;
}
</style>
