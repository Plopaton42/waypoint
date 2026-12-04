// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { mount, type VueWrapper } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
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

  it("applique size, labelPosition, variant et invalid", () => {
    const wrapper = mountRadio({
      size: "sm",
      labelPosition: "start",
      variant: "row",
      invalid: true,
    })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        "rt-radio--sm",
        "rt-radio--start",
        "rt-radio--row",
        "rt-radio--invalid",
      ]),
    )
    expect(wrapper.attributes("aria-invalid")).toBe("true")
    wrapper.unmount()
  })

  it("la carte est la forme de base, et se retire", () => {
    const card = mountRadio()
    expect(card.classes()).toContain("rt-radio--card")
    card.unmount()
    const bare = mountRadio({ variant: "plain", fill: true })
    expect(bare.classes()).not.toContain("rt-radio--card")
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

describe("Radio au clavier", () => {
  let wrapper: VueWrapper
  // Le groupe suit v-model : la valeur émise est renvoyée en prop, comme le ferait le parent.
  const mountGroup = (props: Record<string, unknown> = {}) => {
    wrapper = mount(Radio, {
      props: {
        items: [...items, { value: "atelier", label: "En atelier mobile" }],
        ariaLabel: "Lieu",
        "onUpdate:modelValue": (value: string) => wrapper.setProps({ modelValue: value }),
        ...props,
      },
      attachTo: document.body,
    })
    return wrapper
  }
  const radios = () =>
    wrapper.findAll('input[type="radio"]').map((radio) => radio.element as HTMLInputElement)
  afterEach(() => wrapper.unmount())

  it("Tab : entre dans le groupe sur le premier choix quand rien n'est coché", async () => {
    const user = userEvent.setup()
    mountGroup()
    await user.tab()
    expect(document.activeElement).toBe(radios()[0])
    expect(wrapper.emitted("update:modelValue")).toBeUndefined()
  })

  it("Tab : entre dans le groupe sur le choix coché, et le groupe est un seul arrêt", async () => {
    const user = userEvent.setup()
    mountGroup({ modelValue: "domicile" })
    await user.tab()
    expect(document.activeElement).toBe(radios()[1])
    await user.tab()
    expect(document.activeElement).toBe(document.body)
  })

  it("Flèches bas et droite : passent au choix suivant et le cochent, en sautant l'indisponible", async () => {
    const user = userEvent.setup()
    mountGroup({ modelValue: "centre" })
    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(radios()[1])
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual(["domicile"])
    // « Sur site » est indisponible : la flèche va au choix d'après.
    await user.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(radios()[3])
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual(["atelier"])
    expect(radios().map((radio) => radio.checked)).toEqual([false, false, false, true])
  })

  it("Flèches haut et gauche : passent au choix précédent et le cochent", async () => {
    const user = userEvent.setup()
    mountGroup({ modelValue: "atelier" })
    await user.tab()
    await user.keyboard("{ArrowUp}")
    expect(document.activeElement).toBe(radios()[1])
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual(["domicile"])
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(radios()[0])
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual(["centre"])
  })

  it("Espace : coche le choix qui a le focus", async () => {
    const user = userEvent.setup()
    mountGroup()
    await user.tab()
    await user.keyboard(" ")
    expect(wrapper.emitted("update:modelValue")).toEqual([["centre"]])
    expect(radios()[0]!.checked).toBe(true)
    expect(wrapper.findAll(".rt-radio__control")[0]!.attributes("data-state")).toBe("checked")
  })
})
