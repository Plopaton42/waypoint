<script setup lang="ts">
// La photo d'un produit : un gros plan de nuit qui, au survol, passe au jaune et se met à rouler.
import { computed } from "vue"
import Tread from "../screens/tire-shop/Tread.vue"
import { closeUp } from "../screens/tire-shop/photos"
import { boxOf } from "./photos"
import type { Product } from "./products"

const props = defineProps<{ product: Product }>()
const tire = computed(() => props.product.kind === "pneus")
const night = computed(() =>
  tire.value ? closeUp(props.product.shape) : boxOf("gros", props.product.shape),
)
</script>

<template>
  <span class="shot" :class="`shot--${product.kind}`">
    <img
      class="shot__night"
      :class="{ mirrored: product.shape.endsWith('-b') }"
      :src="night"
      alt=""
      width="900"
      height="506"
    />
    <span class="shot__sun" aria-hidden="true">
      <Tread v-if="tire" :name="product.shape" />
      <img v-else :src="boxOf('clair', product.shape)" alt="" />
    </span>
  </span>
</template>
