<script setup lang="ts">
import { computed, ref } from "vue"
import { demoOf, demoProps } from "./demo"
import { catalog } from "./registry"
import DemoScope from "./ui/DemoScope.vue"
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
// Aperçu d'une carte : le composant avec son contenu de démonstration, et les réglages de
// miniature de sa doc (`thumbnail` de <nom>.docs.json).
const previews = new Map(
  catalog.map((item) => [
    item.id,
    {
      component: demoOf(item.entry),
      props: demoProps(item.entry, item.entry.docs.thumbnail?.props),
      width: item.entry.docs.thumbnail?.width,
      overlay: item.entry.contract.props.some(
        (prop) => prop.name === "open" && prop.default === undefined,
      ),
    },
  ]),
)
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
              <FitPreview>
                <DemoScope>
                  <div
                    class="demo-inline"
                    :class="{ 'demo-inline--overlay': previews.get(item.id)?.overlay }"
                    :style="
                      previews.get(item.id)?.width
                        ? { width: `${previews.get(item.id)?.width}px` }
                        : undefined
                    "
                  >
                    <component
                      :is="previews.get(item.id)?.component"
                      v-bind="previews.get(item.id)?.props"
                    />
                  </div>
                </DemoScope>
              </FitPreview>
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
