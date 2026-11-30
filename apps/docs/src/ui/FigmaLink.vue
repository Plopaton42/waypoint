<script setup lang="ts">
import { ArrowUpRight, Figma } from "lucide-vue-next"

// Lien vers Figma : le composant (nœud du contrat), ou le fichier quand aucun nœud n'est donné.
const FILE = "https://www.figma.com/design/zTOrsaTZ0I7JHoBg7bC46z"
const props = defineProps<{ node?: { fileKey: string; nodeId: string } }>()
const href = props.node
  ? `https://www.figma.com/design/${props.node.fileKey}?node-id=${props.node.nodeId.replace(":", "-")}`
  : FILE
</script>

<template>
  <a
    class="figma-chip"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    :title="node ? 'Ouvrir le composant dans Figma' : 'Ouvrir le fichier dans Figma'"
  >
    <Figma aria-hidden="true" /><span>{{ node ? "Composant Figma" : "Fichier Figma" }}</span
    ><ArrowUpRight aria-hidden="true" />
  </a>
</template>

<style>
.figma-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px 8px 11px;
  border: 1px solid var(--line);
  border-radius: 99px;
  background: #fff;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    background-color 0.2s;
}
.figma-chip:hover {
  border-color: #cfdcf5;
  background: #f8fafe;
  box-shadow: 0 6px 16px -8px rgba(0, 68, 203, 0.35);
}
.figma-chip svg {
  width: 14px;
  height: 14px;
}
.figma-chip svg:last-child {
  color: var(--ink-muted);
  transition: transform 0.2s;
}
.figma-chip:hover svg:last-child {
  transform: translate(1px, -1px);
}
</style>
