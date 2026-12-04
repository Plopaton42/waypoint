import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { checkDocs } from "./check.mjs"
import { resolveChooser } from "./docs.mjs"

const dir = resolve(import.meta.dirname, "../../components/button")
const contract = JSON.parse(readFileSync(resolve(dir, "button.contract.json"), "utf8"))
const docs = () => JSON.parse(readFileSync(resolve(dir, "button.docs.json"), "utf8"))

describe("documentation structurée", () => {
  it("accepte la documentation du Button", () => {
    expect(checkDocs(docs(), contract)).toEqual([])
  })

  it("résout le guide de choix et applique le repli quand la combinaison n'existe pas", () => {
    const { steps } = docs().chooser
    expect(
      resolveChooser(steps, ["primary", "standard", "fields"], contract.combinations).props,
    ).toEqual({ variant: "primary", size: "md" })
    const result = resolveChooser(steps, ["quiet", "destructive", "dense"], contract.combinations)
    expect(result.props).toEqual({ variant: "secondary", intent: "destructive", size: "sm" })
    expect(result.why.at(-1)).toMatch(/ramenée à « secondary »/)
    expect(
      resolveChooser(steps, ["quiet", "visual", "fields"], contract.combinations),
    ).toMatchObject({
      props: { variant: "inverted" },
    })
  })

  it("refuse une prop inconnue, une valeur inconnue et une combinaison absente", () => {
    const unknownProp = docs()
    unknownProp.doDont[0].do.examples[0].couleur = "rouge"
    expect(checkDocs(unknownProp, contract).join()).toMatch(/absente du contrat/)

    const unknownValue = docs()
    unknownValue.doDont[0].do.examples[0].variant = "solid"
    expect(checkDocs(unknownValue, contract).join()).toMatch(/n'est pas une valeur de variant/)

    const noFallback = docs()
    delete noFallback.chooser.steps[1].options[1].fallback
    expect(checkDocs(noFallback, contract).join()).toMatch(/guide de choix .* combinaison absente/)
  })

  it("refuse un composant « à la place » introuvable ou une prop hors de son contrat", () => {
    const usage = "## Quand ne pas l'utiliser\n"
    const figure = (instead: object) => ({
      ...docs(),
      usage: [{ section: "Quand ne pas l'utiliser", instead: [instead] }],
    })
    const others = new Map([["tag", { props: [{ name: "label" }] }]])
    expect(
      checkDocs(figure({ component: "tag", label: "Un statut" }), contract, usage, others),
    ).toEqual([])
    expect(
      checkDocs(figure({ component: "chip", label: "Un filtre" }), contract, usage, others).join(),
    ).toMatch(/composant « chip » introuvable/)
    expect(
      checkDocs(
        figure({ component: "tag", label: "Un statut", props: { couleur: "rouge" } }),
        contract,
        usage,
        others,
      ).join(),
    ).toMatch(/prop « couleur » absente du contrat de tag/)
  })
})
