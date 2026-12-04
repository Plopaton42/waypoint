// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h } from "vue"
import Button from "./Button.vue"

enableAutoUnmount(afterEach)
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

  it("en iconOnly, ne montre que l'icône et garde le libellé comme nom accessible", () => {
    const button = mount(Button, {
      props: { label: "Fermer", iconOnly: true, leadingIcon: Icon, variant: "ghost", size: "sm" },
    })
    expect(button.classes()).toContain("rt-button--icon-only")
    expect(button.text()).toBe("")
    expect(button.attributes("aria-label")).toBe("Fermer")
    expect(button.findAll("svg")).toHaveLength(1)
    expect(button.find("svg").attributes("aria-hidden")).toBe("true")
  })

  it("en iconOnly sans icône, garde le libellé visible", () => {
    const button = mount(Button, { props: { label: "Fermer", iconOnly: true } })
    expect(button.classes()).not.toContain("rt-button--icon-only")
    expect(button.text()).toBe("Fermer")
    expect(button.attributes("aria-label")).toBeUndefined()
  })

  it("en iconOnly, n'a pas de violation axe", async () => {
    const button = mount(Button, {
      props: { label: "Fermer", iconOnly: true, leadingIcon: Icon },
      attachTo: document.body,
    })
    const results = await axe.run(button.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
    button.unmount()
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

  describe("clavier", () => {
    // Le clic est compté sur l'élément rendu ; un lien ne navigue pas dans jsdom, on retient le clic.
    const mountCounted = (props: Record<string, unknown>) => {
      const clicks: Event[] = []
      const wrapper = mount(Button, {
        props: { label: "Enregistrer", ...props },
        attrs: {
          onClick: (event: Event) => {
            clicks.push(event)
            if ((event.currentTarget as HTMLElement).tagName === "A") event.preventDefault()
          },
        },
        attachTo: document.body,
      })
      return { wrapper, clicks }
    }

    it("Tab : donne le focus au bouton", async () => {
      const user = userEvent.setup()
      const { wrapper } = mountCounted({})
      await user.tab()
      expect(document.activeElement).toBe(wrapper.element)
    })

    it("Tab : donne le focus au lien quand href est fourni", async () => {
      const user = userEvent.setup()
      const { wrapper } = mountCounted({ href: "/offre" })
      await user.tab()
      expect(document.activeElement).toBe(wrapper.element)
      expect(wrapper.element.tagName).toBe("A")
    })

    it("Tab : un bouton désactivé sort de l'ordre de tabulation", async () => {
      const user = userEvent.setup()
      const { wrapper } = mountCounted({ disabled: true })
      await user.tab()
      expect(document.activeElement).not.toBe(wrapper.element)
    })

    it("Entrée : déclenche l'action du bouton", async () => {
      const user = userEvent.setup()
      const { clicks } = mountCounted({})
      await user.tab()
      await user.keyboard("{Enter}")
      expect(clicks).toHaveLength(1)
    })

    it("Entrée : suit le lien", async () => {
      const user = userEvent.setup()
      const { wrapper, clicks } = mountCounted({ href: "/offre" })
      await user.tab()
      await user.keyboard("{Enter}")
      // Le clic d'activation part bien du lien, avec sa destination.
      expect(clicks).toHaveLength(1)
      expect((clicks[0]?.currentTarget ?? wrapper.element) as HTMLElement).toBe(wrapper.element)
      expect(wrapper.attributes("href")).toBe("/offre")
    })

    it("Espace : déclenche l'action du bouton natif", async () => {
      const user = userEvent.setup()
      const { clicks } = mountCounted({})
      await user.tab()
      await user.keyboard(" ")
      expect(clicks).toHaveLength(1)
    })

    it("Espace : ne déclenche rien sur un lien", async () => {
      const user = userEvent.setup()
      const { clicks } = mountCounted({ href: "/offre" })
      await user.tab()
      await user.keyboard(" ")
      expect(clicks).toHaveLength(0)
    })
  })
})
