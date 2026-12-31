// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { nextTick } from "vue"
import Alert from "./Alert.vue"

enableAutoUnmount(afterEach)

const make = (props = {}) =>
  mount(Alert, {
    props: { title: "Paiement refusé", description: "Essayez une autre carte.", ...props },
    slots: { actions: '<button type="button">Changer de carte</button>' },
    attachTo: document.body,
  })

describe("Alert", () => {
  it("annonce poliment un message, et tout de suite un danger", () => {
    expect(make().attributes("role")).toBe("status")
    expect(make({ intent: "danger" }).attributes("role")).toBe("alert")
  })

  it("applique intent et bordered", () => {
    const box = make({ intent: "warning", bordered: false }).get(".rt-alert__box")
    expect(box.classes()).toEqual(["rt-alert__box", "rt-alert__box--warning"])
  })

  it("garde la zone d'annonce dans la page quand l'alerte est fermée", async () => {
    const wrapper = make({ open: false })
    expect(wrapper.find(".rt-alert__box").exists()).toBe(false)
    expect(wrapper.attributes("role")).toBe("status")
    await wrapper.setProps({ open: true })
    expect(wrapper.text()).toContain("Paiement refusé")
  })

  it("se ferme seule quand personne ne la pilote", async () => {
    const wrapper = make({ showClose: true })
    await wrapper.get('[aria-label="Fermer"]').trigger("click")
    expect(wrapper.emitted("update:open")).toEqual([[false]])
    expect(wrapper.find(".rt-alert__box").exists()).toBe(false)
  })

  it("Tab : va à l'action, puis au bouton de fermeture", async () => {
    const user = userEvent.setup()
    make({ showClose: true })
    await user.tab()
    expect(document.activeElement?.textContent).toBe("Changer de carte")
    await user.tab()
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Fermer")
  })

  it.each([
    ["Entrée", "{Enter}"],
    ["Espace", " "],
  ])("%s : ferme l'alerte", async (_, key) => {
    const user = userEvent.setup()
    const wrapper = make({ showClose: true })
    wrapper.get<HTMLElement>('[aria-label="Fermer"]').element.focus()
    await user.keyboard(key)
    await nextTick()
    expect(wrapper.emitted("update:open")).toEqual([[false]])
  })

  it.each(["default", "info", "success", "warning", "danger"])(
    "n'a aucune violation axe en %s",
    async (intent) => {
      const wrapper = make({ intent, showClose: true })
      const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
      expect(results.violations).toEqual([])
    },
  )
})
