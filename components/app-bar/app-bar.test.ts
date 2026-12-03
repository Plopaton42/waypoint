// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h } from "vue"
import AppBar from "./AppBar.vue"

enableAutoUnmount(afterEach)
const Logo = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })

describe("AppBar", () => {
  it("rend un header avec le titre, sans retour par défaut", () => {
    const bar = mount(AppBar, { props: { title: "Agenda" } })
    expect(bar.element.tagName).toBe("HEADER")
    expect(bar.classes()).toEqual(["rt-app-bar"])
    expect(bar.find(".rt-app-bar__title").text()).toBe("Agenda")
    expect(bar.find("button").exists()).toBe(false)
  })

  it("le retour est un bouton nommé qui émet back", async () => {
    const bar = mount(AppBar, {
      props: { title: "Rendez-vous", showBack: true, backLabel: "Retour à l'agenda" },
    })
    const back = bar.get("button")
    expect(back.attributes("aria-label")).toBe("Retour à l'agenda")
    await back.trigger("click")
    expect(bar.emitted("back")).toHaveLength(1)
  })

  it("le logo s'affiche sans retour, et le retour prend sa place", async () => {
    const bar = mount(AppBar, { props: { title: "Mon espace", logo: Logo } })
    expect(bar.find(".rt-app-bar__logo").attributes("aria-hidden")).toBe("true")
    await bar.setProps({ showBack: true })
    expect(bar.find(".rt-app-bar__logo").exists()).toBe(false)
  })

  it("heading fait du titre le h1 de l'écran", async () => {
    const bar = mount(AppBar, { props: { title: "Agenda" } })
    expect(bar.find("h1").exists()).toBe(false)
    await bar.setProps({ heading: true })
    expect(bar.get("h1").text()).toBe("Agenda")
  })

  it("applique bordered et rend les actions", () => {
    const bar = mount(AppBar, {
      props: { title: "Agenda", bordered: true },
      slots: { actions: '<button type="button" aria-label="Rechercher">R</button>' },
    })
    expect(bar.classes()).toContain("rt-app-bar--bordered")
    expect(bar.find(".rt-app-bar__actions button").attributes("aria-label")).toBe("Rechercher")
  })

  it("n'a aucune violation axe", async () => {
    const bar = mount(AppBar, {
      props: { title: "Rendez-vous", showBack: true, heading: true },
      attachTo: document.body,
    })
    const results = await axe.run(bar.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
