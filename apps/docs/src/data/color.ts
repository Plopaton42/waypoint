// Contraste WCAG d’une couleur sur blanc et sur noir, avec la note associée.
const lin = (v: number) => {
  const c = v / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255)
}
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return ((x ?? 0) + 0.05) / ((y ?? 0) + 0.05)
}
export const rating = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA UI" : "Échec")
export const onColors = (hex: string) => {
  const w = contrast(hex, "#FFFFFF"),
    k = contrast(hex, "#000000")
  return { white: { ratio: w, rating: rating(w) }, black: { ratio: k, rating: rating(k) } }
}
/** Texte lisible sur une pastille de couleur. */
export const readable = (hex: string) =>
  contrast(hex, "#FFFFFF") >= contrast(hex, "#0C1B35") ? "#FFFFFF" : "#0C1B35"
/** Couleur de fond d’une pastille, en tenant compte de l’alpha éventuel (en %). */
export const swatch = (hex: string, alpha?: number) => {
  if (!alpha) return hex
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${Math.max(alpha / 100, 0.18)})`
}
