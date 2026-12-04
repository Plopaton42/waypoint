import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { checkContract, loadTokens } from "./check.mjs"

const tokens = loadTokens(resolve(import.meta.dirname, "../../tokens"))

const valid = () => ({
  name: "sample-button",
  title: "SampleButton",
  status: "draft",
  category: "action",
  summary: "Déclenche une action dans la page.",
  props: [
    {
      name: "intent",
      category: "intent",
      type: "enum",
      values: ["default", "destructive"],
      default: "default",
      platform: "both",
      description: "Coloration sémantique.",
    },
    {
      name: "variant",
      category: "variant",
      type: "enum",
      values: ["primary", "secondary"],
      default: "primary",
      platform: "both",
      description: "Identité visuelle.",
    },
    {
      name: "size",
      category: "size",
      type: "enum",
      values: ["sm", "md", "lg"],
      default: "md",
      platform: "both",
      description: "Taille.",
    },
    {
      name: "state",
      category: "state",
      type: "enum",
      values: ["default", "hover", "focus", "active", "disabled"],
      default: "default",
      platform: "figma",
      description: "Prévisualisation des états.",
    },
    {
      name: "disabled",
      category: "modifier",
      type: "boolean",
      default: false,
      platform: "vue",
      description: "Désactive l'action.",
    },
    {
      name: "label",
      category: "content",
      type: "string",
      platform: "both",
      description: "Libellé de l'action.",
    },
  ],
  combinations: [{ when: { intent: "destructive" }, allow: { variant: ["primary"] } }],
  tokens: ["--rt-color-action-primary-surface"],
  a11y: {
    element: "button",
    keyboard: [{ keys: "Entrée, Espace", action: "Déclenche l'action." }],
    rules: ["Le focus est visible avec un contraste d'au moins 3:1."],
  },
  motion: [
    {
      trigger: "hover",
      property: "background-color",
      duration: "--rt-motion-duration-150",
      easing: "--rt-motion-easing-standard",
    },
  ],
})

const check = (edit: (contract: ReturnType<typeof valid>) => void, folder = "sample-button") => {
  const contract = valid()
  edit(contract)
  return checkContract(contract, folder, tokens)
}
const prop = (contract: ReturnType<typeof valid>, name: string) =>
  contract.props.find((p) => p.name === name) as Record<string, unknown>

describe("contrat de composant", () => {
  it("accepte un contrat conforme", () => {
    expect(check(() => {})).toEqual([])
  })

  it("refuse un contrat hors schéma", () => {
    expect(check((c) => void ((c as Record<string, unknown>).a11y = undefined))[0]).toMatch(
      /schéma/,
    )
    expect(check((c) => void ((c as Record<string, unknown>).inconnu = 1))[0]).toMatch(/schéma/)
  })

  it("lie le nom au dossier et le titre au nom", () => {
    expect(check(() => {}, "autre")).toEqual([
      "name « sample-button » différent du dossier « autre »",
    ])
    expect(check((c) => void (c.title = "Button"))).toEqual(["title doit être « SampleButton »"])
  })

  it("impose l'ordre canonique des props", () => {
    expect(check((c) => void c.props.reverse()).join()).toMatch(/ordre canonique/)
  })

  it("refuse les noms de props interdits", () => {
    expect(check((c) => void (prop(c, "disabled").name = "isDisabled")).join()).toMatch(/préfixe/)
    expect(check((c) => void (prop(c, "disabled").name = "color")).join()).toMatch(/interdit/)
    expect(check((c) => void (prop(c, "variant").name = "kind")).join()).toMatch(/s'appelle/)
  })

  it("contrôle intent, size et state", () => {
    expect(
      check((c) => void (prop(c, "intent").values = ["default", "danger", "destructive"])).join(),
    ).toMatch(/une seule famille/)
    expect(check((c) => void (prop(c, "size").values = ["lg", "sm"])).join()).toMatch(/croissant/)
    expect(check((c) => void (prop(c, "state").platform = "both")).join()).toMatch(
      /valeurs permises/,
    )
  })

  it("refuse un défaut absent des valeurs", () => {
    expect(check((c) => void (prop(c, "size").default = "xl")).join()).toMatch(/absent des valeurs/)
  })

  it("n'autorise que les props Figma-only prévues", () => {
    expect(check((c) => void (prop(c, "disabled").platform = "figma")).join()).toMatch(
      /Figma-only non autorisée/,
    )
  })

  it("vérifie les combinaisons", () => {
    expect(check((c) => void (c.combinations[0]!.allow.variant = ["ghost"])).join()).toMatch(
      /valeur inconnue/,
    )
  })

  it("refuse un token inexistant ou une primitive", () => {
    expect(check((c) => void (c.tokens = ["--rt-color-inconnu"]))).toEqual([
      "token --rt-color-inconnu : inexistant",
    ])
    expect(check((c) => void (c.tokens = ["--rt-color-blue-700"])).join()).toMatch(/primitive/)
    expect(check((c) => void (c.motion[0]!.duration = "--rt-motion-duration-999")).join()).toMatch(
      /inexistant/,
    )
  })

  it("exige une prop de nommage sur un composant piloté au clavier", () => {
    expect(
      check((contract) => {
        contract.props = contract.props.filter((prop) => prop.name !== "label")
      }),
    ).toEqual([
      "a11y : composant interactif sans prop `label`, `ariaLabel` ni `title` pour le nommer",
    ])
  })
})
