// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import PageHeader from "./PageHeader.vue"

enableAutoUnmount(afterEach)

describe("PageHeader", () => {
  it("rend le titre en h1 avec les classes par défaut", () => {
    const header = mount(PageHeader, { props: { title: "Bonjour, Camille" } })
    expect(header.classes()).toEqual(["rt-page-header", "rt-page-header--md"])
    expect(header.get("h1").text()).toBe("Bonjour, Camille")
    expect(header.find(".rt-page-header__subtitle").exists()).toBe(false)
    expect(header.find(".rt-page-header__actions").exists()).toBe(false)
  })

  it("rend le surtitre et le sous-titre quand ils sont donnés", () => {
    const header = mount(PageHeader, {
      props: { title: "Lieu", subtitle: "Jeudi 10 décembre", overline: "Étape 2 sur 4" },
    })
    expect(header.get(".rt-page-header__overline").text()).toBe("Étape 2 sur 4")
    expect(header.get(".rt-page-header__subtitle").text()).toBe("Jeudi 10 décembre")
  })

  it("applique size, bordered et level", () => {
    const header = mount(PageHeader, {
      props: { title: "Factures", size: "lg", bordered: true, level: 2 },
    })
    expect(header.classes()).toContain("rt-page-header--lg")
    expect(header.classes()).toContain("rt-page-header--bordered")
    expect(header.find("h1").exists()).toBe(false)
    expect(header.get("h2").text()).toBe("Factures")
  })

  it("rend les actions dans leur emplacement", () => {
    const header = mount(PageHeader, {
      props: { title: "Factures" },
      slots: { actions: '<button type="button">Exporter</button>' },
    })
    expect(header.get(".rt-page-header__actions button").text()).toBe("Exporter")
  })

  it("n'a aucune violation axe", async () => {
    const header = mount(PageHeader, {
      props: { title: "Bonjour, Camille", subtitle: "Votre programme.", overline: "Mon espace" },
      attachTo: document.body,
    })
    const results = await axe.run(header.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
