<script setup lang="ts">
import Button from "../../components/button/Button.vue"
import Card from "../../components/card/Card.vue"
import DayStrip from "../../components/day-strip/DayStrip.vue"
import PlateNumber from "../../components/plate-number/PlateNumber.vue"
import Price from "../../components/price/Price.vue"
import ProductCard from "../../components/product-card/ProductCard.vue"
import Tread from "../screens/tire-shop/Tread.vue"
import wheel from "./img/roue-nuit.webp"
import { day, DAYS } from "./booking"
import Grid from "./Grid.vue"
import { boxOf } from "./photos"
import { find, fourFrom, products, type Product } from "./products"
import Shot from "./Shot.vue"
import { add } from "./store"

const pick = (ids: string[]) => ids.map(find).filter((item): item is Product => !!item)
const stars = pick(["pneu-1", "coffre-ligne", "pneu-0"])
const rest = products.filter((product) => !stars.includes(product)).slice(1, 5)
</script>

<template>
  <div class="home__top">
    <section class="hero">
      <div class="hero__text">
        <h1>Tenez<br />la route.</h1>
        <p class="hero__car"><PlateNumber label="AB-123-CD" /> Peugeot&nbsp;308</p>
        <Button size="lg" label="Voir mes pneus" href="#/boutique/pneus" />
      </div>
      <img :src="wheel" alt="" width="1020" height="800" />
    </section>
    <ul class="home__stars" aria-label="Les plus choisis">
      <li v-for="product in stars" :key="product.id">
        <ProductCard
          variant="horizontal"
          :overline="product.brand"
          :title="product.title"
          :rating="product.rating"
          :amount="product.price"
          :href="`#/boutique/produit/${product.id}`"
          :level="2"
          add-label="Ajouter"
          @add="add(product)"
        >
          <template #media><Shot :product="product" /></template>
        </ProductCard>
      </li>
    </ul>
  </div>

  <div class="home__doors">
    <a class="door door--four" href="#/boutique/pneus?quantite=4">
      <span>
        <strong>Les quatre, montés</strong>
        <span class="door__price"
          ><span class="muted">dès</span><Price size="lg" :amount="fourFrom"
        /></span>
      </span>
      <span class="door__treads" aria-hidden="true">
        <Tread v-for="shape in ['vee', 'asym', 'sport', 'rib']" :key="shape" :name="shape" />
      </span>
    </a>
    <a class="door door--box" href="#/boutique/coffres">
      <span><strong>Coffres de toit</strong>Dès 199 €, posés en centre</span>
      <img :src="boxOf('clair', 'sport')" alt="" />
    </a>
  </div>

  <section>
    <h2>Pour votre 308</h2>
    <Grid :items="rest" />
  </section>

  <Card title="Un rendez-vous à l'atelier" subtitle="Norauto Lomme, ouvert jusqu'à 19 h" size="lg">
    <div class="home__booking">
      <DayStrip
        v-model="day"
        start="2027-01-04"
        format="day/month"
        :count="DAYS"
        today="2026-12-31"
        fill
        aria-label="Jour du rendez-vous"
      />
      <Button size="lg" variant="secondary" label="Choisir l'heure" href="#/boutique/rendez-vous" />
    </div>
  </Card>
</template>
