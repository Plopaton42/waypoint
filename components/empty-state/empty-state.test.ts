// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import EmptyState from "./EmptyState.vue"

enableAutoUnmount(afterEach)

const Icon = { template: "<svg />" }

describe("EmptyState", () => {
  it("rend le titre au niveau demandé, sans emplacement vide", () => {
    const wrapper = mount(EmptyState, { props: { title: "Aucun rendez-vous", level: 3 } })
    expect(wrapper.get("h3").text()).toBe("Aucun rendez-vous")
    expect(wrapper.classes()).toEqual(["rt-empty-state", "rt-empty-state--lg"])
    for (const part of ["media", "description", "actions"])
      expect(wrapper.find(`.rt-empty-state__${part}`).exists()).toBe(false)
  })

  it("le slot media remplace l'icône", () => {
    const icon = mount(EmptyState, { props: { title: "Vide", leadingIcon: Icon } })
    expect(icon.get(".rt-empty-state__icon").attributes("aria-hidden")).toBe("true")
    const media = mount(EmptyState, {
      props: { title: "Vide", leadingIcon: Icon },
      slots: { media: "<img alt='' />" },
    })
    expect(media.find(".rt-empty-state__icon").exists()).toBe(false)
    expect(media.find("img").exists()).toBe(true)
  })

  it("n'a aucune violation axe", async () => {
    const wrapper = mount(EmptyState, {
      props: { title: "Aucun rendez-vous", description: "Le prochain est demain." },
      slots: { actions: '<button type="button">Ajouter</button>' },
      attachTo: document.body,
    })
    const results = await axe.run(wrapper.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
