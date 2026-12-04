// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h, nextTick } from "vue"
import Accordion from "./Accordion.vue"

enableAutoUnmount(afterEach)
const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })
const mountAccordion = (props: Record<string, unknown> = {}) =>
  mount(Accordion, {
    props: { label: "Conditions de garantie", ...props },
    slots: { default: () => h("p", "Deux ans, pièces et main-d'œuvre.") },
    attachTo: document.body,
  })

describe("Accordion", () => {
  it("replié par défaut : un bouton aria-expanded=false, contenu inerte", () => {
    const accordion = mountAccordion()
    expect(accordion.classes()).toEqual([
      "rt-accordion",
      "rt-accordion--outlined",
      "rt-accordion--sm",
    ])
    const header = accordion.get("button")
    expect(header.attributes("aria-expanded")).toBe("false")
    expect(header.text()).toBe("Conditions de garantie")
    expect(accordion.get(".rt-accordion__panel").attributes("inert")).toBeDefined()
    expect(accordion.get(".rt-accordion__panel").classes()).not.toContain(
      "rt-accordion__panel--open",
    )
  })

  it("déplié : le contenu est rendu et relié à l'en-tête", async () => {
    const accordion = mountAccordion({ expanded: true })
    await nextTick()
    const header = accordion.get("button")
    expect(header.attributes("aria-expanded")).toBe("true")
    expect(accordion.get(".rt-accordion__body").text()).toBe("Deux ans, pièces et main-d'œuvre.")
    expect(document.getElementById(header.attributes("aria-controls")!)).not.toBeNull()
    expect(accordion.get(".rt-accordion__panel").attributes("inert")).toBeUndefined()
    expect(accordion.get(".rt-accordion__panel").classes()).toContain("rt-accordion__panel--open")
  })

  it("émet update:expanded au clic", async () => {
    const accordion = mountAccordion()
    await accordion.get("button").trigger("click")
    expect(accordion.emitted("update:expanded")).toEqual([[true]])
  })

  it("applique variant, size et tintedBody", () => {
    const accordion = mountAccordion({ variant: "ghost", size: "lg", tintedBody: true })
    expect(accordion.classes()).toEqual([
      "rt-accordion",
      "rt-accordion--ghost",
      "rt-accordion--lg",
      "rt-accordion--tinted",
    ])
  })

  it("rend la description, l'icône décorative et le filet quand ils sont demandés", async () => {
    const accordion = mountAccordion({
      description: "Valable en centre Norauto",
      leadingIcon: Icon,
      showDivider: true,
      expanded: true,
    })
    await nextTick()
    expect(accordion.get(".rt-accordion__description").text()).toBe("Valable en centre Norauto")
    expect(accordion.get(".rt-accordion__icon").attributes("aria-hidden")).toBe("true")
    expect(accordion.find(".rt-accordion__divider").exists()).toBe(true)
  })

  it("n'a aucune violation axe, replié comme déplié", async () => {
    for (const expanded of [false, true]) {
      const accordion = mountAccordion({ expanded })
      await nextTick()
      const results = await axe.run(accordion.element, { rules: { region: { enabled: false } } })
      expect(results.violations).toEqual([])
      accordion.unmount()
    }
  })

  describe("clavier", () => {
    // L'accordéon est piloté par sa prop : le parent renvoie la valeur émise, comme un v-model.
    const mountControlled = () => {
      const accordion = mountAccordion({
        "onUpdate:expanded": (value: boolean) => void accordion.setProps({ expanded: value }),
      })
      return accordion
    }

    it("Tab : donne le focus à l'en-tête", async () => {
      const user = userEvent.setup()
      const accordion = mountAccordion()
      expect(document.activeElement).toBe(document.body)
      await user.tab()
      expect(document.activeElement).toBe(accordion.get(".rt-accordion__header").element)
    })

    it("Tab : le contenu replié est inerte, déplié il porte l'attribut qui le rend atteignable", async () => {
      const user = userEvent.setup()
      const accordion = mountControlled()
      const panel = accordion.get(".rt-accordion__panel")
      expect(panel.attributes("inert")).toBeDefined()
      await user.tab()
      await user.keyboard("{Enter}")
      expect(panel.attributes("inert")).toBeUndefined()
    })

    it("Entrée : déplie puis replie le contenu", async () => {
      const user = userEvent.setup()
      const accordion = mountControlled()
      const header = accordion.get(".rt-accordion__header")
      await user.tab()
      await user.keyboard("{Enter}")
      expect(accordion.emitted("update:expanded")).toEqual([[true]])
      expect(header.attributes("aria-expanded")).toBe("true")
      expect(accordion.get(".rt-accordion__panel").classes()).toContain("rt-accordion__panel--open")
      await user.keyboard("{Enter}")
      expect(accordion.emitted("update:expanded")).toEqual([[true], [false]])
      expect(header.attributes("aria-expanded")).toBe("false")
      expect(document.activeElement).toBe(header.element)
    })

    it("Espace : déplie puis replie le contenu", async () => {
      const user = userEvent.setup()
      const accordion = mountControlled()
      const header = accordion.get(".rt-accordion__header")
      await user.tab()
      await user.keyboard(" ")
      expect(accordion.emitted("update:expanded")).toEqual([[true]])
      expect(header.attributes("aria-expanded")).toBe("true")
      await user.keyboard(" ")
      expect(accordion.emitted("update:expanded")).toEqual([[true], [false]])
      expect(header.attributes("aria-expanded")).toBe("false")
      expect(document.activeElement).toBe(header.element)
    })
  })
})
