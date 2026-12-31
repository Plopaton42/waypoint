// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Price from "./Price.vue"

enableAutoUnmount(afterEach)

const clean = (text: string) => text.replace(/\s/g, " ")

describe("Price", () => {
  it("lit le prix en entier et masque les colonnes animées", () => {
    const wrapper = mount(Price, { props: { amount: 1239.4, label: "les 4 pneus" } })
    expect(clean(wrapper.get(".rt-price__amount .rt-price__spoken").text())).toBe("1 239,40 €")
    for (const digit of wrapper.findAll(".rt-price__digit"))
      expect(digit.attributes("aria-hidden")).toBe("true")
    expect(wrapper.get(".rt-price__label").text()).toBe("les 4 pneus")
  })

  it("barre l'ancien prix et calcule la baisse", () => {
    const wrapper = mount(Price, { props: { amount: 20.99, previousAmount: 34.99 } })
    expect(clean(wrapper.get("s").text())).toBe("34,99 €")
    expect(clean(wrapper.get(".rt-price__drop").text())).toBe("-40 %")
  })

  it("n'annonce pas une baisse quand le prix ne baisse pas", () => {
    const wrapper = mount(Price, { props: { amount: 20, previousAmount: 20 } })
    expect(wrapper.find("s").exists()).toBe(false)
  })

  it("roule jusqu'au nouveau chiffre", async () => {
    const wrapper = mount(Price, { props: { amount: 1 } })
    await wrapper.setProps({ amount: 8 })
    expect(wrapper.get(".rt-price__column").attributes("style")).toContain("8")
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(Price, {
      props: { amount: 20.99, previousAmount: 34.99 },
      attachTo: document.body,
    })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
