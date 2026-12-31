<script setup lang="ts">
import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Search } from "lucide-vue-next"
import { computed, h, ref, watch } from "vue"
import DocSection from "../ui/DocSection.vue"
import DocTag from "../ui/DocTag.vue"
import DoDont from "../ui/DoDontRender.vue"
import Icon, { type IconSize } from "../ui/Icon.vue"
import StateIcon, { type StateIconSize, type StateIconState } from "../ui/StateIcon.vue"
import LibraryHero from "../ui/LibraryHero.vue"
import { ICONS_FILE, iconCategories, icons } from "../data/icons"

const sizes: { id: IconSize; px: number; use: string }[] = [
  { id: "sm", px: 16, use: "Libellés denses, boutons sm, tableaux" },
  { id: "md", px: 20, use: "Texte courant, boutons md, champs" },
  { id: "lg", px: 24, use: "Boutons lg, navigation, listes" },
  { id: "xl", px: 28, use: "Boutons xl, en-têtes de carte" },
  { id: "xxl", px: 32, use: "Boutons xxl, états vides, mises en avant" },
]
const states: { id: StateIconState; label: string; use: string; hex: string; glyph: string }[] = [
  {
    id: "success",
    label: "Succès",
    use: "Action réussie, élément validé",
    hex: "#428544",
    glyph: "coche",
  },
  {
    id: "info",
    label: "Info",
    use: "Précision, recherche, information neutre",
    hex: "#0052A3",
    glyph: "loupe",
  },
  {
    id: "warning",
    label: "Attention",
    use: "À surveiller, action recommandée",
    hex: "#EA9D13",
    glyph: "point d’exclamation",
  },
  { id: "danger", label: "Danger", use: "Erreur, échec, blocage", hex: "#B2392B", glyph: "croix" },
  {
    id: "unknown",
    label: "Inconnu",
    use: "Information absente ou indéterminée",
    hex: "#51586C",
    glyph: "point d’interrogation",
  },
]
const stateSizes: StateIconSize[] = ["sm", "md", "lg", "xl", "xxl"]
const stateBg = ref(true)

const BASE = import.meta.env.BASE_URL
const query = ref("")
const category = ref("Toutes")
const size = ref<IconSize>("lg")
const norm = (v: string) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
const list = computed(() => {
  const q = norm(query.value.trim())
  return icons.filter(
    (i) =>
      (category.value === "Toutes" || i.category === category.value) &&
      (!q || [i.id, i.title, ...i.tags].some((t) => norm(t).includes(q))),
  )
})
// Pagination : on n’affiche qu’une page d’icônes à la fois ; elle repart de 1 quand la recherche ou le filtre change.
const PAGE = 36
const page = ref(1)
const pages = computed(() => Math.max(1, Math.ceil(list.value.length / PAGE)))
const visible = computed(() => list.value.slice((page.value - 1) * PAGE, page.value * PAGE))
const range = computed(
  () =>
    `${list.value.length ? (page.value - 1) * PAGE + 1 : 0}–${Math.min(page.value * PAGE, list.value.length)} sur ${list.value.length}`,
)
watch([query, category], () => (page.value = 1))
const pageList = computed(() => {
  const n = pages.value,
    c = page.value
  const set = new Set([1, n, c, c - 1, c + 1].filter((x) => x >= 1 && x <= n))
  const out: (number | "…")[] = []
  ;[...set]
    .sort((a, b) => a - b)
    .forEach((x, i, arr) => {
      if (i && x - (arr[i - 1] ?? 0) > 1) out.push("…")
      out.push(x)
    })
  return out
})
const go = (n: number) => (page.value = Math.min(pages.value, Math.max(1, n)))
const first = icons[0] as (typeof icons)[number]
const selectedId = ref(first.id)
const selected = computed(() => icons.find((i) => i.id === selectedId.value) ?? first)
const figma = (node: string) =>
  `https://www.figma.com/design/${ICONS_FILE}?node-id=${node.replace(":", "-")}&m=dev`
const snippet = computed(() => `<Icon name="${selected.value.id}" size="${size.value}" />`)
const copied = ref("")
const copy = async (key: string, text: string) => {
  await navigator.clipboard.writeText(text)
  copied.value = key
  window.setTimeout(() => (copied.value = ""), 1400)
}

const demo = (...kids: ReturnType<typeof h>[]) => kids
const row = (...kids: ReturnType<typeof h>[]) =>
  h("div", { style: "display:flex;align-items:center;gap:10px" }, kids)
const iconButton = (label?: string) =>
  h(
    "button",
    {
      type: "button",
      "aria-label": label,
      style:
        "display:inline-flex;padding:10px;border:0;border-radius:10px;background:#fff;box-shadow:inset 0 0 0 1px #c9d5ee;color:#0c1b35",
    },
    [h(Icon, { name: "shopping-cart-add", size: "md" })],
  )
const doDont = [
  {
    title: "Utiliser la taille prévue pour le contexte",
    do: {
      caption: "Une icône « md » accompagne un texte de 14 px : même hauteur optique.",
      render: () =>
        demo(
          row(
            h(Icon, { name: "garage", size: "md" }),
            h("span", { style: "font-size:14px" }, "Trouver un garage"),
          ),
        ),
    },
    dont: {
      caption: "Une icône étirée par CSS : les traits s’épaississent et le dessin se déforme.",
      render: () =>
        demo(
          row(
            h(
              "span",
              {
                style:
                  "display:inline-block;transform:scale(1.8);transform-origin:left center;margin-right:22px",
              },
              [h(Icon, { name: "garage", size: "md" })],
            ),
            h("span", { style: "font-size:14px" }, "Trouver un garage"),
          ),
        ),
    },
  },
  {
    title: "Signaler un état avec le state icon",
    do: {
      caption:
        "Un state icon dédié à l’erreur : forme et pastille disent l’état sans dépendre de la couleur.",
      render: () =>
        demo(
          row(
            h(StateIcon, { state: "danger", size: "xl" }),
            h("span", { style: "font-size:14px" }, "Paiement refusé"),
          ),
        ),
    },
    dont: {
      caption: "Une icône d’alerte recolorée à la main : on perd la forme et la pastille d’état.",
      render: () =>
        demo(
          row(
            h("span", { style: "color:#B2392B;display:inline-flex" }, [
              h(Icon, { name: "alert-error", size: "xl" }),
            ]),
            h("span", { style: "font-size:14px" }, "Paiement refusé"),
          ),
        ),
    },
  },
  {
    title: "Une icône seule a toujours un nom accessible",
    do: {
      caption: "Le bouton porte un aria-label : un lecteur d’écran annonce « Ajouter au panier ».",
      render: () => demo(iconButton("Ajouter au panier")),
    },
    dont: {
      caption: "Une icône cliquable sans nom : le lecteur d’écran n’annonce que « bouton ».",
      render: () => demo(iconButton()),
    },
  },
]
const usage = `<script setup lang="ts">
import Icon from "./components/Icon.vue"
import StateIcon from "./components/StateIcon.vue"
</${"script"}>

<template>
  <!-- décorative : cachée aux lecteurs d’écran -->
  <Icon name="garage" size="md" />

  <!-- porteuse de sens : un label la rend accessible -->
  <Icon name="vehicule-car-ok" size="lg" label="Véhicule validé" />

  <!-- état : forme colorée + pastille, fond activable -->
  <StateIcon state="warning" size="lg" />
</template>`
</script>

<template>
  <main class="showcase">
    <LibraryHero
      active="icons"
      eyebrow="ICÔNES"
      title="Icônes"
      lead="Les icônes de Roadtrip, custom et Lucide : dessinées pour l’univers auto et l’interface, en cinq tailles optiques, monochromes, avec des state icons pour signaler un état."
      :stats="[
        { value: String(icons.length), label: 'icônes' },
        { value: '5', label: 'tailles' },
        { value: String(iconCategories.length), label: 'catégories' },
      ]"
    />

    <DocSection id="catalogue" kicker="CATALOGUE" title="Toutes les icônes">
      <div class="ic">
        <div class="ic__main">
          <div class="ic__tools">
            <label class="ic__search"
              ><Search aria-hidden="true" /><input
                v-model="query"
                type="search"
                placeholder="Rechercher une icône, un mot-clé…"
                aria-label="Rechercher une icône"
            /></label>
            <div class="ic__sizes" role="group" aria-label="Taille d’aperçu">
              <button
                v-for="s in sizes"
                :key="s.id"
                type="button"
                :class="{ 'is-selected': size === s.id }"
                @click="size = s.id"
              >
                {{ s.id }}
              </button>
            </div>
          </div>
          <div class="ic__chips" role="tablist">
            <button
              v-for="c in ['Toutes', ...iconCategories]"
              :key="c"
              type="button"
              role="tab"
              :aria-selected="category === c"
              :class="{ 'is-selected': category === c }"
              @click="category = c"
            >
              {{ c }}
            </button>
          </div>
          <ul v-if="list.length" class="ic__grid">
            <li v-for="i in visible" :key="i.id">
              <button
                type="button"
                :class="{ 'is-selected': selectedId === i.id }"
                :aria-pressed="selectedId === i.id"
                @click="selectedId = i.id"
              >
                <span class="ic__glyph"><Icon :name="i.id" :size="size" /></span>
                <small>{{ i.id }}</small>
              </button>
            </li>
          </ul>
          <p v-else class="ic__empty">Aucune icône ne correspond à « {{ query }} ».</p>
          <nav v-if="pages > 1" class="ic__pager" aria-label="Pagination du catalogue">
            <span class="ic__range">{{ range }}</span>
            <div>
              <button
                type="button"
                :disabled="page === 1"
                aria-label="Page précédente"
                @click="go(page - 1)"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <template v-for="(p, i) in pageList" :key="`${p}${i}`">
                <span v-if="p === '…'" class="ic__gap">…</span>
                <button
                  v-else
                  type="button"
                  :class="{ 'is-current': p === page }"
                  :aria-current="p === page ? 'page' : undefined"
                  @click="go(p)"
                >
                  {{ p }}
                </button>
              </template>
              <button
                type="button"
                :disabled="page === pages"
                aria-label="Page suivante"
                @click="go(page + 1)"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>

        <aside class="ic__detail" aria-live="polite">
          <div class="ic__stage">
            <span
              class="rt-icon ic__big"
              :style="{ '--icon-url': `url(${BASE}icons/${selected.id}-xxl.svg)` }"
            />
          </div>
          <div class="ic__head">
            <strong>{{ selected.title }}</strong><DocTag mono>{{ selected.id }}</DocTag>
          </div>
          <div class="ic__row">
            <Icon v-for="s in sizes" :key="s.id" :name="selected.id" :size="s.id" />
          </div>
          <div class="ic__row ic__row--labels">
            <span v-for="s in sizes" :key="s.id">{{ s.px }}</span>
          </div>
          <div class="ic__tags">
            <DocTag v-for="t in selected.tags" :key="t">{{ t }}</DocTag>
          </div>
          <code class="ic__code">{{ snippet }}</code>
          <div class="ic__actions">
            <button type="button" @click="copy('code', snippet)">
              <component :is="copied === 'code' ? Check : Copy" aria-hidden="true" />{{
                copied === "code" ? "Copié" : "Copier le code"
              }}
            </button>
            <button type="button" @click="copy('name', selected.id)">
              <component :is="copied === 'name' ? Check : Copy" aria-hidden="true" />{{
                copied === "name" ? "Copié" : "Copier le nom"
              }}
            </button>
            <a :href="figma(selected.node)" target="_blank" rel="noopener noreferrer"
              ><ExternalLink aria-hidden="true" />Figma</a
            >
          </div>
        </aside>
      </div>
    </DocSection>

    <DocSection
      id="tailles"
      kicker="TAILLES"
      title="Cinq tailles optiques"
      lead="Chaque taille est un dessin à part entière, redessiné pour rester net : on choisit la taille, on ne met jamais une icône à l’échelle."
    >
      <ul class="ic-sizes">
        <li v-for="s in sizes" :key="s.id">
          <span class="ic-sizes__glyph"><Icon name="wheel" :size="s.id" /></span>
          <DocTag tone="blue" mono>{{ s.id }}</DocTag>
          <strong>{{ s.px }} px</strong>
          <span>{{ s.use }}</span>
        </li>
      </ul>
      <p class="ic-note">
        Ces tailles suivent celles de l’icône des boutons (sm 16, md 20, lg 24, xl 28, xxl 32) : une
        icône de bouton se remplace par l’icône du catalogue de même taille.
      </p>
    </DocSection>

    <DocSection
      id="couleur"
      kicker="COULEUR ET ÉTATS"
      title="Monochrome, sauf les state icons"
      lead="Les icônes du catalogue (custom comme Lucide) sont monochromes : leur trait est #0C1B35, la couleur du texte par défaut. Pour signaler un état, on n’en recolore pas une : on utilise le state icon, une forme colorée par état avec une petite pastille dans le coin."
    >
      <div class="ic-state">
        <div class="ic-state__bar">
          <label class="ic-state__switch"
            ><span>Fond</span
            ><button
              type="button"
              class="toggle"
              role="switch"
              :aria-checked="stateBg"
              :data-checked="stateBg"
              @click="stateBg = !stateBg"
            >
              <span /></button
          ></label>
          <DocTag mono>bg = {{ stateBg }}</DocTag>
        </div>
        <ul class="ic-state__grid">
          <li v-for="st in states" :key="st.id">
            <div class="ic-state__big"><StateIcon :state="st.id" size="xxl" :bg="stateBg" /></div>
            <div class="ic-state__text">
              <strong>{{ st.label }}</strong><span>{{ st.use }}</span>
            </div>
            <div class="ic-state__sizes">
              <StateIcon v-for="z in stateSizes" :key="z" :state="st.id" :size="z" :bg="stateBg" />
            </div>
            <div class="ic-state__tags">
              <DocTag mono>{{ st.id }}</DocTag><DocTag mono>{{ st.hex }}</DocTag
              ><DocTag>{{ st.glyph }}</DocTag>
            </div>
          </li>
        </ul>
        <p class="ic-note">
          Cinq tailles : sm 16, md 20, lg 24, xl 28, xxl 32 px. Avec le fond (<code>bg</code>), la
          forme est posée sur une pastille teintée de l’état ; sans fond, la pastille d’état est
          cernée de blanc. La forme et la pastille ne bougent jamais : seuls le fond et le liseré
          changent.
        </p>
      </div>
    </DocSection>

    <DocSection id="bonnes-pratiques" kicker="DO &amp; DON’T" title="Bonnes pratiques">
      <DoDont :pairs="doDont" />
    </DocSection>

    <DocSection
      id="integration"
      kicker="INTÉGRATION"
      title="Le composant Icon"
      lead="Deux composants : Icon pour le catalogue, StateIcon pour les états. Un label rend l’icône accessible quand elle porte du sens."
    >
      <div class="ic-int">
        <pre tabindex="0"><code>{{ usage }}</code></pre>
        <ul>
          <li>
            <DocTag tone="violet" mono>name</DocTag
            ><span
              >Identifiant du catalogue (ex. <code>garage</code>). Les fichiers sont dans
              <code>public/icons/{nom}-{taille}.svg</code>.</span
            >
          </li>
          <li>
            <DocTag tone="violet" mono>size</DocTag
            ><span
              ><code>sm</code>, <code>md</code> (défaut), <code>lg</code>, <code>xl</code> ou
              <code>xxl</code>.</span
            >
          </li>
          <li>
            <DocTag tone="violet" mono>label</DocTag
            ><span
              >Nom accessible. Sans label, l’icône est décorative (<code>aria-hidden</code>).</span
            >
          </li>
          <li>
            <DocTag tone="violet" mono>StateIcon</DocTag
            ><span
              ><code>state</code> (success, info, warning, danger, unknown), <code>size</code> (sm à
              xxl), <code>bg</code> pour le fond teinté.</span
            >
          </li>
        </ul>
      </div>
    </DocSection>
  </main>
</template>

<style>
.ic {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 28px;
  align-items: start;
}
.ic__main {
  display: grid;
  gap: 14px;
  min-width: 0;
}
.ic__tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
}
.ic__search {
  position: relative;
  flex: 1 1 240px;
}
.ic__search svg {
  position: absolute;
  left: 12px;
  top: 50%;
  width: 16px;
  height: 16px;
  transform: translateY(-50%);
  color: var(--ink-muted);
}
.ic__search input {
  width: 100%;
  height: 38px;
  padding: 0 12px 0 36px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
  font: inherit;
  font-size: 13.5px;
  outline: none;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
.ic__search input:focus {
  border-color: var(--blue-bright);
  box-shadow: 0 0 0 4px rgba(0, 122, 252, 0.12);
}
.ic__sizes {
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: #f2f4f9;
}
.ic__sizes button {
  padding: 5px 10px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  font:
    500 12px/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: var(--ink-muted);
  transition:
    background-color 0.15s,
    color 0.15s;
}
.ic__sizes button.is-selected {
  background: #fff;
  color: var(--ink);
  box-shadow: 0 1px 2px rgba(16, 32, 80, 0.12);
}
.ic__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ic__chips button {
  padding: 5px 12px;
  border: 1px solid var(--line);
  border-radius: 99px;
  background: #fff;
  font-size: 12.5px;
  color: var(--ink-muted);
  transition:
    background-color 0.15s,
    border-color 0.15s,
    color 0.15s;
}
.ic__chips button:hover {
  background: #f8fafe;
  border-color: #cfdcf5;
  color: var(--ink);
}
.ic__chips button.is-selected {
  background: #eff6ff;
  border-color: #bcd3ff;
  color: #0a2a7a;
  font-weight: 500;
}
.ic__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ic__grid button {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 10px;
  width: 100%;
  height: 100px;
  padding: 8px 6px;
  border: 1px solid #eef1f7;
  border-radius: 12px;
  background: #fff;
  transition:
    border-color 0.15s,
    background-color 0.15s,
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.ic__grid button:hover {
  border-color: #cfdcf5;
  background: #f8fafe;
  transform: translateY(-2px);
}
.ic__grid button.is-selected {
  border-color: #9747ff;
  background: #faf6ff;
  box-shadow: 0 0 0 1px #9747ff;
}
.ic__glyph {
  display: grid;
  place-items: center;
  height: 32px;
}
.ic__grid small {
  max-width: 100%;
  overflow: hidden;
  font-size: 11px;
  color: var(--ink-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ic__pager {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 6px;
}
.ic__range {
  font-size: 12.5px;
  color: var(--ink-muted);
}
.ic__pager > div {
  display: flex;
  align-items: center;
  gap: 4px;
}
.ic__pager button {
  display: grid;
  place-items: center;
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  font-size: 13px;
  color: var(--ink-muted);
  transition:
    background-color 0.15s,
    color 0.15s,
    border-color 0.15s;
}
.ic__pager button:hover:not(:disabled) {
  background: #f8fafe;
  border-color: #e3e8f2;
  color: var(--ink);
}
.ic__pager button.is-current {
  background: #eff6ff;
  border-color: #bcd3ff;
  color: #0a2a7a;
  font-weight: 500;
}
.ic__pager button:disabled {
  opacity: 0.4;
  cursor: default;
}
.ic__pager svg {
  width: 15px;
  height: 15px;
}
.ic__gap {
  padding: 0 2px;
  color: #aab3c5;
}
.ic__empty {
  margin: 0;
  padding: 32px 0;
  text-align: center;
  color: var(--ink-muted);
}

.ic__detail {
  position: sticky;
  top: 132px;
  display: grid;
  gap: 12px;
  padding: 14px;
  border: 1px solid #eef1f7;
  border-radius: 16px;
  background: #fbfcff;
}
.ic__stage {
  display: grid;
  place-items: center;
  height: 150px;
  border-radius: 12px;
  background-color: #fff;
  background-image: radial-gradient(rgba(0, 68, 203, 0.1) 1px, transparent 1px);
  background-size: 14px 14px;
  box-shadow: inset 0 0 0 1px #eef1f7;
}
.ic__big {
  width: 96px;
  height: 96px;
}
.ic__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.ic__head strong {
  font-size: 14px;
  font-weight: 600;
}
.ic__row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 0 6px;
}
.ic__row--labels {
  margin-top: -6px;
  font:
    11px/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: var(--ink-muted);
}
.ic__row--labels span {
  width: 32px;
  text-align: center;
}
.ic__row:not(.ic__row--labels) .rt-icon {
  margin-inline: 0;
}
.ic__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.ic__code {
  display: block;
  padding: 9px 11px;
  overflow-x: auto;
  border-radius: 9px;
  background: #fff;
  box-shadow: inset 0 0 0 1px #eef1f7;
  font:
    12px/1.5 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  color: #304976;
  white-space: nowrap;
}
.ic__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ic__actions button,
.ic__actions a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border: 1px solid var(--line);
  border-radius: 99px;
  background: #fff;
  font-size: 12px;
  color: var(--blue);
  text-decoration: none;
  transition:
    background-color 0.15s,
    border-color 0.15s;
}
.ic__actions button:hover,
.ic__actions a:hover {
  background: #f8fafe;
  border-color: #cfdcf5;
}
.ic__actions svg {
  width: 13px;
  height: 13px;
}

.ic-sizes {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ic-sizes li {
  display: grid;
  grid-template-columns: 48px 56px 64px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid #eef1f7;
  font-size: 13px;
}
.ic-sizes li:first-child {
  border-top: 0;
  padding-top: 0;
}
.ic-sizes__glyph {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #f7f9fe;
}
.ic-sizes li > span:last-child {
  color: var(--ink-muted);
}
.ic-sizes strong {
  font-weight: 600;
}
.ic-note {
  margin: 14px 0 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--ink-muted);
}
.ic-state {
  display: grid;
  gap: 14px;
}
.ic-state__bar {
  display: flex;
  align-items: center;
  gap: 12px;
}
.ic-state__switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--ink-muted);
}
.ic-state__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ic-state__grid li {
  display: grid;
  gap: 12px;
  align-content: start;
  padding: 16px;
  border: 1px solid #eef1f7;
  border-radius: 14px;
}
.ic-state__big {
  display: grid;
  place-items: center;
  height: 84px;
  border-radius: 10px;
  background-color: #f7f9fe;
  background-image: radial-gradient(rgba(0, 68, 203, 0.1) 1px, transparent 1px);
  background-size: 14px 14px;
}
.ic-state__big .sti {
  transform: scale(1.5);
}
.ic-state__text {
  display: grid;
  gap: 2px;
}
.ic-state__text strong {
  font-size: 13px;
  font-weight: 600;
}
.ic-state__text span {
  font-size: 12px;
  line-height: 1.45;
  color: var(--ink-muted);
}
.ic-state__sizes {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 8px 4px 0;
  border-top: 1px solid #eef1f7;
}
.ic-state__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.ic-note code {
  padding: 1px 5px;
  border-radius: 4px;
  background: #f2f4f9;
  font-size: 11.5px;
}
.ic-int {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}
.ic-int pre {
  margin: 0;
  padding: 16px 18px;
  overflow: auto;
  border-radius: 12px;
  background: #f8f9fd;
  font-size: 12.5px;
  line-height: 1.6;
}
.ic-int ul {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ic-int li {
  display: grid;
  gap: 4px;
  justify-items: start;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--ink-muted);
}
.ic-int li code {
  padding: 1px 5px;
  border-radius: 4px;
  background: #f2f4f9;
  font-size: 11.5px;
  color: #4c586d;
}
@media (max-width: 960px) {
  .ic,
  .ic-int {
    grid-template-columns: 1fr;
  }
  .ic__detail {
    position: static;
  }
  .ic-sizes li {
    grid-template-columns: 40px 48px 56px minmax(0, 1fr);
  }
}
</style>
