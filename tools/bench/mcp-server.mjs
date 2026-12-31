// Serveur MCP du bras C pour le banc : le serveur Roadtrip, sur un catalogue adapté à la
// campagne. Avec --sans-composition, les règles de composition (composition/rules.md) sont
// retirées : une campagne « bench » garde les règles du 21 décembre pour tous les bras.
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { createServer } from "../../packages/mcp/src/server.mjs"
import { ROOT } from "./lib.mjs"

// Le SDK est une dépendance du package MCP, pas de la racine.
const sdk = createRequire(join(ROOT, "packages/mcp/package.json")).resolve(
  "@modelcontextprotocol/sdk/server/stdio.js",
)
const { StdioServerTransport } = await import(pathToFileURL(sdk).href)

const read = (file) => JSON.parse(readFileSync(join(ROOT, file), "utf8"))
const catalog = read("packages/mcp/dist/catalog.json")
if (process.argv.includes("--sans-composition")) delete catalog.composition
const { version } = read("packages/mcp/package.json")
await createServer(catalog, version).connect(new StdioServerTransport())
