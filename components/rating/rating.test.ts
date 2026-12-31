// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Rating from "./Rating.vue"

enableAutoUnmount(afterEach)

describe("Rating", () => {
  it("lit la note et le nombre d'avis en une phrase", () => {
    const wrapper = mount(Rating, { props: { value: 4.4, count: 52 } })
    expect(wrapper.attributes("role")).toBe("img")
    expect(wrapper.attributes("aria-label")).toBe("Note : 4,4 sur 5, 52 avis")
    expect(wrapper.text()).toContain("4,4")
  })

  it("remplit les étoiles au dixième, sans dépasser cinq", () => {
    const fill = (value: number) =>
      mount(Rating, { props: { value } }).get(".rt-rating__fill").attributes("style")
    expect(fill(4.5)).toContain("90%")
    expect(fill(7)).toContain("100%")
    expect(
      mount(Rating, { props: { value: 3 } })
        .find(".rt-rating__count")
        .exists(),
    ).toBe(false)
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(Rating, { props: { value: 4.4, count: 52 }, attachTo: document.body })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
