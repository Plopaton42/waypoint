<script setup lang="ts">
import { computed, ref } from "vue"
import { catalog } from "./registry"
import FitPreview from "./ui/FitPreview.vue"
import LibraryHero from "./ui/LibraryHero.vue"

const props = defineProps<{ query: string }>()
const category = ref("Tous")
const categories = computed(() => ["Tous", ...new Set(catalog.map((item) => item.category))])
const norm = (value: string) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
const list = computed(() => {
  const q = norm(props.query.trim())
  return catalog.filter(
    (item) =>
      (category.value === "Tous" || item.category === category.value) &&
      (!q ||
        [item.label, item.category, item.description, ...item.tags].some((text) =>
          norm(text).includes(q),
        )),
  )
})
// Aperçu d'une carte : le composant avec ses valeurs par défaut et un libellé générique.
const previewProps = (item: (typeof catalog)[number]) =>
  item.entry.contract.props.some((prop) => prop.name === "label") ? { label: "Label" } : {}
</script>

<template>
  <main class="showcase">
    <LibraryHero
      active="components"
      eyebrow="DESIGN SYSTEM"
      title="Roadtrip Librairies"
      lead="Les briques d’interface de Roadtrip : chaque page est générée depuis le contrat du composant, avec ses props, ses règles d’usage, son accessibilité et ses tokens."
      :stats="[
        { value: String(catalog.length), label: catalog.length > 1 ? 'composants' : 'composant' },
        {
          value: String(categories.length - 1),
          label: categories.length > 2 ? 'catégories' : 'catégorie',
        },
      ]"
    />

    <section class="catalog" aria-labelledby="catalog-title">
      <div class="catalog__head">
        <div class="catalog__title">
          <h2 id="catalog-title">Composants</h2>
          <span>{{ list.length }}</span>
        </div>
        <div class="catalog__chips" role="tablist">
          <button
            v-for="name in categories"
            :key="name"
            type="button"
            role="tab"
            :aria-selected="category === name"
            :class="{ 'is-selected': category === name }"
            @click="category = name"
          >
            {{ name }}
          </button>
        </div>
      </div>
      <div class="catalog-grid">
        <a v-for="item in list" :key="item.id" :href="`#/${item.id}`" class="catalog-card">
          <div class="catalog-card__preview">
            <div class="catalog-card__inert">
              <FitPreview
                ><component :is="item.entry.component" v-bind="previewProps(item)"
              /></FitPreview>
            </div>
          </div>
          <div class="catalog-card__meta">
            <strong>{{ item.label }}</strong><span>{{ item.category }}</span>
          </div>
        </a>
      </div>
      <p v-if="!list.length" class="catalog-empty">
        Aucun composant ne correspond à « {{ query }} ».
      </p>
    </section>
  </main>
</template>
