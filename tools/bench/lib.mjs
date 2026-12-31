// Outils communs du banc A/B/C : chemins, bras, écrans, petites aides de fichiers.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..")
export const BENCH = join(ROOT, "bench")
export const RESULTS = join(BENCH, "results")

export const ARMS = {
  // Base de départ : l'agent n'a ni tokens, ni skill, ni composants Roadtrip.
  0: {
    id: "0",
    title: "Sans Roadtrip",
    tokens: false,
    components: false,
    docs: "none",
    mcp: false,
    check: false,
  },
  A: {
    id: "A",
    title: "Tokens et skills",
    tokens: true,
    components: false,
    docs: "skill",
    mcp: false,
    check: false,
  },
  B: {
    id: "B",
    title: "Composants et doc",
    tokens: true,
    components: true,
    docs: "docs",
    mcp: false,
    check: false,
  },
  C: {
    id: "C",
    title: "Plateforme (MCP et contrôles)",
    tokens: true,
    components: true,
    docs: "mcp",
    mcp: true,
    check: true,
  },
}

export const SCREENS = ["rdv-creneau", "mes-rdv", "confirmation"]

// Attributs data-bench que chaque écran doit porter.
export const REQUIRED = {
  "rdv-creneau": ["day-picker", "slot-group", "primary-action"],
  "mes-rdv": ["open-filters", "primary-action"],
  confirmation: ["primary-action", "secondary-action"],
}

export const readJson = (path) => JSON.parse(readFileSync(path, "utf8"))
export const writeJson = (path, data) => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, JSON.stringify(data, null, 2) + "\n")
}
export const writeText = (path, text) => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}
export const copyDir = (from, to) => cpSync(from, to, { recursive: true })

export function listFiles(dir, filter = () => true) {
  if (!existsSync(dir)) return []
  const out = []
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) out.push(...listFiles(path, filter))
    else if (filter(path)) out.push(path)
  }
  return out
}

export const rel = (path) => relative(ROOT, path).replaceAll("\\", "/")

export function median(values) {
  const v = values.filter((x) => typeof x === "number" && !Number.isNaN(x)).sort((a, b) => a - b)
  if (!v.length) return null
  const m = Math.floor(v.length / 2)
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2
}

export function parseArgs(argv) {
  const args = {}
  for (const raw of argv) {
    const m = raw.match(/^--([^=]+)(?:=(.*))?$/)
    if (m) args[m[1]] = m[2] ?? true
  }
  return args
}

export const list = (value, all) => (value && value !== true ? String(value).split(",") : all)
