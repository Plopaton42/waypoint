// `npm run check` du bras C : le même contrôle que la boucle de correction, à la demande de l'agent.
import { readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { SCREENS } from "./lib.mjs"
import { launchBrowser, measureWorkspace } from "./measure.mjs"

const dir = resolve(process.argv[2] ?? ".")
const spec = readFileSync(join(dir, "ECRAN.md"), "utf8")
const screen = SCREENS.find((s) => spec.includes(`Écran ${SCREENS.indexOf(s) + 1} :`)) ?? SCREENS[0]

const browser = await launchBrowser()
try {
  const m = await measureWorkspace({ dir, screen, browser })
  if (!m.issues.length) console.log("Contrôle Roadtrip : aucun problème relevé.")
  else
    console.log(
      `Contrôle Roadtrip : ${m.issues.length} problème(s).\n\n${m.issues.map((i) => `- ${i}`).join("\n")}`,
    )
  process.exitCode = m.issues.length ? 1 : 0
} finally {
  await browser.close()
}
