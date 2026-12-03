<script setup lang="ts">
// Bandeau commun aux propositions de page Tokens : elles sont à départager, on passe de l'une à
// l'autre d'un clic.
defineProps<{ current: string }>()
const pages = [
  { id: "tokens", letter: "0", label: "Page actuelle", hint: "Le guide éditorial" },
  {
    id: "tokens-explorer",
    letter: "A",
    label: "Explorateur",
    hint: "Chercher, filtrer, inspecter",
  },
  { id: "tokens-guide", letter: "B", label: "Guide de choix", hint: "Trouver le bon token" },
  { id: "tokens-impact", letter: "C", label: "Carte d'impact", hint: "Qui dépend de quoi" },
  { id: "tokens-contrast", letter: "D", label: "Contrastes", hint: "Les paires qui passent" },
]
</script>

<template>
  <nav class="tl-nav" aria-label="Propositions de page Tokens">
    <span class="tl-nav__note">Propositions à départager</span>
    <a
      v-for="page in pages"
      :key="page.id"
      :href="`#/${page.id}`"
      class="tl-nav__item"
      :class="{ 'is-current': page.id === current }"
      :aria-current="page.id === current ? 'page' : undefined"
    >
      <span class="tl-nav__letter">{{ page.letter }}</span>
      <span class="tl-nav__text">
        <strong>{{ page.label }}</strong><small>{{ page.hint }}</small>
      </span>
    </a>
  </nav>
</template>
