<script setup lang="ts">
import { computed, ref, type Component } from "vue"
import { resolveChooser } from "../../../../tools/contract/docs.mjs"
import type { Chooser, Contract, DocProps } from "../registry"
import DocTag from "./DocTag.vue"
import "./chooser.css"

// « Comment choisir » : une série de questions, puis la configuration recommandée,
// le composant réel et la justification. Les données viennent de <nom>.docs.json.
const props = defineProps<{
  chooser: Chooser
  contract: Contract
  component: Component
  toProps: (values: DocProps) => Record<string, unknown>
}>()
const selection = ref(props.chooser.steps.map((step) => step.options[0]?.id ?? ""))
const result = computed(() =>
  resolveChooser(props.chooser.steps, selection.value, props.contract.combinations),
)
const hint = (index: number) =>
  props.chooser.steps[index]?.options.find((option) => option.id === selection.value[index])?.hint
// Les props que le guide ne règle pas gardent le défaut du contrat, affiché aussi en pastille.
const tags = computed(() =>
  props.contract.props
    .filter(
      (prop) => prop.platform !== "figma" && prop.type === "enum" && prop.default !== undefined,
    )
    .filter((prop) => prop.category !== "behavior")
    .map((prop) => [prop.name, String(result.value.props[prop.name] ?? prop.default)]),
)
</script>

<template>
  <div class="chooser">
    <div class="chooser__steps">
      <div
        v-for="(step, index) in chooser.steps"
        :key="step.title"
        class="chooser__step"
        role="group"
        :aria-label="step.title"
      >
        <span class="chooser__label">{{ step.title }}</span>
        <div class="chooser__pills">
          <button
            v-for="option in step.options"
            :key="option.id"
            type="button"
            class="chooser__opt"
            :class="{ 'is-selected': selection[index] === option.id }"
            :aria-pressed="selection[index] === option.id"
            @click="selection[index] = option.id"
          >
            {{ option.label }}
          </button>
        </div>
        <p class="chooser__hint">{{ hint(index) }}</p>
      </div>
    </div>
    <aside class="chooser__result" aria-live="polite">
      <div class="chooser__demo" :class="{ 'is-dark': result.dark }">
        <component :is="component" v-bind="toProps({ label: 'Libellé', ...result.props })" />
      </div>
      <div class="chooser__tags">
        <DocTag v-for="[name, value] in tags" :key="name" mono>
          {{ name }}<b>{{ value }}</b>
        </DocTag>
      </div>
      <ul class="chooser__why">
        <li v-for="reason in result.why" :key="reason">{{ reason }}</li>
      </ul>
    </aside>
  </div>
</template>

<style>
.chooser__demo {
  overflow: hidden;
  padding: 24px 16px;
}
</style>
