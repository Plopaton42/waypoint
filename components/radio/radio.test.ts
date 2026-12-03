// @vitest-environment jsdom
import { mount } from "@vue/test-utils"
import axe from "axe-core"
import { describe, expect, it } from "vitest"
import Radio from "./Radio.vue"
import RadioMark from "./RadioMark.vue"

const items = [
  { value: "centre", label: "En centre", description: "Vous déposez le véhicule." },
  { value: "domicile", label: "À domicile" },
  { value: "site", label: "Sur site", disabled: true },
]
const mountRadio = (props: Record<string, unknown> = {}) =>
  mount(Radio, { props: { items, ariaLabel: "Lieu", ...props }, attachTo: document.body })

describe("Radio", () => {
  it("rend un groupe nommé, un bouton radio par choix", () => {
    const wrapper = mountRadio()
    expect(wrapper.attributes("role")).toBe("radiogroup")
    expect(wrapper.attributes("aria-label")).toBe("Lieu")
    expect(wrapper.findAll('input[type="radio"]')).toHaveLength(3)
    wrapper.unmount()
  })

  it("coche la valeur de modelValue", () => {
    const wrapper = mountRadio({ modelValue: "domicile" })
    const radios = wrapper.findAll('input[type="radio"]')
    expect(radios.map((radio) => (radio.element as HTMLInputElement).checked)).toEqual([
      false,
      true,
      false,
    ])
    wrapper.unmount()
  })

  it("émet update:modelValue au clic", async () => {
    const wrapper = mountRadio()
    await wrapper.findAll('input[type="radio"]')[1]!.setValue(true)
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["domicile"])
    wrapper.unmount()
  })

  it("un choix indisponible est désactivé, et les boutons partagent un même nom", () => {
    const wrapper = mountRadio()
    const radios = wrapper.findAll('input[type="radio"]')
    expect(radios[2]!.attributes("disabled")).toBeDefined()
    expect(new Set(radios.map((radio) => radio.attributes("name"))).size).toBe(1)
    wrapper.unmount()
  })

  it("applique size, labelPosition, contained et invalid", () => {
    const wrapper = mountRadio({
      size: "sm",
      labelPosition: "start",
      contained: true,
      invalid: true,
    })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        "rt-radio--sm",
        "rt-radio--start",
        "rt-radio--contained",
        "rt-radio--invalid",
      ]),
    )
    expect(wrapper.attributes("aria-invalid")).toBe("true")
    wrapper.unmount()
  })

  it("la carte est la forme de base, et se retire", () => {
    const card = mountRadio()
    expect(card.classes()).toContain("rt-radio--contained")
    card.unmount()
    const bare = mountRadio({ contained: false, fill: true })
    expect(bare.classes()).not.toContain("rt-radio--contained")
    expect(bare.classes()).toContain("rt-radio--fill")
    bare.unmount()
  })

  it("RadioMark : le dessin seul, masqué aux lecteurs d'écran", () => {
    const wrapper = mount(RadioMark, { props: { checked: true } })
    expect(wrapper.find('input[type="radio"]').exists()).toBe(false)
    expect(wrapper.attributes("aria-hidden")).toBe("true")
    expect(wrapper.find(".rt-radio__control").attributes("data-state")).toBe("checked")
  })

  it("n'a pas de défaut d'accessibilité", async () => {
    const wrapper = mountRadio({ modelValue: "centre" })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
    wrapper.unmount()
  })
})
