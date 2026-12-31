// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Counter from "./Counter.vue"

enableAutoUnmount(afterEach)

describe("Counter", () => {
  it("nomme le champ et donne ses bornes", () => {
    const input = mount(Counter, { props: { modelValue: 2, max: 8, ariaLabel: "Pneus" } }).get(
      "input",
    )
    expect(input.attributes("role")).toBe("spinbutton")
    expect(input.attributes("aria-label")).toBe("Pneus")
    expect(input.attributes("aria-valuemin")).toBe("1")
    expect(input.attributes("aria-valuemax")).toBe("8")
  })

  it("se règle aux flèches, sans dépasser les bornes", async () => {
    const wrapper = mount(Counter, { props: { modelValue: 1, max: 2 }, attachTo: document.body })
    const input = wrapper.get("input")
    await input.trigger("keydown", { key: "ArrowUp" })
    expect(wrapper.emitted("update:modelValue")).toEqual([[2]])
    await wrapper.setProps({ modelValue: 2 })
    expect(wrapper.findAll("button")[1]?.attributes("disabled")).toBeDefined()
    expect(wrapper.findAll("button")[0]?.attributes("disabled")).toBeUndefined()
  })

  it("se bloque en entier", () => {
    const wrapper = mount(Counter, { props: { disabled: true } })
    for (const control of wrapper.findAll("button, input"))
      expect(control.attributes("disabled")).toBeDefined()
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(Counter, { props: { modelValue: 2 }, attachTo: document.body })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
