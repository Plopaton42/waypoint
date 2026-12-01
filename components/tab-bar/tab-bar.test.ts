// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h } from "vue"
import TabBar from "./TabBar.vue"

enableAutoUnmount(afterEach)
const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })
const items = [
  { value: "jour", label: "Jour", sublabel: "Aujourd'hui", icon: Icon, badge: 4 },
  { value: "semaine", label: "Semaine" },
  { value: "mois", label: "Mois", disabled: true },
]
const mountBar = (props: Record<string, unknown> = {}) =>
  mount(TabBar, {
    props: {
      items,
      modelValue: "jour",
      ariaLabel: "Période",
      showIcon: true,
      showBadge: true,
      showSublabel: true,
      ...props,
    },
    attachTo: document.body,
  })

describe("TabBar", () => {
  it("rend une tablist et un onglet par élément", () => {
    const bar = mountBar()
    expect(bar.attributes("role")).toBe("tablist")
    expect(bar.classes()).toEqual(["rt-tab-bar", "rt-tab-bar--primary"])
    const tabs = bar.findAll('[role="tab"]')
    expect(tabs.map((tab) => tab.find(".rt-tab-bar__label").text())).toEqual([
      "Jour",
      "Semaine",
      "Mois",
    ])
  })

  it("marque l'onglet actif et un seul onglet dans l'ordre de tabulation", () => {
    const tabs = mountBar().findAll('[role="tab"]')
    expect(tabs.map((tab) => tab.attributes("aria-selected"))).toEqual(["true", "false", "false"])
    expect(tabs[0]?.attributes("data-state")).toBe("active")
    expect(tabs.filter((tab) => tab.attributes("tabindex") === "0")).toHaveLength(1)
  })

  it("émet la value de l'onglet choisi", async () => {
    const bar = mountBar()
    await bar.findAll('[role="tab"]')[1]?.trigger("mousedown")
    expect(bar.emitted("update:modelValue")).toEqual([["semaine"]])
  })

  it("un onglet indisponible est désactivé et n'émet rien", async () => {
    const bar = mountBar()
    const tab = bar.findAll('[role="tab"]')[2]
    expect(tab?.attributes("disabled")).toBeDefined()
    await tab?.trigger("mousedown")
    expect(bar.emitted("update:modelValue")).toBeUndefined()
  })

  it("rend sous-libellé, icône décorative et compteur quand ils sont fournis", () => {
    const tabs = mountBar().findAll('[role="tab"]')
    expect(tabs[0]?.find(".rt-tab-bar__sublabel").text()).toBe("Aujourd'hui")
    expect(tabs[0]?.find("svg").attributes("aria-hidden")).toBe("true")
    expect(tabs[0]?.find(".rt-tab-bar__badge").text()).toBe("4")
    expect(tabs[1]?.find(".rt-tab-bar__sublabel").exists()).toBe(false)
    expect(tabs[1]?.find(".rt-tab-bar__badge").exists()).toBe(false)
  })

  it("masque icône, sous-libellé et compteur par défaut", () => {
    const bar = mountBar({ showIcon: false, showBadge: false, showSublabel: false })
    expect(bar.find(".rt-tab-bar__icon").exists()).toBe(false)
    expect(bar.find(".rt-tab-bar__sublabel").exists()).toBe(false)
    expect(bar.find(".rt-tab-bar__badge").exists()).toBe(false)
  })

  it("porte un indicateur décoratif et partage la largeur avec fill", () => {
    const bar = mountBar({ fill: true })
    expect(bar.get(".rt-tab-bar__indicator").attributes("aria-hidden")).toBe("true")
    expect(bar.classes()).toContain("rt-tab-bar--fill")
  })

  it("applique la variante", () => {
    expect(mountBar({ variant: "secondary" }).classes()).toContain("rt-tab-bar--secondary")
  })

  it("n'a aucune violation axe", async () => {
    const bar = mountBar()
    const results = await axe.run(bar.element, {
      rules: { region: { enabled: false }, "aria-valid-attr-value": { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
