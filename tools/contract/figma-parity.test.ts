// Parité contrat / Figma : l'instantané relu dans Figma après écriture (<nom>.figma.json)
// décrit le même composant que le contrat.
import { describe, expect, it } from "vitest"
import { isAllowed } from "./docs.mjs"

type ContractProp = {
  name: string
  type: string
  values?: string[]
  default?: unknown
  platform: string
  figma?: { name?: string; type?: string }
}
type Contract = {
  title: string
  props: ContractProp[]
  combinations?: { when: Record<string, string>; allow: Record<string, string[]> }[]
  figma?: { fileKey: string; nodeId: string }
}
type Snapshot = {
  fileKey: string
  nodeId: string
  variants: number
  combinations: string[]
  props: { name: string; type: string; values?: string[]; default?: unknown }[]
}

const contracts = import.meta.glob<Contract>("../../components/*/*.contract.json", {
  eager: true,
  import: "default",
})
const snapshots = import.meta.glob<Snapshot>("../../components/*/*.figma.json", {
  eager: true,
  import: "default",
})
const FIGMA_TYPE: Record<string, string> = {
  enum: "VARIANT",
  boolean: "BOOLEAN",
  string: "TEXT",
  component: "INSTANCE_SWAP",
}

describe("parité contrat / Figma", () => {
  it("couvre au moins un composant", () => {
    expect(Object.keys(snapshots).length).toBeGreaterThan(0)
  })

  for (const [path, snapshot] of Object.entries(snapshots)) {
    const contract = contracts[path.replace(".figma.json", ".contract.json")] as Contract
    const expected = contract.props.filter((prop) => prop.platform !== "vue")
    const byName = new Map(snapshot.props.map((prop) => [prop.name, prop]))

    it(`${contract.title} : le contrat pointe vers le nœud relu`, () => {
      expect(contract.figma).toEqual({ fileKey: snapshot.fileKey, nodeId: snapshot.nodeId })
    })

    it(`${contract.title} : mêmes props, ni plus ni moins`, () => {
      expect([...byName.keys()].sort()).toEqual(
        expected.map((prop) => prop.figma?.name ?? prop.name).sort(),
      )
    })

    it(`${contract.title} : mêmes types, valeurs et défauts`, () => {
      for (const prop of expected) {
        const figma = byName.get(prop.figma?.name ?? prop.name)
        expect(figma?.type, `${prop.name} type`).toBe(prop.figma?.type ?? FIGMA_TYPE[prop.type])
        if (prop.type === "enum") {
          expect(figma?.values, `${prop.name} valeurs`).toEqual(prop.values)
          expect(figma?.default, `${prop.name} défaut`).toBe(prop.default)
        }
      }
    })

    it(`${contract.title} : les props de variante gardent l'ordre du contrat`, () => {
      const variantNames = (list: { name: string; type?: string }[], type: (p: never) => boolean) =>
        list.filter(type as (p: { name: string }) => boolean).map((prop) => prop.name)
      expect(
        variantNames(snapshot.props, ((p: { type: string }) => p.type === "VARIANT") as never),
      ).toEqual(variantNames(expected, ((p: ContractProp) => p.type === "enum") as never))
    })

    it(`${contract.title} : mêmes combinaisons intent / variant, toutes construites`, () => {
      const intents = expected.find((prop) => prop.name === "intent")?.values ?? []
      const variants = expected.find((prop) => prop.name === "variant")?.values ?? []
      const allowed = intents
        .flatMap((intent) => variants.map((variant) => ({ intent, variant })))
        .filter((combo) => isAllowed(contract.combinations, combo))
      expect(snapshot.combinations).toEqual(
        allowed.map((combo) => `${combo.intent}/${combo.variant}`).sort(),
      )
      const others = expected
        .filter((prop) => prop.type === "enum" && !["intent", "variant"].includes(prop.name))
        .reduce((count, prop) => count * (prop.values?.length ?? 1), 1)
      expect(snapshot.variants).toBe(allowed.length * others)
    })
  }
})
