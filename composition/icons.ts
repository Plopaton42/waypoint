// Icônes des écrans modèles : les SVG du fichier Figma `Roadtrip - Icons`, teintés par le texte.
import { h, type FunctionalComponent } from "vue"

const files = import.meta.glob<string>("../apps/docs/public/icons/*-md.svg", {
  eager: true,
  query: "?raw",
  import: "default",
})

export const icon = (name: string): FunctionalComponent => {
  const source = files[`../apps/docs/public/icons/${name}-md.svg`]
  if (!source) throw new Error(`Icône inconnue : ${name}`)
  const box = /viewBox="([^"]+)"/.exec(source)?.[1] ?? "0 0 20 20"
  const body = source
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .replace(/ id="[^"]*"/g, "")
    .replace(/(stroke|fill)="#[0-9A-Fa-f]{3,8}"/g, '$1="currentColor"')
  const Icon: FunctionalComponent = (attrs) =>
    h("svg", { viewBox: box, fill: "none", "aria-hidden": "true", ...attrs, innerHTML: body })
  return Icon
}
