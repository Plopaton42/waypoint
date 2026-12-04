<script setup lang="ts">
// Le dessin seul d'une case, sans rôle ni clavier, pour un composant du design system qui porte
// lui-même la sémantique (un choix de FilterSelect). Ce n'est pas une API publique : le composant
// à utiliser est Checkbox.
withDefaults(defineProps<{ size?: "sm" | "md" | "lg"; checked?: boolean; disabled?: boolean }>(), {
  size: "md",
  checked: false,
  disabled: false,
})
</script>

<template>
  <span class="rt-checkbox rt-checkbox--mark" :class="`rt-checkbox--${size}`" aria-hidden="true">
    <span
      class="rt-checkbox__control"
      :data-state="checked ? 'checked' : 'unchecked'"
      :data-disabled="disabled ? '' : undefined"
    >
      <span v-if="checked" class="rt-checkbox__mark">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M20 6 9 17l-5-5" pathLength="1" />
        </svg>
      </span>
    </span>
  </span>
</template>
