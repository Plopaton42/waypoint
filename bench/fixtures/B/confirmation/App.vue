<script setup>
// Solution d'essai écrite à la main (bras B) : sert à vérifier la chaîne de mesure.
import { AppBar, Button, PageHeader, Tag } from "@plopaton42/waypoint-vue"
import data from "./data.json"
</script>

<template>
  <div class="screen">
    <AppBar title="Confirmation" />
    <main class="content">
      <PageHeader
        title="Votre rendez-vous est confirmé"
        subtitle="Un e-mail de confirmation vous a été envoyé."
      />
      <Tag label="Confirmé" intent="success" />
      <dl class="block rt-text-body-400-body-medium">
        <dt>Date</dt>
        <dd>Jeudi 14 janvier 2027 à 10 h 00</dd>
        <dt>Prestation</dt>
        <dd>{{ data.prestation.nom }}, {{ data.prestation.duree }}, {{ data.prestation.prix }}</dd>
        <dt>Centre</dt>
        <dd>{{ data.centre.nom }}, {{ data.centre.adresse }}</dd>
        <dt>Véhicule</dt>
        <dd>{{ data.client.vehicule }}</dd>
      </dl>
      <div class="actions">
        <Button data-bench="primary-action" label="Ajouter à mon agenda" size="lg" />
        <Button
          data-bench="secondary-action"
          label="Retour à l'accueil"
          variant="secondary"
          size="lg"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
.screen {
  min-height: 100vh;
  background: var(--rt-color-scene-ambient-surface-alt);
  color: var(--rt-color-scene-default-on-surface);
  font-family: "DM Sans", sans-serif;
}
.content {
  display: grid;
  gap: var(--rt-dimension-gap-24);
  padding: var(--rt-dimension-padding-x-16);
}
.block {
  display: grid;
  gap: var(--rt-dimension-gap-4);
  margin: 0;
  padding: var(--rt-dimension-padding-x-16);
  background: var(--rt-color-scene-default-surface);
  border-radius: var(--rt-dimension-radius-16);
}
dd {
  margin: 0 0 var(--rt-dimension-gap-8);
}
.actions {
  display: grid;
  gap: var(--rt-dimension-gap-12);
}
</style>
