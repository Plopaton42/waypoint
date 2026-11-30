<script setup lang="ts">
import { Check, Copy } from "lucide-vue-next"
import { ref } from "vue"
import { onColors, swatch } from "../data/color"
import DocTag from "./DocTag.vue"

// Fiche d’un token de couleur : valeur, alias, contraste sur blanc / noir, copie du nom.
const props = defineProps<{
  token?: { name: string; hex: string; alias?: string; alpha?: number; role?: string }
}>()
const copied = ref(false)
const copy = async () => {
  if (!props.token) return
  await navigator.clipboard.writeText(props.token.name)
  copied.value = true
  window.setTimeout(() => (copied.value = false), 1400)
}
const tone = (r: string) =>
  r === "AAA" || r === "AA" ? "green" : r === "AA UI" ? "amber" : "neutral"
</script>

<template>
  <div class="tdet" :class="{ 'is-empty': !token }">
    <template v-if="token">
      <i class="tdet__sw" :style="{ background: swatch(token.hex, token.alpha) }" />
      <div class="tdet__main">
        <code>{{ token.name }}</code>
        <span
          >{{ token.role ?? "Primitive"
          }}<template v-if="token.alias">
            · alias <b>{{ token.alias }}</b></template
          ><template v-else-if="token.role"> · valeur directe</template></span
        >
      </div>
      <div class="tdet__vals">
        <DocTag mono
          >{{ token.hex }}<template v-if="token.alpha"> · {{ token.alpha }} %</template></DocTag
        >
        <DocTag :tone="tone(onColors(token.hex).white.rating)"
          >Blanc {{ onColors(token.hex).white.ratio.toFixed(1) }}:1 ·
          {{ onColors(token.hex).white.rating }}</DocTag
        >
        <DocTag :tone="tone(onColors(token.hex).black.rating)"
          >Noir {{ onColors(token.hex).black.ratio.toFixed(1) }}:1 ·
          {{ onColors(token.hex).black.rating }}</DocTag
        >
      </div>
      <button type="button" class="tdet__copy" @click="copy">
        <component :is="copied ? Check : Copy" aria-hidden="true" />{{
          copied ? "Copié" : "Copier le nom"
        }}
      </button>
    </template>
    <span v-else class="tdet__hint"
      >Sélectionnez un token pour voir sa valeur, son alias et son contraste.</span
    >
  </div>
</template>

<style>
.tdet {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  min-height: 64px;
  padding: 12px 16px;
  border: 1px solid #eef1f7;
  border-radius: 12px;
  background: #fbfcff;
}
.tdet__sw {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px rgba(12, 27, 53, 0.12);
}
.tdet__main {
  display: grid;
  gap: 2px;
  min-width: 0;
  flex: 1 1 220px;
}
.tdet__main code {
  overflow: hidden;
  font:
    600 13px/1.3 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tdet__main span {
  font-size: 12px;
  color: var(--ink-muted);
}
.tdet__main b {
  font-weight: 500;
  color: var(--ink);
}
.tdet__vals {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tdet__copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid var(--line);
  border-radius: 99px;
  background: #fff;
  font-size: 12px;
  color: var(--blue);
}
.tdet__copy svg {
  width: 13px;
  height: 13px;
}
.tdet__hint {
  font-size: 12.5px;
  color: var(--ink-muted);
}
</style>
