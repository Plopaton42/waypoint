// Script d'export à exécuter dans Figma (Plugin API, via le MCP Figma `use_figma`),
// en lecture seule, sur le fichier « Roadtrip - Components ».
// Renseigner COLLECTION, puis enregistrer le texte renvoyé dans un fichier de lignes
// et le passer à tools/tokens/import.mjs avec l'empreinte renvoyée.
/* global figma */
/* eslint-disable no-undef */
const COLLECTION = "Semantic"

const collections = await figma.variables.getLocalVariableCollectionsAsync()
const collection = collections.find((c) => c.name === COLLECTION)
if (!collection) return { error: `Collection ${COLLECTION} introuvable` }
const mode = collection.defaultModeId
const all = await figma.variables.getLocalVariablesAsync()
const names = {}
for (const v of all) names[v.id] = v.name
const hex = (n) =>
  Math.round(n * 255)
    .toString(16)
    .padStart(2, "0")
const fnv1a = (text) => {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash.toString(16).padStart(8, "0")
}

const lines = []
for (const v of all) {
  if (v.variableCollectionId !== collection.id) continue
  const value = v.valuesByMode[mode]
  let out
  if (value && typeof value === "object" && value.type === "VARIABLE_ALIAS")
    out = "@" + (names[value.id] || "?" + value.id)
  else if (v.resolvedType === "COLOR")
    out = "#" + hex(value.r) + hex(value.g) + hex(value.b) + (value.a < 0.999 ? hex(value.a) : "")
  else if (v.resolvedType === "FLOAT") out = String(Math.round(value * 1000) / 1000)
  else out = JSON.stringify(value)
  lines.push(v.name + "|" + v.resolvedType[0] + "|" + out)
}
lines.sort()
const text = lines.join("\n")
return `${COLLECTION} ${lines.length} ${fnv1a(text)}\n${text}`
