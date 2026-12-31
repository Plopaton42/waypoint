<script setup lang="ts">
// Autant de pneus que la quantité choisie, alignés sur le jaune, qui roulent. Un coffre reste seul.
import Tread from "../screens/tire-shop/Tread.vue"
import { boxOf } from "./photos"
import type { Product } from "./products"

defineProps<{ product: Product; quantity: number; gone?: boolean }>()
</script>

<template>
  <div class="lineup" :class="{ 'lineup--gone': gone }" aria-hidden="true">
    <TransitionGroup v-if="product.kind === 'pneus'" name="tire">
      <Tread v-for="n in quantity" :key="n" :name="product.shape" class="tread--rolling" />
    </TransitionGroup>
    <img v-else :src="boxOf('clair', product.shape)" alt="" />
  </div>
</template>
