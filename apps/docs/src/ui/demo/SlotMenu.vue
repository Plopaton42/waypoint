<script setup lang="ts">
import { Copy, Pencil, Share2, Trash2 } from "lucide-vue-next"

// Contenu de démonstration d'un slot : menu d'actions. Repris de la vitrine d'origine.
const items = [
  { label: "Modifier", icon: Pencil },
  { label: "Dupliquer", icon: Copy },
  { label: "Partager", icon: Share2 },
]
</script>

<template>
  <div class="pmenu" role="menu">
    <button
      v-for="item in items"
      :key="item.label"
      type="button"
      class="pmenu__item"
      role="menuitem"
    >
      <component :is="item.icon" aria-hidden="true" />{{ item.label }}
    </button>
    <div class="pmenu__divider" />
    <button type="button" class="pmenu__item pmenu__item--danger" role="menuitem">
      <Trash2 aria-hidden="true" />Supprimer
    </button>
  </div>
</template>

<style>
.pmenu {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 188px;
  max-width: 100%;
}
.pmenu__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: #0c1b35;
  font-family: "DM Sans:Medium", "DM Sans", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s;
}
.pmenu__item svg {
  width: 18px;
  height: 18px;
  color: #4c586d;
}
.pmenu__item:hover,
.pmenu__item:focus-visible {
  background: #f5f7ff;
  outline: none;
}
.pmenu__item--danger,
.pmenu__item--danger svg {
  color: #be1809;
}
.pmenu__item--danger:hover {
  background: #fff5f5;
}
.pmenu__divider {
  height: 1px;
  margin: 2px 0;
  border-radius: 36px;
  background: #e4e8f5;
}
</style>
