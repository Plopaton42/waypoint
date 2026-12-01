// Script d'export des styles de texte et d'effet, à exécuter dans Figma (Plugin API, via le MCP
// Figma `use_figma`), en lecture seule, sur le fichier « Roadtrip - Components ».
// Enregistrer le texte renvoyé (sans sa première ligne) dans un fichier de lignes et le passer à
// tools/tokens/styles.mjs avec l'empreinte renvoyée.
//   text|<nom>|<famille>|<graisse>|<taille>|<interligne>|<interlettrage>|<casse>|<décoration>
//   effect|<nom>|<TYPE>:<x>,<y>,<flou>,<étendue>,<#rrggbbaa>;…   calques visibles, ordre du panneau Figma
/* global figma */
/* eslint-disable no-undef */
const round = (n) => Math.round(n * 100) / 100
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
const unit = (value) =>
  value.unit === "AUTO" ? "auto" : round(value.value) + (value.unit === "PERCENT" ? "%" : "px")

const lines = []
for (const style of await figma.getLocalTextStylesAsync()) {
  // Les styles « ❖ core » sont l'échelle brute qui sert à bâtir les autres : ils ne s'utilisent pas.
  if (style.name.startsWith("❖")) continue
  lines.push(
    [
      "text",
      style.name,
      style.fontName.family,
      style.fontName.style,
      round(style.fontSize),
      unit(style.lineHeight),
      unit(style.letterSpacing),
      style.textCase,
      style.textDecoration,
    ].join("|"),
  )
}
for (const style of await figma.getLocalEffectStylesAsync())
  lines.push(
    [
      "effect",
      style.name,
      style.effects
        .filter((effect) => effect.visible !== false && effect.color)
        .map(
          (effect) =>
            `${effect.type}:${round(effect.offset.x)},${round(effect.offset.y)},${round(effect.radius)},${round(effect.spread ?? 0)},#${hex(effect.color.r)}${hex(effect.color.g)}${hex(effect.color.b)}${hex(effect.color.a)}`,
        )
        .join(";"),
    ].join("|"),
  )
lines.sort()
const text = lines.join("\n")
return `Styles ${lines.length} ${fnv1a(text)}\n${text}`
