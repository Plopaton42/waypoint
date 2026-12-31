// Les images des pneus : gros plan en contre-jour, ou pneu entier en lumière claire.
const files = import.meta.glob<string>("./img/{gros,clair}-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
})
const at = (kind: string) => (tread: string) =>
  files[`./img/${kind}-${tread.replace("-b", "")}.webp`]
export const closeUp = at("gros")
export const whole = at("clair")
