import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { checkCatalog } from "../../tools/check/build.mjs"
import { buildCatalog } from "../../tools/mcp/build.mjs"
import { checkSource } from "./src/code.mjs"
import { linkModules } from "./src/modules.mjs"
import { formatUsage, measureUsage } from "./src/usage.mjs"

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

  it.each([
    ["a.css", ".a { color: white; background: hwb(0 0% 0%) }", 2],
    ["a.scss", "$gap: 8px;\n$tailles: (sm: 8px);", 2],
    ["a.less", "@gap: 8px;", 1],
    ["a.scss", ".a { background: url(//cdn.x/y.png); gap: 7px; }", 1],
  ])("lit %s : %s", (file, css, count) => {
    expect(run(css, file).problems).toHaveLength(count)
  })

  it.each([
    ["a.css", `.a::before { content: "#123 12px" }`],
    [
      "a.css",
      `.a { background: url("data:image/svg+xml;utf8,<svg style='fill:#fff;stroke:#000'/>") }`,
    ],
    ["a.css", ".sr-only { margin: -1px }"],
    ["a.css", ".a { color: rgb(from var(--rt-color-scene-default-on-surface) r g b / 50%) }"],
    ["a.scss", "$c: (white: var(--rt-color-scene-default-surface), red: $r);"],
    ["a.scss", ".a { color: map.get($couleurs, red) }"],
    ["a.css", ":root { --police: Snow; --theme: linen }"],
    ["a.scss", ".a { gap: var(--rt-dimension-gap-#{$i}); &:hover { opacity: 0.5 } }"],
    ["a.ts", "const c = (i: string) => `var(--rt-color-action-${i}-surface)`"],
    ["a.ts", "// Ancien nom : var(--rt-ancien-token)"],
  ])("accepte %s : %s", (file, source) => {
    expect(rules(source, file)).toEqual([])
  })

  it("refuse un nom composé dont le début n'existe pas", () => {
    expect(rules("const c = `var(--rt-couleur-${i})`", "a.ts")).toEqual(["token-inconnu"])
  })

  it("dit ce qu'il ne lit pas, et ce qu'il n'arrive pas à lire", () => {
    expect(
      rules("<template><p /></template>\n<style lang='sass'>\n.a\n  gap: 8px\n</style>"),
    ).toEqual(["non-controle"])
    expect(rules(".a { gap: 8px", "a.css")).toEqual(["lecture"])
  })

  it("juge une classe Tailwind comme la propriété qu'elle écrit", () => {
    const levels = (classes: string) =>
      run(`<template><p class="${classes}" /></template>`).problems.map((p) => p.level)
    expect(levels("w-[320px] max-w-[600px] grid-cols-[200px_1fr]")).toEqual(
      Array(3).fill("warning"),
    )
    expect(
      levels("duration-[200ms] bg-[rgb(5,86,208)] text-[red] bg-red-500 bg-[var(--rt-color-nope)]"),
    ).toEqual(Array(5).fill("error"))
    expect(levels("bg-(--rt-color-nope)")).toEqual(["error"])
    expect(
      run(`<template><p class="w-[calc(100%-1rem)]" /></template>`).problems[0]?.message,
    ).not.toContain("-1 *")
    expect(levels("p-4 flex bg-[var(--rt-color-scene-default-surface)] [&>p]:block")).toEqual([])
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
    [`<Checkbox label="a" @click="go" />`, "evenement-natif"],
    [`<Checkbox label="a" @update:value="go" />`, "evenement-inconnu"],
    [`<Checkbox v-model:open="a" label="a" />`, "prop-inconnue"],
    [`<Checkbox label="a" @change="go" />`, "evenement-natif"],
    [`<DateNav model-value="x" @opened="go" />`, "evenement-inconnu"],
    [`<Checkbox label="a" disabled="false" />`, "valeur-de-prop"],
    [`<Button label="a" :icon-only="'oui'" />`, "valeur-de-prop"],
    [`<Button label="a" :intent="ok ? 'default' : 'danger'" />`, "valeur-de-prop"],
  ])("refuse %s", (template, rule) => {
    expect(rules(vue(template))).toEqual([rule])
  })

  it.each([
    `<Button variant="secondary" leading-icon="x" label="a" type="submit" data-x aria-describedby="b" @click="go" />`,
    `<Checkbox v-model="a" label="a" class="b" />`,
    `<Checkbox :model-value="a" label="a" @update:model-value="go" />`,
    `<DateNav v-bind="props" />`,
    `<button type="button" value="1">Fermer</button>`,
    `<Button label="a" accesskey="s" itemprop="x" onclick="go()" :onClick="go" disabled="disabled" />`,
    `<Button label="a" :disabled="a?.b ?? false" @keydown.enter="go" @vue:mounted="go" />`,
    `<Button v-for="b in list" :key="b.id" v-bind="b" :variant="b.variant" />`,
  ])("accepte %s", (template) => {
    expect(rules(vue(template))).toEqual([])
  })

  it("suit un import global, et le nom seul quand on le demande", () => {
    const space = `<script setup>\nimport * as Rt from "@plopaton42/waypoint-vue"\n</script>`
    expect(rules(`${space}<template><Rt.Button variant="solid" label="a" /></template>`)).toEqual([
      "valeur-de-prop",
    ])
    const alone = `<template><Button variant="solid" label="a" /></template>`
    expect(checkSource(alone, "App.vue", catalog, { global: true }).problems).toHaveLength(1)
  })

  it.each([
    [`<TreeView :items="[{ value: '1', label: 'a' }]" />`, ["champ-manquant", "champ-inconnu"]],
    [`<TreeView :items="nodes" />`, ["champ-manquant"]],
    [`<TreeView :items="[{ id: '1', label: 'a', icon: Home }]" />`, []],
    [`<TreeView :items="[{ ...a }, { [k]: 1 }, b, ...c]" />`, []],
    [`<TreeView :items="other" />`, []],
  ])("lit les champs d'une liste : %s", (template, expected) => {
    const source = `<script setup lang="ts">
import { TreeView } from "@plopaton42/waypoint-vue"
const nodes = ref<Node[]>([
  { id: "1", label: "a", children: [{ label: "b" }] },
])
</script>
<template>${template}</template>`
    const { problems } = run(source)
    expect(problems.map((p) => p.rule)).toEqual(expected)
    if (template.includes("nodes")) expect(problems[0]?.line).toBe(4)
  })

  it("n'a rien à redire aux exemples que le MCP donne aux agents", () => {
    for (const { name, example } of buildCatalog(resolve(__dirname, "../..")).components)
      expect(run(example).problems, name).toEqual([])
  })

  it("contrôle un composant réexporté par l'application, même renommé", () => {
    const index = {
      file: "src/ui/index.ts",
      source: `export { Button as AppButton } from "@plopaton42/waypoint-vue"`,
    }
    const source = `<script setup>\nimport { AppButton } from "@/ui"\n</script>\n<template><AppButton variant="solid" label="a" /></template>`
    const link = linkModules([index], catalog)
    expect(
      checkSource(source, "src/App.vue", catalog, { link }).problems.map((p) => p.rule),
    ).toEqual(["valeur-de-prop"])
  })

  it("dispense toute une balise par un commentaire au-dessus d'elle", () => {
    const tag = `<div\n  class="a"\n  style="gap: 7px"\n/>`
    expect(rules(`<template>\n<!-- waypoint-ignore: carte -->\n${tag}\n</template>`)).toEqual([])
    expect(rules(`<template>\n<!-- carte -->\n${tag}\n</template>`)).toEqual(["valeur-en-dur"])
  })

  it("suit un alias et ignore les composants de l'application", () => {
    expect(rules(vue(`<Action variant="solid" label="a" />`, "Button as Action"))).toEqual([
      "valeur-de-prop",
    ])
    expect(rules(`<template><Button variant="solid" /></template>`)).toEqual([])
  })
})

describe("mesure de l'usage", () => {
  const usage = (source: string, global = false, file = "App.vue") =>
    measureUsage([{ file, source }], catalog, { global })

  it("compare les composants aux mêmes contrôles refaits à la main", () => {
    const result = usage(
      vue(
        `<Button label="a" /><checkbox label="b" /><DateNav />\n<button>c</button><div role="switch" /><details />`,
      ),
    )
    expect(result).toMatchObject({
      share: 40,
      compared: { roadtrip: 2, handmade: 3 },
      roadtrip: { Button: 1, Checkbox: 1, DateNav: 1 },
      filesWithRoadtrip: 1,
    })
    expect(result.handmade.map(({ line, component }) => [line, component])).toEqual([
      [5, "Button"],
      [5, "Switch"],
      [5, "Accordion"],
    ])
  })

  it("compte une barre d'onglets une seule fois", () => {
    const tabs = `<div role="tablist"><button role="tab">a</button><button role="tab">b</button></div>`
    expect(usage(vue(tabs)).compared).toEqual({ roadtrip: 0, handmade: 1 })
  })

  it("met à part une ligne cliquable à plusieurs textes, pas un bouton à icône et compteur", () => {
    const row = `<button><b>{{ hour }}</b><span><i>Client</i><i>Véhicule</i></span></button>`
    const result = usage(vue(row))
    expect(result).toMatchObject({ share: null, rows: [{ file: "App.vue", line: 4 }] })
    expect(formatUsage(result)).toContain("App.vue:4  <button>")
    expect(formatUsage(usage(vue(`<Button label="a" />${row}`)))).toContain("serait de 50 %")
    const label = `<button>Ajouter <b>deux</b> <i>pneus</i> <u>au panier</u></button>`
    expect(usage(vue(label))).toMatchObject({ compared: { handmade: 1 }, rows: [] })
    expect(usage(vue(`<button><svg /><span>Filtrer</span><b>3</b></button>`)).compared).toEqual({
      roadtrip: 0,
      handmade: 1,
    })
  })

  it("met à part les champs sans équivalent et ignore un champ caché", () => {
    const result = usage(vue(`<input /><input :type="t" /><select /><input type="hidden" />`))
    expect(result.share).toBeNull()
    expect(result.withoutEquivalent.map(({ tag }) => tag)).toEqual([
      "input type=text",
      "input type=?",
      "select",
    ])
  })

  it("distingue une autre bibliothèque, l'application et une origine inconnue", () => {
    const source = `<script setup>
import { Button } from "autre-lib"
import Card from "./Card.vue"
import { Field } from "@/ui"
</script>
<template><Button /><Card /><Field /><VBtn /><RouterLink to="/" /><Transition /></template>`
    expect(usage(source)).toMatchObject({
      share: null,
      filesWithRoadtrip: 0,
      libraries: { "autre-lib": 1 },
      unknown: { Field: 1, VBtn: 1 },
    })
  })

  it("suit les réexports de l'application", () => {
    const page = (names: string, from: string, template: string) => ({
      file: "src/pages/Home.vue",
      source: `<script setup>\nimport { ${names} } from "${from}"\n</script>\n<template>${template}</template>`,
    })
    const ui = {
      file: "src/ui/index.ts",
      source: `// export { Tag } from "ailleurs"
import { Switch } from "@plopaton42/waypoint-vue"
export { Button as AppButton, type ButtonProps } from "@plopaton42/waypoint-vue"
export * from "./more"
export { default as Card } from "./Card.vue"
export { Switch }`,
    }
    const more = {
      file: "src/ui/more.ts",
      source: `export * from "@plopaton42/waypoint-vue"\nexport * from "./index"`,
    }
    const names = "AppButton, Switch, Checkbox, Card, Rien"
    const template = "<AppButton /><Switch /><Checkbox /><Card /><Rien /><button />"
    for (const from of ["@/ui", "../ui", "../ui/index.ts", "~/ui"])
      expect(measureUsage([page(names, from, template), ui, more], catalog)).toMatchObject({
        share: 75,
        roadtrip: { Button: 1, Checkbox: 1, Switch: 1 },
        unknown: { Rien: 1 },
        libraries: {},
      })
    // Hors des fichiers lus, un composant importé de l'application est au moins signalé.
    expect(measureUsage([page("AppButton", "@/ui", "<AppButton />")], catalog).unknown).toEqual({
      AppButton: 1,
    })
  })

  it("avec --global, reconnaît le nom, sauf un fichier de l'application", () => {
    const template = `<template><Button label="a" /></template>`
    expect(usage(template, true).share).toBe(100)
    const own = `<script setup>\nimport Button from "./Button.vue"\n</script>${template}`
    expect(usage(own, true).roadtrip).toEqual({})
  })

  it("écrit le chiffre, puis où sont les contrôles à remplacer", () => {
    const text = formatUsage(usage(vue(`<Button label="a" /><button>b</button><select />`)))
    expect(text).toContain("50 % des contrôles (1 sur 2)")
    expect(text).toContain("App.vue:4  <button>  Button")
    expect(text).toContain("Sans équivalent Roadtrip : select 1.")
    expect(formatUsage(usage(vue("<p />")))).toContain("aucun contrôle à comparer")
  })

  it("dit ce qu'elle n'a pas lu", () => {
    expect(usage(`<template lang="pug">\nbutton a\n</template>`)).toMatchObject({
      files: 0,
      notRead: ["App.vue"],
    })
    expect(usage("", false, "App.tsx").notRead).toEqual(["App.tsx"])
  })
})
