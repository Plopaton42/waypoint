<script setup lang="ts">
import { computed } from "vue"
import Button from "../../components/button/Button.vue"
import Card from "../../components/card/Card.vue"
import Counter from "../../components/counter/Counter.vue"
import EmptyState from "../../components/empty-state/EmptyState.vue"
import Price from "../../components/price/Price.vue"
import Switch from "../../components/switch/Switch.vue"
import Tread from "../screens/tire-shop/Tread.vue"
import Banner from "./Banner.vue"
import Grid from "./Grid.vue"
import { boxOf } from "./photos"
import { euros, products } from "./products"
import { cart, change, fitting, goods, MAX, remove, total } from "./store"

const ideas = computed(() =>
  products
    .filter(
      (product) =>
        product.kind === "coffres" && !cart.value.some((line) => line.product.id === product.id),
    )
    .slice(0, 4),
)
</script>

<template>
  <Banner title="Mon panier">
    {{ cart.length ? "Paiement au retrait" : "Il attend son premier pneu" }}
    <template #art>
      <template v-for="line in cart" :key="line.product.id">
        <template v-if="line.product.kind === 'pneus'">
          <Tread v-for="n in line.quantity" :key="n" :name="line.product.shape" />
        </template>
      </template>
    </template>
  </Banner>
  <EmptyState
    v-if="!cart.length"
    title="Votre panier est vide"
    description="Vos pneus et accessoires s'afficheront ici, avec leur prix monté."
  >
    <template #actions><Button label="Voir les pneus" href="#/boutique/pneus" /></template>
  </EmptyState>
  <div v-else class="cart-page">
    <TransitionGroup tag="ul" name="grid" class="cart-page__lines">
      <li v-for="line in cart" :key="line.product.id">
        <Card size="md">
          <div class="line">
            <div class="line__tile" aria-hidden="true">
              <TransitionGroup v-if="line.product.kind === 'pneus'" name="tire">
                <Tread
                  v-for="n in line.quantity"
                  :key="n"
                  :name="line.product.shape"
                  class="tread--rolling"
                />
              </TransitionGroup>
              <img v-else :src="boxOf('clair', line.product.shape)" alt="" />
            </div>
            <div class="line__name">
              <h2>
                <a :href="`#/boutique/produit/${line.product.id}`"
                  >{{ line.product.brand }} {{ line.product.title }}</a
                >
              </h2>
              <p class="muted">{{ line.product.description }}</p>
              <Switch
                :model-value="line.fitted"
                size="xs"
                :label="`${line.product.kind === 'pneus' ? 'Montage' : 'Pose'}, ${euros(line.product.fitting)} pièce`"
                @update:model-value="change(line.product.id, { fitted: $event })"
              />
            </div>
            <Counter
              class="line__count"
              size="sm"
              :model-value="line.quantity"
              :max="MAX"
              :aria-label="`Quantité, ${line.product.title}`"
              @update:model-value="change(line.product.id, { quantity: $event })"
            />
            <Price
              class="line__price"
              :amount="
                line.quantity * (line.product.price + (line.fitted ? line.product.fitting : 0))
              "
            />
            <Button
              class="line__remove"
              size="sm"
              variant="ghost"
              label="Retirer"
              :aria-label="`Retirer ${line.product.title}`"
              @click="remove(line.product.id)"
            />
          </div>
        </Card>
      </li>
    </TransitionGroup>
    <Card title="Total" size="lg" class="cart-page__sum">
      <dl class="facts">
        <div>
          <dt>Produits</dt>
          <dd><Price size="sm" :amount="goods" /></dd>
        </div>
        <div>
          <dt>Montage et pose</dt>
          <dd><Price size="sm" :amount="fitting" /></dd>
        </div>
      </dl>
      <Price size="xl" :amount="total" />
      <Button size="lg" label="Choisir mon créneau" href="#/boutique/rendez-vous" />
    </Card>
  </div>
  <section>
    <h2>Et pour les bagages ?</h2>
    <Grid :items="ideas" />
  </section>
</template>
