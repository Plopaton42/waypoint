<script setup lang="ts">
import { computed, ref } from "vue"
import Breadcrumb from "../../components/breadcrumb/Breadcrumb.vue"
import Button from "../../components/button/Button.vue"
import Card from "../../components/card/Card.vue"
import Counter from "../../components/counter/Counter.vue"
import EmptyState from "../../components/empty-state/EmptyState.vue"
import Price from "../../components/price/Price.vue"
import Switch from "../../components/switch/Switch.vue"
import Grid from "./Grid.vue"
import Lineup from "./Lineup.vue"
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
const heading = ref<HTMLElement>()
/** Le bouton disparaît avec sa ligne : le focus revient au titre du panier. */
const drop = (id: string) => {
  remove(id)
  heading.value?.focus()
}
</script>

<template>
  <div class="plain-title">
    <Breadcrumb :items="[{ label: 'Accueil', href: '#/boutique' }, { label: 'Mon panier' }]" />
    <h1 ref="heading" tabindex="-1">Mon panier</h1>
  </div>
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
            <Lineup class="line__tile" :product="line.product" :quantity="line.quantity" />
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
              @click="drop(line.product.id)"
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
