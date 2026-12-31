<script setup lang="ts">
// Une carte produit : la photo, ce qui aide à comparer, la disponibilité, le prix, l'achat.
import { computed, onBeforeUnmount, ref } from "vue"
import Button from "../../../components/button/Button.vue"
import Tag from "../../../components/tag/Tag.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { euros, type Tire } from "./data"

const props = defineProps<{ tire: Tire; pack: number; fitted: boolean }>()
const emit = defineEmits<{ add: [tire: Tire] }>()
const Star = icon("star")
const Check = icon("check-wide")
const Cart = icon("shopping-cart-add")
const Fuel = icon("petrol")
const Rain = icon("weather-rain")
const Sound = icon("sound-2")
const FourSeasons = icon("weather-sun-snow")
const Sun = icon("weather-sun")

const unit = computed(() => props.tire.price + (props.fitted ? props.tire.fitting : 0))
const added = ref(false)
let timer = 0
const add = () => {
  emit("add", props.tire)
  added.value = true
  window.clearTimeout(timer)
  timer = window.setTimeout(() => (added.value = false), 1800)
}
onBeforeUnmount(() => window.clearTimeout(timer))
const count = (value: number) => value.toLocaleString("fr-FR")
const intent = computed(() => (props.tire.refurbished ? "success" : "info"))
</script>

<template>
  <article
    class="product"
    :data-tone="tire.refurbished ? 'green' : tire.season === 'Été' ? 'sun' : 'blue'"
    :data-deal="tire.highlight === '1er prix' || undefined"
  >
    <div class="product__photo">
      <img :src="tire.photo" alt="" width="405" height="560" loading="lazy" />
      <Tag
        v-if="tire.highlight && tire.highlight !== '1er prix'"
        :label="tire.highlight"
        :intent="intent"
        size="md"
      />
      <span v-else-if="tire.highlight" class="product__deal">Premier prix</span>
    </div>
    <div class="product__body">
      <h3>
        <a href="#" @click.prevent>
          <span>{{ tire.brand }}</span>
          {{ tire.model }}
        </a>
      </h3>
      <p class="product__rating">
        <Star /><strong>{{ tire.rating.toLocaleString("fr-FR") }}</strong>
        <span><span class="spoken">sur 5, </span>{{ count(tire.reviews) }} avis</span>
      </p>
      <p class="product__season">
        <component :is="tire.season === 'Été' ? Sun : FourSeasons" />{{ tire.season
        }}<template v-if="tire.season !== 'Été'">, conforme loi montagne</template>
      </p>
      <p class="product__index">
        205/55 R16 {{ tire.index
        }}<template v-if="tire.warranty">, {{ tire.warranty.toLowerCase() }}</template>
      </p>
      <ul v-if="tire.fuel" class="product__label" aria-label="Étiquette européenne">
        <li>
          <Fuel /><span class="spoken">Consommation, classe</span>
          <b :data-grade="tire.fuel">{{ tire.fuel }}</b>
        </li>
        <li>
          <Rain /><span class="spoken">Adhérence sur sol mouillé, classe</span>
          <b :data-grade="tire.wet">{{ tire.wet }}</b>
        </li>
        <li><Sound /><span class="spoken">Bruit</span>{{ tire.noise }}&nbsp;dB</li>
      </ul>
      <p v-else class="product__label product__label--none">Contrôlé et garanti en atelier</p>
    </div>
    <div class="product__buy">
      <div class="product__price">
        <strong><RollingText :text="euros(unit * pack)" /></strong>
        <small>
          <template v-if="pack > 1"
            >Soit {{ euros(unit) }} par pneu{{ fitted ? " monté" : "" }}</template
          >
          <template v-else-if="fitted">Le pneu monté, équilibré</template>
          <template v-else>Montage + {{ euros(tire.fitting) }}</template>
        </small>
      </div>
      <Button
        class="product__add"
        :class="{ 'product__add--done': added }"
        size="lg"
        :label="added ? 'Ajouté' : 'Ajouter'"
        :aria-label="`Ajouter ${pack} pneu${pack > 1 ? 's' : ''} ${tire.brand} ${tire.model} au panier`"
        :leading-icon="added ? Check : Cart"
        @click="add"
      />
      <p class="product__stock">Retrait en 1&nbsp;h à Lomme</p>
      <p class="product__delivery">
        {{ tire.delivery ? "Livraison sous 5 à 8 jours" : "Uniquement en centre" }}
      </p>
    </div>
  </article>
</template>
