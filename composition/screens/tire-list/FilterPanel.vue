<script setup lang="ts">
import Accordion from "../../../components/accordion/Accordion.vue"
import Checkbox from "../../../components/checkbox/Checkbox.vue"
import { groups } from "./data"

defineProps<{ picked: string[]; counts: Record<string, number> }>()
defineEmits<{ toggle: [key: string] }>()
</script>

<template>
  <div class="filters">
    <Accordion
      v-for="(group, i) in groups"
      :key="group.id"
      variant="ghost"
      size="sm"
      :label="group.title"
      :expanded="i < 4"
    >
      <ul>
        <li v-for="option in group.options" :key="option.label">
          <Checkbox
            variant="plain"
            size="sm"
            :label="option.label"
            :count="counts[`${group.id}:${option.label}`]"
            :model-value="picked.includes(`${group.id}:${option.label}`)"
            :disabled="
              !counts[`${group.id}:${option.label}`] &&
              !picked.includes(`${group.id}:${option.label}`)
            "
            @update:model-value="$emit('toggle', `${group.id}:${option.label}`)"
          />
        </li>
      </ul>
    </Accordion>
  </div>
</template>
