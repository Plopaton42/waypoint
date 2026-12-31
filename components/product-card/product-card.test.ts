// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import ProductCard from "./ProductCard.vue"

enableAutoUnmount(afterEach)

const props = { title: "CrossClimate 3", amount: 96.9, href: "/produit/1", addLabel: "Ajouter" }

describe("ProductCard", () => {
  it("porte un seul lien, sur le nom, au niveau demandé", () => {
    const wrapper = mount(ProductCard, { props: { ...props, level: 2 } })
    expect(wrapper.element.tagName).toBe("ARTICLE")
    expect(wrapper.findAll("a")).toHaveLength(1)
    expect(wrapper.get("h2 a").attributes("href")).toBe("/produit/1")
  })

  it("nomme le bouton d'ajout avec le produit et émet add", async () => {
    const wrapper = mount(ProductCard, { props })
    const button = wrapper.get("button")
    expect(button.attributes("aria-label")).toBe("Ajouter, CrossClimate 3")
    await button.trigger("click")
    expect(wrapper.emitted("add")).toHaveLength(1)
  })

  it("ne laisse aucun emplacement vide", () => {
    const wrapper = mount(ProductCard, { props: { title: "Coffre", amount: 299 } })
    expect(wrapper.find("button").exists()).toBe(false)
    expect(wrapper.find("a").exists()).toBe(false)
    expect(wrapper.find(".rt-rating").exists()).toBe(false)
    expect(wrapper.find(".rt-tag").exists()).toBe(false)
  })

  it("place le nom avant le bouton dans le parcours au clavier", () => {
    const wrapper = mount(ProductCard, { props })
    const order = wrapper.findAll("a, button").map((control) => control.element.tagName)
    expect(order).toEqual(["A", "BUTTON"])
  })

  it("se lit en entier dans une autre langue", () => {
    const text = mount(ProductCard, {
      props: {
        ...props,
        previousAmount: 120,
        rating: 4.7,
        reviewCount: 365,
        ratingLabel: "Rated 4.7 out of 5",
        reviewsLabel: "reviews",
        previousPriceLabel: "Was",
        locale: "en-GB",
      },
    })
    expect(text.get(".rt-rating").attributes("aria-label")).toBe("Rated 4.7 out of 5")
    expect(text.text()).toContain("365 reviews")
    expect(text.text()).toContain("Was")
    expect(text.text()).not.toMatch(/avis|Ancien/)
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(ProductCard, {
      props: { ...props, rating: 4.7, reviewCount: 365 },
      slots: { media: "<img alt='' />" },
      attachTo: document.body,
    })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
