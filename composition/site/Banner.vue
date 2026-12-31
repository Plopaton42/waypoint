<script setup lang="ts">
// Le bandeau jaune en tête de chaque page : fil d'Ariane, titre, et un produit coupé par le cadre.
import Breadcrumb from "../../components/breadcrumb/Breadcrumb.vue"

defineProps<{ title: string; path?: { label: string; href?: string }[] }>()
</script>

<template>
  <div class="banner">
    <div class="banner__text">
      <Breadcrumb
        :items="[{ label: 'Accueil', href: '#/boutique' }, ...(path ?? []), { label: title }]"
      />
      <h1>{{ title }}</h1>
      <p v-if="$slots.default" class="banner__line"><slot /></p>
    </div>
    <div class="banner__art" aria-hidden="true"><slot name="art" /></div>
  </div>
</template>
