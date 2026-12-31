<script setup lang="ts">
import Button from "../../../components/button/Button.vue"
import Popover from "../../../components/popover/Popover.vue"
import { icon } from "../../icons"

const Car = icon("vehicule-car-ok")
</script>

<template>
  <section class="vehicle" aria-label="Mon véhicule">
    <Car />
    <p><strong>Peugeot 308</strong><span>Compatible, avant et arrière</span></p>
    <Popover align="end" aria-label="Mon véhicule">
      <template #trigger><Button variant="ghost" size="sm" label="Détails" /></template>
      <dl class="vehicle__detail">
        <div>
          <dt>Immatriculation</dt>
          <dd>AB-123-CD</dd>
        </div>
        <div>
          <dt>Avant</dt>
          <dd>205/55 R16 91V</dd>
        </div>
        <div>
          <dt>Arrière</dt>
          <dd>205/55 R16 91V</dd>
        </div>
        <div>
          <dt>Pression conseillée</dt>
          <dd>Sur l'étiquette de la portière</dd>
        </div>
      </dl>
    </Popover>
  </section>
</template>
