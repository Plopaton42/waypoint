import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { loadTokens } from "../contract/check.mjs"
import { checkCss } from "./check.mjs"

const tokens = loadTokens(resolve(import.meta.dirname, "../../tokens"))
const check = (css: string) => checkCss(css, "sample", tokens)

describe("CSS de composant", () => {
  it("accepte des tokens et des variables privées", () => {
    expect(
      check(`@layer rt.components {
  .rt-sample {
    --_surface: var(--rt-color-action-primary-surface);
    background: var(--_surface);
    padding: 0 var(--rt-dimension-padding-x-16);
    transition: background var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }
  .rt-sample--primary:hover { opacity: 1; }
  .rt-sample__label { flex: 1 1 0%; }
}`),
    ).toEqual([])
  })

  it("refuse les valeurs en dur", () => {
    expect(check(".rt-sample { color: #0055ff; }").join()).toMatch(/couleur en dur/)
    expect(check(".rt-sample { color: rgb(0 0 0); }").join()).toMatch(/couleur en dur/)
    expect(check(".rt-sample { padding: 12px; }").join()).toMatch(/dimension en dur/)
    expect(check(".rt-sample { transition: color 0.2s; }").join()).toMatch(/durée en dur/)
    expect(
      check(".rt-sample { transition-timing-function: cubic-bezier(0, 0, 1, 1); }").join(),
    ).toMatch(/courbe en dur/)
  })

  it("refuse un token inexistant ou une primitive", () => {
    expect(check(".rt-sample { color: var(--rt-color-nope); }").join()).toMatch(/inexistant/)
    expect(check(".rt-sample { color: var(--rt-color-blue-700); }").join()).toMatch(/primitive/)
  })

  it("refuse une classe hors préfixe", () => {
    expect(check(".btn { display: flex; }").join()).toMatch(/hors du préfixe/)
    expect(check(".rt-samples { display: flex; }").join()).toMatch(/hors du préfixe/)
  })

  it("demande une règle de contraste élevé à un état choisi", () => {
    const chosen = '.rt-sample[data-state="active"] { font-weight: inherit; }'
    expect(check(chosen).join()).toMatch(/forced-colors/)
    expect(
      check(`${chosen} @media (forced-colors: active) { .rt-sample { color: Highlight; } }`),
    ).toEqual([])
  })
})
