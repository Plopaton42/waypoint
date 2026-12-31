<script setup lang="ts">
import { ref } from "vue"
import Alert from "../../../components/alert/Alert.vue"
import Button from "../../../components/button/Button.vue"
import TextField from "../../../components/text-field/TextField.vue"
import { icon } from "../../icons"
import { footer } from "./data"

const email = ref("")
const sent = ref(false)
const wrong = ref(false)
const subscribe = () => {
  wrong.value = !/^\S+@\S+\.\S+$/.test(email.value)
  sent.value = !wrong.value
}
const trust = [
  {
    icon: icon("shipping-checked"),
    title: "Livraison et retours gratuits",
    text: "Dans votre centre Norauto",
  },
  {
    icon: icon("payment-card"),
    title: "Paiement au retrait",
    text: "Ou en ligne, en plusieurs fois",
  },
  { icon: icon("wrench"), title: "Montage par nos experts", text: "Équilibrage et valve compris" },
  { icon: icon("location-pin"), title: "Plus de 400 centres", text: "Partout en France" },
]
</script>

<template>
  <footer class="site-footer">
    <ul class="site-trust page-width">
      <li v-for="item in trust" :key="item.title">
        <component :is="item.icon" />
        <span
          ><strong>{{ item.title }}</strong
          ><small>{{ item.text }}</small></span
        >
      </li>
    </ul>
    <div class="site-footer__main">
      <div class="page-width">
        <form class="site-news" novalidate @submit.prevent="subscribe">
          <h2>Les bons plans, avant tout le monde</h2>
          <div>
            <TextField
              v-model="email"
              type="email"
              size="md"
              label="Votre e-mail"
              :invalid="wrong"
              error-message="Il manque une partie de l'adresse, par exemple camille@exemple.fr."
              autocomplete="email"
              placeholder="camille@exemple.fr"
            />
            <Button type="submit" size="lg" variant="secondary" label="S'inscrire" />
          </div>
          <Alert
            v-model:open="sent"
            intent="success"
            title="C'est noté"
            description="Démonstration : aucun e-mail n'est enregistré."
          />
        </form>
        <div class="site-links">
          <section v-for="column in footer" :key="column.title">
            <h3>{{ column.title }}</h3>
            <ul>
              <li v-for="link in column.links" :key="link">
                <a href="#" @click.prevent>{{ link }}</a>
              </li>
            </ul>
          </section>
        </div>
        <ul class="site-legal">
          <li
            v-for="link in [
              'CGV',
              'CGU',
              'Mentions légales',
              'Données personnelles',
              'Accessibilité : partiellement conforme',
              'Plan du site',
            ]"
            :key="link"
          >
            <a href="#" @click.prevent>{{ link }}</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
