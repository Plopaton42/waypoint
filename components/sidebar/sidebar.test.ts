// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h } from "vue"
import Sidebar from "./Sidebar.vue"

enableAutoUnmount(afterEach)
// jsdom ne mesure rien : la bulle a besoin de l'observateur pour se placer.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })
const items = [
  { value: "home", label: "Accueil", icon: Icon, href: "#/", category: "Atelier" },
  {
    value: "cars",
    label: "Véhicules",
    icon: Icon,
    category: "Atelier",
    children: [
      { value: "here", label: "Au centre" },
      { value: "ready", label: "À restituer", href: "#/ready" },
    ],
  },
  { value: "stock", label: "Pièces", icon: Icon, category: "Centre" },
  { value: "team", label: "Équipe", icon: Icon, category: "Centre", disabled: true },
]
const footerItems = [
  { value: "me", label: "Mélanie", description: "Cheffe de centre", picture: "photo.png" },
  { value: "out", label: "Déconnexion", icon: Icon, destructive: true },
]
const mountBar = (props: Record<string, unknown> = {}, slots: Record<string, unknown> = {}) =>
  mount(Sidebar, {
    props: { items, footerItems, title: "Atelier", modelValue: "home", ...props },
    slots: slots as Record<string, string>,
    attachTo: document.body,
  })
type Bar = ReturnType<typeof mountBar>
const entry = (bar: Bar, label: string) =>
  bar.findAll("a, button").find((control) => control.text().startsWith(label))!
const toggle = (bar: Bar) => bar.find(".rt-sidebar__toggle")

describe("Sidebar", () => {
  it("nomme la navigation et marque la page active", () => {
    const bar = mountBar()
    expect(bar.element.tagName).toBe("NAV")
    expect(bar.attributes("aria-label")).toBe("Navigation principale")
    expect(bar.findAll('[aria-current="page"]').map((item) => item.text())).toEqual(["Accueil"])
    expect(entry(bar, "Accueil").attributes("href")).toBe("#/")
    expect(entry(bar, "Pièces").element.tagName).toBe("BUTTON")
  })

  it("émet la page choisie, sauf si elle est indisponible", async () => {
    const bar = mountBar()
    await entry(bar, "Pièces").trigger("click")
    await entry(bar, "Équipe").trigger("click")
    expect(bar.emitted("update:modelValue")).toEqual([["stock"]])
  })

  it("ouvre et ferme une section, sans changer de page", async () => {
    const bar = mountBar()
    const section = entry(bar, "Véhicules")
    const panel = bar.find(".rt-sidebar__panel")
    expect(section.attributes("aria-expanded")).toBe("false")
    expect(panel.attributes("inert")).toBeDefined()
    await section.trigger("click")
    expect(section.attributes("aria-expanded")).toBe("true")
    expect(panel.attributes("inert")).toBeUndefined()
    await section.trigger("click")
    expect(section.attributes("aria-expanded")).toBe("false")
    expect(bar.emitted("update:modelValue")).toBeUndefined()
  })

  it("ouvre la section de la page active, et ne marque que la sous-page", async () => {
    const bar = mountBar()
    await bar.setProps({ modelValue: "ready" })
    const section = entry(bar, "Véhicules")
    expect(section.attributes("aria-expanded")).toBe("true")
    expect(section.classes()).toContain("rt-sidebar__item--active")
    expect(section.attributes("aria-current")).toBeUndefined()
    expect(entry(bar, "À restituer").attributes("aria-current")).toBe("page")
  })

  it("se replie seule, et suit collapsed quand la page le pilote", async () => {
    const bar = mountBar()
    expect(toggle(bar).attributes("aria-label")).toBe("Replier le menu")
    await toggle(bar).trigger("click")
    expect(bar.classes()).toContain("rt-sidebar--collapsed")
    expect(toggle(bar).attributes("aria-label")).toBe("Déplier le menu")
    expect(bar.emitted("update:collapsed")).toEqual([[true]])
    await bar.setProps({ collapsed: true })
    await bar.setProps({ collapsed: false })
    expect(bar.classes()).not.toContain("rt-sidebar--collapsed")
  })

  it("repliée, garde le nom des entrées et déplie la barre pour ouvrir une section", async () => {
    const bar = mountBar({ collapsed: true, modelValue: "here" })
    expect(entry(bar, "Pièces").text()).toBe("Pièces")
    const section = entry(bar, "Véhicules")
    expect(section.attributes("aria-expanded")).toBe("false")
    await section.trigger("click")
    expect(bar.emitted("update:collapsed")).toEqual([[false]])
    expect(section.attributes("aria-expanded")).toBe("true")
  })

  it("retire le bouton rond avec collapsible à false", () => {
    expect(toggle(mountBar({ collapsible: false })).exists()).toBe(false)
  })

  it("regroupe par catégorie et nomme chaque liste", () => {
    const flat = mountBar()
    expect(flat.find(".rt-sidebar__category").exists()).toBe(false)
    const bar = mountBar({ showCategories: true })
    const lists = bar.findAll(".rt-sidebar__list")
    expect(lists).toHaveLength(2)
    expect(
      lists.map((list) => bar.find(`[id="${list.attributes("aria-labelledby")}"]`).text()),
    ).toEqual(["Atelier", "Centre"])
  })

  it("émet select pour une ligne du bas, et montre la carte de profil", async () => {
    const bar = mountBar()
    expect(bar.find(".rt-sidebar__item--profile img").attributes("alt")).toBe("")
    expect(bar.find(".rt-sidebar__description").text()).toBe("Cheffe de centre")
    await entry(bar, "Déconnexion").trigger("click")
    expect(bar.emitted("select")).toEqual([["out"]])
    expect(bar.emitted("update:modelValue")).toBeUndefined()
  })

  it("pose le logo, la recherche et un bas de barre libre", async () => {
    const bar = mountBar(
      {},
      {
        logo: "<i class='logo' />",
        search: "<input class='search' aria-label='Rechercher' />",
        footer: `<template #footer="{ collapsed }"><b>{{ collapsed }}</b></template>`,
      },
    )
    expect(bar.find(".rt-sidebar__logo .logo").exists()).toBe(true)
    expect(bar.find(".search").exists()).toBe(true)
    expect(bar.find(".rt-sidebar__footer b").text()).toBe("false")
    expect(bar.find(".rt-sidebar__item--destructive").exists()).toBe(false)
    await toggle(bar).trigger("click")
    expect(bar.find(".search").exists()).toBe(false)
    expect(bar.find(".rt-sidebar__footer b").text()).toBe("true")
  })

  it.each([false, true])("n'a pas de violation axe, repliée : %s", async (collapsed) => {
    const bar = mountBar({ collapsed, showCategories: true, modelValue: "here" })
    const results = await axe.run(bar.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})

describe("Sidebar au clavier", () => {
  const focused = () => document.activeElement?.textContent?.trim()

  it("Tab : passe d'une entrée à la suivante", async () => {
    const user = userEvent.setup()
    const bar = mountBar()
    await user.tab()
    expect(document.activeElement).toBe(toggle(bar).element)
    await user.tab()
    expect(focused()).toBe("Accueil")
    await user.tab()
    expect(focused()).toBe("Véhicules")
  })

  it("rend le focus à la section quand la page replie la barre sur une sous-page", async () => {
    const bar = mountBar({ modelValue: "here" })
    ;(entry(bar, "Au centre").element as HTMLElement).focus()
    await bar.setProps({ collapsed: true })
    expect(document.activeElement).toBe(entry(bar, "Véhicules").element)
  })

  it("garde la bulle quand le focus a fait défiler la barre jusqu'à l'icône", async () => {
    const user = userEvent.setup()
    const bar = mountBar({ collapsed: true })
    await user.tab()
    await user.tab()
    await expect.poll(() => document.querySelector(".rt-tooltip")).not.toBeNull()
    bar.find(".rt-sidebar__content").element.dispatchEvent(new Event("scroll"))
    await bar.vm.$nextTick()
    await bar.vm.$nextTick()
    expect(document.querySelector(".rt-tooltip")).not.toBeNull()
  })

  it("Entrée, Espace : ouvre la page, la section, et replie la barre", async () => {
    const user = userEvent.setup()
    const bar = mountBar()
    ;(toggle(bar).element as HTMLElement).focus()
    await user.keyboard("{Enter}")
    await user.keyboard(" ")
    expect(bar.emitted("update:collapsed")).toEqual([[true], [false]])
    ;(entry(bar, "Véhicules").element as HTMLElement).focus()
    await user.keyboard("{Enter}")
    expect(entry(bar, "Véhicules").attributes("aria-expanded")).toBe("true")
    await user.keyboard(" ")
    expect(entry(bar, "Véhicules").attributes("aria-expanded")).toBe("false")
    ;(entry(bar, "Pièces").element as HTMLElement).focus()
    await user.keyboard("{Enter}")
    await user.keyboard(" ")
    expect(bar.emitted("update:modelValue")).toEqual([["stock"], ["stock"]])
  })

  it("Échap : montre la bulle au focus quand la barre est repliée, puis la ferme", async () => {
    const user = userEvent.setup()
    mountBar({ collapsed: true })
    await user.tab()
    await user.tab()
    await expect.poll(() => document.querySelector(".rt-tooltip")?.textContent).toContain("Accueil")
    await user.keyboard("{Escape}")
    await expect.poll(() => document.querySelector(".rt-tooltip")).toBeNull()
  })
})
