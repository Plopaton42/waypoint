// @vitest-environment jsdom
import { mount } from "@vue/test-utils"
import axe from "axe-core"
import { describe, expect, it } from "vitest"
import { h } from "vue"
import Button from "./Button.vue"

// Comme une icône Lucide : un composant fonctionnel qui reporte ses attributs sur le <svg>.
const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })

describe("Button", () => {
  it("rend un bouton natif avec les classes par défaut", () => {
    const button = mount(Button, { props: { label: "Enregistrer" } })
    expect(button.element.tagName).toBe("BUTTON")
    expect(button.attributes("type")).toBe("button")
    expect(button.classes()).toEqual([
      "rt-button",
      "rt-button--default",
      "rt-button--primary",
      "rt-button--md",
    ])
    expect(button.text()).toBe("Enregistrer")
  })

  it("applique intent, variant et size", () => {
    const button = mount(Button, {
      props: { label: "Supprimer", intent: "destructive", variant: "secondary", size: "lg" },
    })
    expect(button.classes()).toContain("rt-button--destructive")
    expect(button.classes()).toContain("rt-button--secondary")
    expect(button.classes()).toContain("rt-button--lg")
  })

  it("désactive nativement et n'émet plus de clic", async () => {
    let clicks = 0
    const button = mount(Button, {
      props: { label: "Enregistrer", disabled: true },
      attrs: { onClick: () => clicks++ },
    })
    expect(button.attributes("disabled")).toBeDefined()
    await button.trigger("click")
    expect(clicks).toBe(0)
  })

  it("transmet le clic et le type submit", async () => {
    let clicks = 0
    const button = mount(Button, {
      props: { label: "Envoyer", type: "submit" },
      attrs: { onClick: () => clicks++ },
    })
    await button.trigger("click")
    expect(clicks).toBe(1)
    expect(button.attributes("type")).toBe("submit")
  })

  it("rend un lien quand href est fourni, sans type ni disabled", () => {
    const link = mount(Button, { props: { label: "Voir l'offre", href: "/offre" } })
    expect(link.element.tagName).toBe("A")
    expect(link.attributes("href")).toBe("/offre")
    expect(link.attributes("type")).toBeUndefined()
  })

  it("rend un bouton désactivé quand href et disabled sont fournis", () => {
    const button = mount(Button, { props: { label: "Voir", href: "/offre", disabled: true } })
    expect(button.element.tagName).toBe("BUTTON")
    expect(button.attributes("href")).toBeUndefined()
  })

  it("place les icônes de part et d'autre du libellé et les masque aux lecteurs d'écran", () => {
    const button = mount(Button, {
      props: { label: "Suivant", leadingIcon: Icon, trailingIcon: Icon },
    })
    const children = [...button.element.children]
    expect(children.map((child) => child.tagName.toLowerCase())).toEqual(["svg", "span", "svg"])
    for (const icon of button.findAll(".rt-button__icon"))
      expect(icon.attributes("aria-hidden")).toBe("true")
  })

  it("expose ariaLabel comme nom accessible", () => {
    const button = mount(Button, { props: { label: "Ajouter", ariaLabel: "Ajouter un véhicule" } })
    expect(button.attributes("aria-label")).toBe("Ajouter un véhicule")
  })

  it("ne présente aucune violation axe, en bouton comme en lien", async () => {
    for (const props of [
      { label: "Enregistrer" },
      { label: "Enregistrer", disabled: true },
      { label: "Voir l'offre", href: "/offre", leadingIcon: Icon },
    ]) {
      const wrapper = mount(Button, { props, attachTo: document.body })
      const results = await axe.run(wrapper.element, {
        rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
      })
      expect(results.violations.map((violation) => violation.id)).toEqual([])
      wrapper.unmount()
    }
  })
})
