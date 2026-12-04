// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount, type VueWrapper } from "@vue/test-utils"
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
      rules: { region: { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})

describe("TabBar au clavier", () => {
  // Quatre onglets, dont un indisponible au milieu du parcours.
  const tabsItems = [...items, { value: "annee", label: "Année" }]
  // La barre suit v-model : la valeur émise est renvoyée en prop, comme le ferait le parent.
  const mountKeyboardBar = (modelValue = "jour") => {
    const bar: VueWrapper = mountBar({
      items: tabsItems,
      modelValue,
      "onUpdate:modelValue": (value: string) => bar.setProps({ modelValue: value }),
    })
    return bar
  }
  const tabs = (bar: VueWrapper) =>
    bar.findAll('[role="tab"]').map((tab) => tab.element as HTMLElement)
  const selected = (bar: VueWrapper) =>
    tabs(bar).map((tab) => tab.getAttribute("aria-selected") === "true")

  it("Tab : entre dans la barre sur l'onglet actif, puis en sort", async () => {
    const user = userEvent.setup()
    const bar = mountKeyboardBar("semaine")
    await user.tab()
    expect(document.activeElement).toBe(tabs(bar)[1])
    await user.tab()
    expect(document.activeElement).toBe(document.body)
    expect(bar.emitted("update:modelValue")).toBeUndefined()
  })

  it("Flèche droite : passe à l'onglet suivant et l'active, en sautant l'indisponible", async () => {
    const user = userEvent.setup()
    const bar = mountKeyboardBar()
    await user.tab()
    await user.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(tabs(bar)[1])
    expect(bar.emitted("update:modelValue")).toEqual([["semaine"]])
    expect(selected(bar)).toEqual([false, true, false, false])
    // « Mois » est indisponible : la flèche va à « Année ».
    await user.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(tabs(bar)[3])
    expect(bar.emitted("update:modelValue")?.at(-1)).toEqual(["annee"])
    expect(selected(bar)).toEqual([false, false, false, true])
  })

  it("Flèche droite sur le dernier onglet : revient au premier", async () => {
    const user = userEvent.setup()
    const bar = mountKeyboardBar("annee")
    await user.tab()
    await user.keyboard("{ArrowRight}")
    expect(document.activeElement).toBe(tabs(bar)[0])
    expect(bar.emitted("update:modelValue")).toEqual([["jour"]])
    expect(selected(bar)).toEqual([true, false, false, false])
  })

  it("Flèche gauche : passe à l'onglet précédent et l'active, en boucle", async () => {
    const user = userEvent.setup()
    const bar = mountKeyboardBar("semaine")
    await user.tab()
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(tabs(bar)[0])
    expect(bar.emitted("update:modelValue")).toEqual([["jour"]])
    // Depuis le premier onglet, la flèche gauche boucle sur le dernier.
    await user.keyboard("{ArrowLeft}")
    expect(document.activeElement).toBe(tabs(bar)[3])
    expect(bar.emitted("update:modelValue")?.at(-1)).toEqual(["annee"])
    expect(selected(bar)).toEqual([false, false, false, true])
  })

  it("Début, Fin : va au premier ou au dernier onglet", async () => {
    const user = userEvent.setup()
    const bar = mountKeyboardBar("semaine")
    await user.tab()
    await user.keyboard("{End}")
    expect(document.activeElement).toBe(tabs(bar)[3])
    expect(selected(bar)).toEqual([false, false, false, true])
    await user.keyboard("{Home}")
    expect(document.activeElement).toBe(tabs(bar)[0])
    expect(selected(bar)).toEqual([true, false, false, false])
    expect(bar.emitted("update:modelValue")).toEqual([["annee"], ["jour"]])
  })
})
