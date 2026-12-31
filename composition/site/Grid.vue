<script setup lang="ts">
// Une grille de cartes produit : verticales dès deux colonnes, horizontales sur un téléphone.
import ProductCard from "../../components/product-card/ProductCard.vue"
import { shelves, type Product } from "./products"
import Shot from "./Shot.vue"
import { add } from "./store"
import { useNarrow } from "./useNarrow"

const props = withDefaults(
  defineProps<{ items: Product[]; quantity?: number; fitted?: boolean; level?: 2 | 3 }>(),
  { quantity: 1, level: 3 },
)
const narrow = useNarrow()
/** Le prix suit la quantité et le montage choisis au-dessus de la liste. */
const priced = (product: Product, price: number) =>
  (price + (props.fitted ? product.fitting : 0)) * props.quantity
const label = (product: Product) =>
  props.quantity > 1 ? `les ${props.quantity} ${shelves[product.kind].unit}s` : undefined
</script>

<template>
  <TransitionGroup tag="ul" name="grid" class="grid">
    <li v-for="product in items" :key="product.id">
      <ProductCard
        :variant="narrow ? 'horizontal' : 'vertical'"
        :overline="product.brand"
        :title="product.title"
        :description="product.description"
        :tag="narrow ? undefined : product.tag"
        :rating="product.rating"
        :review-count="narrow ? undefined : product.reviews"
        :amount="priced(product, product.price)"
        :previous-amount="product.previous && priced(product, product.previous)"
        :price-label="label(product)"
        :href="`#/boutique/produit/${product.id}`"
        :level="level"
        add-label="Ajouter"
        @add="add(product, quantity, fitted)"
      >
        <template #media><Shot :product="product" /></template>
      </ProductCard>
    </li>
  </TransitionGroup>
</template>
