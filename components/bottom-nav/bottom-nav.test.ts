// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h } from "vue"
import BottomNav from "./BottomNav.vue"

enableAutoUnmount(afterEach)
const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })
const items = [
  { value: "accueil", label: "Accueil", icon: Icon },
  { value: "agenda", label: "Agenda", icon: Icon, badge: 3 },
  { value: "aide", label: "Aide", icon: Icon, href: "/aide" },
  { value: "profil", label: "Profil", icon: Icon, disabled: true },
]
const mountNav = (props: Record<string, unknown> = {}) =>
  mount(BottomNav, { props: { items, modelValue: "accueil", ...props }, attachTo: document.body })

describe("BottomNav", () => {
  it("rend un nav nommé et une destination par élément", () => {
    const nav = mountNav()
    expect(nav.element.tagName).toBe("NAV")
    expect(nav.attributes("aria-label")).toBe("Navigation principale")
    expect(nav.findAll(".rt-bottom-nav__item")).toHaveLength(4)
    expect(nav.findAll(".rt-bottom-nav__label").map((node) => node.text())).toEqual([
      "Accueil",
      "Agenda",
      "Aide",
      "Profil",
    ])
  })

  it("un seul repère suit la destination active, et se cache quand aucune ne l'est", async () => {
    const nav = mountNav({ modelValue: "agenda" })
    const indicator = nav.find(".rt-bottom-nav__indicator")
    expect(nav.findAll(".rt-bottom-nav__indicator")).toHaveLength(1)
    expect(indicator.attributes("aria-hidden")).toBe("true")
    expect((nav.element as HTMLElement).style.getPropertyValue("--_index")).toBe("1")
    expect((nav.element as HTMLElement).style.getPropertyValue("--_count")).toBe("4")
    expect(indicator.attributes("data-state")).toBe("visible")
    await nav.setProps({ modelValue: "ailleurs" })
    expect(indicator.attributes("data-state")).toBe("hidden")
  })

  it("floating pose la classe de la barre flottante", () => {
    expect(mountNav({ floating: true }).classes()).toContain("rt-bottom-nav--floating")
    expect(mountNav().classes()).not.toContain("rt-bottom-nav--floating")
  })

  it("marque la destination active avec aria-current", () => {
    const nav = mountNav({ modelValue: "agenda" })
    const current = nav.findAll('[aria-current="page"]')
    expect(current).toHaveLength(1)
    expect(current[0]!.text()).toContain("Agenda")
    expect(current[0]!.attributes("data-state")).toBe("active")
  })

  it("émet la value au clic, sauf sur une destination indisponible", async () => {
    const nav = mountNav()
    await nav.findAll(".rt-bottom-nav__item")[1]!.trigger("click")
    expect(nav.emitted("update:modelValue")).toEqual([["agenda"]])
    await nav.findAll(".rt-bottom-nav__item")[3]!.trigger("click")
    expect(nav.emitted("update:modelValue")).toHaveLength(1)
    expect(nav.findAll(".rt-bottom-nav__item")[3]!.attributes("disabled")).toBeDefined()
  })

  it("une destination avec une adresse est un lien", () => {
    const link = mountNav().findAll(".rt-bottom-nav__item")[2]!
    expect(link.element.tagName).toBe("A")
    expect(link.attributes("href")).toBe("/aide")
  })

  it("rend le compteur de la destination", () => {
    expect(mountNav().find(".rt-bottom-nav__badge").text()).toBe("3")
  })

  it("sans libellé visible, la destination garde son nom accessible", () => {
    const nav = mountNav({ showLabel: false })
    expect(nav.classes()).toContain("rt-bottom-nav--icons")
    expect(nav.find(".rt-bottom-nav__label").exists()).toBe(false)
    expect(nav.findAll(".rt-bottom-nav__item")[0]!.attributes("aria-label")).toBe("Accueil")
  })

  it("n'a aucune violation axe", async () => {
    const nav = mountNav({ modelValue: "agenda" })
    const results = await axe.run(nav.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
