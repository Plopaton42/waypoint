<script setup lang="ts">
// Le panier, puis le créneau de montage : deux étapes dans le même tiroir.
import { computed, ref, watch } from "vue"
import Alert from "../../../components/alert/Alert.vue"
import Button from "../../../components/button/Button.vue"
import Checkbox from "../../../components/checkbox/Checkbox.vue"
import DayStrip from "../../../components/day-strip/DayStrip.vue"
import Drawer from "../../../components/drawer/Drawer.vue"
import EmptyState from "../../../components/empty-state/EmptyState.vue"
import Radio from "../../../components/radio/Radio.vue"
import { icon } from "../../icons"
import RollingText from "../../RollingText.vue"
import { euros, services } from "./data"
import { MAX, type useCart } from "./useCart"

const props = defineProps<{ cart: ReturnType<typeof useCart> }>()
const open = defineModel<boolean>("open", { required: true })
const Plus = icon("navigation-add-more")
const Less = icon("navigation-add-less")

const step = ref<"cart" | "slot" | "done">("cart")
const day = ref("2027-01-04")
const time = ref("09:30")
const spoken = (value: string) => value.replace(/^0/, "").replace(":", " h ")
const times = ["08:30", "09:30", "11:00", "14:00", "15:30", "17:00"].map((value) => ({
  value,
  label: spoken(value),
}))
const title = computed(
  () => ({ cart: "Mon panier", slot: "Mon créneau", done: "C'est réservé" })[step.value],
)
const when = computed(
  () =>
    `${new Date(`${day.value}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${spoken(time.value)}`,
)
const full = computed(() => props.cart.detail.value.some((line) => line.quantity >= MAX))
watch(open, (value) => {
  if (!value) return
  if (step.value === "done") props.cart.clear()
  step.value = "cart"
})
</script>

<template>
  <Drawer
    v-model:open="open"
    :title="title"
    side="auto"
    :show-back="step === 'slot'"
    back-label="Revenir au panier"
    @back="step = 'cart'"
  >
    <EmptyState
      v-if="!cart.detail.value.length"
      size="md"
      title="Votre panier est vide"
      description="Ajoutez un pneu pour voir le prix monté."
    />
    <template v-else-if="step === 'cart'">
      <ul class="cart">
        <li
          v-for="line in cart.detail.value"
          :key="line.tire.id"
          :data-tone="line.tire.refurbished ? 'green' : line.tire.season === 'Été' ? 'sun' : 'blue'"
        >
          <img :src="line.tire.photo" alt="" width="405" height="560" />
          <div class="cart__name">
            <strong>{{ line.tire.brand }} {{ line.tire.model }}</strong>
            <span>205/55 R16 {{ line.tire.index }}, {{ line.tire.season.toLowerCase() }}</span>
          </div>
          <div class="cart__quantity" role="group" :aria-label="`Quantité, ${line.tire.model}`">
            <Button
              icon-only
              variant="tertiary"
              size="sm"
              :label="line.quantity > 1 ? 'Un pneu de moins' : 'Retirer du panier'"
              :leading-icon="Less"
              @click="cart.setQuantity(line.tire.id, line.quantity - 1)"
            />
            <RollingText :text="String(line.quantity)" />
            <Button
              icon-only
              variant="tertiary"
              size="sm"
              label="Un pneu de plus"
              :disabled="line.quantity >= MAX"
              :leading-icon="Plus"
              @click="cart.setQuantity(line.tire.id, line.quantity + 1)"
            />
          </div>
          <strong class="cart__price">
            <RollingText :text="euros(line.tire.price * line.quantity)" />
          </strong>
          <Checkbox
            class="cart__fitting"
            variant="card"
            size="md"
            fill
            :model-value="line.fitted"
            label="Montage à Norauto Lomme"
            :description="`${euros(line.tire.fitting)} par pneu, équilibrage et valve compris`"
            @update:model-value="cart.setFitted(line.tire.id, $event)"
          />
        </li>
      </ul>
      <p v-if="full" class="cart__max" role="status">{{ MAX }} pneus au maximum par modèle.</p>
      <section class="services">
        <h3>À faire en même temps</h3>
        <ul>
          <li v-for="service in services" :key="service.id">
            <Checkbox
              variant="card"
              size="md"
              fill
              :model-value="cart.services.value.includes(service.id)"
              :label="`${service.label}, ${euros(service.price)}`"
              :description="service.hint"
              @update:model-value="cart.toggleService(service.id)"
            />
          </li>
        </ul>
      </section>
      <dl class="cart__sum">
        <div>
          <dt>Pneus</dt>
          <dd><RollingText :text="euros(cart.sums.value.tires)" /></dd>
        </div>
        <div v-if="cart.sums.value.fitting">
          <dt>Montage</dt>
          <dd><RollingText :text="euros(cart.sums.value.fitting)" /></dd>
        </div>
        <div v-if="cart.sums.value.services">
          <dt>Services</dt>
          <dd><RollingText :text="euros(cart.sums.value.services)" /></dd>
        </div>
      </dl>
    </template>
    <div v-else-if="step === 'slot'" class="slot">
      <p>Norauto Lomme, paiement au retrait.</p>
      <DayStrip
        v-model="day"
        start="2027-01-04"
        format="day/month"
        :count="6"
        today="2026-12-31"
        fill
        aria-label="Jour du rendez-vous"
      />
      <Radio v-model="time" variant="card" size="md" :items="times" aria-label="Heure" />
    </div>
    <Alert
      v-else
      intent="success"
      :title="`Rendez-vous ${when}`"
      description="Norauto Lomme. Réservation de démonstration : rien n'a été envoyé."
    />
    <template v-if="cart.detail.value.length" #footer>
      <div class="cart__total">
        <span>Total</span><strong><RollingText :text="euros(cart.total.value)" /></strong>
      </div>
      <Button v-if="step === 'cart'" size="xl" label="Choisir mon créneau" @click="step = 'slot'" />
      <Button v-else-if="step === 'slot'" size="xl" label="Réserver" @click="step = 'done'" />
      <Button v-else size="xl" label="Continuer mes achats" @click="open = false" />
    </template>
  </Drawer>
</template>
