// @vitest-environment jsdom
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js"
import { mount } from "@vue/test-utils"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { beforeAll, describe, expect, it, vi } from "vitest"
import * as Vue from "vue"
import { compileScript, parse } from "vue/compiler-sfc"
import { buildCatalog, llmsTxt } from "../../tools/mcp/build.mjs"
import { getComponent, getTokens, getUsageRules, listComponents } from "./src/catalog.mjs"
import { createServer } from "./src/server.mjs"

const sources = import.meta.glob<Vue.Component>("../../components/*/*.vue", {
  eager: true,
  import: "default",
})
const library = Object.fromEntries(
  Object.entries(sources).map(([file, component]) => [
    file.split("/").at(-1)!.replace(".vue", ""),
    component,
  ]),
)
/** Compile et monte un exemple du catalogue, tel qu'un agent le recopierait. */
const mountExample = (source: string) => {
  const { descriptor } = parse(source)
  const { content } = compileScript(descriptor, { id: "example", inlineTemplate: true })
  const body = content
    .replace(
      /import \{([^}]*)\} from ["']([^"']+)["']/g,
      (_, names: string, from: string) =>
        `const {${names.replace(/ as /g, ": ")}} = ${from === "vue" ? "Vue" : "library"}`,
    )
    .replace("export default", "return")
  return mount(new Function("Vue", "library", body)(Vue, library) as Vue.Component, {
    attachTo: document.body,
  })
}

const catalog = buildCatalog(resolve(__dirname, "../.."))

describe("catalogue MCP", () => {
  it("contient un composant par contrat, avec son usage et ses props de code", () => {
    const button = catalog.components.find((c: { name: string }) => c.name === "button")
    expect(button.component).toBe("Button")
    expect(button.usage).toContain("Quand l'utiliser")
    const names = button.props.map((prop: { name: string }) => prop.name)
    expect(names).toContain("variant")
    // Les props qui n'existent que dans Figma ne sont pas proposées au code.
    expect(names).not.toContain("state")
    expect(button.figmaOnlyProps).toContain("state")
  })

  it("donne pour chaque composant un exemple d'appel avec son import et ses props obligatoires", () => {
    for (const component of catalog.components) {
      expect(component.example).toMatch(
        new RegExp(
          `import \\{[^}]*\\b${component.component}\\b[^}]*\\} from "@plopaton42/waypoint-vue"`,
        ),
      )
      expect(component.example).toContain(`<${component.component}`)
      for (const prop of component.props.filter((p: { required?: boolean }) => p.required)) {
        const attr = prop.name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
        expect(component.example, `${component.name}.${prop.name}`).toMatch(
          new RegExp(`(^|\\s|:|v-model)${prop.name === "modelValue" ? "" : attr}`),
        )
      }
    }
  })

  it("donne des exemples qui se montent sans erreur ni avertissement", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    for (const component of catalog.components) {
      const example = mountExample(component.example)
      // Un tiroir attend d'être dans la page pour se rendre.
      await Vue.nextTick()
      expect(warn.mock.calls.map(String), component.name).toEqual([])
      expect(document.body.innerHTML, component.name).toContain("rt-")
      example.unmount()
    }
    warn.mockRestore()
  })

  it("donne un exemple d'Accordion qui s'ouvre et un arbre qui se déplie", async () => {
    const example = (name: string) => getComponent(catalog, name).example as string
    const accordion = mountExample(example("accordion"))
    await accordion.get("button").trigger("click")
    expect(accordion.get("button").attributes("aria-expanded")).toBe("true")
    accordion.unmount()
    expect(example("tree-view")).not.toContain('"icon": true')
    expect(example("tooltip")).not.toContain("Contenu libre")
  })

  it("dit les combinaisons permises et le repli du guide de choix", () => {
    const button = getComponent(catalog, "button")
    expect(button.combinations.list[0]).toEqual({
      when: { intent: "destructive" },
      allow: { variant: ["primary", "secondary"] },
    })
    expect(JSON.stringify(button.chooser)).toContain("ifCombinationMissing")
  })

  it("n'annonce que des variables CSS qui existent", () => {
    const names = catalog.tokens.map((t: { cssVar: string }) => t.cssVar)
    expect(names).toContain("--rt-icon-stroke-md")
    expect(catalog.tokens.some((t: { type: string }) => t.type === "string")).toBe(false)
  })

  it("résout la valeur d'un token à travers ses alias", () => {
    const token = catalog.tokens.find(
      (t: { name: string }) => t.name === "color/action/primary/surface",
    )
    expect(token.cssVar).toBe("--rt-color-action-primary-surface")
    expect(token.alias).toBe("color/blue/700")
    expect(token.value).toMatch(/^#[0-9a-f]{6}/i)
  })

  it("ne cite pour un composant que des variables qui existent", () => {
    const known = new Set(catalog.tokens.map((t: { cssVar: string }) => t.cssVar))
    for (const component of catalog.components)
      for (const name of component.tokens)
        expect(
          known.has(name) || name.startsWith("--rt-text-"),
          `${component.name} : ${name}`,
        ).toBe(true)
  })

  it("porte les styles de texte et d'effet, et des valeurs prêtes pour le CSS", () => {
    const byVar = (cssVar: string) =>
      catalog.tokens.find((t: { cssVar: string }) => t.cssVar === cssVar)
    expect(byVar("--rt-text-body-400-body-medium")).toMatchObject({
      tier: "style",
      type: "typography",
      class: ".rt-text-body-400-body-medium",
      value: '400 16px/1.3 "DM Sans", sans-serif',
    })
    expect(byVar("--rt-effect-elevation-sm").value).toContain("px")
    expect(byVar("--rt-dimension-gap-8").value).toBe("8px")
    expect(byVar("--rt-dimension-opacity-20").value).toBe("0.2")
    expect(byVar("--rt-motion-easing-standard").value).toBe("cubic-bezier(0.4, 0, 0.2, 1)")
  })

  it("dit comment installer, et quelles feuilles CSS un composant composé demande", () => {
    expect(catalog.setup.imports.join(" ")).toContain("@plopaton42/waypoint-tokens/tokens.css")
    expect(listComponents(catalog).setup).toEqual(catalog.setup)
    const filter = getComponent(catalog, "filter-select")
    expect(filter.requires).toEqual(
      expect.arrayContaining(["badge", "button", "checkbox", "drawer", "radio"]),
    )
    expect(filter.css).toContain("@plopaton42/waypoint-css/radio.css")
    expect(typeof filter.tokens).toBe("string")
  })

  it("llms.txt liste chaque composant", () => {
    const text = llmsTxt(catalog)
    for (const component of catalog.components) expect(text).toContain(`\`${component.name}\``)
  })
})

describe("lectures du catalogue", () => {
  it("list_components filtre par catégorie et par mots", () => {
    const all = listComponents(catalog)
    expect(all.count).toBe(catalog.components.length)
    expect(all.rules.length).toBeGreaterThan(0)
    const nav = listComponents(catalog, { category: "navigation" })
    expect(nav.components.every((c: { category: string }) => c.category === "navigation")).toBe(
      true,
    )
    expect(
      listComponents(catalog, { query: "tab" }).components.map((c: { name: string }) => c.name),
    ).toContain("tab-bar")
    const found = (query: string) =>
      listComponents(catalog, { query }).components.map((c: { name: string }) => c.name)
    expect(found("declenche")).toContain("button")
    expect(found("bouton")).toContain("button")
  })

  it("comprend les mots de l'équipe", () => {
    const first = (query: string) => listComponents(catalog, { query }).components[0]?.name
    expect(first("modale")).toBe("drawer")
    expect(first("boîte de dialogue")).toBe("drawer")
    expect(first("les onglets")).toBe("tab-bar")
    expect(first("cases à cocher")).toBe("checkbox")
    expect(first("infobulle")).toBe("tooltip")
    for (const query of ["texte", "bordures", "fond", "ombre", "espacement", "marge", "arrondi"])
      expect(getTokens(catalog, { query }).count, query).toBeGreaterThan(0)
    const names = (query: string) =>
      getTokens(catalog, { query, limit: 400 }).tokens.map((t: { name: string }) => t.name)
    expect(names("fond").some((name: string) => /on-surface/.test(name))).toBe(false)
    expect(names("couleur du texte").every((name: string) => /on-surface/.test(name))).toBe(true)
    expect(getTokens(catalog, { query: "fond" }).tokens[0].tier).toBe("semantic")
  })

  it("dit ce qui n'existe pas encore au lieu de rendre un composant sans rapport", () => {
    const field = listComponents(catalog, { query: "champ texte" })
    expect(field.components).toEqual([])
    expect(field.missing?.[0].need).toBe("champ de saisie")
    expect(field.available).toContain("button")
    expect(listComponents(catalog, { query: "zzz" }).note).toContain("zzz")
    expect(getTokens(catalog, { query: "zzz" }).note).toContain("Ne pas inventer")
  })

  it("une recherche à plusieurs mots trouve aussi ce qui n'existe pas encore", () => {
    const missing = [
      { id: "toast", need: "message temporaire", keywords: ["toast", "notification"] },
      { id: "card", need: "carte de contenu", keywords: ["card"] },
    ]
    // Un catalogue d'essai : le jour où Card existe, la recherche ne doit plus dire qu'elle manque.
    const trial = {
      components: catalog.components.filter((c: { name: string }) => c.name === "button"),
      missing,
    }
    const needs = (query: string) =>
      listComponents(trial, { query }).missing?.map((gap: { need: string }) => gap.need)
    expect(needs("toast notification")).toEqual(["message temporaire"])
    expect(needs("liste carte")).toEqual(["carte de contenu"])
    expect(needs("zzz")).toBeUndefined()
  })

  it("trouve l'épaisseur d'un trait, et dit qu'un point de rupture n'a pas de token", () => {
    for (const query of ["épaisseur", "border width", "épaisseur bordure"])
      expect(
        getTokens(catalog, { query }).tokens.map((t: { cssVar: string }) => t.cssVar),
        query,
      ).toContain("--rt-dimension-stroke-1")
    expect(getTokens(catalog, { query: "breakpoint" }).note).toContain("768 px")
    // Le seuil annoncé est celui des composants.
    for (const file of ["drawer/Drawer.vue", "filter-select/FilterSelect.vue"])
      expect(readFileSync(resolve(`components/${file}`), "utf8")).toMatch(
        /const (?:WIDE|NARROW) = 768\n/,
      )
  })

  it("get_component accepte toutes les formes du nom", () => {
    for (const name of ["tab-bar", "TabBar", "tabbar"])
      expect(getComponent(catalog, name).name).toBe("tab-bar")
    expect(getComponent(catalog, "tab-bar").usage).toBeUndefined()
  })

  it("un nom inconnu rend une erreur et la liste des composants", () => {
    const result = getComponent(catalog, "carrousel")
    expect(result.error).toContain("carrousel")
    expect(result.available).toContain("button")
  })

  it("get_tokens cherche, filtre par niveau et par composant, et plafonne", () => {
    const radius = getTokens(catalog, { query: "radius", tier: "semantic" })
    expect(radius.count).toBeGreaterThan(0)
    expect(radius.tokens.every((t: { tier: string }) => t.tier === "semantic")).toBe(true)
    const button = getTokens(catalog, { component: "Button", limit: 400 })
    expect(button.tokens.some((t: { name: string }) => t.name.startsWith("button/"))).toBe(true)
    const capped = getTokens(catalog, { limit: 5 })
    expect(capped.tokens).toHaveLength(5)
    expect(capped.note).toContain("5 premiers")
  })

  it("get_usage_rules rend le texte d'usage et les règles d'accessibilité", () => {
    const rules = getUsageRules(catalog, "tag")
    expect(rules.usage).toContain("Quand l'utiliser")
    expect(rules.accessibility.length).toBeGreaterThan(0)
  })
})

describe("serveur MCP", () => {
  const client = new Client({ name: "test", version: "0.0.0" })
  beforeAll(async () => {
    const [a, b] = InMemoryTransport.createLinkedPair()
    await Promise.all([createServer(catalog).connect(a), client.connect(b)])
  })
  const call = async (name: string, args: Record<string, unknown> = {}) => {
    const result = await client.callTool({ name, arguments: args })
    const [first] = result.content as { type: string; text: string }[]
    return { data: JSON.parse(first!.text), isError: result.isError }
  }

  it("annonce ses quatre outils, en lecture seule", async () => {
    const { tools } = await client.listTools()
    expect(tools.map((tool) => tool.name).sort()).toEqual([
      "get_component",
      "get_tokens",
      "get_usage_rules",
      "list_components",
    ])
    expect(tools.every((tool) => tool.annotations?.readOnlyHint)).toBe(true)
  })

  it("répond à un appel de bout en bout", async () => {
    const list = await call("list_components", { category: "form" })
    expect(list.data.count).toBeGreaterThan(0)
    const component = await call("get_component", { name: "Checkbox" })
    expect(component.data.props.map((prop: { name: string }) => prop.name)).toContain("variant")
    const tokens = await call("get_tokens", { query: "focus ring" })
    expect(tokens.data.tokens[0].cssVar).toBe("--rt-color-focus-ring")
  })

  it("signale une erreur sur un composant inconnu", async () => {
    const result = await call("get_usage_rules", { name: "inconnu" })
    expect(result.isError).toBe(true)
    expect(result.data.available.length).toBeGreaterThan(0)
  })
})
