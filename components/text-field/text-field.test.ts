// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { nextTick } from "vue"
import TextField from "./TextField.vue"

enableAutoUnmount(afterEach)

const make = (props = {}, attrs = {}) =>
  mount(TextField, {
    props: { label: "Immatriculation", ...props },
    attrs,
    attachTo: document.body,
  })

describe("TextField", () => {
  it("relie le libellé et l'aide au champ", () => {
    const wrapper = make({ description: "Sur la carte grise." })
    const input = wrapper.get("input")
    expect(wrapper.get("label").attributes("for")).toBe(input.attributes("id"))
    const help = document.getElementById(input.attributes("aria-describedby")!)
    expect(help?.textContent?.trim()).toBe("Sur la carte grise.")
  })

  it("émet la valeur à la frappe", async () => {
    const user = userEvent.setup()
    const wrapper = make()
    await user.type(wrapper.get("input").element, "A")
    expect(wrapper.emitted("update:modelValue")).toEqual([["A"]])
  })

  it("garde la saisie sans v-model quand on affiche le mot de passe", async () => {
    const user = userEvent.setup()
    const wrapper = make({ type: "password" })
    await user.type(wrapper.get("input").element, "abc")
    await user.click(wrapper.get("button").element)
    await nextTick()
    expect(wrapper.get("input").element.value).toBe("abc")
    expect(wrapper.get("input").attributes("type")).toBe("text")
  })

  it("passe les attributs HTML au champ, pas à la racine", () => {
    const wrapper = make({}, { autocomplete: "email", name: "mail" })
    expect(wrapper.get("input").attributes()).toMatchObject({ autocomplete: "email", name: "mail" })
    expect(wrapper.attributes("name")).toBeUndefined()
  })

  it("n'annonce l'erreur qu'avec invalid", async () => {
    const wrapper = make({ errorMessage: "Il manque deux lettres." })
    expect(wrapper.find(".rt-text-field__error").exists()).toBe(false)
    expect(wrapper.get("[aria-live]").text()).toBe("")
    await wrapper.setProps({ invalid: true })
    const input = wrapper.get("input")
    expect(input.attributes("aria-invalid")).toBe("true")
    const error = document.getElementById(input.attributes("aria-describedby")!)
    expect(error?.textContent).toBe("Il manque deux lettres.")
  })

  it("Tab : va au champ, puis au bouton du mot de passe", async () => {
    const user = userEvent.setup()
    const wrapper = make({ type: "password", modelValue: "secret" })
    await user.tab()
    expect(document.activeElement).toBe(wrapper.get("input").element)
    await user.tab()
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Afficher le mot de passe")
  })

  it.each([
    ["Entrée", "{Enter}"],
    ["Espace", " "],
  ])("%s : affiche puis masque le mot de passe", async (_, key) => {
    const user = userEvent.setup()
    const wrapper = make({ type: "password", modelValue: "secret" })
    wrapper.get("button").element.focus()
    await user.keyboard(key)
    await nextTick()
    expect(wrapper.get("input").attributes("type")).toBe("text")
    expect(wrapper.get("button").attributes("aria-pressed")).toBe("true")
    await user.keyboard(key)
    await nextTick()
    expect(wrapper.get("input").attributes("type")).toBe("password")
  })

  it.each([
    {},
    { invalid: true, errorMessage: "Il manque deux lettres." },
    { type: "password", description: "Huit caractères." },
    { disabled: true },
    { label: undefined, ariaLabel: "Plaque" },
  ])("n'a aucune violation axe : %j", async (props) => {
    const wrapper = make(props)
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
