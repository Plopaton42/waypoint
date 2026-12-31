// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, beforeAll, describe, expect, it } from "vitest"
import { h, nextTick } from "vue"
import Drawer from "./Drawer.vue"

beforeAll(() => {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})
enableAutoUnmount(afterEach)
// Le tiroir est monté dans un portail : on laisse passer un tour.
const flush = async () => {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
  await nextTick()
}
const mountDrawer = (props: Record<string, unknown> = {}, slots: Record<string, unknown> = {}) =>
  mount(Drawer, {
    props: { title: "Filtrer les bons", open: true, side: "bottom", ...props },
    slots: { default: () => h("p", "Contenu du tiroir"), ...slots },
    attachTo: document.body,
  })
const drawer = () => document.body.querySelector<HTMLElement>(".rt-drawer")

describe("Drawer", () => {
  it("ouvert : un dialogue nommé par son titre, décrit par sa description", async () => {
    mountDrawer({ description: "Le tri s'applique à toute la liste." })
    await flush()
    const node = drawer()!
    expect(node.getAttribute("role")).toBe("dialog")
    const title = document.getElementById(node.getAttribute("aria-labelledby")!)
    expect(title?.textContent).toBe("Filtrer les bons")
    const description = document.getElementById(node.getAttribute("aria-describedby")!)
    expect(description?.textContent).toBe("Le tri s'applique à toute la liste.")
  })

  it("fermé : rien dans la page", async () => {
    mountDrawer({ open: false })
    await flush()
    expect(drawer()).toBeNull()
  })

  it("en bas : la poignée, sauf si showHandle est faux", async () => {
    const wrapper = mountDrawer()
    await flush()
    expect(drawer()!.classList.contains("rt-drawer--bottom")).toBe(true)
    expect(drawer()!.querySelector(".rt-drawer__handle")).not.toBeNull()
    await wrapper.setProps({ showHandle: false })
    expect(drawer()!.querySelector(".rt-drawer__handle")).toBeNull()
  })

  it("à droite : pas de poignée", async () => {
    mountDrawer({ side: "right" })
    await flush()
    expect(drawer()!.classList.contains("rt-drawer--right")).toBe(true)
    expect(drawer()!.querySelector(".rt-drawer__handle")).toBeNull()
  })

  it("auto : à droite dans une fenêtre large", async () => {
    mountDrawer({ side: "auto" })
    await flush()
    expect(drawer()!.classList.contains("rt-drawer--right")).toBe(true)
  })

  it("le bouton de fermeture émet update:open à false", async () => {
    const wrapper = mountDrawer()
    await flush()
    drawer()!.querySelector<HTMLElement>('[aria-label="Fermer"]')!.click()
    await flush()
    expect(wrapper.emitted("update:open")?.[0]?.[0]).toBe(false)
  })

  it("showBack : le bouton de retour émet back ; showClose à faux retire la fermeture", async () => {
    const wrapper = mountDrawer({ showBack: true, showClose: false })
    await flush()
    drawer()!.querySelector<HTMLElement>('[aria-label="Retour"]')!.click()
    expect(wrapper.emitted("back")).toHaveLength(1)
    expect(drawer()!.querySelector('[aria-label="Fermer"]')).toBeNull()
  })

  it("le pied n'existe qu'avec le slot footer", async () => {
    mountDrawer()
    await flush()
    expect(drawer()!.querySelector(".rt-drawer__footer")).toBeNull()
  })

  it("avec un pied : les actions y sont rendues", async () => {
    mountDrawer({}, { footer: () => h("button", { type: "button" }, "Appliquer") })
    await flush()
    expect(drawer()!.querySelector(".rt-drawer__footer button")?.textContent).toBe("Appliquer")
  })

  it("dans une zone bornée : le tiroir s'y attache", async () => {
    const zone = document.createElement("div")
    zone.setAttribute("data-rt-boundary", "")
    document.body.appendChild(zone)
    mount(Drawer, {
      props: { title: "Filtrer", open: true, side: "bottom" },
      slots: { default: () => h("p", "Contenu") },
      attachTo: zone,
    })
    await flush()
    expect(zone.querySelector(".rt-drawer--contained")).not.toBeNull()
    zone.remove()
  })

  it("n'a pas de défaut d'accessibilité", async () => {
    mountDrawer({ description: "Le tri s'applique à toute la liste.", showBack: true })
    await flush()
    const results = await axe.run(drawer()!, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })

  describe("clavier", () => {
    const focused = () => document.activeElement as HTMLElement | null
    // Un tiroir fermé, avec son déclencheur, un champ dans le corps et une action dans le pied.
    const mountWithTrigger = () =>
      mountDrawer(
        { open: undefined },
        {
          trigger: () => h("button", { type: "button", id: "opener" }, "Filtrer"),
          default: () => h("input", { type: "text", "aria-label": "Recherche" }),
          footer: () => h("button", { type: "button" }, "Appliquer"),
        },
      )
    const opener = () => document.getElementById("opener")

    it("Entrée sur le déclencheur : ouvre le tiroir, qui prend le focus", async () => {
      const user = userEvent.setup()
      const wrapper = mountWithTrigger()
      await flush()
      expect(drawer()).toBeNull()
      await user.tab()
      expect(focused()).toBe(opener())
      await user.keyboard("{Enter}")
      await flush()
      expect(wrapper.emitted("update:open")).toEqual([[true]])
      expect(drawer()).not.toBeNull()
      expect(drawer()!.contains(focused())).toBe(true)
    })

    it("Espace sur le déclencheur : ouvre le tiroir", async () => {
      const user = userEvent.setup()
      const wrapper = mountWithTrigger()
      await flush()
      await user.tab()
      await user.keyboard(" ")
      await flush()
      expect(wrapper.emitted("update:open")).toEqual([[true]])
      expect(drawer()).not.toBeNull()
      expect(drawer()!.contains(focused())).toBe(true)
    })

    it("Tab : parcourt les éléments du tiroir, sans en sortir", async () => {
      const user = userEvent.setup()
      mountWithTrigger()
      await flush()
      await user.tab()
      await user.keyboard("{Enter}")
      await flush()
      const close = drawer()!.querySelector<HTMLElement>('[aria-label="Fermer"]')
      const field = drawer()!.querySelector<HTMLElement>("input")
      const apply = drawer()!.querySelector<HTMLElement>(".rt-drawer__footer button")
      const seen: (HTMLElement | null)[] = []
      for (let step = 0; step < 6; step++) {
        await user.tab()
        expect(drawer()!.contains(focused())).toBe(true)
        seen.push(focused())
      }
      // Les trois éléments sont atteints, dans l'ordre, et le parcours boucle.
      const start = seen.indexOf(close)
      expect(start).toBeGreaterThanOrEqual(0)
      expect(seen.slice(start, start + 3)).toEqual([close, field, apply])
      expect(seen[start + 3]).not.toBe(opener())
      await user.tab({ shift: true })
      expect(drawer()!.contains(focused())).toBe(true)
    })

    it("Échap : ferme le tiroir et rend le focus au déclencheur", async () => {
      const user = userEvent.setup()
      const wrapper = mountWithTrigger()
      await flush()
      await user.tab()
      await user.keyboard("{Enter}")
      await flush()
      expect(drawer()).not.toBeNull()
      await user.keyboard("{Escape}")
      await flush()
      expect(wrapper.emitted("update:open")?.at(-1)).toEqual([false])
      expect(drawer()?.getAttribute("data-state") ?? "closed").toBe("closed")
      expect(focused()).toBe(opener())
    })

    it("Échap : sans déclencheur, rend le focus à l'élément qui a demandé l'ouverture", async () => {
      const user = userEvent.setup()
      const asker = document.createElement("button")
      document.body.appendChild(asker)
      const wrapper = mountDrawer({ open: false })
      await flush()
      asker.focus()
      await wrapper.setProps({ open: true })
      await flush()
      expect(drawer()!.contains(focused())).toBe(true)
      await user.keyboard("{Escape}")
      await wrapper.setProps({ open: false })
      await flush()
      expect(focused()).toBe(asker)
      asker.remove()
    })
  })
})
