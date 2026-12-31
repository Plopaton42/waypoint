<script setup lang="ts">
// L'écran d'avant : le même contenu, posé en tableaux et contrôles natifs, sans design system.
// Le total ne suit pas les cases : il faut recharger la page. Rien ici n'est un modèle à suivre.
import {
  clock,
  currentStep,
  euros,
  garage,
  proposals,
  readyAt,
  service,
  steps,
  vehicle,
} from "./data"
</script>

<template>
  <div class="legacy">
    <h1>Suivi de votre véhicule</h1>
    <p>{{ garage }} - {{ vehicle.name }} - {{ vehicle.plate }} - {{ vehicle.mileage }}</p>
    <h2>État d'avancement</h2>
    <table>
      <thead>
        <tr>
          <th>Étape</th>
          <th>Heure</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(step, index) in steps" :key="step.label">
          <td>{{ step.label }}{{ index === currentStep ? " (étape actuelle)" : "" }}</td>
          <td>{{ step.detail || clock(readyAt) }}</td>
        </tr>
      </tbody>
    </table>
    <h2>Travaux complémentaires proposés</h2>
    <table>
      <thead>
        <tr>
          <th></th>
          <th>Désignation</th>
          <th>Constat</th>
          <th>Durée</th>
          <th>Prix TTC</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in proposals" :key="item.id">
          <td><input type="checkbox" :aria-label="item.label" /></td>
          <td>
            {{ item.label }}<br /><small>{{ item.advice }}</small>
          </td>
          <td>{{ item.finding }}</td>
          <td>{{ item.minutes }} min</td>
          <td>{{ euros(item.price) }}</td>
        </tr>
      </tbody>
    </table>
    <h2>Facture</h2>
    <table>
      <tbody>
        <tr>
          <td>{{ service.label }}</td>
          <td>{{ euros(service.price) }}</td>
        </tr>
        <tr>
          <td><b>Total</b></td>
          <td>
            <b>{{ euros(service.price) }}</b>
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      <small
        >Cochez les travaux souhaités puis cliquez sur « Recalculer » pour mettre à jour le
        total.</small
      >
    </p>
    <p>
      <label><input type="checkbox" checked /> M'envoyer un SMS quand le véhicule est prêt</label>
    </p>
    <button type="button">Recalculer</button> <button type="button">Valider</button>
  </div>
</template>

<style>
.legacy {
  box-sizing: border-box;
  min-height: 100%;
  padding: 24px;
  background: #fff;
  color: #333;
  font:
    14px/1.45 Arial,
    Helvetica,
    sans-serif;
}
.legacy :is(h1, h2) {
  font-family: inherit;
  letter-spacing: normal;
}
.legacy h1 {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: bold;
}
.legacy h2 {
  margin: 22px 0 8px;
  font-size: 16px;
  font-weight: bold;
}
.legacy p {
  margin: 8px 0;
}
.legacy table {
  width: 100%;
  border-collapse: collapse;
}
.legacy :is(td, th) {
  padding: 7px 9px;
  border: 1px solid #ccc;
  text-align: left;
  vertical-align: top;
}
.legacy th {
  background: #eee;
}
.legacy button {
  padding: 6px 14px;
  border: 1px solid #999;
  border-radius: 3px;
  background: #e8e8e8;
  color: #222;
  font: inherit;
}
</style>
