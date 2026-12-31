// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Breadcrumb from "./Breadcrumb.vue"

enableAutoUnmount(afterEach)

const items = [
  { label: "Accueil", href: "/" },
  { label: "Pneus", href: "/pneus" },
  { label: "205/55 R16" },
]

describe("Breadcrumb", () => {
  it("relie les pages parentes et marque la page affichée", () => {
    const wrapper = mount(Breadcrumb, { props: { items } })
    expect(wrapper.attributes("aria-label")).toBe("Fil d'Ariane")
    expect(wrapper.findAll("a").map((link) => link.attributes("href"))).toEqual(["/", "/pneus"])
    expect(wrapper.get("[aria-current=page]").text()).toBe("205/55 R16")
  })

  it("ne fait jamais un lien de la dernière page", () => {
    const wrapper = mount(Breadcrumb, { props: { items: [{ label: "Accueil", href: "/" }] } })
    expect(wrapper.find("a").exists()).toBe(false)
  })

  it("met chaque page parente dans le parcours au clavier, pas la page affichée", () => {
    const wrapper = mount(Breadcrumb, { props: { items }, attachTo: document.body })
    for (const link of wrapper.findAll("a")) {
      ;(link.element as HTMLElement).focus()
      expect(document.activeElement).toBe(link.element)
    }
    expect(wrapper.get("[aria-current=page]").attributes("tabindex")).toBeUndefined()
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(Breadcrumb, { props: { items }, attachTo: document.body })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
