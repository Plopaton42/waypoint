// Parité contrat / Vue : pour chaque composant, les props du .vue sont exactement celles
// que le contrat déclare pour Vue, dans le même ordre, avec les mêmes défauts.
import { describe, expect, it } from "vitest"

type ContractProp = {
  name: string
  platform: string
  default?: unknown
  required?: boolean
  type: string
}
type RuntimeProp = { default?: unknown; required?: boolean; type?: unknown }

const contracts = import.meta.glob<{ title: string; props: ContractProp[] }>(
  "../../components/*/*.contract.json",
  { eager: true, import: "default" },
)
const components = import.meta.glob<{ props?: Record<string, RuntimeProp> }>(
  "../../components/*/*.vue",
  { eager: true, import: "default" },
)

describe("parité contrat / Vue", () => {
  it("couvre au moins un composant", () => {
    expect(Object.keys(contracts).length).toBeGreaterThan(0)
  })

  for (const [path, contract] of Object.entries(contracts)) {
    const dir = path.slice(0, path.lastIndexOf("/"))
    const component = components[`${dir}/${contract.title}.vue`]
    const expected = contract.props.filter((prop) => prop.platform !== "figma")

    it(`${contract.title} : mêmes props, même ordre`, () => {
      expect(component, `${contract.title}.vue introuvable`).toBeDefined()
      expect(Object.keys(component?.props ?? {})).toEqual(expected.map((prop) => prop.name))
    })

    it(`${contract.title} : mêmes défauts et mêmes props obligatoires`, () => {
      for (const prop of expected) {
        const runtime = component?.props?.[prop.name]
        expect(Boolean(runtime?.required), `${prop.name} required`).toBe(Boolean(prop.required))
        if (prop.default !== undefined)
          expect(runtime?.default, `${prop.name} default`).toBe(prop.default)
      }
    })
  }
})
