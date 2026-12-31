<script setup lang="ts">
// Un nombre dont chaque chiffre roule jusqu'à sa nouvelle valeur. Un lecteur d'écran lit le texte
// entier, jamais les colonnes.
import { computed } from "vue"

const props = defineProps<{ text: string }>()
// La clé part de la droite : quand un nombre gagne un chiffre, les autres gardent leur colonne.
const cells = computed(() =>
  [...props.text].map((char, index, all) => ({
    key: all.length - index,
    char,
    digit: /\d/.test(char) ? Number(char) : undefined,
  })),
)
</script>

<template>
  <span class="rolling">
    <span class="rolling__spoken">{{ text }}</span>
    <span class="rolling__cells" aria-hidden="true">
      <template v-for="cell in cells" :key="cell.key">
        <span v-if="cell.digit !== undefined" class="rolling__digit">
          <span class="rolling__width">{{ cell.digit }}</span>
          <span class="rolling__column" :style="{ '--digit': cell.digit }">
            <span v-for="n in 10" :key="n">{{ n - 1 }}</span>
          </span>
        </span>
        <span v-else class="rolling__char">{{ cell.char }}</span>
      </template>
    </span>
  </span>
</template>

<style>
.rolling {
  position: relative;
  display: inline-block;
  white-space: pre;
}
.rolling__spoken {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.rolling__cells {
  display: inline-flex;
}
/* La largeur est celle du chiffre affiché : pas de blanc autour d'un 1. */
.rolling__width {
  visibility: hidden;
}
.rolling__digit {
  position: relative;
  display: inline-block;
  height: 1lh;
  /* Jamais de coupe sur les côtés : une approche serrée fait déborder le dessin du chiffre. */
  overflow: visible clip;
}
.rolling__column {
  position: absolute;
  inset: 0 auto auto 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  transform: translateY(calc(var(--digit) * -1lh));
  transition: transform var(--rt-motion-duration-450) var(--rt-motion-easing-standard);
}
@media (prefers-reduced-motion: reduce) {
  .rolling__column {
    transition: none;
  }
}
</style>
