// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { enableAutoUnmount, mount } from "@vue/test-utils"
import axe from "axe-core"
import { afterEach, describe, expect, it } from "vitest"
import { h, nextTick } from "vue"
import TreeView from "./TreeView.vue"

enableAutoUnmount(afterEach)
const Icon = (attrs: Record<string, unknown>) => h("svg", { viewBox: "0 0 24 24", ...attrs })
const items = [
  {
    id: "a",
    label: "Entretien",
    description: "Révision, vidange",
    icon: Icon,
    children: [
      { id: "a1", label: "Révision", children: [{ id: "a1x", label: "Complète" }] },
      { id: "a2", label: "Vidange" },
    ],
  },
  { id: "b", label: "Pneus", children: [{ id: "b1", label: "Été", disabled: true }] },
  { id: "c", label: "Batterie" },
]
const mountTree = (props: Record<string, unknown> = {}) =>
  mount(TreeView, {
    props: { items, ariaLabel: "Prestations", showDescription: true, ...props },
    attachTo: document.body,
  })
const labels = (tree: ReturnType<typeof mountTree>) =>
  tree.findAll(".rt-tree-view__label").map((label) => label.text())
const node = (tree: ReturnType<typeof mountTree>, label: string) =>
  tree.findAll('[role="treeitem"]').find((item) => item.text().startsWith(label))!

describe("TreeView", () => {
  it("rend un arbre replié sur ses racines", () => {
    const tree = mountTree()
    expect(tree.attributes("role")).toBe("tree")
    expect(tree.attributes("aria-label")).toBe("Prestations")
    expect(labels(tree)).toEqual(["Entretien", "Pneus", "Batterie"])
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("false")
    expect(node(tree, "Batterie").attributes("aria-expanded")).toBeUndefined()
    expect(tree.classes()).toContain("rt-tree-view--outlined")
  })

  it("déplie jusqu'au niveau demandé avec expanded et level", () => {
    // level compte les niveaux visibles : 1 ne montre que les racines.
    expect(labels(mountTree({ expanded: true, level: "1" }))).toEqual([
      "Entretien",
      "Pneus",
      "Batterie",
    ])
    expect(labels(mountTree({ expanded: true, level: "2" }))).toEqual([
      "Entretien",
      "Révision",
      "Vidange",
      "Pneus",
      "Été",
      "Batterie",
    ])
    expect(labels(mountTree({ expanded: true, level: "3" }))).toContain("Complète")
  })

  it("masque icône, chevron et description sur demande", () => {
    const full = mountTree()
    expect(full.find(".rt-tree-view__icon").exists()).toBe(true)
    expect(full.find(".rt-tree-view__chevron").exists()).toBe(true)
    expect(full.find(".rt-tree-view__description").text()).toBe("Révision, vidange")
    const bare = mountTree({ showIcon: false, showChevron: false, showDescription: false })
    expect(bare.find(".rt-tree-view__icon").exists()).toBe(false)
    expect(bare.find(".rt-tree-view__chevron").exists()).toBe(false)
    expect(bare.find(".rt-tree-view__description").exists()).toBe(false)
  })

  it("déplie et replie une ligne qui a des enfants, sans la choisir", async () => {
    const tree = mountTree()
    await node(tree, "Entretien").trigger("click")
    expect(labels(tree)).toEqual(["Entretien", "Révision", "Vidange", "Pneus", "Batterie"])
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("true")
    expect(node(tree, "Entretien").find(".rt-tree-view__row").classes()).toContain(
      "rt-tree-view__row--selected",
    )
    expect(tree.emitted("update:modelValue")).toBeUndefined()
    await node(tree, "Entretien").trigger("click")
    expect(labels(tree)).toEqual(["Entretien", "Pneus", "Batterie"])
  })

  it("garde les nœuds ouverts quand la liste est recréée", async () => {
    const tree = mountTree()
    await node(tree, "Entretien").trigger("click")
    await tree.setProps({ items: items.map((item) => ({ ...item })) })
    expect(labels(tree)).toContain("Vidange")
  })

  it("choisit une ligne sans enfant et émet son id", async () => {
    const tree = mountTree({ expanded: true, level: "2" })
    await node(tree, "Vidange").trigger("click")
    expect(tree.emitted("update:modelValue")).toEqual([["a2"]])
    await tree.setProps({ modelValue: "a2" })
    expect(node(tree, "Vidange").attributes("aria-selected")).toBe("true")
    expect(node(tree, "Vidange").find(".rt-tree-view__row").classes()).toContain(
      "rt-tree-view__row--selected",
    )
  })

  it("ouvre au clavier avec Entrée", async () => {
    const tree = mountTree()
    await node(tree, "Pneus").trigger("keydown", { key: "Enter" })
    await nextTick()
    expect(labels(tree)).toContain("Été")
    expect(tree.emitted("update:modelValue")).toBeUndefined()
  })

  it("ne choisit pas une ligne indisponible", async () => {
    const tree = mountTree({ expanded: true, level: "2" })
    expect(node(tree, "Été").attributes("data-disabled")).toBeDefined()
    await node(tree, "Été").trigger("click")
    expect(tree.emitted("update:modelValue")).toBeUndefined()
  })

  it("trace un trait par niveau d'ancêtre, et un coude sur la ligne", () => {
    const tree = mountTree({ expanded: true, level: "3" })
    expect(node(tree, "Entretien").findAll(".rt-tree-view__guide")).toHaveLength(0)
    // « Révision » a un frère après lui : coude et trait qui continue.
    const first = node(tree, "Révision").findAll(".rt-tree-view__guide")
    expect(first).toHaveLength(1)
    expect(first[0]!.classes()).toEqual(
      expect.arrayContaining(["rt-tree-view__guide--elbow", "rt-tree-view__guide--line"]),
    )
    // « Complète » est le dernier de son niveau, sous un parent qui a un frère.
    const deep = node(tree, "Complète").findAll(".rt-tree-view__guide")
    expect(deep).toHaveLength(2)
    expect(deep[0]!.classes()).toContain("rt-tree-view__guide--line")
    expect(deep[0]!.classes()).not.toContain("rt-tree-view__guide--elbow")
    expect(deep[1]!.classes()).toContain("rt-tree-view__guide--elbow")
    expect(deep[1]!.classes()).not.toContain("rt-tree-view__guide--line")
    expect(deep[1]!.classes()).toContain("rt-tree-view__guide--2")
  })

  it("retire le contour avec outlined à false", () => {
    expect(mountTree({ outlined: false }).classes()).not.toContain("rt-tree-view--outlined")
  })

  it("n'a pas de violation axe", async () => {
    const tree = mountTree({ expanded: true, level: "3", modelValue: "a2" })
    const results = await axe.run(tree.element, { rules: { region: { enabled: false } } })
    expect(results.violations).toEqual([])
  })
})

describe("TreeView au clavier", () => {
  // L'arbre suit v-model : l'id émis est renvoyé en prop, comme le ferait le parent.
  const mountKeyboardTree = (props: Record<string, unknown> = {}) => {
    const tree = mountTree({
      "onUpdate:modelValue": (value: string) => tree.setProps({ modelValue: value }),
      ...props,
    })
    return tree
  }
  const focused = () =>
    document.activeElement?.querySelector(".rt-tree-view__label")?.textContent ?? null

  it("Tab : entre dans l'arbre sur une seule ligne, puis en sort", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree({ expanded: true, level: "2" })
    const stops = tree
      .findAll('[role="treeitem"]')
      .filter((item) => item.attributes("tabindex") === "0")
    expect(stops).toHaveLength(1)
    await user.tab()
    expect(document.activeElement).toBe(stops[0]!.element)
    expect(focused()).toBe("Entretien")
    await user.tab()
    expect(document.activeElement).toBe(document.body)
  })

  it("Flèche bas, Flèche haut : passe à la ligne visible suivante ou précédente", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree()
    await node(tree, "Entretien").trigger("click")
    await user.tab()
    expect(focused()).toBe("Entretien")
    await user.keyboard("{ArrowDown}")
    expect(focused()).toBe("Révision")
    await user.keyboard("{ArrowDown}{ArrowDown}")
    // « Pneus » est replié : sa ligne enfant n'est pas visible, on passe à « Batterie ».
    expect(focused()).toBe("Pneus")
    await user.keyboard("{ArrowDown}")
    expect(focused()).toBe("Batterie")
    await user.keyboard("{ArrowUp}")
    expect(focused()).toBe("Pneus")
    await user.keyboard("{ArrowUp}")
    expect(focused()).toBe("Vidange")
    expect(tree.emitted("update:modelValue")).toBeUndefined()
  })

  it("Flèche droite : déplie la ligne, puis va à son premier enfant", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree()
    await user.tab()
    await user.keyboard("{ArrowRight}")
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("true")
    expect(labels(tree)).toEqual(["Entretien", "Révision", "Vidange", "Pneus", "Batterie"])
    expect(focused()).toBe("Entretien")
    await user.keyboard("{ArrowRight}")
    expect(focused()).toBe("Révision")
  })

  it("Flèche gauche : replie la ligne, puis remonte à son parent", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree({ expanded: true, level: "3" })
    await user.tab()
    await user.keyboard("{ArrowDown}")
    expect(focused()).toBe("Révision")
    await user.keyboard("{ArrowLeft}")
    expect(node(tree, "Révision").attributes("aria-expanded")).toBe("false")
    expect(labels(tree)).not.toContain("Complète")
    expect(focused()).toBe("Révision")
    await user.keyboard("{ArrowLeft}")
    expect(focused()).toBe("Entretien")
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("true")
  })

  it("Entrée : déplie puis replie une ligne qui a des enfants, sans la choisir", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree()
    await user.tab()
    await user.keyboard("{Enter}")
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("true")
    expect(labels(tree)).toContain("Vidange")
    await user.keyboard("{Enter}")
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("false")
    expect(labels(tree)).not.toContain("Vidange")
    expect(focused()).toBe("Entretien")
    expect(tree.emitted("update:modelValue")).toBeUndefined()
  })

  it("Espace : déplie puis replie une ligne qui a des enfants, sans la choisir", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree()
    await user.tab()
    await user.keyboard(" ")
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("true")
    expect(labels(tree)).toContain("Vidange")
    await user.keyboard(" ")
    expect(node(tree, "Entretien").attributes("aria-expanded")).toBe("false")
    expect(labels(tree)).not.toContain("Vidange")
    expect(tree.emitted("update:modelValue")).toBeUndefined()
  })

  it("Entrée : choisit une ligne qui n'a pas d'enfant", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree({ expanded: true, level: "2" })
    await user.tab()
    await user.keyboard("{ArrowDown}{ArrowDown}")
    expect(focused()).toBe("Vidange")
    await user.keyboard("{Enter}")
    expect(tree.emitted("update:modelValue")).toEqual([["a2"]])
    expect(node(tree, "Vidange").attributes("aria-selected")).toBe("true")
  })

  it("Espace : choisit une ligne qui n'a pas d'enfant", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree({ expanded: true, level: "2" })
    await user.tab()
    await user.keyboard("{ArrowDown}{ArrowDown}")
    await user.keyboard(" ")
    expect(tree.emitted("update:modelValue")).toEqual([["a2"]])
    expect(node(tree, "Vidange").attributes("aria-selected")).toBe("true")
  })

  it("Entrée, Espace : une ligne indisponible ne répond pas", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree({ expanded: true, level: "2" })
    const summer = node(tree, "Été").element as HTMLElement
    summer.focus()
    await user.keyboard("{Enter}")
    await user.keyboard(" ")
    expect(tree.emitted("update:modelValue")).toBeUndefined()
    expect(node(tree, "Été").attributes("aria-selected")).not.toBe("true")
  })

  it("Début, Fin : va à la première ou à la dernière ligne visible", async () => {
    const user = userEvent.setup()
    const tree = mountKeyboardTree()
    await node(tree, "Entretien").trigger("click")
    await user.tab()
    await user.keyboard("{End}")
    expect(focused()).toBe("Batterie")
    await user.keyboard("{Home}")
    expect(focused()).toBe("Entretien")
    expect(tree.emitted("update:modelValue")).toBeUndefined()
  })
})
