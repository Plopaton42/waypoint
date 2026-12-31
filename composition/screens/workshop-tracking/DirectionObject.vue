<script setup lang="ts">
// Direction « La pièce » : l'objet dont on parle occupe l'écran, les commandes flottent dessus.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"
import Button from "../../../components/button/Button.vue"
import Checkbox from "../../../components/checkbox/Checkbox.vue"
import Tag from "../../../components/tag/Tag.vue"
import { icon } from "../../icons"
import { clock, euros, garage, proposals, vehicle } from "./data"
import type { createPartScene, Part } from "./part-scene"
import RollingText from "./RollingText.vue"
import { useWorkshop } from "./useWorkshop"

const Phone = icon("phone")
const Check = icon("check-wide")
const { chosen, sent, total, ready, action } = useWorkshop()

const host = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const pin = ref<HTMLElement>()
const placed = ref(false)
const part = ref<Part>("brakes")
const current = computed(() => proposals.find((item) => item.id === part.value)!)
let scene: ReturnType<typeof createPartScene> | undefined

onMounted(async () => {
  const { createPartScene: create } = await import("./part-scene")
  await nextTick()
  if (!host.value || !canvas.value) return
  scene = create(host.value, canvas.value, (x, y, width) => {
    placed.value = true
    pin.value?.style.setProperty("transform", `translate(${x}px, ${y}px)`)
    // Sur un écran large, l'annonce garde sa colonne et le trait s'étire jusqu'à la pièce.
    pin.value?.style.setProperty(
      "--reach",
      `${Math.max(x - width * (width > 900 ? 0.425 : 0.3), 24)}px`,
    )
  })
})
onBeforeUnmount(() => scene?.destroy())
watch(part, (value) => scene?.show(value))
const choose = (id: string, value: boolean) => {
  chosen[id] = value
  part.value = id as Part
  scene?.fit(id as Part, value)
}
const promises: Record<Part, string> = {
  brakes: "Les deux plaquettes seront neuves, montées pendant que la voiture est sur le pont.",
  wipers: "Les deux balais seront changés avant votre retour.",
}
const notes: Record<Part, { before: [string, string]; after: [string, string] }> = {
  brakes: {
    before: ["2 mm", "3 mm au minimum"],
    after: ["12 mm", "comme neuve"],
  },
  wipers: {
    before: ["2 traces", "à chaque passage"],
    after: ["Net", "d'un seul passage"],
  },
}
</script>

<template>
  <div ref="host" class="object">
    <canvas ref="canvas" class="object__canvas" aria-hidden="true" />
    <header class="object__head">
      <p>{{ garage }}, {{ vehicle.plate }}</p>
      <h1>Votre 208 est<br />sur le pont.</h1>
      <Transition name="note" mode="out-in">
        <div :key="part + chosen[part]" class="object__finding">
          <Tag v-if="chosen[part]" intent="success" label="Ajouté" />
          <Tag v-else :intent="current.urgent ? 'warning' : 'info'" :label="current.advice" />
          <p>{{ chosen[part] ? promises[part] : current.finding }}</p>
        </div>
      </Transition>
    </header>
    <p class="object__ready">
      Prête à partir de <strong aria-live="polite"><RollingText :text="clock(ready)" /></strong>
    </p>
    <Button
      class="object__call"
      variant="secondary"
      label="Appeler l'atelier"
      :leading-icon="Phone"
    />

    <div v-show="placed" ref="pin" class="object__pin" aria-hidden="true">
      <span class="object__dot" />
      <span class="object__line" />
      <Transition name="note" mode="out-in">
        <span :key="part + chosen[part]" class="object__note">
          <strong>{{ notes[part][chosen[part] ? "after" : "before"][0] }}</strong>
          {{ notes[part][chosen[part] ? "after" : "before"][1] }}
        </span>
      </Transition>
    </div>

    <section class="object__dock" aria-label="Travaux proposés">
      <div
        v-for="item in proposals"
        :key="item.id"
        class="object__choice"
        @pointerenter="part = item.id as Part"
        @focusin="part = item.id as Part"
      >
        <Checkbox
          :model-value="chosen[item.id]"
          fill
          :label="item.label"
          :description="`${euros(item.price)}, ${item.minutes} min`"
          @update:model-value="choose(item.id, $event)"
        />
      </div>
      <p class="object__total">
        <span>Total à régler</span>
        <strong aria-live="polite"><RollingText :text="euros(total)" /></strong>
      </p>
      <Button
        size="xl"
        :label="sent ? 'Accord envoyé' : action"
        :leading-icon="sent ? Check : undefined"
        @click="sent = true"
      />
    </section>
  </div>
</template>

<style>
.object {
  position: relative;
  overflow: hidden;
  min-height: 720px;
  height: 100vh;
  background: linear-gradient(
    var(--rt-color-scene-default-surface),
    var(--rt-color-scene-ambient-surface-inverse) 62%,
    var(--rt-color-scene-ambient-surface-alt)
  );
  color: var(--rt-color-scene-ambient-on-surface);
}
.object :is(h1, p) {
  margin: 0;
}
.object__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  cursor: grab;
  touch-action: pan-y;
}
.object__canvas:active {
  cursor: grabbing;
}
.object__head {
  position: absolute;
  top: 56px;
  left: 64px;
  display: grid;
  gap: var(--rt-dimension-gap-16);
  pointer-events: none;
}
.object__head p {
  font: var(--rt-text-body-500-body-medium);
  color: var(--rt-color-scene-ambient-on-surface-subtle);
}
.object__head h1 {
  font: var(--rt-text-fluid-display-xl-1000-display-medium);
  letter-spacing: -0.035em;
}
.object .object__ready {
  position: absolute;
  bottom: 156px;
  left: 64px;
  font: var(--rt-text-body-500-body-medium);
  color: var(--rt-color-scene-ambient-on-surface-subtle);
}
.object__finding {
  display: grid;
  justify-items: start;
  gap: var(--rt-dimension-gap-12);
  max-width: 340px;
  margin-top: var(--rt-dimension-gap-32);
}
.object__finding p {
  font: var(--rt-text-body-400-body-large);
  font-size: 20px;
  line-height: 1.4;
}
.object__ready strong {
  display: block;
  font: var(--rt-text-fluid-display-xl-1000-display-small);
  letter-spacing: -0.03em;
  color: var(--rt-color-scene-ambient-on-surface);
}
.object .object__call {
  position: absolute;
  top: 56px;
  right: 64px;
}
.object__pin {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
}
.object__dot {
  position: absolute;
  width: 12px;
  height: 12px;
  margin: -6px;
  border: 3px solid var(--rt-color-scene-default-surface);
  border-radius: 50%;
  background: var(--rt-color-scene-ambient-on-surface);
  box-shadow: var(--rt-effect-elevation-md);
}
.object__line {
  position: absolute;
  right: 6px;
  width: calc(var(--reach) - 6px);
  height: 1.5px;
  background: var(--rt-color-scene-ambient-on-surface);
}
.object__note {
  position: absolute;
  right: calc(var(--reach) + 10px);
  width: max-content;
  text-align: right;
  font: var(--rt-text-body-500-body-small);
  color: var(--rt-color-scene-ambient-on-surface-subtle);
  translate: 0 -50%;
}
.object__note strong {
  display: block;
  font: var(--rt-text-fluid-heading-sm-700-heading-01);
  letter-spacing: -0.02em;
  white-space: nowrap;
  color: var(--rt-color-scene-ambient-on-surface);
}
.note-enter-active,
.note-leave-active {
  transition: opacity var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
}
.note-enter-from,
.note-leave-to {
  opacity: 0;
}
.object__dock {
  position: absolute;
  right: 64px;
  bottom: 48px;
  left: 64px;
  display: grid;
  grid-template-columns: 1fr 1fr auto auto;
  align-items: center;
  gap: var(--rt-dimension-gap-12);
  padding: var(--rt-dimension-padding-y-12) var(--rt-dimension-padding-x-12);
  border: 1px solid color-mix(in srgb, var(--rt-color-scene-default-surface) 80%, transparent);
  border-radius: var(--rt-dimension-radius-24);
  background: color-mix(in srgb, var(--rt-color-scene-default-surface) 72%, transparent);
  box-shadow: var(--rt-effect-elevation-lg);
  backdrop-filter: blur(26px) saturate(180%);
}
.object__total {
  display: grid;
  min-width: 168px;
  padding: 0 var(--rt-dimension-padding-x-16);
  text-align: right;
  font: var(--rt-text-body-400-body-small);
  color: var(--rt-color-scene-ambient-on-surface-subtle);
}
.object__total strong {
  font: var(--rt-text-fluid-heading-sm-700-heading-02);
  letter-spacing: -0.02em;
  color: var(--rt-color-scene-default-on-surface);
}
.object__dock > .rt-button {
  min-width: 268px;
}
@media (width <= 1100px) {
  .object__dock {
    grid-template-columns: 1fr 1fr;
  }
}
@media (width <= 700px) {
  .object {
    height: 100svh;
  }
  .object__head {
    top: 24px;
    left: 20px;
    gap: var(--rt-dimension-gap-8);
  }
  .object__head h1 {
    font: var(--rt-text-fluid-heading-xl-700-heading-02);
  }
  .object .object__call {
    display: none;
  }
  .object__dock {
    right: 12px;
    bottom: 12px;
    left: 12px;
    grid-template-columns: 1fr;
  }
  .object__total {
    grid-template-columns: 1fr auto;
    align-items: baseline;
    text-align: left;
  }
  .object .object__ready {
    bottom: 288px;
    left: 20px;
  }
  /* L'annonce posée sur la pièce dit déjà le constat. */
  .object__finding p {
    display: none;
  }
  .object .object__finding {
    margin-top: 0;
  }
  .object__note {
    width: 88px;
  }
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .object__dock {
    background: var(--rt-color-scene-default-surface);
    backdrop-filter: none;
  }
}
</style>
