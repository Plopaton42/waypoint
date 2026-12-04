// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Badge from "./Badge.vue"

enableAutoUnmount(afterEach)

describe("Badge", () => {
  it("affiche le nombre, neutre, soft et md par défaut", () => {
    const badge = mount(Badge, { props: { count: 4 } })
    expect(badge.text()).toBe("4")
    expect(badge.classes()).toEqual(
      expect.arrayContaining(["rt-badge", "rt-badge--default", "rt-badge--soft", "rt-badge--md"]),
    )
    expect(badge.attributes("role")).toBeUndefined()
  })

  it("porte l'intent special", () => {
    const wrapper = mount(Badge, { props: { count: 3, intent: "special" } })
    expect(wrapper.classes()).toContain("rt-badge--special")
  })

  it("applique intent, variant et size", () => {
    const badge = mount(Badge, {
      props: { count: 2, intent: "danger", variant: "solid", size: "xl" },
    })
    expect(badge.classes()).toEqual(
      expect.arrayContaining(["rt-badge--danger", "rt-badge--solid", "rt-badge--xl"]),
    )
  })

  it("plafonne l'affichage au-delà de max", () => {
    expect(mount(Badge, { props: { count: 99 } }).text()).toBe("99")
    expect(mount(Badge, { props: { count: 128 } }).text()).toBe("99+")
    expect(mount(Badge, { props: { count: 12, max: 9 } }).text()).toBe("9+")
  })

  it("se nomme avec ariaLabel", () => {
    const badge = mount(Badge, { props: { count: 4, ariaLabel: "4 bons à affecter" } })
    expect(badge.attributes("role")).toBe("img")
    expect(badge.attributes("aria-label")).toBe("4 bons à affecter")
  })

  it("n'a pas de violation axe", async () => {
    const badge = mount(Badge, {
      props: { count: 4, intent: "info", ariaLabel: "4 bons à affecter" },
      attachTo: document.body,
    })
    const results = await axe.run(badge.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
