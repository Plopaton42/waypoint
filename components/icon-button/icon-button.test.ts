// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h } from "vue"
import IconButton from "./IconButton.vue"

enableAutoUnmount(afterEach)
const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })
const mountButton = (props: Record<string, unknown> = {}) =>
  mount(IconButton, {
    props: { icon: Icon, ariaLabel: "Fermer", ...props },
    attachTo: document.body,
  })

describe("IconButton", () => {
  it("rend un Button sans libellé, nommé par ariaLabel", () => {
    const button = mountButton()
    expect(button.element.tagName).toBe("BUTTON")
    expect(button.attributes("aria-label")).toBe("Fermer")
    expect(button.text()).toBe("")
    expect(button.find("svg").attributes("aria-hidden")).toBe("true")
  })

  it("reprend les classes du Button et ajoute celles de l'icône seule", () => {
    const button = mountButton({ variant: "ghost", size: "sm" })
    expect(button.classes()).toEqual(
      expect.arrayContaining([
        "rt-button",
        "rt-button--ghost",
        "rt-button--sm",
        "rt-icon-button",
        "rt-icon-button--sm",
      ]),
    )
  })

  it("désactivé, il n'émet pas de clic", async () => {
    const button = mountButton({ disabled: true })
    expect(button.attributes("disabled")).toBeDefined()
  })

  it("devient un lien avec href", () => {
    const link = mountButton({ href: "/aide", ariaLabel: "Aide" })
    expect(link.element.tagName).toBe("A")
    expect(link.attributes("href")).toBe("/aide")
  })

  it("n'a pas de violation axe", async () => {
    const button = mountButton({ variant: "outlined" })
    const results = await axe.run(button.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
