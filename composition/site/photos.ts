const files = import.meta.glob<string>("./img/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
})
export const boxOf = (kind: "gros" | "clair", shape: string) => files[`./img/${kind}-${shape}.webp`]
