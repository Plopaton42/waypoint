<script setup lang="ts">
import { computed, ref, watch } from "vue"
import Accordion from "../../components/accordion/Accordion.vue"
import Breadcrumb from "../../components/breadcrumb/Breadcrumb.vue"
import Button from "../../components/button/Button.vue"
import Card from "../../components/card/Card.vue"
import Checkbox from "../../components/checkbox/Checkbox.vue"
import Counter from "../../components/counter/Counter.vue"
import Price from "../../components/price/Price.vue"
import Radio from "../../components/radio/Radio.vue"
import Rating from "../../components/rating/Rating.vue"
import TabBar from "../../components/tab-bar/TabBar.vue"
import Tag from "../../components/tag/Tag.vue"
import Tread from "../screens/tire-shop/Tread.vue"
import { closeUp } from "../screens/tire-shop/photos"
import Grid from "./Grid.vue"
import { boxOf } from "./photos"
import { euros, products, shelves, type Product } from "./products"
import { add, MAX } from "./store"

const props = defineProps<{ product: Product }>()
const tire = computed(() => props.product.kind === "pneus")
const quantity = ref(tire.value ? 2 : 1)
const fitted = ref(false)
const view = ref("night")
const delivery = ref("center")
// Changer la quantité montre autant de pneus dans la galerie.
watch(quantity, () => {
  if (tire.value) view.value = "sun"
})
const price = computed(
  () => (props.product.price + (fitted.value ? props.product.fitting : 0)) * quantity.value,
)
const label = computed(() =>
  quantity.value > 1 ? `les ${quantity.value} ${shelves[props.product.kind].unit}s` : undefined,
)
const near = computed(() =>
  products
    .filter((item) => item.kind === props.product.kind && item.id !== props.product.id)
    .slice(0, 4),
)
</script>

<template>
  <Breadcrumb
    :items="[
      { label: 'Accueil', href: '#/boutique' },
      { label: shelves[product.kind].title, href: `#/boutique/${product.kind}` },
      { label: `${product.brand} ${product.title}` },
    ]"
  />
  <div class="product">
    <div class="product__gallery" :class="`product__gallery--${view}`">
      <Transition name="fade">
        <img
          v-if="view === 'night'"
          class="product__night"
          :class="{ mirrored: product.shape.endsWith('-b') }"
          :src="tire ? closeUp(product.shape) : boxOf('gros', product.shape)"
          :alt="`${product.brand} ${product.title}, gros plan`"
        />
        <div v-else class="product__sun" role="img" :aria-label="`${product.title}, vue entière`">
          <TransitionGroup v-if="tire" name="tire">
            <Tread v-for="n in quantity" :key="n" :name="product.shape" class="tread--rolling" />
          </TransitionGroup>
          <img v-else :src="boxOf('clair', product.shape)" alt="" />
        </div>
      </Transition>
      <TabBar
        v-model="view"
        class="product__views"
        variant="secondary"
        aria-label="Vue"
        :items="[
          { value: 'night', label: 'De près' },
          { value: 'sun', label: tire ? 'Qui roule' : 'En entier' },
        ]"
      />
    </div>

    <Card size="lg" class="product__buy">
      <Tag v-if="product.tag" size="sm" :label="product.tag" />
      <div>
        <p class="muted">{{ product.brand }}</p>
        <h1>{{ product.title }}</h1>
      </div>
      <Rating size="md" :value="product.rating" :count="product.reviews" />
      <Price
        size="xl"
        :amount="price"
        :previous-amount="
          product.previous && (product.previous + (fitted ? product.fitting : 0)) * quantity
        "
        :label="label"
      />
      <Checkbox
        v-model="fitted"
        variant="card"
        size="md"
        fill
        :label="tire ? 'Montage à Norauto Lomme' : 'Pose à Norauto Lomme'"
        :description="`${euros(product.fitting)} par ${shelves[product.kind].unit}`"
      />
      <div class="product__add">
        <Counter
          v-model="quantity"
          size="lg"
          :max="MAX"
          :aria-label="`Nombre de ${shelves[product.kind].unit}s`"
        />
        <Button size="lg" label="Ajouter au panier" @click="add(product, quantity, fitted)" />
      </div>
    </Card>
  </div>

  <div class="product__more">
    <Card title="En bref" size="lg">
      <dl class="facts">
        <div v-for="fact in product.facts" :key="fact.label">
          <dt>{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
    </Card>
    <Card title="Où le recevoir" size="lg">
      <Radio
        v-model="delivery"
        variant="card"
        size="md"
        fill
        aria-label="Mode de livraison"
        :items="[
          { value: 'center', label: 'Dans mon centre', description: 'Norauto Lomme, gratuit' },
          { value: 'home', label: 'À domicile', description: 'Sous trois jours, sans montage' },
        ]"
      />
    </Card>
  </div>
  <div class="product__questions">
    <Accordion :label="tire ? 'Est-ce la bonne dimension ?' : 'Est-ce que ça va sur ma voiture ?'">
      {{
        tire
          ? "205/55 R16 est la monte d'origine de votre Peugeot 308. L'indice 91V ou plus convient."
          : "Il se pose sur des barres de toit. Votre 308 accepte 75 kg sur le toit, coffre compris."
      }}
    </Accordion>
    <Accordion label="Et si je change d'avis ?">
      Rapportez-le dans votre centre sous 30 jours, tant qu'il n'est pas monté.
    </Accordion>
  </div>
  <section>
    <h2>{{ tire ? "Dans la même dimension" : "Les autres coffres" }}</h2>
    <Grid :items="near" />
  </section>
  <div class="sticky-buy">
    <Price :amount="price" :label="label" />
    <Button size="lg" label="Ajouter" @click="add(product, quantity, fitted)" />
  </div>
</template>
