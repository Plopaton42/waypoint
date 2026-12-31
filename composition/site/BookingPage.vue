<script setup lang="ts">
import { ref } from "vue"
import Alert from "../../components/alert/Alert.vue"
import Breadcrumb from "../../components/breadcrumb/Breadcrumb.vue"
import Button from "../../components/button/Button.vue"
import Card from "../../components/card/Card.vue"
import DayStrip from "../../components/day-strip/DayStrip.vue"
import PlateNumber from "../../components/plate-number/PlateNumber.vue"
import Price from "../../components/price/Price.vue"
import Radio from "../../components/radio/Radio.vue"
import { center, centers, day, time, times, when, where } from "./booking"
import Lineup from "./Lineup.vue"
import { cart, count, total } from "./store"

const done = ref(false)
</script>

<template>
  <div class="plain-title">
    <Breadcrumb
      :items="[
        { label: 'Accueil', href: '#/boutique' },
        { label: 'Panier', href: '#/boutique/panier' },
        { label: 'Mon rendez-vous' },
      ]"
    />
    <h1>Mon rendez-vous</h1>
  </div>
  <div class="booking">
    <div class="booking__steps">
      <Card title="Quand" size="lg">
        <DayStrip
          v-model="day"
          start="2027-01-04"
          format="day/month"
          :count="5"
          today="2026-12-31"
          fill
          aria-label="Jour"
        />
        <Radio v-model="time" class="booking__times" size="md" :items="times" aria-label="Heure" />
      </Card>
      <Card title="Où" size="lg">
        <Radio
          v-model="center"
          class="booking__centers"
          size="md"
          :items="centers"
          aria-label="Centre"
        />
      </Card>
    </div>
    <Card title="En résumé" size="lg" class="booking__sum">
      <!-- À la réservation, les pneus roulent et quittent le cadre. -->
      <Lineup
        v-for="line in cart.slice(0, 1)"
        :key="line.product.id"
        :product="line.product"
        :quantity="line.quantity"
        :gone="done"
      />
      <p class="booking__car"><PlateNumber label="AB-123-CD" /> Peugeot&nbsp;308</p>
      <p class="booking__when">{{ when }}</p>
      <p class="muted">
        {{ [where, ...cart.map((line) => `${line.quantity} × ${line.product.title}`)].join(", ") }}
      </p>
      <Price v-if="count" size="lg" :amount="total" label="à régler sur place" />
      <Button v-if="!done" size="lg" label="Réserver" @click="done = true" />
      <Alert
        :open="done"
        intent="success"
        title="C'est réservé"
        description="Démonstration : rien n'a été envoyé."
      />
    </Card>
  </div>
</template>
