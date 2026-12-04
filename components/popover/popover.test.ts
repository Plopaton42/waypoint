// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, beforeAll, describe, expect, it } from "vitest"
import { h, nextTick } from "vue"
import Popover from "./Popover.vue"

beforeAll(() => {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})
enableAutoUnmount(afterEach)
// Le contenu est monté dans un portail, après le calcul de position : on laisse passer un tour.
const flush = async () => {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
  await nextTick()
}

const mountPopover = (props: Record<string, unknown> = {}) =>
  mount(Popover, {
    props: { ariaLabel: "Filtres", ...props },
    slots: {
      trigger: () => h("button", { type: "button" }, "Filtrer"),
      default: () => h("p", "Contenu du panneau"),
    },
    attachTo: document.body,
  })
const panel = () => document.body.querySelector<HTMLElement>(".rt-popover")

describe("Popover", () => {
  it("sans déclencheur : le panneau seul, avec son pointeur placé par side et align", () => {
    const panel = mount(Popover, {
      props: { side: "bottom", align: "end" },
      slots: { default: () => h("p", "Contenu") },
    })
    expect(panel.classes()).toEqual(["rt-popover", "rt-popover--bottom", "rt-popover--end"])
    expect(panel.get(".rt-popover__content").text()).toBe("Contenu")
    expect(panel.get(".rt-popover__tip").attributes("aria-hidden")).toBe("true")
  })

  it("fermé par défaut : le déclencheur annonce aria-expanded=false", () => {
    const wrapper = mountPopover()
    expect(wrapper.get("button").attributes("aria-expanded")).toBe("false")
    expect(panel()).toBeNull()
  })

  it("s'ouvre au clic, émet update:open et annonce aria-expanded=true", async () => {
    const wrapper = mountPopover()
    await wrapper.get("button").trigger("click")
    await flush()
    expect(wrapper.emitted("update:open")?.[0]).toEqual([true])
    expect(wrapper.get("button").attributes("aria-expanded")).toBe("true")
    expect(panel()?.textContent).toContain("Contenu du panneau")
  })

  it("ouvert : role=dialog, nom accessible, côté et alignement", async () => {
    mountPopover({ open: true, side: "top", align: "end" })
    await flush()
    expect(panel()?.getAttribute("role")).toBe("dialog")
    expect(panel()?.getAttribute("aria-label")).toBe("Filtres")
    // Le pointeur est en haut du panneau : il s'ouvre sous le déclencheur.
    expect(panel()?.getAttribute("data-side")).toBe("bottom")
    expect(panel()?.getAttribute("data-align")).toBe("end")
    expect(panel()?.querySelector(".rt-popover__pointer")).not.toBeNull()
  })

  it("se ferme avec Échap", async () => {
    const wrapper = mountPopover()
    await wrapper.get("button").trigger("click")
    await flush()
    panel()?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
    await flush()
    expect(wrapper.emitted("update:open")?.at(-1)).toEqual([false])
  })

  it("n'a aucune violation axe, panneau ouvert", async () => {
    mountPopover({ open: true })
    await flush()
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})

describe("Popover au clavier", () => {
  // Une page réaliste : un bouton avant, le déclencheur, un bouton après, et deux contrôles
  // dans le panneau.
  const mountPage = () =>
    mount(
      {
        render: () =>
          h("div", [
            h("button", { type: "button", id: "before" }, "Avant"),
            h(
              Popover,
              { ariaLabel: "Filtres" },
              {
                trigger: () => h("button", { type: "button", id: "trigger" }, "Filtrer"),
                default: () => [
                  h("button", { type: "button", id: "first" }, "Marque"),
                  h("button", { type: "button", id: "last" }, "Appliquer"),
                ],
              },
            ),
            h("button", { type: "button", id: "after" }, "Après"),
          ]),
      },
      { attachTo: document.body },
    )
  const byId = (id: string) => document.getElementById(id)
  const expanded = () => byId("trigger")?.getAttribute("aria-expanded")
  const openWith = async (user: ReturnType<typeof userEvent.setup>, key: string) => {
    byId("trigger")?.focus()
    await user.keyboard(key)
    await flush()
  }

  it("Entrée sur le déclencheur : ouvre le panneau, le focus y entre", async () => {
    const user = userEvent.setup()
    mountPage()
    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(byId("trigger"))
    await user.keyboard("{Enter}")
    await flush()
    expect(expanded()).toBe("true")
    expect(panel()).not.toBeNull()
    expect(panel()?.contains(document.activeElement)).toBe(true)
  })

  it("Espace sur le déclencheur : ouvre le panneau, le focus y entre", async () => {
    const user = userEvent.setup()
    mountPage()
    await openWith(user, " ")
    expect(expanded()).toBe("true")
    expect(panel()?.contains(document.activeElement)).toBe(true)
  })

  it("Entrée sur le déclencheur, panneau ouvert : le ferme", async () => {
    const user = userEvent.setup()
    mountPage()
    await openWith(user, "{Enter}")
    byId("trigger")?.focus()
    await user.keyboard("{Enter}")
    await flush()
    expect(expanded()).toBe("false")
    expect(panel()).toBeNull()
    expect(document.activeElement).toBe(byId("trigger"))
  })

  it("Espace sur le déclencheur, panneau ouvert : le ferme", async () => {
    const user = userEvent.setup()
    mountPage()
    await openWith(user, " ")
    byId("trigger")?.focus()
    await user.keyboard(" ")
    await flush()
    expect(expanded()).toBe("false")
    expect(panel()).toBeNull()
    expect(document.activeElement).toBe(byId("trigger"))
  })

  it("Tab : parcourt les éléments du panneau", async () => {
    const user = userEvent.setup()
    mountPage()
    await openWith(user, "{Enter}")
    expect(document.activeElement).toBe(byId("first"))
    await user.tab()
    expect(document.activeElement).toBe(byId("last"))
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(byId("first"))
  })

  // Manque : Tab sur le dernier élément reboucle sur le premier du panneau au lieu de rejoindre la page.
  it.fails("Tab : après le dernier élément du panneau, revient au reste de la page", async () => {
    const user = userEvent.setup()
    mountPage()
    await openWith(user, "{Enter}")
    await user.tab()
    expect(document.activeElement).toBe(byId("last"))
    await user.tab()
    await flush()
    expect(document.activeElement).toBe(byId("after"))
  })

  it("Échap : ferme le panneau et rend le focus au déclencheur", async () => {
    const user = userEvent.setup()
    mountPage()
    await openWith(user, "{Enter}")
    await user.tab()
    expect(panel()?.contains(document.activeElement)).toBe(true)
    await user.keyboard("{Escape}")
    await flush()
    expect(expanded()).toBe("false")
    expect(panel()).toBeNull()
    expect(document.activeElement).toBe(byId("trigger"))
  })
})
