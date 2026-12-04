// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, beforeAll, describe, expect, it } from "vitest"
import { h, nextTick } from "vue"
import Tooltip from "./Tooltip.vue"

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

const trigger = () => h("button", { type: "button" }, "Enregistrer")
const mountTooltip = (props: Record<string, unknown> = {}) =>
  mount(Tooltip, {
    props: { label: "Enregistre le brouillon", ...props },
    slots: { trigger },
    attachTo: document.body,
  })
const bubble = () => document.body.querySelector<HTMLElement>(".rt-tooltip")

describe("Tooltip", () => {
  it("sans déclencheur : la bulle seule, avec son pointeur placé par side et align", () => {
    const tip = mount(Tooltip, { props: { label: "Supprimer", side: "left", align: "start" } })
    expect(tip.classes()).toEqual(["rt-tooltip", "rt-tooltip--left", "rt-tooltip--start"])
    expect(tip.attributes("role")).toBe("tooltip")
    expect(tip.text()).toBe("Supprimer")
    expect(tip.get(".rt-tooltip__tip").attributes("aria-hidden")).toBe("true")
  })

  it("fermé par défaut : seul le déclencheur est rendu", () => {
    const wrapper = mountTooltip()
    expect(wrapper.get("button").text()).toBe("Enregistrer")
    expect(bubble()).toBeNull()
  })

  it("ouvert : la bulle porte le texte, le côté et l'alignement", async () => {
    mountTooltip({ open: true, side: "right", align: "start" })
    await flush()
    expect(bubble()?.textContent).toContain("Enregistre le brouillon")
    // Le pointeur est à droite de la bulle : elle s'ouvre à gauche du déclencheur.
    expect(bubble()?.getAttribute("data-side")).toBe("left")
    expect(bubble()?.getAttribute("data-align")).toBe("start")
    expect(bubble()?.querySelector(".rt-tooltip__pointer")).not.toBeNull()
  })

  it("relie la bulle au déclencheur par aria-describedby et role=tooltip", async () => {
    const wrapper = mountTooltip({ open: true })
    await flush()
    const described = wrapper.get("button").attributes("aria-describedby")
    expect(described).toBeTruthy()
    const tip = document.getElementById(described!)
    expect(tip?.getAttribute("role")).toBe("tooltip")
    expect(tip?.textContent).toContain("Enregistre le brouillon")
  })

  it("s'ouvre au focus clavier et émet update:open", async () => {
    const wrapper = mountTooltip()
    await wrapper.get("button").trigger("focus")
    await flush()
    expect(wrapper.emitted("update:open")?.[0]).toEqual([true])
    expect(bubble()).not.toBeNull()
  })

  it("désactivé : ne s'ouvre pas au focus", async () => {
    const wrapper = mountTooltip({ disabled: true })
    await wrapper.get("button").trigger("focus")
    await flush()
    expect(bubble()).toBeNull()
  })

  it("le slot par défaut remplace le texte", async () => {
    mount(Tooltip, {
      props: { label: "Raccourci", open: true },
      slots: { trigger, default: () => h("strong", "Ctrl + S") },
      attachTo: document.body,
    })
    await flush()
    expect(bubble()?.querySelector("strong")?.textContent).toBe("Ctrl + S")
  })

  it("n'a aucune violation axe, bulle ouverte", async () => {
    mountTooltip({ open: true })
    await flush()
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})

describe("Tooltip au clavier", () => {
  it("Tab : le focus sur le déclencheur ouvre la bulle, sans délai", async () => {
    const user = userEvent.setup()
    // Un délai de survol très long : si la bulle s'ouvre, c'est que le focus ne l'attend pas.
    const wrapper = mountTooltip({ delayDuration: 60000 })
    expect(bubble()).toBeNull()
    await user.tab()
    await flush()
    const button = wrapper.get("button")
    expect(document.activeElement).toBe(button.element)
    expect(wrapper.emitted("update:open")).toEqual([[true]])
    expect(bubble()?.textContent).toContain("Enregistre le brouillon")
    expect(document.getElementById(button.attributes("aria-describedby")!)?.textContent).toContain(
      "Enregistre le brouillon",
    )
  })

  it("Tab : quitter le déclencheur referme la bulle", async () => {
    const user = userEvent.setup()
    const wrapper = mountTooltip()
    await user.tab()
    await flush()
    expect(bubble()).not.toBeNull()
    await user.tab()
    await flush()
    expect(wrapper.emitted("update:open")?.at(-1)).toEqual([false])
    expect(bubble()).toBeNull()
  })

  it("Échap : ferme la bulle, le focus reste sur le déclencheur", async () => {
    const user = userEvent.setup()
    const wrapper = mountTooltip()
    await user.tab()
    await flush()
    expect(bubble()).not.toBeNull()
    await user.keyboard("{Escape}")
    await flush()
    expect(wrapper.emitted("update:open")?.at(-1)).toEqual([false])
    expect(bubble()).toBeNull()
    expect(document.activeElement).toBe(wrapper.get("button").element)
  })

  it("Tab : désactivé, le focus n'ouvre pas la bulle", async () => {
    const user = userEvent.setup()
    const wrapper = mountTooltip({ disabled: true })
    await user.tab()
    await flush()
    expect(document.activeElement).toBe(wrapper.get("button").element)
    expect(bubble()).toBeNull()
  })
})
