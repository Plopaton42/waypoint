// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Card from "./Card.vue"

enableAutoUnmount(afterEach)

describe("Card", () => {
  it("rend le titre au niveau demandé, et rien de vide", () => {
    const wrapper = mount(Card, { props: { title: "Vidange", level: 3 } })
    expect(wrapper.get("h3").text()).toBe("Vidange")
    for (const part of ["subtitle", "icon", "actions", "body", "footer"])
      expect(wrapper.find(`.rt-card__${part}`).exists()).toBe(false)
  })

  it("applique size, bordered et showDivider", () => {
    const wrapper = mount(Card, {
      props: { title: "Vidange", size: "xl", bordered: true, showDivider: true },
    })
    expect(wrapper.classes()).toEqual([
      "rt-card",
      "rt-card--xl",
      "rt-card--bordered",
      "rt-card--divided",
    ])
  })

  it("rend une carte sans titre", () => {
    const wrapper = mount(Card, { slots: { default: "Contenu" } })
    expect(wrapper.find(".rt-card__header").exists()).toBe(false)
    expect(wrapper.get(".rt-card__body").text()).toBe("Contenu")
  })

  it("Tab : une carte cliquable est un seul lien, nommé par son titre", async () => {
    const user = userEvent.setup()
    const wrapper = mount(Card, {
      props: { title: "Vidange", subtitle: "Demain", href: "#rdv" },
      attachTo: document.body,
    })
    expect(wrapper.findAll("a")).toHaveLength(1)
    await user.tab()
    expect(document.activeElement?.textContent).toBe("Vidange")
    expect(document.activeElement?.getAttribute("href")).toBe("#rdv")
  })

  it("Entrée : ouvre le lien", async () => {
    const user = userEvent.setup()
    const wrapper = mount(Card, {
      props: { title: "Vidange", href: "#rdv" },
      attachTo: document.body,
    })
    let opened = false
    wrapper.get("a").element.addEventListener("click", () => (opened = true))
    await user.tab()
    await user.keyboard("{Enter}")
    expect(opened).toBe(true)
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(Card, {
      props: { title: "Vidange", subtitle: "Demain", href: "#rdv" },
      slots: { actions: '<button type="button">Déplacer</button>', default: "<p>89,90 €</p>" },
      attachTo: document.body,
    })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
