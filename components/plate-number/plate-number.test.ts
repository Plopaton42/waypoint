// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import PlateNumber from "./PlateNumber.vue"

enableAutoUnmount(afterEach)

describe("PlateNumber", () => {
  it("annonce une immatriculation, pas une suite de lettres", () => {
    const wrapper = mount(PlateNumber, { props: { label: "AB-123-CD" } })
    expect(wrapper.text()).toMatch(/^Immatriculation\sAB-123-CD$/)
    expect(wrapper.classes()).toEqual(["rt-plate-number", "rt-plate-number--sm"])
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(PlateNumber, { props: { label: "AB-123-CD" }, attachTo: document.body })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
