// @vitest-environment jsdom
import { mount } from "@vue/test-utils"
import axe from "axe-core"
import { describe, expect, it } from "vitest"
import Checkbox from "./Checkbox.vue"
import CheckboxMark from "./CheckboxMark.vue"

describe("Checkbox", () => {
  it("rend une case nommée par son label", () => {
    const wrapper = mount(Checkbox, { props: { label: "Rappel par SMS" } })
    const control = wrapper.find('[role="checkbox"]')
    expect(control.attributes("aria-checked")).toBe("false")
    expect(wrapper.find("label").text()).toContain("Rappel par SMS")
  })

  it("émet update:modelValue au clic", async () => {
    const wrapper = mount(Checkbox, { props: { label: "Rappel par SMS" } })
    await wrapper.find('[role="checkbox"]').trigger("click")
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([true])
  })

  it("indeterminate : état mixte", () => {
    const wrapper = mount(Checkbox, { props: { label: "Tout", indeterminate: true } })
    expect(wrapper.find('[role="checkbox"]').attributes("aria-checked")).toBe("mixed")
  })

  it("disabled : ni clic ni émission", async () => {
    const wrapper = mount(Checkbox, { props: { label: "Rappel", disabled: true } })
    await wrapper.find('[role="checkbox"]').trigger("click")
    expect(wrapper.emitted("update:modelValue")).toBeUndefined()
  })

  it("invalid : annoncé, et le message est rattaché à la case", () => {
    const wrapper = mount(Checkbox, {
      props: { label: "J'accepte", invalid: true, errorMessage: "À accepter pour continuer." },
    })
    const control = wrapper.find('[role="checkbox"]')
    expect(control.attributes("aria-invalid")).toBe("true")
    const error = wrapper.find(".rt-checkbox__error")
    expect(control.attributes("aria-describedby")).toContain(error.attributes("id"))
  })

  it("applique size, labelPosition et contained", () => {
    const wrapper = mount(Checkbox, {
      props: { label: "Rappel", size: "lg", labelPosition: "start", contained: true },
    })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(["rt-checkbox--lg", "rt-checkbox--start", "rt-checkbox--contained"]),
    )
  })

  it("la carte est la forme de base, et se retire", () => {
    expect(mount(Checkbox, { props: { label: "Rappel" } }).classes()).toContain(
      "rt-checkbox--contained",
    )
    const bare = mount(Checkbox, { props: { label: "Rappel", contained: false, fill: true } })
    expect(bare.classes()).not.toContain("rt-checkbox--contained")
    expect(bare.classes()).toContain("rt-checkbox--fill")
  })

  it("CheckboxMark : le dessin seul, masqué aux lecteurs d'écran", () => {
    const wrapper = mount(CheckboxMark, { props: { checked: true } })
    expect(wrapper.find('[role="checkbox"]').exists()).toBe(false)
    expect(wrapper.attributes("aria-hidden")).toBe("true")
    expect(wrapper.find(".rt-checkbox__control").attributes("data-state")).toBe("checked")
  })

  it("n'a pas de défaut d'accessibilité", async () => {
    const wrapper = mount(Checkbox, {
      props: { label: "Rappel par SMS", description: "La veille." },
      attachTo: document.body,
    })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
    wrapper.unmount()
  })
})
