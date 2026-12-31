<script setup lang="ts">
// La fiche du véhicule : qui, quoi, où on en est, et une seule action principale.
import { computed } from "vue"
import Button from "../../../components/button/Button.vue"
import Tag from "../../../components/tag/Tag.vue"
import { icon } from "../../icons"
import { statuses, type Job } from "./data"
import Plate from "./Plate.vue"
import StatusMark from "./StatusMark.vue"
import { endOf, euros, hm, nextStep, span, type Workshop } from "./useWorkshop"

const props = defineProps<{ shop: Workshop; job: Job }>()
defineEmits<{ close: [] }>()

const Close = icon("navigation-close")
const Phone = icon("phone")
const Mail = icon("mail")
const Place = icon("calendar-day")
const tech = computed(() => props.shop.techs.find((t) => t.id === props.job.tech))
const step = computed(() => nextStep[props.job.status])
const slot = computed(() => (props.job.tech ? undefined : props.shop.firstSlot(props.job)))
const delay = computed(() => props.job.late || props.shop.pushed(props.job))
const lineState = { stock: "En stock", monte: "Posé", attente: "En attente" } as const
const events = computed(() => {
  const j = props.job
  const list: { time: string; text: string; tone?: "alert" }[] = []
  if (j.status === "bloque")
    list.push({ time: hm(j.start + 24), text: j.reason ?? "Bloqué", tone: "alert" })
  if (j.status === "termine")
    list.push({ time: hm(j.start + j.duration), text: "Travail terminé et contrôlé" })
  if (j.status === "en-cours" || j.status === "termine" || j.status === "bloque")
    list.push({
      time: hm(j.start),
      text: `Sur le ${tech.value?.bay.toLowerCase() ?? "pont"}, ${tech.value?.first}`,
    })
  if (j.status !== "prevu")
    list.push({ time: hm(Math.min(j.start - 10, 640)), text: "Clés déposées à l'accueil" })
  list.push({ time: "Hier", text: "Rappel envoyé par SMS" })
  list.push({ time: "8 janv.", text: "Rendez-vous pris sur norauto.fr" })
  return list
})
</script>

<template>
  <article class="ws-record" :aria-label="`Fiche de la ${job.car}`">
    <header class="ws-record__head">
      <div class="ws-record__top">
        <Plate :value="job.plate" size="lg" />
        <Button
          class="ws-record__close"
          label="Fermer la fiche"
          icon-only
          variant="ghost"
          size="sm"
          :leading-icon="Close"
          @click="$emit('close')"
        />
      </div>
      <h2>{{ job.car }}</h2>
      <p>{{ job.service }}</p>
      <div class="ws-record__state">
        <span class="ws-state" :class="`ws-state--${job.status}`">
          <StatusMark :status="job.status" :progress="shop.progress(job)" />{{
            statuses[job.status]
          }}
        </span>
        <Tag v-if="delay" intent="warning" size="sm" :label="`${span(delay)} de retard`" />
        <Tag v-if="job.onSite && job.status !== 'termine'" size="sm" label="Client sur place" />
      </div>
    </header>

    <p v-if="job.reason && job.status === 'bloque'" class="ws-record__alert">{{ job.reason }}</p>

    <div class="ws-record__actions">
      <Button
        v-if="slot"
        :label="`Placer à ${hm(slot.start)}, ${slot.tech.first}`"
        :leading-icon="Place"
        @click="shop.move(job, slot.tech.id, slot.start)"
      />
      <Button v-else-if="step && job.tech" :label="step.label" @click="shop.advance(job)" />
      <Button
        variant="outlined"
        icon-only
        label="Appeler le client"
        :leading-icon="Phone"
        :href="`tel:${job.phone.replace(/ /g, '')}`"
      />
      <Button
        variant="outlined"
        icon-only
        label="Écrire au client"
        :leading-icon="Mail"
        @click="shop.say(`Message prêt pour ${job.customer}`)"
      />
    </div>

    <dl class="ws-record__facts">
      <div>
        <dt>Créneau</dt>
        <dd>{{ hm(job.start) }} à {{ hm(endOf(job)) }}</dd>
      </div>
      <div>
        <dt>Promis au client</dt>
        <dd :class="{ 'is-late': endOf(job) + shop.pushed(job) > job.promised }">
          {{ hm(job.promised) }}
        </dd>
      </div>
      <div>
        <dt>Technicien</dt>
        <dd>{{ tech ? `${tech.name}, ${tech.bay.toLowerCase()}` : "À choisir" }}</dd>
      </div>
      <div>
        <dt>Client</dt>
        <dd>
          {{ job.customer }}<br /><span>{{ job.phone }}</span>
        </dd>
      </div>
      <div>
        <dt>Véhicule</dt>
        <dd>{{ job.year }}, {{ job.km.toLocaleString("fr-FR") }} km</dd>
      </div>
    </dl>

    <section class="ws-record__section">
      <h3>
        Travaux et pièces <b>{{ euros(job.price) }}</b>
      </h3>
      <ul class="ws-lines">
        <li v-for="line in job.lines" :key="line.label">
          <span
            >{{ line.label }}<small>{{ line.detail }}</small></span
          >
          <em :class="`is-${job.status === 'termine' ? 'monte' : line.state}`">{{
            lineState[job.status === "termine" ? "monte" : line.state]
          }}</em>
        </li>
      </ul>
    </section>

    <section class="ws-record__section">
      <h3>Suivi</h3>
      <ol class="ws-events">
        <li v-for="event in events" :key="event.text" :class="{ 'is-alert': event.tone }">
          <time>{{ event.time }}</time><span>{{ event.text }}</span>
        </li>
      </ol>
    </section>
  </article>
</template>
