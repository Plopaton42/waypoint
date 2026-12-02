// @vitest-environment jsdom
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
})
