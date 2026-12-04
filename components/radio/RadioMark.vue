<script setup lang="ts">
// Le dessin seul d'un bouton radio, sans rôle ni clavier, pour un composant du design system qui
// porte lui-même la sémantique (un choix de FilterSelect). Ce n'est pas une API publique : le
// composant à utiliser est Radio.
withDefaults(defineProps<{ size?: "sm" | "md" | "lg"; checked?: boolean; disabled?: boolean }>(), {
  size: "md",
  checked: false,
  disabled: false,
})
</script>

<template>
  <span class="rt-radio rt-radio--mark" :class="`rt-radio--${size}`" aria-hidden="true">
    <span
      class="rt-radio__control"
      :data-state="checked ? 'checked' : 'unchecked'"
      :data-disabled="disabled ? '' : undefined"
    >
      <span v-if="checked" class="rt-radio__dot" />
    </span>
  </span>
</template>
