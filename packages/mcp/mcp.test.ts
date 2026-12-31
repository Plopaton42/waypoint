import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js"
import { resolve } from "node:path"
import { beforeAll, describe, expect, it } from "vitest"
import { buildCatalog, llmsTxt } from "../../tools/mcp/build.mjs"
import { getComponent, getTokens, getUsageRules, listComponents } from "./src/catalog.mjs"
import { createServer } from "./src/server.mjs"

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
