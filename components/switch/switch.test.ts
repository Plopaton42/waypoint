// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { mount, type VueWrapper } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Switch from "./Switch.vue"

describe("Switch", () => {
  it("rend un bouton role=switch dans un label, avec les classes par défaut", () => {
    const wrapper = mount(Switch, { props: { label: "Notifications" } })
    expect(wrapper.element.tagName).toBe("LABEL")
    expect(wrapper.classes()).toEqual(["rt-switch", "rt-switch--sm", "rt-switch--end"])
    const control = wrapper.get("button")
    expect(control.attributes("role")).toBe("switch")
    expect(control.attributes("aria-checked")).toBe("false")
    expect(wrapper.text()).toBe("Notifications")
  })

  it("émet la valeur inverse au clic et reflète v-model", async () => {
    const wrapper = mount(Switch, { props: { label: "Notifications", modelValue: false } })
    await wrapper.get("button").trigger("click")
    expect(wrapper.emitted("update:modelValue")).toEqual([[true]])
    await wrapper.setProps({ modelValue: true })
    expect(wrapper.get("button").attributes("aria-checked")).toBe("true")
    await wrapper.get("button").trigger("click")
    expect(wrapper.emitted("update:modelValue")?.[1]).toEqual([false])
  })

  it("désactivé : attribut natif, aucune émission", async () => {
    const wrapper = mount(Switch, { props: { label: "Notifications", disabled: true } })
    expect(wrapper.get("button").attributes("disabled")).toBeDefined()
    expect(wrapper.classes()).toContain("rt-switch--disabled")
    await wrapper.get("button").trigger("click")
    expect(wrapper.emitted("update:modelValue")).toBeUndefined()
  })

  it("applique size, labelPosition et boldLabel", () => {
    const wrapper = mount(Switch, {
      props: { label: "Mode sombre", size: "xxs", labelPosition: "start", boldLabel: true },
    })
    expect(wrapper.classes()).toEqual([
      "rt-switch",
      "rt-switch--xxs",
      "rt-switch--start",
      "rt-switch--bold",
    ])
  })

  it("libellé masqué : il devient le nom accessible", () => {
    const wrapper = mount(Switch, { props: { label: "Mode sombre", showLabel: false } })
    expect(wrapper.find(".rt-switch__label").exists()).toBe(false)
    expect(wrapper.get("button").attributes("aria-label")).toBe("Mode sombre")
  })

  it("l'icône suit la valeur et se masque avec showIcon", async () => {
    const wrapper = mount(Switch, { props: { label: "Notifications" } })
    const off = wrapper.get("path").attributes("d")
    await wrapper.setProps({ modelValue: true })
    expect(wrapper.get("path").attributes("d")).not.toBe(off)
    expect(wrapper.get("svg").attributes("aria-hidden")).toBe("true")
    await wrapper.setProps({ showIcon: false })
    expect(wrapper.find("svg").exists()).toBe(false)
  })

  it("n'a aucune violation axe, libellé visible ou masqué", async () => {
    for (const showLabel of [true, false]) {
      const wrapper = mount(Switch, {
        props: { label: "Notifications", showLabel },
        attachTo: document.body,
      })
      const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
      expect(results.violations).toEqual([])
      wrapper.unmount()
    }
  })
})

describe("Switch au clavier", () => {
  let wrapper: VueWrapper
  // Le switch suit v-model : la valeur émise est renvoyée en prop, comme le ferait le parent.
  const mountSwitch = (props: Record<string, unknown> = {}) => {
    wrapper = mount(Switch, {
      props: {
        label: "Notifications",
        modelValue: false,
        "onUpdate:modelValue": (value: boolean) => wrapper.setProps({ modelValue: value }),
        ...props,
      },
      attachTo: document.body,
    })
    return wrapper
  }
  afterEach(() => wrapper.unmount())

  it("Tab : donne le focus au switch", async () => {
    const user = userEvent.setup()
    const control = mountSwitch().get("button").element
    expect(document.activeElement).toBe(document.body)
    await user.tab()
    expect(document.activeElement).toBe(control)
  })

  it("Tab : un switch désactivé sort de l'ordre de tabulation", async () => {
    const user = userEvent.setup()
    mountSwitch({ disabled: true })
    await user.tab()
    expect(document.activeElement).toBe(document.body)
  })

  it("Espace : bascule la valeur, dans les deux sens", async () => {
    const user = userEvent.setup()
    const control = mountSwitch().get("button")
    await user.tab()
    await user.keyboard(" ")
    expect(wrapper.emitted("update:modelValue")).toEqual([[true]])
    expect(control.attributes("aria-checked")).toBe("true")
    await user.keyboard(" ")
    expect(wrapper.emitted("update:modelValue")).toEqual([[true], [false]])
    expect(control.attributes("aria-checked")).toBe("false")
    expect(document.activeElement).toBe(control.element)
  })

  it("Entrée : bascule la valeur, dans les deux sens", async () => {
    const user = userEvent.setup()
    const control = mountSwitch().get("button")
    await user.tab()
    await user.keyboard("{Enter}")
    expect(wrapper.emitted("update:modelValue")).toEqual([[true]])
    expect(control.attributes("aria-checked")).toBe("true")
    await user.keyboard("{Enter}")
    expect(wrapper.emitted("update:modelValue")).toEqual([[true], [false]])
    expect(control.attributes("aria-checked")).toBe("false")
  })
})
