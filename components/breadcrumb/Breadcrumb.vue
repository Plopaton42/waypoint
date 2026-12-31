<script setup lang="ts">
withDefaults(defineProps<{ items: { label: string; href?: string }[]; ariaLabel?: string }>(), {
  ariaLabel: "Fil d'Ariane",
})
</script>

<template>
  <nav class="rt-breadcrumb" :aria-label="ariaLabel">
    <ol class="rt-breadcrumb__list">
      <li v-for="(item, index) in items" :key="item.label" class="rt-breadcrumb__item">
        <a
          v-if="item.href && index < items.length - 1"
          class="rt-breadcrumb__link"
          :href="item.href"
          >{{ item.label }}</a
        >
        <span
          v-else
          class="rt-breadcrumb__current"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
          >{{ item.label }}</span
        >
      </li>
    </ol>
  </nav>
</template>
