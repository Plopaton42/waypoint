// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { nextTick } from "vue"
import FilterSelect from "./FilterSelect.vue"

enableAutoUnmount(afterEach)
// jsdom ne sait pas faire défiler : Reka ramène l'option active dans la vue.
Element.prototype.scrollIntoView = () => {}
const items = [
  { value: "attente", label: "En attente", count: 3 },
  { value: "ok", label: "Accordé", count: 8 },
  { value: "refuse", label: "Refusé", count: 5, disabled: true },
]
const mountFilter = (props: Record<string, unknown> = {}) =>
  mount(FilterSelect, { props: { label: "Statut", items, ...props }, attachTo: document.body })
const flush = async () => {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
  await nextTick()
}
// Un choix est une ligne de Radio (choix unique) ou une Checkbox (choix multiple).
const options = () => [
  ...document.querySelectorAll<HTMLElement>(
    ".rt-filter-select__options .rt-radio__item, .rt-filter-select__options .rt-checkbox",
  ),
]
const checked = (node: HTMLElement) => node.querySelector('[data-state="checked"]') !== null
const option = (label: string) => options().find((node) => node.textContent?.includes(label))!
const button = (label: string) =>
  [...document.querySelectorAll<HTMLButtonElement>(".rt-filter-select__footer button")].find(
    (node) => node.textContent?.includes(label),
  )!

describe("FilterSelect", () => {
  it("rend une puce nommée par le critère, panneau fermé", () => {
    const filter = mountFilter()
    const trigger = filter.find(".rt-filter-select__trigger")
    expect(trigger.element.tagName).toBe("BUTTON")
    expect(trigger.attributes("aria-label")).toBe("Statut")
    expect(trigger.attributes("aria-expanded")).toBe("false")
    expect(trigger.attributes("aria-haspopup")).toBe("dialog")
    expect(filter.find(".rt-filter-select__value").text()).toBe("Statut")
    expect(filter.find(".rt-filter-select").classes()).not.toContain("rt-filter-select--selected")
    expect(options()).toHaveLength(0)
  })

  it("applique la taille à la puce et au panneau", async () => {
    expect(mountFilter().find(".rt-filter-select").classes()).toContain("rt-filter-select--sm")
    mountFilter({ size: "lg", open: true })
    await flush()
    expect(document.querySelector(".rt-filter-select__panel--lg")).not.toBeNull()
  })

  it("ouvre une liste d'options avec leurs compteurs", async () => {
    const filter = mountFilter({ open: true })
    await flush()
    expect(document.querySelector('.rt-filter-select__options [role="radiogroup"]')).not.toBeNull()
    expect(
      options().map((node) => [
        node.querySelector(".rt-radio__label")?.textContent,
        node.querySelector(".rt-radio__count")?.textContent,
      ]),
    ).toEqual([
      ["En attente", "3"],
      ["Accordé", "8"],
      ["Refusé", "5"],
    ])
    expect(option("Refusé").querySelector("input")?.disabled).toBe(true)
    expect(filter.find(".rt-filter-select").classes()).toContain("rt-filter-select--open")
    // Choix unique : pas de pied de panneau.
    expect(document.querySelector(".rt-filter-select__footer")).toBeNull()
  })

  it("en choix unique, applique au clic et referme", async () => {
    const filter = mountFilter({ open: true })
    await flush()
    option("Accordé").click()
    await flush()
    expect(filter.emitted("update:modelValue")).toEqual([["ok"]])
    expect(filter.emitted("update:open")?.at(-1)).toEqual([false])
  })

  it("affiche le choix unique posé à la place du critère, et le nomme", () => {
    const filter = mountFilter({ modelValue: "ok" })
    expect(filter.find(".rt-filter-select__value").text()).toBe("Accordé")
    expect(filter.find(".rt-filter-select__trigger").attributes("aria-label")).toBe(
      "Statut : Accordé",
    )
    expect(filter.find(".rt-filter-select").classes()).toContain("rt-filter-select--selected")
    expect(filter.find(".rt-filter-select__badge").exists()).toBe(false)
  })

  it("en choix multiple, n'applique qu'avec le bouton Appliquer", async () => {
    const filter = mountFilter({ multiple: true, modelValue: ["attente"], open: true })
    await flush()
    expect(checked(option("En attente"))).toBe(true)
    option("Accordé").click()
    await flush()
    expect(filter.emitted("update:modelValue")).toBeUndefined()
    button("Appliquer").click()
    await flush()
    expect(filter.emitted("update:modelValue")).toEqual([[["attente", "ok"]]])
    expect(filter.emitted("update:open")?.at(-1)).toEqual([false])
  })

  it("en choix multiple, Réinitialiser décoche tout sans appliquer", async () => {
    const filter = mountFilter({ multiple: true, modelValue: ["attente", "ok"], open: true })
    await flush()
    button("Réinitialiser").click()
    await flush()
    expect(options().filter(checked)).toEqual([])
    expect(filter.emitted("update:modelValue")).toBeUndefined()
  })

  it("compte les choix multiples posés dans la puce", () => {
    const filter = mountFilter({ multiple: true, modelValue: ["attente", "ok"] })
    expect(filter.find(".rt-filter-select__value").text()).toBe("Statut")
    expect(filter.find(".rt-filter-select__badge").text()).toBe("2")
    expect(filter.find(".rt-filter-select__trigger").attributes("aria-label")).toBe(
      "Statut : En attente, Accordé",
    )
  })

  it("retire le filtre avec la croix, sans ouvrir le panneau", async () => {
    const single = mountFilter({ modelValue: "ok", dismissible: true })
    const clear = single.find(".rt-filter-select__clear")
    expect(clear.attributes("aria-label")).toBe("Effacer le filtre : Statut")
    await clear.trigger("click")
    expect(single.emitted("update:modelValue")).toEqual([[undefined]])
    expect(single.emitted("update:open")).toBeUndefined()
    const many = mountFilter({ multiple: true, modelValue: ["ok"], dismissible: true })
    await many.find(".rt-filter-select__clear").trigger("click")
    expect(many.emitted("update:modelValue")).toEqual([[[]]])
    // Sans filtre posé, ou sans `dismissible`, pas de croix.
    expect(mountFilter({ dismissible: true }).find(".rt-filter-select__clear").exists()).toBe(false)
    expect(mountFilter({ modelValue: "ok" }).find(".rt-filter-select__clear").exists()).toBe(false)
  })

  it("montre un en-tête avec le total et un bouton de fermeture", async () => {
    const filter = mountFilter({ open: true, showHeader: true })
    await flush()
    expect(document.querySelector(".rt-filter-select__title")?.textContent).toMatch(
      /Statut\s*\(16\)/,
    )
    const close = document.querySelector<HTMLButtonElement>(".rt-filter-select__close")!
    expect(close.getAttribute("aria-label")).toBe("Fermer")
    close.click()
    await flush()
    expect(filter.emitted("update:open")?.at(-1)).toEqual([false])
  })

  it("désactivé, ne s'ouvre pas et n'a pas de croix", () => {
    const filter = mountFilter({ disabled: true, modelValue: "ok", dismissible: true })
    expect(filter.find(".rt-filter-select__trigger").attributes("disabled")).toBeDefined()
    expect(filter.find(".rt-filter-select__clear").exists()).toBe(false)
  })

  it("n'a pas de violation axe, fermé comme ouvert", async () => {
    mountFilter({ multiple: true, modelValue: ["ok"], open: true, showHeader: true })
    await flush()
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } })
    expect(results.violations.map((violation) => violation.id)).toEqual([])
  })

  it("sans choix, devient une puce à bascule, sans chevron ni panneau", async () => {
    const filter = mount(FilterSelect, { props: { label: "Urgent" }, attachTo: document.body })
    const trigger = filter.find(".rt-filter-select__trigger")
    expect(filter.find(".rt-filter-select").classes()).toContain("rt-filter-select--toggle")
    expect(filter.find(".rt-filter-select__chevron").exists()).toBe(false)
    expect(trigger.attributes("aria-pressed")).toBe("false")
    expect(trigger.attributes("aria-haspopup")).toBeUndefined()
    await trigger.trigger("click")
    expect(filter.emitted("update:modelValue")).toEqual([[true]])
    await filter.setProps({ modelValue: true })
    expect(trigger.attributes("aria-pressed")).toBe("true")
    expect(filter.find(".rt-filter-select").classes()).toContain("rt-filter-select--selected")
    // Sans `dismissible`, pas de croix. Avec, une croix décorative : le bouton entier l'éteint.
    expect(filter.find(".rt-filter-select__chevron").exists()).toBe(false)
    await filter.setProps({ dismissible: true })
    expect(filter.find(".rt-filter-select__chevron").attributes("aria-hidden")).toBe("true")
    expect(filter.findAll("button")).toHaveLength(1)
    await trigger.trigger("click")
    expect(filter.emitted("update:modelValue")?.at(-1)).toEqual([false])
    const results = await axe.run(filter.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })

  it("avec un seul choix, bascule sur sa value", async () => {
    const filter = mount(FilterSelect, {
      props: { label: "Urgent", items: [{ value: "urgent", label: "Urgent", count: 2 }] },
    })
    expect(filter.find(".rt-badge").text()).toBe("2")
    await filter.find(".rt-filter-select__trigger").trigger("click")
    expect(filter.emitted("update:modelValue")).toEqual([["urgent"]])
    await filter.setProps({ modelValue: "urgent" })
    await filter.find(".rt-filter-select__trigger").trigger("click")
    expect(filter.emitted("update:modelValue")?.at(-1)).toEqual([undefined])
  })

  it("affiche un badge dans la puce, sauf quand le compteur des choix le remplace", () => {
    const filter = mountFilter({ badge: 7, badgeIntent: "warning" })
    expect(filter.find(".rt-badge").text()).toBe("7")
    expect(filter.find(".rt-badge").classes()).toEqual(
      expect.arrayContaining(["rt-badge--warning", "rt-badge--soft", "rt-badge--md"]),
    )
    expect(mountFilter({ badge: 7, size: "lg" }).find(".rt-badge").classes()).toContain(
      "rt-badge--xl",
    )
    const posed = mountFilter({ badge: 7, multiple: true, modelValue: ["ok"] })
    expect(posed.find(".rt-badge").exists()).toBe(false)
    expect(posed.find(".rt-filter-select__badge").text()).toBe("1")
  })

  it("panel=drawer : les choix s'ouvrent dans un tiroir, avec les actions dans son pied", async () => {
    const wrapper = mountFilter({ panel: "drawer", multiple: true })
    await wrapper.find(".rt-filter-select__trigger").trigger("click")
    await flush()
    const drawer = document.querySelector<HTMLElement>(".rt-drawer")!
    expect(drawer.querySelector(".rt-drawer__title")?.textContent).toBe("Statut")
    expect(drawer.querySelectorAll(".rt-checkbox")).toHaveLength(items.length)
    expect(document.querySelector(".rt-filter-select__panel")).toBeNull()
    option(items[0]!.label).click()
    await flush()
    const apply = [...drawer.querySelectorAll<HTMLButtonElement>(".rt-drawer__footer button")].at(
      -1,
    )!
    apply.click()
    await flush()
    expect(wrapper.emitted("update:modelValue")?.at(-1)?.[0]).toEqual([items[0]!.value])
    expect(wrapper.emitted("update:open")?.at(-1)?.[0]).toBe(false)
  })

  it("panel=auto : un panneau ancré dans une fenêtre large", async () => {
    const wrapper = mountFilter({ panel: "auto" })
    await wrapper.find(".rt-filter-select__trigger").trigger("click")
    await flush()
    expect(document.querySelector(".rt-filter-select__panel")).not.toBeNull()
    expect(document.querySelector(".rt-drawer")).toBeNull()
  })

  describe("zone étroite", () => {
    const width = window.innerWidth
    afterEach(() => {
      window.innerWidth = width
    })

    it("panel=auto : le focus entre dans le tiroir dès la première ouverture, et revient à la puce", async () => {
      window.innerWidth = 390
      const wrapper = mountFilter({ panel: "auto", multiple: true })
      const trigger = wrapper.find<HTMLElement>(".rt-filter-select__trigger").element
      for (const opening of ["première", "deuxième"]) {
        trigger.focus()
        await userEvent.keyboard("{Enter}")
        await flush()
        const drawer = document.querySelector(".rt-drawer")
        expect(drawer?.contains(document.activeElement), `${opening} ouverture`).toBe(true)
        await userEvent.keyboard("{Escape}")
        await flush()
        expect(document.activeElement, `${opening} fermeture`).toBe(trigger)
      }
    })

    it("panel=auto : ouvert dès l'arrivée dans la page, il ne prend pas le focus", async () => {
      window.innerWidth = 390
      mountFilter({ panel: "auto", open: true })
      await flush()
      const drawer = document.querySelector(".rt-drawer")
      expect(drawer).not.toBeNull()
      expect(drawer!.contains(document.activeElement)).toBe(false)
    })
  })

  describe("clavier", () => {
    const focused = () => document.activeElement as HTMLElement | null
    const panel = () => document.querySelector<HTMLElement>(".rt-filter-select__panel")
    const radios = () => [...panel()!.querySelectorAll<HTMLInputElement>('input[type="radio"]')]
    const boxes = () => [...panel()!.querySelectorAll<HTMLElement>('[role="checkbox"]')]
    // Ouvre le panneau au clavier depuis la puce.
    const openWith = async (key: string, props: Record<string, unknown> = {}) => {
      const user = userEvent.setup()
      const filter = mountFilter(props)
      const trigger = filter.find(".rt-filter-select__trigger").element as HTMLElement
      await user.tab()
      expect(focused()).toBe(trigger)
      await user.keyboard(key)
      await flush()
      return { user, filter, trigger }
    }

    it("Entrée sur la puce : ouvre le panneau, qui prend le focus", async () => {
      const { filter, trigger } = await openWith("{Enter}")
      expect(filter.emitted("update:open")).toEqual([[true]])
      expect(trigger.getAttribute("aria-expanded")).toBe("true")
      expect(panel()).not.toBeNull()
      expect(panel()!.contains(focused())).toBe(true)
    })

    it("Espace sur la puce : ouvre le panneau", async () => {
      const { filter, trigger } = await openWith(" ")
      expect(filter.emitted("update:open")).toEqual([[true]])
      expect(trigger.getAttribute("aria-expanded")).toBe("true")
      expect(panel()!.contains(focused())).toBe(true)
    })

    it("Entrée et Espace sur une puce sans panneau : l'allument et l'éteignent", async () => {
      const user = userEvent.setup()
      const filter = mount(FilterSelect, { props: { label: "Urgent" }, attachTo: document.body })
      const trigger = filter.find(".rt-filter-select__trigger")
      await user.tab()
      expect(focused()).toBe(trigger.element)
      await user.keyboard("{Enter}")
      expect(filter.emitted("update:modelValue")).toEqual([[true]])
      await filter.setProps({ modelValue: true })
      expect(trigger.attributes("aria-pressed")).toBe("true")
      await user.keyboard(" ")
      expect(filter.emitted("update:modelValue")?.at(-1)).toEqual([false])
    })

    it("Espace dans la liste, choix unique : choisit l'option et referme", async () => {
      const { user, filter, trigger } = await openWith("{Enter}")
      expect(focused()).toBe(radios()[0])
      await user.keyboard(" ")
      await flush()
      expect(filter.emitted("update:modelValue")).toEqual([["attente"]])
      expect(filter.emitted("update:open")?.at(-1)).toEqual([false])
      expect(focused()).toBe(trigger)
    })

    it("Entrée dans la liste, choix unique : choisit l'option et referme", async () => {
      const { user, filter } = await openWith("{Enter}")
      expect(focused()).toBe(radios()[0])
      await user.keyboard("{Enter}")
      await flush()
      expect(filter.emitted("update:modelValue")).toEqual([["attente"]])
      expect(filter.emitted("update:open")?.at(-1)).toEqual([false])
    })

    it("Espace dans la liste, choix multiple : coche la case sans appliquer", async () => {
      const { user, filter } = await openWith("{Enter}", { multiple: true })
      expect(focused()).toBe(boxes()[0])
      await user.keyboard(" ")
      await flush()
      expect(boxes()[0]?.getAttribute("aria-checked")).toBe("true")
      expect(filter.emitted("update:modelValue")).toBeUndefined()
    })

    it("Entrée dans la liste, choix multiple : coche la case sans appliquer", async () => {
      const { user, filter } = await openWith("{Enter}", { multiple: true })
      expect(focused()).toBe(boxes()[0])
      await user.keyboard("{Enter}")
      await flush()
      expect(boxes()[0]?.getAttribute("aria-checked")).toBe("true")
      expect(filter.emitted("update:modelValue")).toBeUndefined()
    })

    it("Flèche bas, choix unique : passe au choix suivant sans appliquer ni refermer", async () => {
      const { user, filter } = await openWith("{Enter}", { modelValue: "attente" })
      expect(focused()).toBe(radios()[0])
      await user.keyboard("{ArrowDown}")
      await flush()
      expect(panel()).not.toBeNull()
      expect(focused()).toBe(radios()[1])
      expect(filter.emitted("update:modelValue")).toBeUndefined()
    })

    it("Flèches puis Entrée, choix unique : applique le choix atteint", async () => {
      const { user, filter } = await openWith("{Enter}", { modelValue: "ok" })
      expect(focused()).toBe(radios()[1])
      await user.keyboard("{ArrowUp}")
      await flush()
      expect(focused()).toBe(radios()[0])
      await user.keyboard("{Enter}")
      await flush()
      expect(filter.emitted("update:modelValue")).toEqual([["attente"]])
      expect(filter.emitted("update:open")?.at(-1)).toEqual([false])
    })

    it("Tab, choix multiple : passe d'une case à l'autre", async () => {
      const { user } = await openWith("{Enter}", { multiple: true })
      expect(focused()).toBe(boxes()[0])
      await user.tab()
      expect(focused()).toBe(boxes()[1])
    })

    it("Échap : ferme le panneau sans rien appliquer et rend le focus à la puce", async () => {
      const { user, filter, trigger } = await openWith("{Enter}", { multiple: true })
      await user.keyboard(" ")
      await flush()
      expect(boxes()[0]?.getAttribute("aria-checked")).toBe("true")
      await user.keyboard("{Escape}")
      await flush()
      expect(panel()).toBeNull()
      expect(trigger.getAttribute("aria-expanded")).toBe("false")
      expect(filter.emitted("update:open")?.at(-1)).toEqual([false])
      expect(filter.emitted("update:modelValue")).toBeUndefined()
      expect(focused()).toBe(trigger)
    })

    it("Tab : passe de la puce à sa croix", async () => {
      const user = userEvent.setup()
      const filter = mountFilter({ modelValue: "ok", dismissible: true })
      await user.tab()
      expect(focused()).toBe(filter.find(".rt-filter-select__trigger").element)
      await user.tab()
      expect(focused()).toBe(filter.find(".rt-filter-select__clear").element)
      await user.keyboard("{Enter}")
      expect(filter.emitted("update:modelValue")).toEqual([[undefined]])
      expect(filter.emitted("update:open")).toBeUndefined()
    })

    it("Tab dans le panneau : passe de la liste aux boutons", async () => {
      const { user, filter } = await openWith("{Enter}", { multiple: true })
      await user.keyboard(" ")
      await flush()
      await user.tab()
      await user.tab()
      expect(focused()).toBe(button("Réinitialiser"))
      await user.tab()
      expect(focused()).toBe(button("Appliquer"))
      await user.keyboard("{Enter}")
      await flush()
      expect(filter.emitted("update:modelValue")).toEqual([[["attente"]]])
    })
  })
})
