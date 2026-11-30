<script setup lang="ts">
// Pastille de documentation : types, valeurs par défaut, origine (Figma / code), variables de design.
defineProps<{ tone?: "neutral" | "blue" | "violet" | "green" | "amber"; mono?: boolean }>()
</script>

<template>
  <span class="dtag" :class="[`dtag--${tone ?? 'neutral'}`, { 'is-mono': mono }]"><slot /></span>
</template>

<style>
.dtag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 6px;
  background: #f2f4f9;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 18px;
  color: #4c586d;
  white-space: nowrap;
}
.dtag.is-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
}
.dtag--blue {
  background: #eff6ff;
  color: #0a4fc2;
}
.dtag--violet {
  background: #f3ecff;
  color: #6b2fd0;
}
.dtag--green {
  background: #e9f7ef;
  color: #17703d;
}
.dtag--amber {
  background: #fff4e0;
  color: #9a5b00;
}
.dtag b {
  font-weight: 500;
  color: var(--ink);
}
</style>
