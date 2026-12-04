// @vitest-environment jsdom
import { mount } from "@vue/test-utils"
import axe from "axe-core"
import { describe, expect, it } from "vitest"
import { h } from "vue"
import Tag from "./Tag.vue"

const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })

describe("Tag", () => {
  it("rend un span non interactif avec les classes par défaut", () => {
    const tag = mount(Tag, { props: { label: "Nouveau" } })
    expect(tag.element.tagName).toBe("SPAN")
    expect(tag.classes()).toEqual(["rt-tag", "rt-tag--default", "rt-tag--soft", "rt-tag--xs"])
    expect(tag.text()).toBe("Nouveau")
    expect(tag.attributes("tabindex")).toBeUndefined()
  })

  it("applique intent, variant et size", () => {
    const tag = mount(Tag, {
      props: { label: "En retard", intent: "danger", variant: "solid", size: "md" },
    })
    expect(tag.classes()).toEqual(["rt-tag", "rt-tag--danger", "rt-tag--solid", "rt-tag--md"])
  })

  it("rend l'icône de début, décorative", () => {
    const tag = mount(Tag, { props: { label: "Validé", leadingIcon: Icon } })
    const icon = tag.get("svg")
    expect(icon.classes()).toContain("rt-tag__icon")
    expect(icon.attributes("aria-hidden")).toBe("true")
    expect(
      mount(Tag, { props: { label: "Validé" } })
        .find("svg")
        .exists(),
    ).toBe(false)
  })

  it("n'a aucune violation axe", async () => {
    const tag = mount(Tag, {
      props: { label: "Validé", intent: "success" },
      attachTo: document.body,
    })
    const results = await axe.run(tag.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
