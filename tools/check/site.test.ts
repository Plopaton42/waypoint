import { readFileSync, readdirSync } from "node:fs"
import { join, resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { checkSource } from "../../packages/check/src/code.mjs"
import { checkCatalog } from "./build.mjs"

const root = resolve(__dirname, "../..")
const site = join(root, "composition/site")

describe("site de démonstration", () => {
  it("passe le contrôle livré aux applications", () => {
    const catalog = checkCatalog(root)
    const errors = readdirSync(site)
      .filter((file) => /\.(?:vue|css|ts)$/.test(file))
      .flatMap((file) =>
        checkSource(readFileSync(join(site, file), "utf8"), file, catalog)
          .problems.filter((problem) => problem.level === "error")
          .map((problem) => `${file}:${problem.line} ${problem.message}`),
      )
    expect(errors).toEqual([])
  })
})
