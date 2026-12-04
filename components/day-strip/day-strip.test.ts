// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import DayStrip from "./DayStrip.vue"

enableAutoUnmount(afterEach)
const mountStrip = (props: Record<string, unknown> = {}) =>
  mount(DayStrip, {
    props: {
      start: "2026-10-12",
      today: "2026-10-12",
      modelValue: "2026-10-13",
      ariaLabel: "Jour du rendez-vous",
      ...props,
    },
    attachTo: document.body,
  })
const dates = (props: Record<string, unknown> = {}) =>
  mountStrip(props)
    .findAll(".rt-day-strip__date")
    .map((date) => date.text())

describe("DayStrip", () => {
  it("rend une tablist de cinq dates à partir de start", () => {
    const strip = mountStrip()
    expect(strip.attributes("role")).toBe("tablist")
    expect(strip.classes()).toEqual(["rt-day-strip"])
    expect(dates()).toEqual([
      "Lundi 12 Octobre 2026",
      "Mardi 13 Octobre 2026",
      "Mercredi 14 Octobre 2026",
      "Jeudi 15 Octobre 2026",
      "Vendredi 16 Octobre 2026",
    ])
  })

  it("situe chaque date par rapport à aujourd'hui", () => {
    const labels = mountStrip()
      .findAll(".rt-day-strip__sublabel")
      .map((label) => label.text())
    expect(labels).toEqual([
      "Aujourd’hui",
      "Demain",
      "Après-demain",
      "Dans 3 jours",
      "Dans 4 jours",
    ])
    expect(mountStrip({ showSublabel: false }).find(".rt-day-strip__sublabel").exists()).toBe(false)
  })

  it("le format règle les parties affichées et le pas", () => {
    expect(dates({ format: "day/month", showDayName: false, count: 2 })).toEqual([
      "12 Octobre",
      "13 Octobre",
    ])
    expect(dates({ format: "month/year", count: 3 })).toEqual([
      "Octobre 2026",
      "Novembre 2026",
      "Décembre 2026",
    ])
    expect(dates({ format: "year", count: 2 })).toEqual(["2026", "2027"])
    expect(dates({ numeric: true, count: 1 })).toEqual(["12/10/2026"])
    expect(dates({ numeric: true, format: "month/year", count: 1 })).toEqual(["10/2026"])
  })

  it("marque la date active et émet la date choisie", async () => {
    const strip = mountStrip()
    const tabs = strip.findAll('[role="tab"]')
    expect(tabs.map((tab) => tab.attributes("aria-selected"))).toEqual([
      "false",
      "true",
      "false",
      "false",
      "false",
    ])
    await tabs[3]?.trigger("mousedown")
    expect(strip.emitted("update:modelValue")).toEqual([["2026-10-15"]])
  })

  it("en mois, la date active est celle dont le mois contient le v-model", () => {
    const tabs = mountStrip({ format: "month/year", modelValue: "2026-11-20" }).findAll(
      '[role="tab"]',
    )
    expect(tabs.map((tab) => tab.attributes("aria-selected"))).toEqual([
      "false",
      "true",
      "false",
      "false",
      "false",
    ])
  })

  it("applique les précisions d'une date : compteur et indisponibilité", async () => {
    const strip = mountStrip({
      showBadge: true,
      items: [
        { date: "2026-10-12", badge: 4 },
        { date: "2026-10-14", disabled: true },
      ],
    })
    const tabs = strip.findAll('[role="tab"]')
    expect(tabs[0]?.find(".rt-day-strip__badge").text()).toBe("4")
    expect(tabs[1]?.find(".rt-day-strip__badge").exists()).toBe(false)
    expect(tabs[2]?.attributes("disabled")).toBeDefined()
    await tabs[2]?.trigger("mousedown")
    expect(strip.emitted("update:modelValue")).toBeUndefined()
  })

  it("n'a pas de violation axe", async () => {
    const strip = mountStrip({ showBadge: true, items: [{ date: "2026-10-12", badge: 4 }] })
    const results = await axe.run(strip.element, {
      rules: { region: { enabled: false }, "aria-valid-attr-value": { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })

  describe("clavier", () => {
    const focused = () => document.activeElement as HTMLElement | null
    const extras: HTMLElement[] = []
    afterEach(() => extras.splice(0).forEach((node) => node.remove()))
    const setup = (props: Record<string, unknown> = {}) => {
      const strip = mountStrip(props)
      const tabs = strip.findAll('[role="tab"]').map((tab) => tab.element as HTMLElement)
      return { strip, tabs }
    }

    it("Tab : entre dans la bande sur la date active, puis en sort", async () => {
      const user = userEvent.setup()
      // La bande entre deux boutons : on voit le focus y entrer et en sortir.
      const before = document.createElement("button")
      const after = document.createElement("button")
      document.body.append(before)
      const { tabs } = setup()
      document.body.append(after)
      extras.push(before, after)
      await user.tab()
      expect(focused()).toBe(before)
      await user.tab()
      expect(focused()).toBe(tabs[1])
      expect(focused()?.getAttribute("aria-selected")).toBe("true")
      await user.tab()
      expect(focused()).toBe(after)
      await user.tab({ shift: true })
      expect(focused()).toBe(tabs[1])
    })

    it("Flèche droite : passe à la date suivante et l'active", async () => {
      const user = userEvent.setup()
      const { strip, tabs } = setup()
      await user.tab()
      await user.keyboard("{ArrowRight}")
      expect(focused()).toBe(tabs[2])
      expect(strip.emitted("update:modelValue")).toEqual([["2026-10-14"]])
    })

    it("Flèche gauche : passe à la date précédente et l'active", async () => {
      const user = userEvent.setup()
      const { strip, tabs } = setup()
      await user.tab()
      await user.keyboard("{ArrowLeft}")
      expect(focused()).toBe(tabs[0])
      expect(strip.emitted("update:modelValue")).toEqual([["2026-10-12"]])
    })

    it("Flèche droite et Flèche gauche : en boucle aux extrémités", async () => {
      const user = userEvent.setup()
      const last = setup({ modelValue: "2026-10-16" })
      await user.tab()
      await user.keyboard("{ArrowRight}")
      expect(focused()).toBe(last.tabs[0])
      expect(last.strip.emitted("update:modelValue")).toEqual([["2026-10-12"]])
      last.strip.unmount()
      const first = setup({ modelValue: "2026-10-12" })
      await user.tab()
      await user.keyboard("{ArrowLeft}")
      expect(focused()).toBe(first.tabs[4])
      expect(first.strip.emitted("update:modelValue")).toEqual([["2026-10-16"]])
    })

    it("Flèche droite : saute une date indisponible", async () => {
      const user = userEvent.setup()
      const { strip, tabs } = setup({ items: [{ date: "2026-10-14", disabled: true }] })
      await user.tab()
      await user.keyboard("{ArrowRight}")
      expect(focused()).toBe(tabs[3])
      expect(strip.emitted("update:modelValue")).toEqual([["2026-10-15"]])
    })

    it("Début : va à la première date", async () => {
      const user = userEvent.setup()
      const { strip, tabs } = setup({ modelValue: "2026-10-14" })
      await user.tab()
      await user.keyboard("{Home}")
      expect(focused()).toBe(tabs[0])
      expect(strip.emitted("update:modelValue")).toEqual([["2026-10-12"]])
    })

    it("Fin : va à la dernière date", async () => {
      const user = userEvent.setup()
      const { strip, tabs } = setup({ modelValue: "2026-10-14" })
      await user.tab()
      await user.keyboard("{End}")
      expect(focused()).toBe(tabs[4])
      expect(strip.emitted("update:modelValue")).toEqual([["2026-10-16"]])
    })
  })
})
