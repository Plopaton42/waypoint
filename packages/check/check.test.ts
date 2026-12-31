import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { checkCatalog } from "../../tools/check/build.mjs"
import { checkSource } from "./src/code.mjs"

const catalog = checkCatalog(resolve(__dirname, "../.."))
const run = (source: string, file = "App.vue") => checkSource(source, file, catalog)
const rules = (source: string, file?: string) => run(source, file).problems.map((p) => p.rule)
const vue = (template: string, names = "Button, Checkbox, DateNav") =>
  `<script setup lang="ts">\nimport { ${names} } from "@plopaton42/waypoint-vue"\n</script>\n<template>${template}</template>`

describe("contrôle du style", () => {
  it("propose le token de même valeur, pour la propriété écrite", () => {
    const { problems } = run(
      ".a {\n  gap: 8px;\n  color: #FFF;\n  background: rgb(255 255 255);\n}",
      "a.css",
    )
    expect(problems.map((p) => p.line)).toEqual([2, 3, 4])
    expect(problems[0]?.message).toContain("var(--rt-dimension-gap-8)")
    expect(problems[1]?.message).toMatch(/on-surface/)
    expect(problems[2]?.message).toContain("var(--rt-color-scene-default-surface)")
  })

  it("donne le token le plus proche quand la valeur n'existe pas", () => {
    expect(run(".a { gap: 9px }", "a.css").problems[0]?.message).toContain(
      "--rt-dimension-gap-8 (8px)",
    )
  })

  it("garde le signe d'une marge négative et ne répète pas une valeur", () => {
    expect(run(".a { margin: -12px }", "a.css").problems[0]?.message).toContain(
      "calc(-1 * var(--rt-dimension-gap-12))",
    )
    expect(rules(".a { padding: 8px 8px }", "a.css")).toHaveLength(1)
  })

  it("refuse un token inconnu et une primitive", () => {
    const css = ".a { color: var(--rt-color-nope); background: var(--rt-color-blue-900) }"
    expect(rules(css, "a.css")).toEqual(["token-inconnu", "token-primitif"])
    expect(rules('const c = "var(--rt-color-nope)"', "a.ts")).toEqual(["token-inconnu"])
  })

  it("laisse passer ce qui n'a pas à être un token", () => {
    const css = `
      /* gap: 8px */
      @media (width >= 600px) { .a:hover { margin: 0 auto; width: 50%; background: url(a#fff.png) } }
      .b { --ma-taille: var(--rt-dimension-gap-8); flex: 1; line-height: 1.4 }`
    expect(rules(css, "a.css")).toEqual([])
    expect(rules(".a { // gap: 8px\n  gap: 0 }", "a.scss")).toEqual([])
  })

  it("signale une dimension de mise en page sans faire échouer", () => {
    expect(run(".a { max-width: 1200px }", "a.css").problems.map((p) => p.level)).toEqual([
      "warning",
    ])
  })

  it("voit une valeur de repli, un style en ligne et une valeur arbitraire de Tailwind", () => {
    expect(rules(".a { color: var(--rt-color-scene-default-on-surface, #fff) }", "a.css")).toEqual([
      "valeur-en-dur",
    ])
    expect(
      rules(vue(`<p style="gap: 8px" /><p :style="{ rowGap: '8px' }" /><p class="p-[8px]" />`)),
    ).toEqual(["valeur-en-dur", "valeur-en-dur", "valeur-en-dur"])
  })

  it("compte les lignes depuis le début du fichier .vue", () => {
    const source = "<template><p /></template>\n\n<style>\n.a {\n  gap: 8px;\n}\n</style>"
    expect(run(source).problems.map((p) => p.line)).toEqual([5])
  })

  it("respecte une dispense qui donne sa raison, pas une dispense muette", () => {
    expect(run(".a {\n  /* waypoint-ignore: carte Leaflet */\n  gap: 8px;\n}", "a.css")).toEqual({
      problems: [],
      ignored: 1,
    })
    expect(rules(".a {\n  /* waypoint-ignore: */\n  gap: 8px;\n}", "a.css")).toEqual([
      "valeur-en-dur",
    ])
  })
})

describe("contrôle des composants", () => {
  it.each([
    [`<Button variant="solid" label="a" />`, "valeur-de-prop"],
    [`<Button :size="'huge'" label="a" />`, "valeur-de-prop"],
    [`<Button colour="red" label="a" />`, "prop-inconnue"],
    [`<Button state="hover" label="a" />`, "prop-figma"],
    [`<Button intent="destructive" variant="ghost" label="a" />`, "combinaison"],
    [`<DateNav />`, "prop-manquante"],
    [`<Checkbox label="a" @click="go" />`, "evenement-clic"],
    [`<Checkbox label="a" @update:value="go" />`, "evenement-inconnu"],
    [`<Checkbox v-model:open="a" label="a" />`, "prop-inconnue"],
  ])("refuse %s", (template, rule) => {
    expect(rules(vue(template))).toEqual([rule])
  })

  it.each([
    `<Button variant="secondary" leading-icon="x" label="a" type="submit" data-x aria-describedby="b" @click="go" />`,
    `<Checkbox v-model="a" label="a" class="b" />`,
    `<Checkbox :model-value="a" label="a" @update:model-value="go" />`,
    `<DateNav v-bind="props" />`,
    `<Button v-for="b in list" :key="b.id" v-bind="b" :variant="b.variant" />`,
  ])("accepte %s", (template) => {
    expect(rules(vue(template))).toEqual([])
  })

  it("suit un alias et ignore les composants de l'application", () => {
    expect(rules(vue(`<Action variant="solid" label="a" />`, "Button as Action"))).toEqual([
      "valeur-de-prop",
    ])
    expect(rules(`<template><Button variant="solid" /></template>`)).toEqual([])
  })
})
