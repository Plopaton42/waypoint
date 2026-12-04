// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Checkbox from "./Checkbox.vue"
import CheckboxMark from "./CheckboxMark.vue"

enableAutoUnmount(afterEach)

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

  it("applique size, labelPosition et variant", () => {
    const wrapper = mount(Checkbox, {
      props: { label: "Rappel", size: "lg", labelPosition: "start", variant: "row" },
    })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(["rt-checkbox--lg", "rt-checkbox--start", "rt-checkbox--row"]),
    )
  })

  it("la carte est la forme de base, et se retire", () => {
    expect(mount(Checkbox, { props: { label: "Rappel" } }).classes()).toContain("rt-checkbox--card")
    const bare = mount(Checkbox, { props: { label: "Rappel", variant: "plain", fill: true } })
    expect(bare.classes()).not.toContain("rt-checkbox--card")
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

  describe("clavier", () => {
    // La case est pilotée par sa prop : le parent renvoie la valeur émise, comme un v-model.
    const mountControlled = (props: Record<string, unknown> = {}) => {
      const wrapper = mount(Checkbox, {
        props: {
          label: "Rappel par SMS",
          "onUpdate:modelValue": (value: boolean) => void wrapper.setProps({ modelValue: value }),
          ...props,
        },
        attachTo: document.body,
      })
      return wrapper
    }

    it("Tab : donne le focus à la case", async () => {
      const user = userEvent.setup()
      const wrapper = mountControlled()
      await user.tab()
      expect(document.activeElement).toBe(wrapper.get('[role="checkbox"]').element)
    })

    it("Tab : une case désactivée sort de l'ordre de tabulation", async () => {
      const user = userEvent.setup()
      const wrapper = mountControlled({ disabled: true })
      await user.tab()
      expect(document.activeElement).not.toBe(wrapper.get('[role="checkbox"]').element)
    })

    it("Espace : coche puis décoche", async () => {
      const user = userEvent.setup()
      const wrapper = mountControlled()
      const control = wrapper.get('[role="checkbox"]')
      await user.tab()
      await user.keyboard(" ")
      expect(wrapper.emitted("update:modelValue")).toEqual([[true]])
      expect(control.attributes("aria-checked")).toBe("true")
      await user.keyboard(" ")
      expect(wrapper.emitted("update:modelValue")).toEqual([[true], [false]])
      expect(control.attributes("aria-checked")).toBe("false")
      expect(document.activeElement).toBe(control.element)
    })

    it("Espace : coche une case en état mixte", async () => {
      const user = userEvent.setup()
      const wrapper = mountControlled({ indeterminate: true })
      await user.tab()
      await user.keyboard(" ")
      expect(wrapper.emitted("update:modelValue")).toEqual([[true]])
    })
  })
})
