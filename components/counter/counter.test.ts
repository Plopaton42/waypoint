// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { nextTick } from "vue"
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

  it("va aux bornes au clavier, et nulle part sans maximum", async () => {
    const wrapper = mount(Counter, { props: { modelValue: 3, max: 8 }, attachTo: document.body })
    const input = wrapper.get("input")
    await input.trigger("keydown", { key: "End" })
    await wrapper.setProps({ modelValue: 8 })
    await input.trigger("keydown", { key: "Home" })
    await wrapper.setProps({ modelValue: 3, max: undefined })
    await input.trigger("keydown", { key: "ArrowDown" })
    await wrapper.setProps({ modelValue: 2 })
    await input.trigger("keydown", { key: "End" })
    expect(wrapper.emitted("update:modelValue")).toEqual([[8], [1], [2]])
  })

  it("met le champ seul dans le parcours au clavier", () => {
    const wrapper = mount(Counter)
    for (const button of wrapper.findAll("button")) expect(button.attributes("tabindex")).toBe("-1")
    expect(wrapper.get("input").attributes("tabindex")).not.toBe("-1")
  })

  it("compte un clic envoyé seul par une aide technique, sans dépasser la borne", async () => {
    const wrapper = mount(Counter, { props: { modelValue: 2, max: 3 } })
    await wrapper.findAll("button")[1]!.trigger("click")
    await wrapper.setProps({ modelValue: 1 })
    await wrapper.findAll("button")[0]!.trigger("click")
    expect(wrapper.emitted("update:modelValue")).toEqual([[3]])
  })

  it("ne compte pas deux fois un appui suivi de son clic", async () => {
    const wrapper = mount(Counter, { props: { modelValue: 2 }, attachTo: document.body })
    const add = wrapper.findAll("button")[1]!
    await nextTick()
    const press = { button: 0, pointerId: 1, pointerType: "mouse", bubbles: true }
    add.element.dispatchEvent(new PointerEvent("pointerdown", press))
    await wrapper.setProps({ modelValue: 3 })
    add.element.dispatchEvent(new PointerEvent("pointerup", press))
    await add.trigger("click")
    expect(wrapper.emitted("update:modelValue")).toEqual([[3]])
  })

  it("se nomme en entier dans une autre langue", () => {
    const wrapper = mount(Counter, {
      props: { ariaLabel: "Quantity", decrementLabel: "Remove one", incrementLabel: "Add one" },
    })
    expect(wrapper.findAll("button").map((b) => b.attributes("aria-label"))).toEqual([
      "Remove one",
      "Add one",
    ])
    expect(wrapper.html()).not.toContain("aria-roledescription")
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(Counter, { props: { modelValue: 2 }, attachTo: document.body })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
