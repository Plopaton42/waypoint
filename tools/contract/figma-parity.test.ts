// Parité contrat / Figma : l'instantané relu dans Figma après écriture (<nom>.figma.json)
// décrit le même composant que le contrat. Une prop vit sur le composant public ou sur un
// atome privé (`figma.atom`) : chaque nœud est comparé à la part du contrat qui le concerne.
import { describe, expect, it } from "vitest"
import { isAllowed } from "./docs.mjs"

type ContractProp = {
  name: string
  type: string
  values?: string[]
  default?: unknown
  platform: string
  figma?: { name?: string; type?: string; default?: unknown; atom?: string; values?: string[] }
}
type Node = { nodeId: string; variants?: number }
type Contract = {
  title: string
  props: ContractProp[]
  slots?: { name: string; figma?: string; atom?: string }[]
  combinations?: { when: Record<string, string>; allow: Record<string, string[]> }[]
  figma?: Node & { fileKey: string; atoms?: (Node & { name: string })[] }
}
type SnapshotNode = {
  nodeId: string
  variants: number
  props: { name: string; type: string; values?: string[]; default?: unknown }[]
}
type Snapshot = SnapshotNode & {
  fileKey: string
  branch?: { name: string; fileKey: string }
  combinations?: string[]
  atoms?: Record<string, SnapshotNode>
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
const nameInFigma = (prop: ContractProp) => prop.figma?.name ?? prop.name
const figmaType = (prop: ContractProp) => prop.figma?.type ?? FIGMA_TYPE[prop.type]

describe("parité contrat / Figma", () => {
  it("couvre au moins un composant", () => {
    expect(Object.keys(snapshots).length).toBeGreaterThan(0)
  })

  for (const [path, snapshot] of Object.entries(snapshots)) {
    const contract = contracts[path.replace(".figma.json", ".contract.json")] as Contract
    // Un slot que Figma représente par une prop SLOT se compare comme une prop.
    const slots: ContractProp[] = (contract.slots ?? [])
      .filter((slot) => slot.figma)
      .map((slot) => ({
        name: slot.figma!,
        type: "slot",
        platform: "figma",
        figma: { type: "SLOT", atom: slot.atom },
      }))
    const inFigma = [...contract.props.filter((prop) => prop.platform !== "vue"), ...slots]
    const nodes = [
      { label: contract.title, declared: contract.figma as Node, read: snapshot as SnapshotNode },
      ...(contract.figma?.atoms ?? []).map((atom) => ({
        label: atom.name,
        declared: atom as Node,
        read: snapshot.atoms?.[atom.name],
      })),
    ]

    it(`${contract.title} : le contrat pointe vers le fichier relu, atomes compris`, () => {
      expect(contract.figma?.fileKey).toBe(snapshot.fileKey)
      expect(Object.keys(snapshot.atoms ?? {}).sort()).toEqual(
        (contract.figma?.atoms ?? []).map((atom) => atom.name).sort(),
      )
    })

    for (const { label, declared, read } of nodes) {
      const atom = label === contract.title ? undefined : label
      const expected = inFigma.filter((prop) => prop.figma?.atom === atom)
      const byName = new Map((read?.props ?? []).map((prop) => [prop.name, prop]))

      it(`${label} : nœud relu, mêmes props, ni plus ni moins`, () => {
        expect(read?.nodeId).toBe(declared.nodeId)
        // Un atome peut répéter une prop du composant public (un `showX` de prévisualisation) :
        // elle est déclarée une fois, sur le composant public.
        const repeated = atom ? inFigma.filter((prop) => !prop.figma?.atom).map(nameInFigma) : []
        expect([...byName.keys()].filter((name) => !repeated.includes(name)).sort()).toEqual(
          expected.map(nameInFigma).sort(),
        )
      })

      it(`${label} : mêmes types, valeurs et défauts`, () => {
        for (const prop of expected) {
          const figma = byName.get(prop.figma?.name ?? prop.name)
          expect(figma?.type, `${prop.name} type`).toBe(figmaType(prop))
          if (prop.type === "enum") {
            // L'ordre d'affichage des valeurs se règle à la main dans Figma : on compare les ensembles.
            expect([...(figma?.values ?? [])].sort(), `${prop.name} valeurs`).toEqual(
              // Un état que Figma ne dessine pas encore se déclare (`figma.values`).
              [...(prop.figma?.values ?? prop.values ?? [])].sort(),
            )
            expect(figma?.default, `${prop.name} défaut`).toBe(prop.figma?.default ?? prop.default)
          } else if (prop.type === "boolean" && prop.default !== undefined) {
            // Un booléen porté par une prop VARIANT se lit « true » / « false » dans Figma.
            expect(String(figma?.default), `${prop.name} défaut`).toBe(
              String(prop.figma?.default ?? prop.default),
            )
          }
        }
      })

      it(`${label} : nombre de variantes`, () => {
        // Chaque prop de variante multiplie le nombre de variantes : un enum par son nombre de
        // valeurs, un booléen porté par une prop VARIANT par deux. Les couples intent / variant
        // suivent les combinaisons du contrat. Un set incomplet déclare son nombre (`variants`).
        const names = expected.map((prop) => prop.name)
        const paired = names.includes("intent") && names.includes("variant")
        const free = expected
          .filter((prop) => figmaType(prop) === "VARIANT")
          .filter((prop) => !(paired && ["intent", "variant"].includes(prop.name)))
          .reduce(
            (count, prop) =>
              count * (prop.type === "enum" ? (prop.figma?.values ?? prop.values!).length : 2),
            1,
          )
        let pairs = 1
        if (paired) {
          const values = (name: string) => expected.find((prop) => prop.name === name)!.values!
          const allowed = values("intent")
            .flatMap((intent) => values("variant").map((variant) => ({ intent, variant })))
            .filter((combo) => isAllowed(contract.combinations, combo))
          pairs = allowed.length
          if (!atom)
            expect(snapshot.combinations).toEqual(
              allowed.map((combo) => `${combo.intent}/${combo.variant}`).sort(),
            )
        }
        expect(read?.variants).toBe(declared.variants ?? pairs * free)
      })
    }
  }
})
