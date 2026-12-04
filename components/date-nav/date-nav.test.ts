// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import DateNav from "./DateNav.vue"

enableAutoUnmount(afterEach)
// Le calque du calendrier se monte et se démonte en plusieurs passes.
const flush = async () => {
  for (let pass = 0; pass < 4; pass++) await new Promise((resolve) => setTimeout(resolve))
}
const mountNav = (props: Record<string, unknown> = {}) =>
  mount(DateNav, { props: { modelValue: "2026-08-13", ...props }, attachTo: document.body })
const value = (props: Record<string, unknown> = {}) =>
  mountNav(props).find(".rt-date-nav__value").text()

describe("DateNav", () => {
  it("rend un groupe avec deux flèches nommées et la date", () => {
    const nav = mountNav()
    expect(nav.attributes("role")).toBe("group")
    expect(nav.classes()).toEqual(["rt-date-nav", "rt-date-nav--outlined"])
    expect(nav.findAll("button").map((button) => button.attributes("aria-label"))).toEqual([
      "Période précédente",
      "Période suivante",
    ])
    expect(nav.find(".rt-date-nav__value").text()).toBe("13 août 2026")
  })

  it("formate selon la granularité et le mode numérique", () => {
    expect(value({ numeric: true })).toBe("13/08/26")
    expect(value({ granularity: "month" })).toBe("Août 2026")
    expect(value({ granularity: "month", numeric: true })).toBe("08/2026")
    expect(value({ granularity: "year" })).toBe("2026")
  })

  it("formate une période sans répéter l'année", () => {
    expect(value({ modelValue: "2026-07-10", end: "2026-08-13" })).toBe("10 juillet - 13 août 2026")
    expect(value({ modelValue: "2026-07-10", end: "2026-08-13", numeric: true })).toBe(
      "10/07/26 - 13/08/26",
    )
    expect(value({ modelValue: "2026-08-01", end: "2026-09-30", granularity: "month" })).toBe(
      "Août - Septembre 2026",
    )
    expect(value({ modelValue: "2026-01-01", end: "2027-12-31", granularity: "year" })).toBe(
      "2026 - 2027",
    )
  })

  it("avance et recule d'un pas de la granularité", async () => {
    const nav = mountNav()
    await nav.findAll("button")[1]?.trigger("click")
    await nav.findAll("button")[0]?.trigger("click")
    expect(nav.emitted("update:modelValue")).toEqual([["2026-08-14"], ["2026-08-12"]])
    const month = mountNav({ modelValue: "2026-01-31", granularity: "month" })
    await month.findAll("button")[1]?.trigger("click")
    expect(month.emitted("update:modelValue")).toEqual([["2026-02-28"]])
  })

  it("décale une période entière de sa longueur", async () => {
    const nav = mountNav({ modelValue: "2026-08-10", end: "2026-08-16" })
    await nav.findAll("button")[1]?.trigger("click")
    expect(nav.emitted("update:modelValue")).toEqual([["2026-08-17"]])
    expect(nav.emitted("update:end")).toEqual([["2026-08-23"]])
  })

  it("désactive les flèches aux bornes", async () => {
    const nav = mountNav({ min: "2026-08-13", max: "2026-08-13" })
    const [previous, next] = nav.findAll("button")
    expect(previous?.attributes("disabled")).toBeDefined()
    expect(next?.attributes("disabled")).toBeDefined()
    await next?.trigger("click")
    expect(nav.emitted("update:modelValue")).toBeUndefined()
  })

  it("la date n'est un bouton que si elle est active", async () => {
    expect(mountNav().find(".rt-date-nav__display").element.tagName).toBe("DIV")
    const nav = mountNav({ active: true })
    const display = nav.find(".rt-date-nav__display")
    expect(display.element.tagName).toBe("BUTTON")
    await display.trigger("click")
    expect(nav.emitted("open")).toHaveLength(1)
  })

  it("la date active ouvre le calendrier, qui rend la date choisie et se ferme", async () => {
    const nav = mountNav({ active: true })
    await nav.find(".rt-date-nav__display").trigger("click")
    await flush()
    const calendar = document.body.querySelector(".rt-date-nav__calendar .rt-calendar")
    expect(calendar).not.toBeNull()
    const day = [...document.body.querySelectorAll<HTMLElement>(".rt-calendar__cell")].find(
      (cell) => cell.textContent?.trim() === "20",
    )
    day?.click()
    await flush()
    expect(nav.emitted("update:modelValue")).toEqual([["2026-08-20"]])
    expect(document.body.querySelector(".rt-date-nav__calendar")).toBeNull()
  })

  it("une période ne sort du calendrier qu'avec ses deux bornes", async () => {
    const nav = mountNav({ active: true, modelValue: "2026-08-10", end: "2026-08-16" })
    await nav.find(".rt-date-nav__display").trigger("click")
    await flush()
    const click = async (label: string) => {
      const cell = [...document.body.querySelectorAll<HTMLElement>(".rt-calendar__cell")].find(
        (candidate) => candidate.textContent?.trim() === label,
      )
      cell?.dispatchEvent(new MouseEvent("mouseenter"))
      cell?.click()
      await flush()
    }
    await click("3")
    expect(nav.emitted("update:modelValue")).toBeUndefined()
    await click("7")
    expect(nav.emitted("update:modelValue")).toEqual([["2026-08-03"]])
    expect(nav.emitted("update:end")).toEqual([["2026-08-07"]])
  })

  it("sans calendrier intégré, la date active n'émet que open", async () => {
    const nav = mountNav({ active: true, calendar: false })
    await nav.find(".rt-date-nav__display").trigger("click")
    await flush()
    expect(nav.emitted("open")).toHaveLength(1)
    expect(document.body.querySelector(".rt-date-nav__calendar")).toBeNull()
  })

  it("editable : la date se tape, les séparateurs se posent seuls", async () => {
    const nav = mountNav({ numeric: true, editable: true })
    const field = nav.find("input")
    expect(field.attributes("aria-label")).toBe("Date (jj/mm/aa)")
    expect((field.element as HTMLInputElement).value).toBe("13/08/26")
    await field.setValue("240926")
    expect((field.element as HTMLInputElement).value).toBe("24/09/26")
    await field.trigger("keydown", { key: "Enter" })
    expect(nav.emitted("update:modelValue")).toEqual([["2026-09-24"]])
  })

  it("editable : une date inexistante ou hors bornes n'est pas retenue", async () => {
    const nav = mountNav({ numeric: true, editable: true, max: "2026-08-31" })
    const field = nav.find("input")
    await field.setValue("310226")
    await field.trigger("blur")
    await field.setValue("010926")
    await field.trigger("blur")
    expect(nav.emitted("update:modelValue")).toBeUndefined()
    expect((field.element as HTMLInputElement).value).toBe("13/08/26")
  })

  it("editable : sans effet hors du mode numérique ou sur une période", () => {
    expect(mountNav({ editable: true }).find("input").exists()).toBe(false)
    expect(
      mountNav({ editable: true, numeric: true, end: "2026-08-20" }).find("input").exists(),
    ).toBe(false)
  })

  it("affiche le compteur, sinon l'étiquette", () => {
    const both = mountNav({ badge: 4, tag: "Aujourd'hui" })
    expect(both.find(".rt-date-nav__badge").text()).toBe("4")
    expect(both.find(".rt-tag").exists()).toBe(false)
    const tag = mountNav({ tag: "Aujourd'hui", active: true })
    expect(tag.find(".rt-tag").classes()).toContain("rt-tag--ghost")
  })

  it("n'a pas de violation axe", async () => {
    const nav = mountNav({ active: true, bordered: true, tag: "Aujourd'hui" })
    const results = await axe.run(nav.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })

  describe("clavier", () => {
    const focused = () => document.activeElement as HTMLElement | null
    const calendar = () => document.body.querySelector(".rt-date-nav__calendar")

    it("Tab : flèche précédente, date active, puis flèche suivante", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ active: true })
      const [previous, display, next] = nav.findAll("button").map((button) => button.element)
      await user.tab()
      expect(focused()).toBe(previous)
      await user.tab()
      expect(focused()).toBe(display)
      expect(display?.classList.contains("rt-date-nav__display")).toBe(true)
      await user.tab()
      expect(focused()).toBe(next)
    })

    it("Tab : une date inerte ne prend pas le focus", async () => {
      const user = userEvent.setup()
      const nav = mountNav()
      const [previous, next] = nav.findAll("button").map((button) => button.element)
      await user.tab()
      expect(focused()).toBe(previous)
      await user.tab()
      expect(focused()).toBe(next)
    })

    it("Tab : une flèche à sa borne sort de l'ordre de tabulation", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ min: "2026-08-13" })
      await user.tab()
      expect(focused()).toBe(nav.findAll("button")[1]?.element)
      expect(focused()?.getAttribute("aria-label")).toBe("Période suivante")
    })

    it("Entrée et Espace sur une flèche : recule ou avance d'un pas", async () => {
      const user = userEvent.setup()
      const nav = mountNav()
      await user.tab()
      await user.keyboard("{Enter}")
      await user.keyboard(" ")
      expect(nav.emitted("update:modelValue")).toEqual([["2026-08-12"], ["2026-08-12"]])
      await user.tab()
      await user.keyboard("{Enter}")
      await user.keyboard(" ")
      expect(nav.emitted("update:modelValue")?.slice(2)).toEqual([["2026-08-14"], ["2026-08-14"]])
    })

    it("Entrée sur la date active : ouvre le calendrier, qui prend le focus", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ active: true })
      const display = nav.find(".rt-date-nav__display").element
      await user.tab()
      await user.tab()
      await user.keyboard("{Enter}")
      await flush()
      expect(nav.emitted("open")).toHaveLength(1)
      expect(display.getAttribute("aria-expanded")).toBe("true")
      expect(calendar()).not.toBeNull()
      expect(calendar()?.contains(focused())).toBe(true)
    })

    it("Espace sur la date active : ouvre le calendrier", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ active: true })
      await user.tab()
      await user.tab()
      await user.keyboard(" ")
      await flush()
      expect(nav.emitted("open")).toHaveLength(1)
      expect(calendar()).not.toBeNull()
    })

    it("Échap : ferme le calendrier et rend le focus à la date", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ active: true })
      const display = nav.find(".rt-date-nav__display").element
      await user.tab()
      await user.tab()
      await user.keyboard("{Enter}")
      await flush()
      expect(calendar()).not.toBeNull()
      await user.keyboard("{Escape}")
      await flush()
      expect(calendar()).toBeNull()
      expect(display.getAttribute("aria-expanded")).toBe("false")
      expect(focused()).toBe(display)
      expect(nav.emitted("update:modelValue")).toBeUndefined()
    })

    it("Chiffres : la date se tape, les séparateurs se posent seuls, Entrée valide", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ numeric: true, editable: true })
      const field = nav.find("input").element
      await user.tab()
      await user.tab()
      expect(focused()).toBe(field)
      await user.keyboard("240926")
      expect(field.value).toBe("24/09/26")
      expect(nav.emitted("update:modelValue")).toBeUndefined()
      await user.keyboard("{Enter}")
      expect(nav.emitted("update:modelValue")).toEqual([["2026-09-24"]])
    })

    it("Chiffres : Échap annule la saisie et reprend la date en cours", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ numeric: true, editable: true })
      const field = nav.find("input").element
      await user.tab()
      await user.tab()
      await user.keyboard("240926")
      expect(field.value).toBe("24/09/26")
      await user.keyboard("{Escape}")
      expect(field.value).toBe("13/08/26")
      await user.tab()
      expect(nav.emitted("update:modelValue")).toBeUndefined()
    })

    it("Flèche haut et Flèche bas dans le champ : avance ou recule d'un jour", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ numeric: true, editable: true })
      await user.tab()
      await user.tab()
      await user.keyboard("{ArrowUp}")
      expect(nav.emitted("update:modelValue")).toEqual([["2026-08-14"]])
      await user.keyboard("{ArrowDown}")
      expect(nav.emitted("update:modelValue")?.at(-1)).toEqual(["2026-08-12"])
    })

    it("Flèche haut et Flèche bas dans le champ : sans effet à la borne", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ numeric: true, editable: true, min: "2026-08-13", max: "2026-08-13" })
      await user.tab()
      expect(focused()).toBe(nav.find("input").element)
      await user.keyboard("{ArrowUp}{ArrowDown}")
      expect(nav.emitted("update:modelValue")).toBeUndefined()
    })

    it("Échap dans le champ d'une date active : ferme le calendrier, le focus reste au champ", async () => {
      const user = userEvent.setup()
      const nav = mountNav({ numeric: true, editable: true, active: true })
      const field = nav.find("input").element
      await user.tab()
      await user.tab()
      await flush()
      expect(focused()).toBe(field)
      expect(calendar()).not.toBeNull()
      await user.keyboard("{Escape}")
      await flush()
      expect(calendar()).toBeNull()
      expect(focused()).toBe(field)
    })
  })
})
