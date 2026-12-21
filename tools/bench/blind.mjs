// Jugement en aveugle : copie les captures finales sous un code tiré au hasard, avec une grille
// à remplir par les designers. La correspondance code → bras reste dans cle.json, à ouvrir après.
//
//   node tools/bench/blind.mjs --name=essai
import { existsSync, readdirSync } from "node:fs"
import { randomBytes } from "node:crypto"
import { join } from "node:path"
import { RESULTS, copyDir, parseArgs, readJson, writeJson, writeText } from "./lib.mjs"

const args = parseArgs(process.argv.slice(2))
if (!args.name) throw new Error("--name=<nom du banc> est obligatoire")
const out = join(RESULTS, args.name)
const dir = join(out, "aveugle")
const shots = readdirSync(join(out, "runs"))
  .filter((id) => existsSync(join(out, "runs", id, "final.png")))
  .map((id) => ({
    id,
    ...readJson(join(out, "runs", id, "result.json")),
    code: randomBytes(3).toString("hex"),
  }))
  .sort((a, b) => a.code.localeCompare(b.code))

for (const s of shots)
  copyDir(join(out, "runs", s.id, "final.png"), join(dir, "captures", `${s.screen}-${s.code}.png`))
writeJson(join(out, "cle.json"), Object.fromEntries(shots.map((s) => [s.code, s.id])))

const criteria = [
  "Une seule action principale, évidente",
  "Hiérarchie : on sait quoi lire en premier",
  "Cohérence avec Roadtrip (couleurs, typo, formes)",
  "Espacements réguliers",
  "États lisibles (choisi, désactivé, statut)",
  "Textes clairs et complets",
]
const header = ["capture", ...criteria.map((c) => `"${c} (1 à 5)"`), "remarque"].join(";")
const rows = shots.map((s) =>
  [`${s.screen}-${s.code}.png`, ...criteria.map(() => ""), ""].join(";"),
)
writeText(join(dir, "grille.csv"), [header, ...rows].join("\n") + "\n")
writeText(
  join(dir, "LISEZMOI.md"),
  `# Jugement en aveugle\n\nNoter chaque capture de \`captures/\` dans \`grille.csv\`, de 1 (mauvais) à 5 (très bon), sans chercher à savoir de quelle approche elle vient. Ne pas ouvrir \`cle.json\` avant d'avoir rendu la grille.\n`,
)
console.log(`${shots.length} captures anonymisées dans bench/results/${args.name}/aveugle/`)
