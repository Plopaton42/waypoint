// Lance l'agent (Claude Code en mode non interactif) dans un espace de travail et relève
// ses compteurs. L'agent « fixture » recopie une solution écrite à la main : il sert à
// l'essai à blanc de la chaîne de mesure, sans consommer de tokens.
import { spawn } from "node:child_process"
import { existsSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { ARMS, BENCH, copyDir } from "./lib.mjs"

const COMMON = `Tu es développeur front-end. Code l'écran décrit dans \`ECRAN.md\`, en Vue 3 (\`<script setup>\`), dans \`src/App.vue\` ; tu peux créer d'autres fichiers dans \`src/\`. Les données sont dans \`src/data.json\`. Les règles de composition sont dans \`REGLES.md\`.

Contraintes : ne lis et n'écris rien hors de ce dossier, n'installe aucun paquet, ne cherche rien sur le web. Le rendu vise un mobile de 390 × 844 px. Avant de finir, vérifie que \`npm run build\` passe. Quand l'écran est terminé, réponds seulement « Terminé ».`

const ARM_TEXT = {
  0: `Il n'y a ni design system, ni bibliothèque de composants, ni tokens : construis toi-même tout ce dont tu as besoin.`,
  A: `Ressources Roadtrip : les tokens (\`@plopaton42/waypoint-tokens/tokens.css\`, déjà importés dans \`src/main.js\`) et le skill \`roadtrip-ui\` (\`.claude/skills/roadtrip-ui/\`), qui décrit les règles et chaque composant du design system : options, tokens, clavier, usage. Il n'y a pas de bibliothèque de composants : construis toi-même ce dont tu as besoin, en suivant ces spécifications.`,
  B: `Ressources Roadtrip : les composants du package \`@plopaton42/waypoint-vue\` (déjà installé ; tokens et styles déjà importés dans \`src/main.js\`). Leur documentation est dans \`docs/\`.`,
  C: `Ressources Roadtrip : les composants du package \`@plopaton42/waypoint-vue\` (déjà installé ; tokens et styles déjà importés dans \`src/main.js\`). Le serveur MCP \`roadtrip\` décrit les composants, les tokens et les règles d'usage. \`npm run check\` contrôle ton écran : accessibilité, clavier, valeurs en dur, attributs \`data-bench\`.`,
}

export const firstPrompt = (arm) => `${COMMON}\n\n${ARM_TEXT[arm]}\n`

export function fixPrompt(issues) {
  return `Le contrôle automatique de ton écran a relevé ces problèmes :\n\n${issues.map((i) => `- ${i}`).join("\n")}\n\nCorrige-les, vérifie que \`npm run build\` passe, puis réponds seulement « Terminé ».\n`
}

export const evolutionPrompt = (note) =>
  `Le design system Roadtrip évolue. Applique ce changement à l'écran de ce dossier :\n\n${note}\n\nVérifie que \`npm run build\` passe, puis réponds seulement « Terminé ».\n`

const EMPTY = {
  ok: true,
  durationMs: 0,
  turns: 0,
  costUsd: 0,
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
}

// Claude Code rend le coût cumulé d'une conversation reprise : on retire ce qui est déjà compté.
export const resumedCost = (total, previous) => (total >= previous ? total - previous : total)

export function addUsage(a, b) {
  const out = { ...a }
  for (const k of [
    "durationMs",
    "turns",
    "costUsd",
    "inputTokens",
    "outputTokens",
    "cacheReadTokens",
    "cacheWriteTokens",
  ]) {
    out[k] = (a[k] ?? 0) + (b[k] ?? 0)
  }
  out.ok = a.ok && b.ok
  return out
}

// Sous Windows, l'installeur met claude.exe dans ~/.local/bin sans toujours l'ajouter au PATH.
// On le lance sans shell : un shell couperait « Bash(npm run build) » aux espaces.
export function claudeBin() {
  if (process.env.CLAUDE_BIN) return process.env.CLAUDE_BIN
  if (process.platform === "win32") {
    const local = join(homedir(), ".local", "bin", "claude.exe")
    if (existsSync(local)) return local
    return "claude.exe"
  }
  return "claude"
}

export function parseResult(stdout, startedAt) {
  const line = stdout.trim().split("\n").filter(Boolean).pop()
  // Une sortie vide n'est jamais un succès : l'agent n'a pas démarré.
  if (!line)
    return {
      ...EMPTY,
      ok: false,
      error: "Sortie de l'agent vide",
      durationMs: Date.now() - startedAt,
    }
  let json
  try {
    json = JSON.parse(line)
  } catch {
    return {
      ...EMPTY,
      ok: false,
      error: "Sortie de l'agent illisible",
      durationMs: Date.now() - startedAt,
    }
  }
  const u = json.usage ?? {}
  return {
    ok: !json.is_error,
    error: json.is_error ? json.result : undefined,
    sessionId: json.session_id,
    text: json.result,
    durationMs: json.duration_ms ?? Date.now() - startedAt,
    turns: json.num_turns ?? 0,
    costUsd: json.total_cost_usd ?? 0,
    inputTokens: u.input_tokens ?? 0,
    outputTokens: u.output_tokens ?? 0,
    cacheReadTokens: u.cache_read_input_tokens ?? 0,
    cacheWriteTokens: u.cache_creation_input_tokens ?? 0,
  }
}

// Appel de Claude Code. La consigne passe par l'entrée standard (pas de souci de guillemets sous Windows).
export function runClaude({
  cwd,
  prompt,
  arm,
  model,
  resume,
  mcpConfigPath,
  allowedTools,
  timeoutMs = 30 * 60 * 1000,
}) {
  const args = [
    "-p",
    "--output-format",
    "json",
    "--permission-mode",
    "acceptEdits",
    "--setting-sources",
    "project,local",
    "--allowedTools",
    allowedTools ??
      "Read,Write,Edit,Glob,Grep,Bash(npm run build),Bash(npm run check)" +
        (ARMS[arm].mcp ? ",mcp__roadtrip" : ""),
    "--disallowedTools",
    "WebFetch,WebSearch,Task",
    "--strict-mcp-config",
  ]
  if (ARMS[arm]?.mcp && mcpConfigPath) args.push("--mcp-config", mcpConfigPath)
  if (model) args.push("--model", model)
  if (resume) args.push("--resume", resume)

  const startedAt = Date.now()
  return new Promise((resolve) => {
    const child = spawn(claudeBin(), args, {
      cwd,
      env: { ...process.env },
    })
    let stdout = ""
    let stderr = ""
    const timer = setTimeout(() => child.kill(), timeoutMs)
    child.stdout.on("data", (d) => (stdout += d))
    child.stderr.on("data", (d) => (stderr += d))
    child.on("error", (err) => {
      clearTimeout(timer)
      resolve({ ...EMPTY, ok: false, error: `Claude Code introuvable : ${err.message}` })
    })
    child.on("close", () => {
      clearTimeout(timer)
      const result = parseResult(stdout, startedAt)
      if (!result.ok && stderr) result.error = `${result.error ?? ""} ${stderr.slice(-500)}`.trim()
      resolve(result)
    })
    child.stdin.end(prompt)
  })
}

// Agent d'essai : recopie bench/fixtures/<bras>/<écran>/ (sinon celle de A pour 0, de B pour C) dans src/.
export async function runFixture({ cwd, arm, screen }) {
  const candidates =
    arm === "A" || arm === "0"
      ? [join(BENCH, "fixtures", arm, screen), join(BENCH, "fixtures/A", screen)]
      : [join(BENCH, "fixtures", arm, screen), join(BENCH, "fixtures/B", screen)]
  const source = candidates.find((p) => existsSync(p))
  if (!source)
    return { ...EMPTY, ok: false, error: `Pas de solution d'essai pour ${arm} / ${screen}` }
  copyDir(source, join(cwd, "src"))
  return { ...EMPTY }
}
