// @vitest-environment jsdom
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import Calendar from "./Calendar.vue"

enableAutoUnmount(afterEach)
const flush = async () => {
  for (let pass = 0; pass < 3; pass++) await new Promise((resolve) => setTimeout(resolve))
}
const mountCalendar = (props: Record<string, unknown> = {}) =>
  mount(Calendar, {
    props: { modelValue: "2026-08-18", today: "2026-08-13", ...props },
    attachTo: document.body,
  })
const cellOf = (calendar: ReturnType<typeof mountCalendar>, label: string) =>
  calendar.findAll(".rt-calendar__cell").find((cell) => cell.text() === label)
const title = (calendar: ReturnType<typeof mountCalendar>) =>
  calendar.find(".rt-date-nav__value").text()

describe("Calendar", () => {
  it("rend le mois de la valeur, du lundi au dimanche", () => {
    const calendar = mountCalendar()
    expect(title(calendar)).toBe("Août 2026")
    expect(calendar.findAll(".rt-calendar__weekday").map((day) => day.text())).toEqual([
      "Lu",
      "Ma",
      "Me",
      "Je",
      "Ve",
      "Sa",
      "Di",
    ])
    // Août 2026 commence un samedi : 5 jours de juillet, 31 jours, 6 de septembre.
    const cells = calendar.findAll(".rt-calendar__cell")
    expect(cells).toHaveLength(42)
    expect(cells[0]?.text()).toBe("27")
    expect(cells[0]?.classes()).toContain("rt-calendar__cell--outside")
    expect(cells[5]?.attributes("aria-label")).toBe("samedi 1 août 2026")
  })

  it("porte sa taille, md par défaut", () => {
    expect(mountCalendar().classes()).toContain("rt-calendar--md")
    expect(mountCalendar({ size: "sm" }).classes()).toContain("rt-calendar--sm")
  })

  it("marque la date choisie et la date du jour", () => {
    const calendar = mountCalendar()
    const chosen = calendar.find(".rt-calendar__cell[data-selected]")
    expect(chosen.text()).toBe("18")
    expect(chosen.classes()).toContain("rt-calendar__cell--selected")
    expect(calendar.find(".rt-calendar__today").element.parentElement?.textContent?.trim()).toBe(
      "13",
    )
    expect(calendar.findAll('.rt-calendar__cell[tabindex="0"]')).toHaveLength(1)
    // L'état est aussi dit aux lecteurs d'écran, pas seulement montré.
    expect(chosen.attributes("aria-pressed")).toBe("true")
    expect(
      calendar.findAll('.rt-calendar__cell[aria-current="date"]').map((c) => c.text()),
    ).toEqual(["13"])
  })

  it("nomme la grille des dates avec ariaLabel", () => {
    const calendar = mountCalendar({ ariaLabel: "Date du rendez-vous" })
    expect(calendar.html()).toContain("Date du rendez-vous")
    expect(calendar.html()).not.toContain("Calendrier")
  })

  it("émet la date choisie", async () => {
    const calendar = mountCalendar()
    await cellOf(calendar, "20")?.trigger("click")
    await flush()
    expect(calendar.emitted("update:modelValue")).toEqual([["2026-08-20"]])
  })

  it("compose une période en deux clics, dans l'ordre du calendrier", async () => {
    const calendar = mountCalendar({ selection: "range", end: "2026-08-21" })
    expect(calendar.findAll(".rt-calendar__cell--in-range").map((cell) => cell.text())).toEqual([
      "19",
      "20",
    ])
    // Une période complète : le clic suivant recommence.
    await cellOf(calendar, "10")?.trigger("click")
    await flush()
    expect(calendar.emitted("update:modelValue")).toEqual([["2026-08-10"]])
    expect(calendar.emitted("update:end")).toEqual([[undefined]])
    // Seconde borne avant la première : elles sont remises dans l'ordre.
    await calendar.setProps({ modelValue: "2026-08-10", end: undefined })
    // La seconde borne se choisit sous le pointeur : le survol dessine la période à venir.
    await cellOf(calendar, "4")?.trigger("mouseenter")
    await cellOf(calendar, "4")?.trigger("click")
    await flush()
    expect(calendar.emitted("update:end")?.at(-1)).toEqual(["2026-08-10"])
    expect(calendar.emitted("update:modelValue")?.at(-1)).toEqual(["2026-08-04"])
  })

  it("désactive les dates hors bornes et bloque la navigation", () => {
    const calendar = mountCalendar({ min: "2026-08-13", max: "2026-08-31" })
    expect(cellOf(calendar, "12")?.attributes("data-disabled")).toBeDefined()
    expect(cellOf(calendar, "12")?.attributes("aria-disabled")).toBe("true")
    expect(cellOf(calendar, "13")?.attributes("data-disabled")).toBeUndefined()
    const [previous, , next] = calendar.findAll(".rt-date-nav button")
    expect(previous?.attributes("disabled")).toBeDefined()
    expect(next?.attributes("disabled")).toBeDefined()
  })

  it("change de mois par les flèches, remonte par le titre et redescend au clic", async () => {
    const calendar = mountCalendar()
    await calendar.find('[aria-label="Mois suivant"]').trigger("click")
    expect(title(calendar)).toBe("Septembre 2026")
    await calendar.find(".rt-date-nav__display").trigger("click")
    expect(title(calendar)).toBe("2026")
    expect(calendar.findAll(".rt-calendar__cell")).toHaveLength(12)
    await calendar.find(".rt-date-nav__display").trigger("click")
    expect(title(calendar)).toBe("2016 - 2027")
    await cellOf(calendar, "2027")?.trigger("click")
    expect(title(calendar)).toBe("2027")
    await cellOf(calendar, "Mars")?.trigger("click")
    expect(title(calendar)).toBe("Mars 2027")
    expect(calendar.emitted("update:modelValue")).toBeUndefined()
  })

  it("choisit un mois ou une année selon la granularité", async () => {
    const months = mountCalendar({ granularity: "month" })
    expect(months.find('[aria-pressed="true"]').text()).toBe("Août")
    await cellOf(months, "Oct.")?.trigger("click")
    expect(months.emitted("update:modelValue")).toEqual([["2026-10-01"]])
    const years = mountCalendar({ granularity: "year" })
    await cellOf(years, "2025")?.trigger("click")
    expect(years.emitted("update:modelValue")).toEqual([["2025-01-01"]])
  })

  it("les flèches du clavier parcourent la grille", async () => {
    const calendar = mountCalendar()
    const chosen = calendar.find(".rt-calendar__cell[data-selected]")
    ;(chosen.element as HTMLElement).focus()
    await chosen.trigger("keydown", { key: "ArrowDown", code: "ArrowDown" })
    await flush()
    expect(document.activeElement?.textContent?.trim()).toBe("25")
  })

  it("n'a pas de violation axe", async () => {
    const calendar = mountCalendar({ selection: "range", end: "2026-08-21", min: "2026-08-05" })
    const results = await axe.run(calendar.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})
