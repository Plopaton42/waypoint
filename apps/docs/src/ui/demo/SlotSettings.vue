<script setup lang="ts">
import { Check, ChevronRight } from "lucide-vue-next"
import { computed, ref } from "vue"

// Contenu de démonstration d'un slot : réglages (lien, curseur, case à cocher). Repris de la
// vitrine d'origine.
const volume = ref(64)
const talk = ref(true)
const fill = computed(() => `${volume.value}%`)
</script>

<template>
  <div class="pops">
    <button type="button" class="pops__option pops__option--link">
      <span class="pops__lead"
        ><span class="pops__title">Périphérique de sortie</span
        ><span class="pops__sub">C32HG8X (NVIDIA High Definition Audio)</span></span
      >
      <ChevronRight class="pops__chev" aria-hidden="true" />
    </button>
    <div class="pops__divider" />
    <div class="pops__option">
      <span class="pops__lead pops__lead--gap">
        <span class="pops__title">Volume de sortie</span>
        <input
          v-model.number="volume"
          class="pops__range"
          type="range"
          min="0"
          max="100"
          aria-label="Volume de sortie"
          :style="{ '--p': fill }"
        />
      </span>
    </div>
    <div class="pops__divider" />
    <label class="pops__option pops__option--link">
      <span class="pops__lead"><span class="pops__title">Push-to-talk</span></span>
      <button
        type="button"
        class="pops__check"
        role="checkbox"
        :aria-checked="talk"
        aria-label="Push-to-talk"
        @click="talk = !talk"
      >
        <span v-if="talk" class="pops__box pops__box--checked"><Check aria-hidden="true" /></span>
        <span v-else class="pops__box" />
      </button>
    </label>
  </div>
</template>

<style>
.pops {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 274px;
  max-width: 100%;
  border-radius: 8px;
}
.pops__option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border: 0;
  border-radius: 6px;
  background: none;
  text-align: left;
  font: inherit;
}
.pops__option--link {
  cursor: pointer;
  transition: background-color 0.15s;
}
.pops__option--link:hover {
  background: #f5f7ff;
}
.pops__lead {
  display: flex;
  flex: 1 0 0;
  min-width: 1px;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  font-size: 14px;
  line-height: 1;
  font-variation-settings: "opsz" 14;
}
.pops__lead--gap {
  gap: 12px;
}
.pops__title {
  font-family: "DM Sans:Medium", "DM Sans", sans-serif;
  font-weight: 500;
  color: #0c1b35;
}
.pops__sub {
  font-family: "DM Sans:Light", "DM Sans", sans-serif;
  font-weight: 300;
  color: #4c586d;
}
.pops__chev {
  flex: none;
  width: 20px;
  height: 20px;
  color: #4c586d;
}
.pops__divider {
  align-self: stretch;
  height: 1px;
  border-radius: 36px;
  background: #e4e8f5;
}
.pops__range {
  --p: 64%;
  width: 100%;
  height: 12px;
  margin: 0;
  appearance: none;
  -webkit-appearance: none;
  border-radius: 6px;
  background: linear-gradient(to right, #0054fa var(--p), #d9d9d9 var(--p)) center / 100% 6px
    no-repeat;
  cursor: pointer;
  outline: none;
}
.pops__range::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 12px;
  height: 12px;
  border: 1px solid #0056ff;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.25);
  transition: transform 0.15s;
}
.pops__range::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: 1px solid #0056ff;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.25);
}
.pops__range:active::-webkit-slider-thumb {
  transform: scale(1.15);
}
.pops__range:focus-visible {
  box-shadow: 0 0 0 3px #9fbfff;
}
.pops__check {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.pops__box {
  width: 24px;
  height: 24px;
  border: 1.5px solid #cfd3d9;
  border-radius: 6px;
  background: #fff;
  box-sizing: border-box;
}
.pops__box--checked {
  display: grid;
  place-items: center;
  border-color: #0055ff;
  background: #0055ff;
  color: #fff;
}
.pops__box--checked svg {
  width: 16px;
  height: 16px;
}
</style>
