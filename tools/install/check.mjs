// Vérifie l'installation comme la vit une squad : les packages en archives, installés dans une copie
// de `examples/demarrer` hors du repo, puis la construction, les types, le MCP et le contrôle.
//   node tools/install/check.mjs [--page] [--keep]
// `--page` ouvre aussi la page dans un navigateur ; il faut Playwright sur la machine.
import { execFileSync, spawn } from "node:child_process"
import {
  cpSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(fileURLToPath(import.meta.url), "../../..")
const PACKAGES = ["tokens", "css", "vue", "mcp", "check"]
const work = mkdtempSync(join(tmpdir(), "roadtrip-installation-"))
const archives = join(work, "archives")
const app = join(work, "app")

const run = (/** @type {string} */ command, /** @type {string[]} */ args, cwd = app) =>
  execFileSync(command, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] })
/** Le code de sortie et le texte d'une commande qui a le droit d'échouer. */
const attempt = (/** @type {string} */ command, /** @type {string[]} */ args) => {
  try {
    return { code: 0, text: run(command, args) }
  } catch (error) {
    const { status, stdout, stderr } = /** @type {any} */ (error)
    return { code: status ?? 1, text: `${stdout ?? ""}${stderr ?? ""}` }
  }
}
const step = (/** @type {string} */ title, /** @type {() => string | void} */ action) => {
  try {
    console.log(`✓ ${title}${action() ?? ""}`)
  } catch (error) {
    const { stdout, stderr, message } = /** @type {any} */ (error)
    throw new Error(`✗ ${title}\n${[message, stdout, stderr].filter(Boolean).join("\n")}`, {
      cause: error,
    })
  }
}
const expect = (/** @type {unknown} */ condition, /** @type {string} */ message) => {
  if (!condition) throw new Error(message)
}

try {
  mkdirSync(archives)
  step("Cinq packages en archives", () => {
    for (const name of PACKAGES)
      run("pnpm", ["pack", "--pack-destination", archives], join(root, "packages", name))
    expect(readdirSync(archives).length === PACKAGES.length, "Il manque une archive.")
  })

  cpSync(join(root, "examples/demarrer"), app, {
    recursive: true,
    filter: (path) => !/node_modules|dist/.test(path.slice(root.length)),
  })
  step("Installation dans un projet vide", () => {
    const file = join(app, "package.json")
    const manifest = JSON.parse(readFileSync(file, "utf8"))
    for (const name of PACKAGES) {
      const archive = readdirSync(archives).find((a) => a.includes(`waypoint-${name}-`))
      const target = ["mcp", "check"].includes(name) ? "devDependencies" : "dependencies"
      manifest[target][`@plopaton42/waypoint-${name}`] = `file:../archives/${archive}`
    }
    writeFileSync(file, JSON.stringify(manifest, null, 2))
    run("npm", ["install", "--no-audit", "--no-fund"])
  })
  step("Types et construction", () => void run("npm", ["run", "build"]))
  step("Contrôle du code : ", () => run("npx", ["waypoint-check", "src"]).trim())

  step("Mesure de l'usage", () => {
    const usage = JSON.parse(run("npx", ["waypoint-check", "src", "--usage", "--format", "json"]))
    expect(usage.share === 100 && usage.roadtrip.Button === 1, `Usage : ${JSON.stringify(usage)}`)
  })

  step("Un code hors contrat est refusé par les types et par le contrôle", () => {
    const file = join(app, "src/App.vue")
    const source = readFileSync(file, "utf8")
    writeFileSync(
      file,
      source
        .replace("<Button label", '<Button variant="solid" label')
        .replace("gap: var(--rt-dimension-gap-16)", "gap: 16px"),
    )
    const types = attempt("npx", ["vue-tsc", "--noEmit", "-p", "tsconfig.json"])
    const check = attempt("npx", ["waypoint-check", "src", "--format", "json"])
    writeFileSync(file, source)
    expect(types.code !== 0 && types.text.includes("solid"), `Types : ${types.text}`)
    const found = JSON.parse(check.text).problems.map((/** @type {any} */ p) => p.rule)
    expect(
      check.code === 1 && found.join() === "valeur-de-prop,valeur-en-dur",
      `Contrôle : ${check.text}`,
    )
  })

  step("Le serveur MCP répond", () => {
    const ask = (
      /** @type {number} */ id,
      /** @type {string} */ method,
      /** @type {object} */ params,
    ) => JSON.stringify({ jsonrpc: "2.0", id, method, params })
    const input = [
      ask(1, "initialize", {
        protocolVersion: "2025-06-18",
        capabilities: {},
        clientInfo: { name: "installation", version: "0" },
      }),
      JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
      ask(2, "tools/list", {}),
    ].join("\n")
    const text = execFileSync(
      "node",
      ["node_modules/@plopaton42/waypoint-mcp/bin/waypoint-mcp.mjs"],
      {
        cwd: app,
        encoding: "utf8",
        input: `${input}\n`,
        timeout: 20_000,
      },
    )
    expect(text.includes("list_components"), text)
  })

  if (process.argv.includes("--page")) {
    const port = "4179"
    const server = spawn("npx", ["vite", "preview", "--port", port, "--strictPort"], {
      cwd: app,
      detached: true,
      stdio: "ignore",
    })
    try {
      const url = `http://localhost:${port}/`
      for (let i = 0; i < 50; i++) {
        if (
          await fetch(url).then(
            (r) => r.ok,
            () => false,
          )
        )
          break
        await new Promise((done) => setTimeout(done, 200))
      }
      step("Contrôle de la page : ", () =>
        run("npx", ["waypoint-check", "src", "--url", url]).trim(),
      )
    } finally {
      if (server.pid) process.kill(-server.pid)
    }
  }
} catch (error) {
  console.error(/** @type {Error} */ (error).message)
  process.exitCode = 1
} finally {
  if (process.argv.includes("--keep")) console.log(work)
  else rmSync(work, { recursive: true, force: true })
}
